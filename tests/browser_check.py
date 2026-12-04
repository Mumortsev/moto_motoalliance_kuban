import json, threading, pathlib, sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT/"_site")))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/"
results=[]
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(viewport={"width":390,"height":844},reduced_motion="reduce")
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    def check(name,fn):
        try:
            fn()
            results.append({"name":name,"pass":True})
        except Exception as e: results.append({"name":name,"pass":False,"error":str(e)})
    def expect(cond):
        if not cond: raise AssertionError("condition failed")
    page.goto(url+"?demo=1")
    page.wait_for_function("document.querySelectorAll('.service-check-row').length===8")
    check("zero default",lambda:expect(page.locator("#calcTotalDisplay").inner_text()=="0 ₽"))
    def rapid():
        page.emulate_media(reduced_motion="no-preference")
        page.evaluate("()=>{const b=document.querySelector('.service-check-row');b.click();b.click();}")
        page.wait_for_timeout(450)
        expect(page.locator("#calcTotalDisplay").inner_text()=="0 ₽")
        page.emulate_media(reduced_motion="reduce")
    check("rapid selection",rapid)
    def preserved():
        page.evaluate("()=>{document.querySelector('.service-check-row').click();switchDivision('cross');switchDivision('custom')}")
        expect(page.locator(".service-check-row.checked").count()==1)
    check("division state",preserved)
    def invalid():
        page.locator("#clientBikeModel").fill("Harley")
        page.locator("#clientPhone").fill("abcde")
        page.evaluate("sendOrder('server')")
        expect("корректный" in page.locator("#calcFeedback").inner_text())
    check("phone validation",invalid)
    def ai():
        page.evaluate("()=>{document.querySelectorAll('.service-check-row.checked').forEach(e=>e.click());applyAiToCalc()}")
        expect(page.locator(".service-check-row.checked").count()==0)
    check("no fabricated AI selection",ai)
    def federation():
        page.evaluate("showFederationView()")
        expect(page.locator("#federationPage").is_visible())
        page.evaluate("goWorkshopSection('calcSec')")
        expect(page.locator("#workshopPage").is_visible())
    check("federation booking",federation)
    def imp():
        page.goto(url+"import/?demo=1")
        expect(page.locator("#motoImportPage").is_visible())
        page.locator("#importRequest [type=submit]").click()
        expect("модель" in page.locator("#importStatus").inner_text())
        page.locator("#importRequest [name=model]").fill("KTM")
        page.locator("#importRequest [name=contact]").fill("+79991234567")
        page.locator("#importRequest [type=submit]").click()
        expect(page.locator("#importDraft").is_visible())
    check("import route and validation",imp)
    def routes():
        for path,selector in [("custom/","#workshopPage"),("cross-enduro/","#workshopPage"),("federation/","#federationPage"),("import/","#motoImportPage")]:
            page.goto(url+path+"?demo=1")
            expect(page.locator(selector).is_visible())
        page.goto(url+"cross-enduro/?demo=1")
        expect("mode-cross" in page.locator("body").get_attribute("class"))
    check("all route entries",routes)
    def four_themes():
        page.goto(url+"?demo=1")
        for width in (320,390,768,1024,1440,2560):
            page.set_viewport_size({"width":width,"height":900})
            for id,theme,color,target in (("btnCustom","custom","#ff5500","#workshopPage"),("btnCross","cross","#00f0ff","#workshopPage"),("btnImport","import","#a3e635","#motoImportPage"),("btnFederation","federation","#f0be5d","#federationPage")):
                page.locator("#"+id).click()
                expect(page.locator(target).is_visible())
                expect(page.locator("#modeToggleBar").is_visible())
                expect(page.locator("#modeToggleBar [aria-current=page]").count()==1)
                expect(page.locator("#"+id).get_attribute("aria-current")=="page")
                expect(page.locator("body").get_attribute("data-theme")==theme)
                expect(page.locator("body").evaluate("e=>getComputedStyle(e).getPropertyValue('--primary').trim().toLowerCase()")==color)
                for tab in page.locator("#modeToggleBar .mode-tab-btn").all():
                    rect=tab.bounding_box()
                    expect(rect["x"]>=0 and rect["x"]+rect["width"]<=width+1)
            columns=page.locator("#modeToggleBar").evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")
            expect(columns==(4 if width>=820 else 2))
        page.reload()
        expect(page.locator("#btnFederation").get_attribute("aria-current")=="page")
        page.go_back()
        expect(page.locator("#btnImport").get_attribute("aria-current")=="page")
    check("four color themes and responsive persistent navigation",four_themes)
    def fonts():
        page.goto(url+"?demo=1")
        loaded=page.evaluate("""async()=>{await Promise.all([document.fonts.load('400 14px "Golos Text"','Мотоциклы ABC'),document.fonts.load('700 14px Oswald','Мотоциклы ABC'),document.fonts.load('400 20px "Russo One"','Мотоциклы ABC')]);return [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)}""")
        expect(len(loaded)>=3)
        for font in ("golos-text","oswald","russo-one"):
            response=page.request.get(url+"assets/"+font+".woff2")
            expect(response.ok and response.body()[:4]==b"wOF2")
        expect(page.locator('link[href*="fonts.googleapis.com"],link[href*="fonts.gstatic.com"]').count()==0)
    check("local WOFF2 fonts with Cyrillic and Latin",fonts)
    def history():
        page.goto(url+"?demo=1")
        page.evaluate("openMotoImport()")
        expect("/import/" in page.url)
        page.evaluate("showFederationView()")
        expect("/federation/" in page.url)
        page.go_back()
        expect(page.locator("#motoImportPage").is_visible())
        page.go_back()
        expect(page.locator("#workshopPage").is_visible())
    check("browser history",history)
    def context_navigation():
        page.set_viewport_size({"width":390,"height":844})
        configs=[
            ("btnCustom","custom",["workshopTop","servicesSec","aiSec","projectsSec","calcSec"],"calcSec"),
            ("btnCross","cross",["workshopTop","servicesSec","aiSec","projectsSec","calcSec"],"calcSec"),
            ("btnImport","import",["importSec","importCountries","importTypes","importSteps","importRebuild","importRequest","importFaq"],"importRequest"),
            ("btnFederation","federation",["federationAbout","federationAtlas","trackTelemetryCard","federationRules"],"federationAtlas")]
        for tab,theme,ids,action in configs:
            page.locator("#"+tab).click()
            for id in ids:
                page.locator(".burger-btn").click()
                expect(page.locator("#drawerLinks .drawer-menu-group:not([hidden]) a:not([hidden])").evaluate_all("els=>els.map(e=>e.dataset.target)")==ids)
                page.locator('#drawerLinks .drawer-menu-group:not([hidden]) [data-target="'+id+'"]').click()
                page.wait_for_function("!navigationPending")
                expect(page.locator("body").get_attribute("data-theme")==theme)
                expect(page.locator("#mobileDrawer").get_attribute("aria-hidden")=="true")
                expect(page.locator("#"+id).is_visible())
                expect(page.locator("#"+id).evaluate("e=>e.getBoundingClientRect().top")<page.viewport_size["height"])
            page.locator(".burger-btn").click()
            page.locator("#drawerAction").click()
            page.wait_for_function("!navigationPending")
            expect(page.url.endswith("#"+action))
            page.reload()
            page.wait_for_function("!navigationPending")
            expect(page.locator("body").get_attribute("data-theme")==theme)
        page.goto(url+"import/?demo=1#importTypes")
        page.wait_for_function("!navigationPending")
        expect(page.locator("body").get_attribute("data-theme")=="import")
        page.goto(url+"federation/?demo=1#federationRules")
        page.wait_for_function("!navigationPending")
        expect(page.locator("body").get_attribute("data-theme")=="federation")
    check("context menu all links and CTA on four directions",context_navigation)
    def static_menu():
        from html.parser import HTMLParser
        class MenuParser(HTMLParser):
            def __init__(self):
                super().__init__();self.groups={};self.active=None;self.assets=[]
            def handle_starttag(self,tag,attrs):
                a=dict(attrs)
                if "data-menu-theme" in a:
                    self.active=a["data-menu-theme"];self.groups[self.active]=["hidden" in a,[]]
                if tag=="a" and "data-target" in a and self.active:
                    self.groups[self.active][1].append(a["data-target"])
                for key in ("src","href"):
                    if a.get(key,"").startswith(("assets/site.js","assets/site.css","assets/config.js","assets/content.js")):self.assets.append(a[key])
            def handle_endtag(self,tag):
                if tag=="div" and self.active:self.active=None
        for path,theme,count in (("","custom",5),("cross-enduro/","cross",5),("import/","import",7),("federation/","federation",4)):
            response=page.request.get(url+path);expect(response.ok)
            parser=MenuParser();parser.feed(response.text())
            expect(len(parser.groups)==4)
            expect([name for name,(hidden,items) in parser.groups.items() if not hidden]==[theme])
            expect(len(parser.groups[theme][1])==count)
            expect(len(parser.assets)==4 and all("?v=" in a for a in parser.assets))
        # Simulate unavailable JavaScript: raw HTML still contains the active menu.
        blocked=browser.new_context(viewport={"width":390,"height":844})
        try:
            p=blocked.new_page()
            p.route("**/assets/site.js*",lambda route:route.abort())
            p.goto(url+"import/?demo=1")
            expect(p.locator('#drawerLinks [data-menu-theme="import"] a').count()==7)
            expect(p.locator('#drawerLinks [data-menu-theme="import"]').get_attribute("hidden") is None)
        finally:blocked.close()
    check("static navigation survives missing script and versioned assets",static_menu)
    def top_and_drafts():
        page.goto(url+"?demo=1")
        page.wait_for_function("!navigationPending")
        page.locator("#clientBikeModel").fill("Harley")
        page.locator("#clientPhone").fill("+79991234567")
        page.locator("#calcConsent").check()
        page.locator("#btnCross").click()
        page.wait_for_function("!navigationPending")
        expect(page.locator("#clientBikeModel").input_value()=="")
        page.locator("#clientBikeModel").fill("KTM")
        page.locator("#btnCustom").click()
        page.wait_for_function("!navigationPending")
        expect(page.locator("#clientBikeModel").input_value()=="Harley")
        expect(page.locator("#calcConsent").is_checked())
        page.evaluate("goCurrentSection('projectsSec')")
        page.wait_for_function("!navigationPending")
        saved=page.evaluate("window.scrollY")
        page.locator("#btnImport").click()
        page.wait_for_function("!navigationPending")
        page.evaluate("goCurrentSection('importTypes')")
        page.wait_for_function("!navigationPending")
        page.locator("#btnCustom").click()
        page.wait_for_function("!navigationPending")
        actual=page.evaluate("window.scrollY")
        if abs(actual-saved)>=50:raise AssertionError(f"scroll restoration: expected {saved}, got {actual}")
        page.evaluate("window.scrollTo(0,Math.min(750,document.documentElement.scrollHeight-innerHeight))")
        page.wait_for_function("!document.getElementById('backToTop').hidden")
        page.locator("#backToTop").click()
        page.wait_for_function("window.scrollY<3")
        expect(page.locator("body").get_attribute("data-theme")=="custom")
        page.wait_for_function("document.getElementById('backToTop').hidden")
    check("return scroll, isolated form drafts and back to top",top_and_drafts)
    def group():
        page.goto(url+"?demo=1")
        page.evaluate("focusServiceGroup(0)")
        expect(page.locator(".service-check-row.related-service").count()==3)
        expect(page.locator(".service-check-row.checked").count()==0)
    check("service category does not select arbitrary work",group)
    def gallery():
        for div in ("custom","cross"):
            page.evaluate("d=>switchDivision(d)",div)
            tabs=page.locator(".proj-tab-btn")
            for i in range(tabs.count()):
                tabs.nth(i).evaluate("e=>e.click()")
                expect("active" in tabs.nth(i).get_attribute("class"))
            tabs.first.evaluate("e=>e.click()")
            handle=page.locator(".ba-handle").first
            handle.focus();page.keyboard.press("End")
            expect(handle.get_attribute("aria-valuenow")=="100")
    check("12 gallery tabs and keyboard slider",gallery)
    def ai_presets():
        page.goto(url+"?demo=1")
        count=0
        for div in ("custom","cross"):
            page.evaluate("d=>switchDivision(d)",div)
            for mode in (1,2,3):
                page.evaluate("i=>selectAiMode(i)",mode)
                chips=page.locator(".symptom-item")
                for i in range(chips.count()):
                    chips.nth(i).evaluate("e=>e.click()")
                    page.wait_for_function("document.getElementById('aiResultCard').getAttribute('aria-busy')==='false'")
                    badge=page.locator("#aiModelBadge").inner_text()
                    desc=page.locator("#aiResDesc").inner_text()
                    if "демо" not in badge.casefold() or "сценарий по запросу" not in desc.casefold():
                        raise AssertionError(f"{div}/{mode}/{i}: {badge!r} {desc[:120]!r}")
                    count+=1
        expect(count==24)
    check("24 demo AI scenarios",ai_presets)
    def tracks():
        page.evaluate("showFederationView()")
        names=[]
        expected=page.evaluate("earthTracksData.length")
        expect(expected==8)
        expect(page.locator(".track-pill-btn").count()==expected)
        for i in range(expected):
            page.locator("#pill"+str(i)).evaluate("e=>e.click()")
            names.append(page.locator("#trackNameOut").inner_text())
            has_location=page.evaluate("i=>trackHasLocation(earthTracksData[i])",i)
            expect(page.locator("#earthMap").is_visible()==has_location)
            expect(page.locator("#yandexMapsLink").is_visible()==has_location)
            if has_location:
                href=page.locator("#yandexMapsLink").get_attribute("href")
                expect(href.startswith("https://yandex.ru/maps/?") and "l=sat" in href)
                expect(href==page.evaluate("i=>earthTracksData[i].yandexUrl",i))
            expect(page.locator("#trackMapUnavailable").is_visible()!=has_location)
            expect(page.locator("#trackSources a").count()>=1)
            expect(page.locator("#pill"+str(i)).get_attribute("aria-pressed")=="true")
            for field,key in [("trackKindOut","kind"),("trackLevelOut","level"),("trackBikeOut","bikeType"),("trackPrepOut","prep")]:
                value=page.locator("#"+field).inner_text()
                expect(bool(value.strip()) and "Нет данных" not in value)
                expect(value==page.evaluate("args=>earthTracksData[args[0]][args[1]]",[i,key]))
        expect(len(set(names))==8)
        expect(page.locator("#trackServiceLink").is_visible())
        expect(page.locator("#trackServiceLink").get_attribute("href").endswith("cross-enduro/#servicesSec"))
        expect(page.locator("#elevationSparkline,.elevation-sparkline-svg,#trackAltOverlay").count()==0)
        expect(page.evaluate("earthTracksData.filter(trackHasLocation).length===8"))
        expect(page.evaluate("earthTracksData[2].lat===44.902822 && earthTracksData[2].lng===37.956415"))
        expect(page.evaluate("earthTracksData[3].lat===45.276259 && earthTracksData[3].lng===37.391762"))
        expect(page.evaluate("earthTracksData[5].lat===44.185023 && earthTracksData[5].lng===39.016402"))
        expect(page.evaluate("earthTracksData.filter(trackHasLocation).every(t=>t.zoom===16&&t.pointType&&t.sources.length)"))
        page.locator("#pill0").evaluate("e=>e.click()")
        expect(page.locator("#trackKindOut").inner_text()=="Мотокросс")
        expect(page.locator("#trackLevelOut").inner_text()=="Международный")
        expect(page.locator("#trackBikeOut").inner_text()=="Кроссовые мотоциклы")
        expect(page.locator("#trackAltOut,#trackLenOut,#trackSoilOut,#trackEventOut,#trackEventDateOut").count()==0)
        page.locator("#trackFull").evaluate("e=>e.click()")
        expect(page.locator("#trackMapPanel").evaluate("e=>e.classList.contains('track-expanded')"))
        page.keyboard.press("Escape")
        expect(not page.locator("#trackMapPanel").evaluate("e=>e.classList.contains('track-expanded')"))
    check("eight competition venues with mapped points",tracks)
    def import_extra():
        page.goto(url+"import/?demo=1")
        frame=page.locator("#importCompare")
        frame.scroll_into_view_if_needed()
        box=frame.bounding_box()
        page.mouse.move(box["x"]+box["width"]*.25,box["y"]+box["height"]*.5)
        page.mouse.down()
        page.mouse.move(box["x"]+box["width"]*.8,box["y"]+box["height"]*.5,steps=6)
        page.mouse.up()
        expect(abs(int(frame.get_attribute("aria-valuenow"))-80)<=2)
        frame.focus();page.keyboard.press("Home")
        expect(frame.get_attribute("aria-valuenow")=="0")
        page.keyboard.press("End")
        expect(frame.get_attribute("aria-valuenow")=="100")
        page.keyboard.press("ArrowLeft")
        expect(frame.get_attribute("aria-valuenow")=="95")
        expect(page.locator("#importRange").count()==0)
        borders=page.locator(".import-country").evaluate_all("els=>els.map(e=>{const s=getComputedStyle(e);return [s.borderLeftWidth,s.borderLeftColor]})")
        expect(len(borders)==4 and all(b==borders[0] for b in borders))
        for el in page.locator("#importSec details").all():
            el.locator("summary").click()
            expect(el.evaluate("e=>e.open"))
        page.locator("[name=model]").fill("KTM")
        page.locator("[name=contact]").fill("+79991234567")
        page.locator("#importRequest [type=submit]").click()
        page.locator("#importSend").click()
        expect("не отправлено" in page.locator("#importStatus").inner_text())
    check("import direct mouse slider, equal countries, FAQ and safe demo send",import_extra)
    def import_touch():
        context=browser.new_context(viewport={"width":390,"height":844},has_touch=True,is_mobile=True,reduced_motion="reduce")
        try:
            touch=context.new_page()
            touch.route("**/*",lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
            touch.goto(url+"import/?demo=1")
            frame=touch.locator("#importCompare")
            frame.scroll_into_view_if_needed()
            box=frame.bounding_box()
            cdp=context.new_cdp_session(touch)
            y=box["y"]+box["height"]*.5
            def event(kind,x=None):
                cdp.send("Input.dispatchTouchEvent",{"type":kind,"touchPoints":[] if x is None else [{"x":x,"y":y,"id":1}]})
            event("touchStart",box["x"]+box["width"]*.2)
            for i in range(1,7):event("touchMove",box["x"]+box["width"]*(.2+.65*i/6))
            event("touchEnd")
            expect(abs(int(frame.get_attribute("aria-valuenow"))-85)<=3)
        finally:context.close()
    check("direct touch drag on import photo",import_touch)
    def no_banner():
        page.goto(url+"?demo=1")
        expect(page.locator(".fed-banner-card").count()==0)
        expect(page.locator("#btnFederation").is_visible())
        page.locator("#btnFederation").click()
        expect(page.locator("#federationPage").is_visible())
    check("removed duplicate Federation banner, main navigation retained",no_banner)
    def layout():
        for w in (320,390,768,1024,1440,2560):
            page.set_viewport_size({"width":w,"height":568 if w==320 else 900})
            page.goto(url+"?demo=1")
            expect(page.locator(".header-controls").bounding_box()["x"]+page.locator(".header-controls").bounding_box()["width"]<=w+1)
            page.locator(".burger-btn").click()
            expect(page.locator("#mobileDrawer").evaluate("e=>getComputedStyle(e).overflowY")=="auto")
            page.keyboard.press("Escape")
            expect(page.locator("#mobileDrawer").get_attribute("aria-hidden")=="true")
    check("six viewport headers and drawer",layout)
    def visuals():
        out=ROOT/"tests/screenshots";out.mkdir(exist_ok=True)
        for width,height,name in ((390,844,"mobile"),(1440,900,"desktop")):
            page.set_viewport_size({"width":width,"height":height})
            for path,view in (("","main"),("cross-enduro/","cross"),("import/","import"),("federation/","fed")):
                page.goto(url+path+"?demo=1")
                page.wait_for_timeout(200)
                page.screenshot(path=str(out/(name+"-"+view+".png")))
    check("visual screenshots on all four views",visuals)
    check("no uncaught JavaScript errors",lambda:expect(not errors))
    browser.close()
(ROOT/"tests/results.json").write_text(json.dumps(results,ensure_ascii=False,indent=2))
print(json.dumps(results,ensure_ascii=False,indent=2))
sys.exit(0 if all(x["pass"] for x in results) else 1)
