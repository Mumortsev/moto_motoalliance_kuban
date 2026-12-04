#!/usr/bin/env python3
"""Same-origin HTTP adapter. Public files are restricted to the generated site."""
import collections, hashlib, json, os, re, smtplib, ssl, threading, time, urllib.error, urllib.request, uuid
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from mimetypes import guess_type

ROOT = Path(os.getenv("SITE_DIR", str(Path(__file__).parent / "_site"))).resolve()
MAX_BODY = 8192
LOCK = threading.Lock()
RATE = collections.OrderedDict()
CACHE = collections.OrderedDict()
AI_LIMIT = 4
LEAD_LIMIT = 4
TTL = 3600
MAX_CACHE = 128
MAX_RATE_KEYS = 4096
def flag(name):
    return os.getenv(name, "").lower() in ("1","true","yes")
def ai_ready():
    try: approved=catalog().get("approved") is True
    except Exception: approved=False
    key=os.getenv("DEEPINFRA_API_KEY","").strip()
    return os.getenv("AI_MODE","demo")=="online" and flag("AI_ENABLED") and flag("CONTENT_APPROVED") and approved and bool(os.getenv("PUBLIC_ORIGIN")) and bool(key) and key!="your_deepinfra_api_key_here"
def catalog():
    return json.loads((Path(__file__).parent/"content/company.json").read_text())
def leads_ready():
    try: approved=catalog().get("approved") is True
    except Exception: approved=False
    return flag("LEADS_ENABLED") and all(os.getenv(k) for k in ("SMTP_HOST","SMTP_USER","SMTP_PASSWORD","LEAD_EMAIL","PUBLIC_ORIGIN")) and flag("CONTENT_APPROVED") and approved
def rate_allowed(ip, endpoint, limit):
    now=time.monotonic()
    key=(ip,endpoint)
    with LOCK:
        times=RATE.pop(key,[])
        times=[t for t in times if now-t<60]
        allowed=len(times)<limit
        if allowed: times.append(now)
        RATE[key]=times
        while len(RATE)>MAX_RATE_KEYS: RATE.popitem(last=False)
        return allowed
def valid_phone(v):
    return isinstance(v,str) and len(v)<=30 and bool(re.fullmatch(r"\+?[\d\s().-]+",v)) and 10<=len(re.sub(r"\D","",v))<=15
def text_field(data,key,maxlen,required=False):
    v=data.get(key,"")
    if not isinstance(v,str) or len(v)>maxlen or (required and not v.strip()):
        raise ValueError(key)
    return v.strip()
def validate_lead(d):
    if not isinstance(d,dict) or d.get("consent") is not True: raise ValueError("consent")
    kind=d.get("kind")
    if kind not in ("service","import"): raise ValueError("kind")
    contact=text_field(d,"contact",30,True)
    if not valid_phone(contact): raise ValueError("contact")
    model=text_field(d,"model",120,kind=="service")
    details=text_field(d,"details",2000)
    if kind=="import":
        if not (model or details): raise ValueError("details")
        return {"kind":kind,"contact":contact,"model":model,"details":details}
    div=d.get("division")
    if div not in ("custom","cross"): raise ValueError("division")
    ids=d.get("service_ids")
    if not isinstance(ids,list) or not 1<=len(ids)<=40 or any(not isinstance(i,str) or len(i)>80 for i in ids) or len(set(ids))!=len(ids): raise ValueError("services")
    division=catalog()["divisions"][div]
    service_by_id={v["id"]:v for v in division["calcServices"]}
    if any(i not in service_by_id for i in ids):raise ValueError("services")
    subclass=text_field(d,"subclass",120,True)
    options={v["name"]:v["mult"] for v in division["subclasses"]}
    if subclass not in options:raise ValueError("subclass")
    services=[service_by_id[i] for i in ids]
    total=int(sum(v["price"] for v in services)*options[subclass]+0.5)
    return {"kind":kind,"contact":contact,"model":model,"division":div,"subclass":subclass,"service_ids":ids,"services":[v["name"] for v in services],"estimated_total":total,"details":details}
