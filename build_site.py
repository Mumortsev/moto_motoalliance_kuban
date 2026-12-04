"""Generate isolated public build; keep unapproved demos out of search."""
import argparse, html, json, os, re, shutil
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
    source=(ROOT/"index.html").read_text()
    script=out/"assets/site.js"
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
    (out/"assets/config.js").write_text("window.MOTO_CONFIG=Object.freeze("+json.dumps({"contentApproved":approved,"aiMode":mode})+");\n")
    for route,(view,title,desc) in ROUTES.items():
        dest=out/route;dest.mkdir(exist_ok=True)
        page=source.replace('<html lang="ru">','<html lang="ru" data-route="'+view+'">',1)
        page=re.sub(r"<title>.*?</title>","<title>"+html.escape(title)+"</title>",page,count=1)
        page=re.sub(r'(<meta name="description" content=")[^"]*',lambda m:m[1]+html.escape(desc,quote=True),page,count=1)
        page=re.sub(r'(<meta property="og:title" content=")[^"]*',lambda m:m[1]+html.escape(title,quote=True),page,count=1)
        page=re.sub(r'(<meta property="og:description" content=")[^"]*',lambda m:m[1]+html.escape(desc,quote=True),page,count=1)
        url=public+"/"+(route+"/" if route else "")
        head=('<base href="../">' if route else '')+ ('<meta name="robots" content="noindex,nofollow">' if not approved else '<link rel="canonical" href="'+html.escape(url,quote=True)+'"><meta property="og:url" content="'+html.escape(url,quote=True)+'">')
        page=page.replace("</head>",head+"\n</head>",1)
        (dest/"index.html").write_text(page)
    (out/"robots.txt").write_text("User-agent: *\nAllow: /\n"+("Sitemap: "+public+"/sitemap.xml\n" if approved else "# Demo pages carry noindex.\n"))
    sitemap=out/"sitemap.xml"
    if approved:
        sitemap.write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join("<url><loc>"+html.escape(public+"/"+(route+"/" if route else ""))+"</loc></url>" for route in ROUTES)+"</urlset>")
    elif sitemap.exists():sitemap.unlink()
    (out/".nojekyll").touch()
if __name__=="__main__":main()
