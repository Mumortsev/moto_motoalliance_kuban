# Quality-improvement branch
Baseline: main commit 5a1a043534d107b11470cf7761fbc9673ec2c04c. Main is not changed.
Run: pip install -r requirements-build.txt; python build_site.py; PORT=8080 python server.py.
Static preview: python -m http.server 8080 --directory _site; open /?demo=1.
Default is an unapproved, noindex demo. Real leads and online AI are disabled.
Production requires approved content, contact information, a privacy notice and verified consent wording, PUBLIC_URL/PUBLIC_ORIGIN, SMTP credentials and a successful end-to-end delivery test. Configure AI_MODE=online and AI_ENABLED=true only after owner approval, model verification and catalog integration. AI_MODE=off hides the feature. SMTP uses TLS; acceptance means SMTP accepted the message, not inbox receipt.
Reverse proxy must use HTTPS and enforce rate limits (in-process limits are basic, IP behind proxy may be shared). Set resource budgets and monitoring before production. No persistent CRM or inbox queue is included.
SEO routes are built with unique titles and descriptions; noindex until approved. Sitemap is emitted only for approved builds. Search ranking, structured data and actual business details need owner confirmation. Route pages currently share the SPA shell; server-rendered route-specific copy is a subsequent SEO improvement.
Images optimized in build if Pillow available, original assets remain. External Google Fonts/Leaflet/tiles need network. No production changes have been deployed.
Tests: node --check assets/site.js; python -m unittest discover -s tests -p 'test_*.py'; playwright install chromium; python tests/browser_check.py.

Content source: content/company.json (explicitly unapproved), generated into public content.js at build time. Core service IDs are persistent; preserve them when editing prices. Real links and direct paths are available for import, federation and cross-enduro; navigation uses browser history. The static demo uses noindex.

Further checks: catalog IDs and subclass are validated on the server; any submitted total is ignored and recomputed. Service category jumps highlight applicable demo rows without making an unsolicited selection. Approved SEO builds require verified company contact fields and data approval; emit LocalBusiness markup and canonical URLs. Duplicate /custom/ is canonicalized to root. No actual legal consent or mail delivery can be validated without owner input.

AI server availability now requires both approval and explicit online mode, plus API configuration. The map retains the latest selected track even if Leaflet loads later. Production CSP added; legacy inline handlers still require unsafe-inline. Windows launcher builds first. Local fonts and real-browser/satellite/SMTP testing remain pending; external dependencies are explicitly noted.

Four-direction persistent navigation: custom orange, cross cyan, import lime, federation gold. Original full SIL OFL fonts are vendored as TTF with licenses in assets; build produces WOFF2 without external font services. Existing sections and content are preserved. Tests cover theme transitions, direct reload, history, widths and font loading.