def deliver_lead(d,ref):
    msg=EmailMessage()
    msg["Subject"]="MotoAlliance request "+ref
    msg["From"]=os.getenv("SMTP_FROM",os.environ["SMTP_USER"])
    msg["To"]=os.environ["LEAD_EMAIL"]
    msg.set_content("Новая заявка "+ref+"\n"+json.dumps(d,ensure_ascii=False,indent=2))
    host=os.environ["SMTP_HOST"];port=int(os.getenv("SMTP_PORT","465"))
    context=ssl.create_default_context()
    if port==465:
        with smtplib.SMTP_SSL(host,port,timeout=10,context=context) as smtp:
            smtp.login(os.environ["SMTP_USER"],os.environ["SMTP_PASSWORD"])
            if smtp.send_message(msg):raise RuntimeError("recipient refused")
    else:
        with smtplib.SMTP(host,port,timeout=10) as smtp:
            smtp.ehlo();smtp.starttls(context=context);smtp.ehlo();smtp.login(os.environ["SMTP_USER"],os.environ["SMTP_PASSWORD"])
            if smtp.send_message(msg):raise RuntimeError("recipient refused")
def validate_ai(d):
    if not isinstance(d,dict): raise ValueError("body")
    q=text_field(d,"query",500,True)
    div=d.get("division");mode=d.get("mode")
    if div not in ("custom","cross") or mode not in ("defect","tuning","maintenance"): raise ValueError("mode")
    return q,div,mode
def diagnose(d):
    q,div,mode=validate_ai(d)
    model=os.getenv("DEEPINFRA_MODEL","deepseek-ai/DeepSeek-V4.1-Flash-1017")
    prompt=("Ты помощник по предварительной консультации мотоциклиста. "
            "Не утверждай, что провёл диагностику, не обещай безопасность движения, не выдумывай цены, сроки, услуги компании. "
            "При признаках опасной неисправности рекомендуй прекратить эксплуатацию и обратиться к механику. "
            "Верни JSON со строками code,riskClass,riskText,title,desc,service,advice. "
            "service должен быть 'Индивидуальный расчёт', пока каталог не согласован.")
    key=hashlib.sha256(json.dumps([model,prompt,div,mode,q],ensure_ascii=False).encode()).hexdigest()
    with LOCK:
        item=CACHE.pop(key,None)
        if item and time.monotonic()-item[0]<TTL:
            CACHE[key]=item
            return dict(item[1],cached=True)
    payload={"model":model,"messages":[{"role":"system","content":prompt},{"role":"user","content":json.dumps({"division":div,"mode":mode,"query":q},ensure_ascii=False)}],"temperature":0.2,"max_tokens":800,"response_format":{"type":"json_object"}}
    req=urllib.request.Request("https://api.deepinfra.com/v1/openai/chat/completions",data=json.dumps(payload).encode(),headers={"Authorization":"Bearer "+os.environ["DEEPINFRA_API_KEY"],"Content-Type":"application/json"})
    with urllib.request.urlopen(req,timeout=30) as resp:
        raw=json.loads(resp.read(65536))
    item=json.loads(raw["choices"][0]["message"]["content"])
    if not isinstance(item,dict): raise ValueError("response")
    clean={k:str(item.get(k,""))[:1500] for k in ("code","riskClass","riskText","title","desc","advice")}
    if not clean["desc"]: raise ValueError("response")
    clean["service"]="Индивидуальный расчёт";clean["cached"]=False
    if clean["riskClass"] not in ("risk-green","risk-yellow","risk-red"): clean["riskClass"]="risk-yellow"
    with LOCK:
        CACHE[key]=(time.monotonic(),clean)
        while len(CACHE)>MAX_CACHE: CACHE.popitem(last=False)
    return clean
