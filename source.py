"""从 GitHub 获取公开仓库资料，整理成发现页和搜索结果使用的项目条目。

feed 从趋势页读取日榜、周榜、月榜和中文榜。近期新星与主动搜索使用
仓库搜索接口。排查列表缺项时，先根据来源检查 parse_trending 或 parse_search。
"""
from __future__ import annotations
from contextlib import nullcontext
from html import unescape
import datetime as dt
import json, re, threading, time, urllib.parse as url
from pathlib import Path
import requests
from bs4 import BeautifulSoup
from guide import extract
from network import session

BASE = Path(__file__).resolve().parent
SEED = BASE / 'seed'
UA = {'User-Agent':'GuangGuangGitHub/1.4.2 (+local project reader)', 'Accept-Language':'en-US,en;q=0.8'}
NAME = re.compile(r'[A-Za-z0-9][A-Za-z0-9-]{0,60}/[\w.-]{1,125}',re.ASCII)
LANGS = {'Python':'python','JavaScript':'javascript','TypeScript':'typescript','Go':'go','Rust':'rust','Java':'java','C++':'c++','C':'c','C#':'c%23','Swift':'swift','Kotlin':'kotlin','Dart':'dart','Vue':'vue','HTML':'html','Ruby':'ruby','PHP':'php','Lua':'lua','Shell':'shell','Jupyter Notebook':'jupyter-notebook'}
PERIOD = ('daily','weekly','monthly')
# Exclude common spam, adult feeds and offensive tooling from the public recommendations.
SKIP = re.compile(r'\b(?:nsfw|hentai|uncensored|porn|cracked|keygen|pentest|red[- ]team|bug[- ]?hunt(?:er|ing)|zword|penetration testing|malware|cheats?|ehviewer|security-audit-skill)\b|成人内容|凭据提取|破解软件|<img\b',re.I)
def read(path, default=None):
    try: return json.loads(path.read_bytes())
    except (ValueError,OSError): return default

def cleaned(s):
    return ' '.join((s or '').split())[:900]

def valid(name):
    return isinstance(name,str) and NAME.fullmatch(name) and name.split('/')[1] not in ('.','..')

def get(url_, params=None, limit=4_000_000, *, client=None, timeout=(5,10)):
    with (nullcontext(client) if client is not None else session()) as http, \
            http.get(url_,params=params,headers=UA,stream=True,timeout=timeout) as r:
        r.raise_for_status()
        chunks, size = [], 0
        for part in r.iter_content(65536):
            size+=len(part)
            if size>limit: raise ValueError('oversize')
            chunks.append(part)
        return b''.join(chunks)

def num(tag):
    match=re.search(r'[\d,]+(?:\.\d+)?[kKmM]?',tag.get_text(' ',strip=True)) if tag else None
    if not match: return None
    t=match[0].lower().replace(',','')
    return round(float(t.rstrip('km'))*({'k':1000,'m':1000000}.get(t[-1],1)))

def translated(row,blurbs):
    raw=row['raw']
    summary=blurbs.get(row['id'].lower(),'')
    row['desc']=summary or raw
    return row

def parse_trending(data,blurbs):
    soup=BeautifulSoup(data.decode('utf-8','replace'),'html.parser')
    rows=[]
    for box in soup.select('article.Box-row'):
        a=box.select_one('h2 a[href]')
        if not a: continue
        name=a['href'].strip('/')
        p=box.select_one('p')
        raw=cleaned(p.get_text(' ',strip=True)) if p else ''
        if not valid(name) or SKIP.search(name+' '+raw): continue
        lang=box.select_one('[itemprop="programmingLanguage"]')
        color=box.select_one('.repo-language-color')
        m=re.search(r'#[0-9a-f]{6}',color.get('style',''),re.I) if color else None
        rows.append(translated(dict(id=name,raw=raw,lang=lang.get_text(strip=True) if lang else '',
            color=m[0] if m else '',stars=num(box.select_one('a[href$="/stargazers"]')),
            forks=num(box.select_one('a[href$="/forks"]')),gain=num(box.select_one('span.float-sm-right'))),blurbs))
    if not rows and not soup.select_one('article.Box-row') and 'trending' not in soup.get_text().lower():
        raise ValueError('unavailable')
    return rows

