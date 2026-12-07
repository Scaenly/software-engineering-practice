#!/usr/bin/env python3
"""Source assertions, not browser, deployment or human translation review."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'

class Document(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.nodes = []
        self.stack = []
        self.feed(source)
    def handle_starttag(self, tag, attrs):
        node = {'tag': tag, 'attrs': dict(attrs), 'text': ''}
        self.nodes.append(node)
        if tag not in {'meta','link','img','input','br','hr','source','wbr'}:
            self.stack.append(node)
    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1, -1, -1):
            if self.stack[i]['tag'] == tag:
                del self.stack[i:]
                break
    def handle_data(self, data):
        for node in self.stack:
            node['text'] += data

html = (SITE/'index.html').read_text(encoding='utf-8')
doc = Document(html)
if '--fixture' in sys.argv:
    print(json.dumps(doc.nodes, ensure_ascii=False))
    raise SystemExit(0)

failed = 0
passed = 0

def check(label, assertion):
    global failed, passed
    try:
        assertion()
        passed += 1
        print(f'PASS S-{passed+failed:02}: {label}')
    except Exception as exc:
        failed += 1
        print(f'FAIL S-{passed+failed:02}: {label}: {exc}')

def require(condition, message):
    if not condition:
        raise AssertionError(message)

nodes = doc.nodes
ids = [n['attrs']['id'] for n in nodes if 'id' in n['attrs']]
anchors = [n['attrs']['href'] for n in nodes if n['tag']=='a']
dictionaries = {lang:json.loads((SITE/'lang'/f'{lang}.json').read_text()) for lang in ['kk','ru','en']}
en = dictionaries['en']

check('Unique element IDs', lambda:require(len(ids)==len(set(ids)), 'Duplicate IDs'))
check('All internal links resolve once', lambda:require(all(ids.count(h[1:])==1 for h in anchors if h.startswith('#')), 'Unresolved hash'))
check('Exactly the six designed sections', lambda:require({n['attrs'].get('id') for n in nodes if n['tag']=='section'}=={'home','education','projects','beyond','direction','contact'}, 'Section mismatch'))

def assets():
    resources=[]
    for n in nodes:
        attr='src' if n['tag'] in {'script','img'} else 'href' if n['tag']=='link' else None
        if attr and n['attrs'].get(attr):
            ref=n['attrs'][attr]
            require(not urlsplit(ref).scheme and not ref.startswith('//'), f'External runtime asset {ref}')
            require((SITE/urlsplit(ref).path).is_file(), f'Missing {ref}')
            resources.append(urlsplit(ref).path)
    return resources
check('HTML runtime assets exist locally', assets)
allowed={'https://github.com/Scaenly','https://t.me/scaenly','https://www.instagram.com/scaev.n/',
         'https://github.com/Scaenly/software-engineering-practice/tree/week-08/week-08/app',
         'https://github.com/Scaenly/software-engineering-practice/tree/sis-06/sis-06/code',
         'https://commons.wikimedia.org/wiki/File:The_frontview_of_BMW_M3_Competition_M_xDrive_(G80).jpg',
         'https://creativecommons.org/publicdomain/zero/1.0/'}
check('Exact external destinations only', lambda:require({h for h in anchors if not h.startswith('#')}==allowed, 'Unexpected or missing external link'))
check('All dictionaries have identical nonempty string keys', lambda:require(all(set(d)==set(en) and all(isinstance(v,str) and v.strip() for v in d.values()) for d in dictionaries.values()), 'Dictionary mismatch'))
check('Initial English text equals dictionary', lambda:require(all(n['text']==en[n['attrs']['data-i18n']] for n in nodes if 'data-i18n' in n['attrs']), 'Initial copy differs'))
check('Initial English metadata and aria labels match', lambda:require(all(n['text']==en['metaTitle'] for n in nodes if n['tag']=='title') and all(n['attrs']['content']==en['metaDescription'] for n in nodes if n['tag']=='meta' and n['attrs'].get('name')=='description') and all(n['attrs']['aria-label']==en[n['attrs']['data-i18n-aria']] for n in nodes if 'data-i18n-aria' in n['attrs']), 'Metadata differs'))
check('English language, UTF-8 and key biography in initial HTML', lambda:require(any(n['tag']=='html' and n['attrs'].get('lang')=='en' for n in nodes) and any(n['attrs'].get('charset')=='utf-8' for n in nodes) and all(t in html for t in ['Yerassyl Arystanbek','KBTU','Information Systems']), 'Initial content absent'))
check('Landmarks, one h1 and skip target', lambda:require(sum(n['tag']=='h1' for n in nodes)==1 and all(any(n['tag']==tag for n in nodes) for tag in ['header','nav','main','footer']) and '#main' in anchors, 'Structure missing'))
check('Labelled native language form and three options', lambda:require(any(n['tag']=='label' and n['attrs'].get('for')=='language' for n in nodes) and any(n['tag']=='form' and n['attrs'].get('id')=='language-form' for n in nodes) and {n['attrs'].get('value') for n in nodes if n['tag']=='option'}=={'kk','ru','en'}, 'Form mismatch'))
check('Meaningful photos have translated nonempty alt and intrinsic dimensions', lambda:require(all(n['attrs'].get('alt') and 'width' in n['attrs'] and 'height' in n['attrs'] and 'data-i18n-alt' in n['attrs'] for n in nodes if n['tag']=='img') and all(n['attrs']['alt']==en[n['attrs']['data-i18n-alt']] for n in nodes if n['tag']=='img'), 'Image accessibility attributes absent'))
check('Original SVG assets parse', lambda:[ET.parse(f) for f in (SITE/'assets').glob('*.svg')])
js=(SITE/'app.js').read_text()
css=(SITE/'styles.css').read_text()
check('No executable HTML sink, storage or tracking APIs', lambda:require(not re.search(r'innerHTML|outerHTML|document\.write|eval\s*\(|localStorage|sessionStorage|document\.cookie|sendBeacon',js), 'Risky API found'))

def privacy():
    for f in SITE.rglob('*'):
        if not f.is_file(): continue
        if f.suffix.lower() in {'.webp','.png','.jpg','.jpeg'}: continue
        text=f.read_text()
        require(not re.search(r'\b\d{10,}\b|-----BEGIN .*PRIVATE KEY-----|(?:AKIA|ghp_)[A-Za-z0-9]{16,}',text), f'Potential sensitive pattern in {f.name}')
    require(not any(f.name=='.env' or f.name=='node_modules' for f in SITE.rglob('*')), 'Forbidden file')
check('Heuristic sensitive-data/file scan (not a privacy guarantee)', privacy)
check('Three-language factual qualification phrases exist', lambda:require(all(all(word in dictionaries[lang][key] for word in words) for lang, key, words in [('en','smartText',['AI assistance','course prototype']),('en','stockText',['AI assistance','course prototype']),('ru','smartText',['учебный прототип','ИИ']),('ru','stockText',['учебный прототип','ИИ']),('kk','smartText',['ЖИ','оқу прототипі']),('kk','stockText',['ЖИ','оқу прототипі']),('en','footballText',['previously']),('ru','footballText',['Ранее']),('kk','footballText',['Бұрын']),('en','goalText',['Owning','2023 BMW M3','future personal goal']),('ru','goalText',['Владеть','BMW M3 2023','будущая личная цель']),('kk','goalText',['2023','BMW M3','ие болу','болашақтағы жеке мақсатым'])]), 'Qualification absent'))
check('Initial form is not busy; loading messages exist in all dictionaries', lambda:require(any(n['tag']=='form' and n['attrs'].get('id')=='language-form' and n['attrs'].get('aria-busy')=='false' for n in nodes) and all(isinstance(d.get('loading'),str) and d['loading'].strip() for d in dictionaries.values()), 'Busy/loading contract missing'))
check('HTML and CSS source avoid giant markup/rule lines', lambda:require(max(map(len,html.splitlines()))<600 and max(map(len,css.splitlines()))<200, 'Source formatting exceeded bounds'))
check('Focus and reduced-motion rules present (source-only)', lambda:require(':focus-visible' in css and '@media(prefers-reduced-motion:reduce)' in css, 'CSS rules missing'))
check('Below-fold photographs are lazy; portrait has high fetch priority', lambda:require(all(n['attrs'].get('loading')=='lazy' for n in nodes if n['tag']=='img' and 'portrait' not in n['attrs'].get('src','')) and any(n['tag']=='img' and n['attrs'].get('fetchpriority')=='high' for n in nodes), 'Photo loading strategy absent'))
check('All photo descriptions translated in every dictionary', lambda:require(all(all(d.get(n['attrs']['data-i18n-alt']) for d in dictionaries.values()) for n in nodes if n['tag']=='img'), 'Photo translation absent'))
resources=assets()+['index.html','lang/kk.json','lang/ru.json','lang/en.json']
size=sum((SITE/f).stat().st_size for f in set(resources))
check(f'Conservative local resource sum including all dictionaries: {size} bytes < 300000', lambda:require(size<300000,'Resource budget exceeded'))

def luminance(color):
    channels=[int(color[i:i+2],16)/255 for i in (0,2,4)]
    lin=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in channels]
    return sum(v*w for v,w in zip(lin,[.2126,.7152,.0722]))
for fg,bg in [('f0f3e9','101310'),('b4bfb0','101310'),('b4bfb0','191e19'),('d1f66a','101310'),('101310','d1f66a'),('3b4d21','d1f66a')]:
    a,b=sorted([luminance(fg),luminance(bg)])
    ratio=(b+.05)/(a+.05)
    check(f'Declared text contrast #{fg} / #{bg}: {ratio:.2f}:1', lambda ratio=ratio:require(ratio>=4.5,'Below normal-text AA threshold'))
print(f'\nSUMMARY: {passed} PASS, {failed} FAIL')
print('LIMITS: source assertions, selected declared contrast pairs and heuristic scans only; no rendered accessibility, geometry, public link availability, browser compatibility, deployment or human translation verdict.')
raise SystemExit(bool(failed))
