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
    check("no uncaught JavaScript errors",lambda:expect(not errors))
    browser.close()
(ROOT/"tests/results.json").write_text(json.dumps(results,ensure_ascii=False,indent=2))
print(json.dumps(results,ensure_ascii=False,indent=2))
sys.exit(0 if all(x["pass"] for x in results) else 1)