def parse_search(data,blurbs,discovery=False):
    results=data if isinstance(data,dict) else json.loads(data)
    rows=[]
    for x in results['items']:
        name=x['full_name']
        raw=cleaned(x['description'])
        if not valid(name) or SKIP.search(name+' '+raw): continue
        if discovery and (not x['language'] or x['size']<40 or not raw or x['forks_count']<4 or re.search('has moved back|fortnite companion',raw,re.I)): continue
        rows.append(translated(dict(id=name,raw=raw,lang=x['language'] or '',stars=x['stargazers_count'],
            forks=x['forks_count'],topics=x.get('topics',[])[:14],site=x.get('homepage') or '',
            created=x['created_at'][:10],pushed=x['pushed_at'][:10],license=(x.get('license') or {}).get('spdx_id') or ''),blurbs))
    return rows

def parse_search_page(data,blurbs,page):
    """Extract only public repository fields. Never embed the remote HTML."""
    doc=BeautifulSoup(data.decode('utf-8','replace'),'html.parser')
    for node in doc.select('script[data-target="react-app.embeddedData"]'):
        payload=json.loads(node.get_text()).get('payload') or {}
        route=payload.get('blackbirdSearchRoute',payload)
        if not isinstance(route,dict) or not isinstance(route.get('results'),list):continue
        if route.get('errors') or route.get('type') not in ('repositories','Repositories'):continue
        if int(route.get('page',page))!=page:continue
        items=[]
        for x in route['results']:
            repo=(x.get('repo') or {}).get('repository') or {}
            if not x.get('public') or not repo.get('owner_login') or not repo.get('name'):continue
            name=repo['owner_login']+'/'+repo['name']
            raw=cleaned(unescape(re.sub(r'</?em>', '', x.get('hl_trunc_description') or '')))
            if not valid(name) or SKIP.search(name+' '+raw):continue
            items.append(translated(dict(id=name,raw=raw,lang=x.get('language') or '',
                stars=x.get('followers'),topics=(x.get('topics') or [])[:14],archived=bool(x.get('archived'))),blurbs))
        if route['results'] and not items:raise ValueError('unavailable')
        return items,page<int(route.get('page_count') or 0)
    raise ValueError('unavailable')

def manual_search(query,page,blurbs,provider=''):
    """Keep paging on the same provider since their page sizes differ."""
    if provider not in ('','api','web'):raise ValueError('provider')
    params={'q':query,'type':'repositories','p':page}
    link='https://github.com/search?'+url.urlencode(params)
    if provider!='web':
        try:
            data=get('https://api.github.com/search/repositories',
                     {'q':query,'per_page':30,'page':page},timeout=(3.5,6))
            results=json.loads(data)
            items=parse_search(results,blurbs)
            return dict(items=items,at=int(time.time()),link=link,provider='api',more=len(results['items'])==30)
        except requests.HTTPError as exc:
            if exc.response is None or exc.response.status_code<500 or provider or page>1:raise
        except (requests.RequestException,ValueError,KeyError):
            if provider or page>1:raise
    html=get('https://github.com/search',params,timeout=(3.5,6))
    items,more=parse_search_page(html,blurbs,page)
    return dict(items=items,at=int(time.time()),link=link,provider='web',more=more)

def trending_url(key,lang):
    if key not in (*PERIOD,'zh'): raise ValueError('key')
    suffix='/' + LANGS[lang] if lang else ''
    q='spoken_language_code=zh&since=weekly' if key=='zh' else 'since='+key
    return 'https://github.com/trending'+suffix+'?'+q