class Handler(BaseHTTPRequestHandler):
    protocol_version="HTTP/1.1"
    def setup(self):
        super().setup();self.connection.settimeout(20)
    def log_message(self,fmt,*args):
        # Do not log user-entered content or query strings.
        pass
    def headers_common(self,typ,length,cache="no-store"):
        self.send_header("Content-Type",typ);self.send_header("Content-Length",str(length))
        self.send_header("Cache-Control",cache);self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("Referrer-Policy","strict-origin-when-cross-origin");self.send_header("X-Frame-Options","DENY")
        self.send_header("Permissions-Policy","camera=(), microphone=(), geolocation=()")
        self.send_header("Content-Security-Policy","default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com; img-src 'self' data: https://server.arcgisonline.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; base-uri 'self'")
        self.end_headers()
    def json_response(self,status,data):
        body=json.dumps(data,ensure_ascii=False).encode()
        self.send_response(status);self.headers_common("application/json; charset=utf-8",len(body))
        if self.command!="HEAD": self.wfile.write(body)
    def do_HEAD(self): self.do_GET()
    def do_GET(self):
        path=urlsplit(self.path).path
        if path=="/api/status":
            return self.json_response(200,{"ai_enabled":ai_ready(),"leads_enabled":leads_ready()})
        # Only known routes and asset trees. Never serve repository or env files.
        routes={"/":"index.html","/index.html":"index.html","/custom/":"custom/index.html","/cross-enduro/":"cross-enduro/index.html","/import/":"import/index.html","/federation/":"federation/index.html","/robots.txt":"robots.txt","/sitemap.xml":"sitemap.xml"}
        if path in ("/custom","/cross-enduro","/import","/federation"):
            self.send_response(308);self.send_header("Location",path+"/");self.headers_common("text/plain",0);return
        if path in routes: rel=routes[path]
        elif re.fullmatch(r"/(?:assets|images)/[a-zA-Z0-9_.-]+\.(?:css|js|jpg|jpeg|png|webp|woff2|svg)",path): rel=path[1:]
        else: return self.json_response(404,{"error":"Not found"})
        p=(ROOT/rel).resolve()
        if not p.is_relative_to(ROOT) or not p.is_file():return self.json_response(404,{"error":"Not found"})
        body=p.read_bytes()
        self.send_response(200);self.headers_common((guess_type(p.name)[0] or "application/octet-stream")+("; charset=utf-8" if p.suffix in (".html",".js",".css",".txt",".xml") else ""),len(body),"public, max-age=3600" if rel.startswith(("assets/","images/")) else "no-cache")
        if self.command!="HEAD": self.wfile.write(body)
    def do_POST(self):
        # Close after POST, including early rejections, to avoid unread body reuse.
        self.close_connection=True
        if self.path not in ("/api/leads","/api/diagnose"):return self.json_response(404,{"error":"Not found"})
        origin=self.headers.get("Origin")
        if origin:
            allowed=os.getenv("PUBLIC_ORIGIN","").rstrip("/")
            if not allowed or origin!=allowed:return self.json_response(403,{"error":"Origin not allowed"})
        if self.headers.get("Content-Type","").split(";")[0]!="application/json":
            return self.json_response(415,{"error":"Expected JSON"})
        try: n=int(self.headers.get("Content-Length","0"))
        except ValueError: n=0
        if not 0<n<=MAX_BODY:
            self.close_connection=True;return self.json_response(413,{"error":"Invalid request size"})
        try: d=json.loads(self.rfile.read(n))
        except (ValueError,UnicodeError):return self.json_response(400,{"error":"Invalid JSON"})
        if not rate_allowed(self.client_address[0],self.path,AI_LIMIT if self.path.endswith("diagnose") else LEAD_LIMIT):return self.json_response(429,{"error":"Too many requests"})
        if self.path.endswith("leads"):
            try: lead=validate_lead(d)
            except ValueError:return self.json_response(400,{"error":"Invalid request"})
            if not leads_ready():return self.json_response(503,{"error":"Lead delivery disabled"})
            ref=uuid.uuid4().hex[:12]
            try: deliver_lead(lead,ref)
            except Exception:return self.json_response(502,{"error":"Delivery not confirmed"})
            return self.json_response(201,{"accepted":True,"id":ref})
        try: validate_ai(d)
        except ValueError:return self.json_response(400,{"error":"Invalid request"})
        if not ai_ready():return self.json_response(503,{"error":"AI disabled"})
        try: result=diagnose(d)
        except Exception:return self.json_response(502,{"error":"AI unavailable"})
        return self.json_response(200,result)
if __name__=="__main__":
    if not (ROOT/"index.html").is_file():raise SystemExit("Run python build_site.py first")
    ThreadingHTTPServer(("0.0.0.0",int(os.getenv("PORT","80"))),Handler).serve_forever()
