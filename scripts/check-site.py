"""Crawl the built marketing site without submitting a real quote."""
import concurrent.futures
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

base = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else 'http://localhost:5181'
production = 'https://www.apexwindowcleaningatx.com'

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.h1 = 0
        self.title = ''
        self.in_title = False
        self.meta = {}
        self.canonical = ''
        self.links = []
        self.assets = set()
        self.ids = set()
        self.no_alt = 0
        self.details = 0
        self.faq_answers = 0
        self.schemas = []
        self.in_schema = False
        self.schema_text = ''
        self.selected_service = None
        self.option = False
        self.option_text = ''
        self.city = None
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'): self.ids.add(a['id'])
        if tag == 'h1': self.h1 += 1
        if tag == 'title': self.in_title = True
        if tag == 'meta': self.meta[a.get('name', a.get('property', ''))] = a.get('content', '')
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical = a.get('href', '')
        if tag == 'link' and a.get('rel') == 'stylesheet': self.assets.add(a['href'])
        if tag == 'a': self.links.append(a.get('href', ''))
        if tag == 'img' and not a.get('alt'): self.no_alt += 1
        if tag in ('img', 'script') and a.get('src'): self.assets.add(a['src'])
        if tag in ('source', 'img'):
            for item in a.get('srcset', '').split(','):
                if item.strip(): self.assets.add(item.strip().split()[0])
        if tag == 'details': self.details += 1
        if 'faq-answer' in a.get('class', '').split(): self.faq_answers += 1
        if tag == 'script' and a.get('type') == 'application/ld+json': self.in_schema = True; self.schema_text = ''
        if tag == 'option' and 'selected' in a: self.option = True; self.option_text = ''
        if tag == 'input' and a.get('name') == 'city': self.city = a.get('value', '')
    def handle_data(self, text):
        if self.in_title: self.title += text
        if self.in_schema: self.schema_text += text
        if self.option: self.option_text += text
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'script' and self.in_schema:
            self.schemas.append(json.loads(self.schema_text)); self.in_schema = False
        if tag == 'option' and self.option:
            if self.option_text in ['Window cleaning','Pressure washing','Solar panel cleaning','Multiple services']: self.selected_service = self.option_text
            self.option = False

def get(path):
    try:
        with urllib.request.urlopen(base + path, timeout=30) as r: return r.status, r.read().decode(), dict(r.headers)
    except urllib.error.HTTPError as e: return e.code, e.read().decode(), dict(e.headers)

sitemap = ET.fromstring(get('/sitemap.xml')[1])
paths = [urllib.parse.urlsplit(node.text).path for node in sitemap.iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
errors = []
results = []
pages = {}
assets = set()
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    for path, result in zip(paths, pool.map(get, paths)):
        status, html, headers = result
        page = Page(html); pages[path] = page
        checks = {'status':status == 200,'h1':page.h1 == 1,'description':bool(page.meta.get('description')),'canonical':page.canonical.rstrip('/') == (production + path).rstrip('/'),'alt':page.no_alt == 0,'faq_html':page.details == page.faq_answers,'business_schema':len([s for s in page.schemas if s.get('@id') == production+'/#business']) == 1}
        if path.startswith('/blog/'):
            checks['article_schema'] = any(s.get('@type') == 'BlogPosting' and s.get('dateModified') == '2026-12-06' for s in page.schemas)
        if path.startswith('/services/'):
            checks['service_schema'] = any(s.get('@type') == 'Service' for s in page.schemas)
            checks['service_default'] = page.selected_service == {'window-cleaning':'Window cleaning','pressure-washing':'Pressure washing','solar-panel-cleaning':'Solar panel cleaning'}[path.rsplit('/',1)[-1]]
        if path in ('/','/services/window-cleaning','/contact','/blog/window-cleaning-cost'):
            checks['onsite_pricing'] = '200' in html and '250' in html and 'on-site' in html
        checks['no_old_promise'] = 'same-day' not in html.lower()
        for key, ok in checks.items():
            if not ok: errors.append(f'{path}: {key}')
        results.append({'path':path,'checks':checks,'title':page.title,'description':page.meta.get('description'),'robots':page.meta.get('robots'),'details':page.details})
        assets.update(page.assets)
for field in ('title','description'):
    values = [row[field] for row in results]
    if len(set(values)) != len(values): errors.append('Duplicate ' + field)
for path, page in pages.items():
    for href in page.links:
        url = urllib.parse.urlsplit(urllib.parse.urljoin(production+path, href))
        if url.netloc != urllib.parse.urlsplit(production).netloc: continue
        if url.path not in pages: errors.append(f'{path}: internal link missing {href}')
        elif url.fragment and url.fragment not in pages[url.path].ids: errors.append(f'{path}: missing anchor {href}')
asset_paths = sorted({urllib.parse.urlsplit(a).path for a in assets if a.startswith('/')})
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
    # Read binary assets separately; only status is needed.
    def asset_status(path):
        try:
            with urllib.request.urlopen(base+path, timeout=30) as r: return r.status
        except urllib.error.HTTPError as e: return e.code
    for path, status in zip(asset_paths, pool.map(asset_status, asset_paths)):
        if status != 200: errors.append(f'Asset {path}: {status}')
if get('/not-a-real-page-apex-seo-check')[0] != 404: errors.append('Unknown path is not 404')
request = urllib.request.Request(base+'/api/quote', data=b'{}', headers={'Content-Type':'application/json','Origin':base}, method='POST')
try:
    urllib.request.urlopen(request); errors.append('Empty quote was accepted')
except urllib.error.HTTPError as e:
    if e.code != 422: errors.append(f'Empty quote status {e.code}')
report = {'base':base,'pageCount':len(results),'assetCount':len(asset_paths),'errors':errors,'pages':results}
Path('audit/seo-2026-12/crawl.json').write_text(json.dumps(report,indent=2))
print(json.dumps({key:report[key] for key in ('base','pageCount','assetCount','errors')},indent=2))
sys.exit(bool(errors))
