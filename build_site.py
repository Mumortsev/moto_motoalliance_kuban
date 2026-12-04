"""Generate isolated public build; keep unapproved demos out of search."""
import argparse, hashlib, html, json, os, re, shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parent
ROUTES={"":("custom","Мото-Альянс Кубань — мотомастерская","Мотосервис, кастомизация и подготовка мотоциклов."),"custom":("custom","Кастом и V-Twin — Мото-Альянс Кубань","Кастомизация и обслуживание V-Twin."),"cross-enduro":("cross","Кросс и эндуро — Мото-Альянс Кубань","Обслуживание и подготовка спортивной мототехники."),"import":("import","Мотоциклы под заказ — Мото-Альянс Кубань","Подбор мотоциклов за рубежом и проекты восстановления."),"federation":("federation","Мотоспорт Кубани — Мото-Альянс Кубань","Информационный раздел о мотоспорте и трассах Кубани.")}
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--out",default="_site")
    args=parser.parse_args()
    out=(ROOT/args.out).resolve()
    if out==ROOT or ROOT not in out.parents:raise SystemExit("Output must be inside repo")
    approved=os.getenv("CONTENT_APPROVED","false").lower()=="true"
    public=os.getenv("PUBLIC_URL","").rstrip("/")
    if approved and not public.startswith("https://"):raise SystemExit("Approved build requires PUBLIC_URL https URL")
    out.mkdir(exist_ok=True,parents=True)
    for folder in ("assets","images"):
        dst=out/folder
        if dst.exists():shutil.rmtree(dst)
        shutil.copytree(ROOT/folder,dst)
    # Convert full original OFL font files to WOFF2 for offline web delivery.
    from fontTools.ttLib import TTFont
    for name in ("golos-text","oswald","russo-one"):
        font=TTFont(out/"assets"/(name+".ttf"))
        font.flavor="woff2"
        font.save(out/"assets"/(name+".woff2"))
        font.close()
        (out/"assets"/(name+".ttf")).unlink()
    source=(ROOT/"index.html").read_text()
    content=json.loads((ROOT/"content/company.json").read_text())
    content_script="window.MOTO_DATA="+json.dumps(content,ensure_ascii=False)+";\n"
    script=out/"assets/content.js"
    script.write_text(content_script)
    if approved:
        company=content.get("company",{})
        if content.get("approved") is not True or not all(company.get(k) for k in ("name","phone","address","hours")):raise SystemExit("Approved build requires verified business contact data in content/company.json")
    # Optional WebP optimization: preserve originals in the repository.
    try:
        from PIL import Image
        for file in (out/"images").glob("*.jpg"):
            target=file.with_suffix(".webp")
            with Image.open(file) as im:
                im.convert("RGB").save(target,"WEBP",quality=88,method=6)
            if target.stat().st_size<file.stat().st_size:
                source=source.replace("images/"+file.name,"images/"+target.name)
                script.write_text(script.read_text().replace("images/"+file.name,"images/"+target.name))
                file.unlink()
            else:target.unlink()
    except ImportError:
        print("Pillow unavailable; original images retained.")
    mode=os.getenv("AI_MODE","demo")
    if mode not in ("demo","off","online"):raise SystemExit("Invalid AI_MODE")
    (out/"assets/config.js").write_text("window.MOTO_CONFIG=Object.freeze("+json.dumps({"contentApproved":approved,"aiMode":mode,"staticDemo":os.getenv("STATIC_DEMO","false").lower()=="true"})+");\n")
    # Each deployed HTML references exact asset content, preventing mixed cached releases.
    for name in ("site.css","content.js","config.js","site.js"):
        version=hashlib.sha256((out/"assets"/name).read_bytes()).hexdigest()[:16]
        source=source.replace('"assets/'+name+'"','"assets/'+name+'?v='+version+'"')
    drawer_titles={"custom":"ТЯЖЁЛЫЙ КАСТОМ","cross":"КРОСС И ЭНДУРО","import":"АУКЦИОНЫ","federation":"ФЕДЕРАЦИЯ"}
    drawer_actions={"custom":("./#calcSec","Записаться на ремонт"),"cross":("cross-enduro/#calcSec","Записаться на обслуживание"),"import":("import/#importRequest","Подобрать мотоцикл"),"federation":("federation/#federationAtlas","Открыть атлас трасс")}
    for route,(view,title,desc) in ROUTES.items():
        dest=out/route;dest.mkdir(exist_ok=True)
        page=source.replace('<html lang="ru">','<html lang="ru" data-route="'+view+'">',1)
        page=page.replace("<body>",'<body class="mode-'+view+'" data-theme="'+view+'">',1)
        page=re.sub(r'data-menu-theme="(custom|cross|import|federation)"(?: hidden)?',lambda m:m[0].removesuffix(" hidden")+("" if m[1]==view else " hidden"),page)
        page=page.replace('>ТЯЖЁЛЫЙ КАСТОМ</strong>','>'+drawer_titles[view]+'</strong>',1)
        action_href,action_label=drawer_actions[view]
        page=page.replace('id="drawerAction" class="action-btn btn-primary" href="./#calcSec">Записаться на ремонт','id="drawerAction" class="action-btn btn-primary" href="'+action_href+'">'+action_label,1)
        if mode=="off":
            page=re.sub(r'<a data-target="aiSec"[^>]*>.*?</a>','',page)
        if view!="custom":
            page=page.replace('class="mode-tab-btn active" id="btnCustom" data-theme="custom" href="./" aria-current="page"','class="mode-tab-btn" id="btnCustom" data-theme="custom" href="./"')
            page=page.replace('class="mode-tab-btn" id="'+{"cross":"btnCross","import":"btnImport","federation":"btnFederation"}[view]+'"','class="mode-tab-btn active" aria-current="page" id="'+{"cross":"btnCross","import":"btnImport","federation":"btnFederation"}[view]+'"',1)
        page=re.sub(r"<title>.*?</title>","<title>"+html.escape(title)+"</title>",page,count=1)
        page=re.sub(r'(<meta name="description" content=")[^"]*',lambda m:m[1]+html.escape(desc,quote=True),page,count=1)
        page=re.sub(r'(<meta property="og:title" content=")[^"]*',lambda m:m[1]+html.escape(title,quote=True),page,count=1)
        page=re.sub(r'(<meta property="og:description" content=")[^"]*',lambda m:m[1]+html.escape(desc,quote=True),page,count=1)
        url=public+"/"+(route+"/" if route else "")
        if route: page=page.replace("<head>",'<head>\n<base href="../">',1)
        canonical=public+"/" if route=="custom" else url
        head=('<meta name="robots" content="noindex,nofollow">' if not approved else '<link rel="canonical" href="'+html.escape(canonical,quote=True)+'"><meta property="og:url" content="'+html.escape(canonical,quote=True)+'">')
        if approved:
            company=content["company"]
            schema={"@context":"https://schema.org","@type":"LocalBusiness","name":company["name"],"url":public+"/","telephone":company["phone"],"address":company["address"]}
            if company.get("email"):schema["email"]=company["email"]
            head+='<script type="application/ld+json">'+json.dumps(schema,ensure_ascii=False).replace("<","\\u003c")+'</script>'
            page=re.sub(r'(<meta property="og:image" content=")([^"]+)',lambda m:m[1]+html.escape(public+"/"+m[2],quote=True),page,count=1)
        if view=="import":
            page=page.replace('<main id="workshopPage">','<main id="workshopPage" class="hidden">').replace('<main id="motoImportPage" hidden>','<main id="motoImportPage">')
        elif view=="federation":
            page=page.replace('<main id="workshopPage">','<main id="workshopPage" class="hidden">').replace('<main id="federationPage">','<main id="federationPage" class="active">')
        else:
            d=content["divisions"][view]
            page=re.sub(r'(<h1 class="hero-title" id="heroTitle">).*?(</h1>)',lambda m:m[1]+d["heroTitle"]+m[2],page,count=1,flags=re.S)
            page=re.sub(r'(<p class="hero-lead" id="heroLead">).*?(</p>)',lambda m:m[1]+html.escape(d["heroLead"])+m[2],page,count=1,flags=re.S)
            cards=''.join('<article class="chamfer-box service-card"><h3>'+html.escape(v["title"])+'</h3><p>'+html.escape(v["desc"])+'</p></article>' for v in d["services"])
            page=page.replace('<div class="services-grid" id="servicesGrid"></div>','<div class="services-grid" id="servicesGrid">'+cards+'</div>')
        if mode=="off":
            page=page.replace('<section class="section" id="aiSec">','<section class="section" id="aiSec" hidden>')
        page=page.replace("</head>",head+"\n</head>",1)
        (dest/"index.html").write_text(page)
    (out/"robots.txt").write_text("User-agent: *\nAllow: /\n"+("Sitemap: "+public+"/sitemap.xml\n" if approved else "# Demo pages carry noindex.\n"))
    sitemap=out/"sitemap.xml"
    if approved:
        sitemap.write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join("<url><loc>"+html.escape(public+"/"+(route+"/" if route else ""))+"</loc></url>" for route in ROUTES if route!="custom")+"</urlset>")
    elif sitemap.exists():sitemap.unlink()
    (out/".nojekyll").touch()
if __name__=="__main__":main()