def feed(key,lang,blurbs,query='',page=1):
    if lang and lang not in LANGS: raise ValueError('language')
    if key in (*PERIOD,'zh'):
        link=trending_url(key,lang)
        rows=parse_trending(get(link),blurbs)
        if not rows and not lang: raise ValueError('structure')
    else:
        if key=='fresh':
            after=(dt.date.today()-dt.timedelta(days=7)).isoformat()
            q='archived:false fork:false stars:>20 created:>'+after
        elif key=='search' and query:
            q=query
        else: raise ValueError('query')
        if lang: q+=' language:"'+lang+'"'
        params={'q':q,'per_page':50 if key=='fresh' else 30,'page':page}
        if key=='fresh': params.update(sort='stars',order='desc')
        link='https://github.com/search?'+url.urlencode({'q':q,'type':'repositories'})
        data=get('https://api.github.com/search/repositories',params)
        rows=parse_search(data,blurbs,key=='fresh')
    return dict(items=rows,at=int(time.time()),link=link)

def preview(data,repo=None):
    s=data.decode('utf-8','replace')
    match=re.search(r'<script [^>]*data-target="react-app.embeddedData"[^>]*>(.*?)</script>',s,re.S)
    about={}
    if match:
        try: about=json.loads(match[1])['payload'].get('sidebarAbout') or {}
        except (ValueError,KeyError,TypeError): pass
    soup=BeautifulSoup(s,'html.parser')
    doc=soup.select_one('article.markdown-body')
    guide=extract(doc,repo)
    blocks=[]
    total=0
    if doc:
        for el in doc.select('svg, script, style, .anchor, .notranslate pre, code > svg, table, nav, .sr-only'): el.decompose()
        for el in doc.select('h1,h2,h3,h4,p,li'):
            if el.find_parent('li') or el.find_parent('table'): continue
            text=cleaned(el.get_text(' ',strip=True))
            if not text or len(text)<2 or (text.count('|')>=4 and len(el.select('a'))>=4 and not el.find('code')) or (el.name=='p' and len(text)<20 and el.select_one('a')): continue
            if re.fullmatch(r'[\s\-|·•:]+',text): continue
            row=['h' if el.name.startswith('h') else el.name,text]
            inline=[cleaned(code.get_text(strip=True)) for code in el.select('code')]
            literals=[s for s in inline if s and len(s)<=200 and s in text][:48]
            if literals:row.append(literals)
            blocks.append(row)
            total+=len(text)
            if total>4000 or len(blocks)>=26: break
    if not about and not blocks: raise ValueError('no preview')
    return dict(blocks=blocks,at=int(time.time()),guide=guide,raw=cleaned(about.get('description')),
        site=about.get('website') or '',topics=[v['name'] for v in about.get('topics',[])][:15],
        license=((about.get('repo') or {}).get('license') or {}).get('spdxId') or '',
        stars=about.get('stargazerCount'),forks=about.get('forksCount'))

_avatar_http = threading.local()

def avatar(owner):
    """One connection pool per avatar worker, shared across successive owners."""
    if not valid(owner+'/x'): raise ValueError('owner')
    if not hasattr(_avatar_http, 'session'):
        _avatar_http.session = session()
    def fetch(address):
        data = get(address, limit=500_000, client=_avatar_http.session, timeout=(2.5, 3))
        if not image_type(data): raise ValueError('format')
        return data
    try:
        return fetch('https://avatars.githubusercontent.com/'+owner+'?s=96')
    except (requests.RequestException, ValueError):
        return fetch('https://github.com/'+owner+'.png?size=96')

def image_type(data):
    if data.startswith(b'\x89PNG'): return 'image/png'
    if data.startswith(b'\xff\xd8'): return 'image/jpeg'
    if data.startswith(b'GIF8'): return 'image/gif'
    if data.startswith(b'RIFF') and data[8:12]==b'WEBP':return 'image/webp'
    if data[4:12] in (b'ftypavif',b'ftypavis'):return 'image/avif'
