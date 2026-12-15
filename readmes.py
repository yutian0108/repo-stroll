"""提取适合双语阅读的 README 文字节选。

fetch_preview 优先请求 Markdown，较慢或失败时再尝试仓库页面。
get_preview 在一天内复用缓存，过期后先返回旧内容并在后台更新。
同一仓库的并发请求共享读取任务。
"""
import re
import time
import threading
from concurrent.futures import ThreadPoolExecutor, Future, wait, FIRST_COMPLETED
import requests
import mistune
from mistune.plugins.table import table
from bs4 import BeautifulSoup
from source import UA, cleaned, valid, preview
from guide import extract
from network import ReaderAdapter

_adapter=ReaderAdapter(pool_connections=4,pool_maxsize=6)
_raw_pool=ThreadPoolExecutor(max_workers=4,thread_name_prefix='markdown')
_html_pool=ThreadPoolExecutor(max_workers=2,thread_name_prefix='page')
_refresh=ThreadPoolExecutor(max_workers=2,thread_name_prefix='refresh')
_lock=threading.Lock()
_active={}
_retry_after={}

def _download(address,limit,partial=False):
    session=requests.Session()
    session.mount('https://',_adapter)
    with session.get(address,headers=UA,stream=True,timeout=(3.5,5.0)) as r:
        r.raise_for_status()
        data=bytearray()
        for block in r.iter_content(16384):
            data.extend(block)
            if len(data)>limit:
                if not partial:raise ValueError('too large')
                # Avoid parsing a partially downloaded last paragraph.
                return bytes(data[:limit]).rsplit(b'\n\n',1)[0]
        return bytes(data)

def markdown_preview(payload,repo=None):
    text=payload.decode('utf-8-sig','replace')
    if not text.strip() or '\0' in text or re.match(r'(?i)\s*(?:<!doctype html|<html\b)',text):
        raise ValueError('not markdown')
    text=re.sub(r'\A---[ \t]*\r?\n.{0,3000}?\n---[ \t]*\r?\n','',text,flags=re.S)
    # Never inject repository HTML. Convert markup to a small list of plain strings.
    html=mistune.create_markdown(escape=False,plugins=[table])(text)
    doc=BeautifulSoup(html,'html.parser')
    guide=extract(doc,repo)
    for el in doc.select('script,style,table,nav,svg,pre,iframe,form,template,noscript'):
        el.decompose()
    rows=[]
    total=0
    for el in doc.select('h1,h2,h3,h4,p,li'):
        if el.find_parent(['li','table','pre']):continue
        if el.name=='li':
            for nested in el.select('ul,ol'):nested.decompose()
        line=cleaned(el.get_text(' ',strip=True))
        if len(line)<2 or line.count('|')>=4 or re.fullmatch(r'[\W_]+',line):continue
        if el.name=='p' and el.find('a') and (len(line)<20 or len(el.find_all('a'))>=4 and len(line)<160):continue
        row=['h' if el.name.startswith('h') else el.name,line]
        literal=[c.get_text(strip=True) for c in el.find_all('code')]
        literal=[t for t in literal if t and len(t)<=180 and t in line]
        if literal:row.append(literal)
        rows.append(row)
        total+=len(line)
        if total>=4000 or len(rows)>=26:break
    if not rows or not any(t[0]!='h' and len(t[1])>=14 for t in rows):
        raise ValueError('no readable text')
    return dict(blocks=rows,at=int(time.time()),via='markdown',guide=guide)

def _raw(repo):
    return markdown_preview(_download('https://raw.githubusercontent.com/'+repo+'/HEAD/README.md',98304,True),repo)

def _page(repo):
    result=preview(_download('https://github.com/'+repo,6_000_000),repo)
    if not result.get('blocks'):raise ValueError('missing preview')
    return dict(result,via='html')

def fetch_preview(name,hedge=1.25,about=False):
    if not valid(name):raise ValueError('invalid repository')
    # A pasted link without a catalog entry needs the author's About text.
    # In normal browsing the card already has it, so use lightweight Markdown.
    first,second=(_raw_pool,_raw),(_html_pool,_page)
    if about:first,second=second,first
    primary=first[0].submit(first[1],name)
    done,_=wait([primary],timeout=2.5 if about else hedge)
    if done and not primary.exception():return primary.result()
    fallback=second[0].submit(second[1],name)
    pending={primary,fallback}
    end=time.monotonic()+8
    last=None
    while pending:
        done,pending=wait(pending,timeout=max(0,end-time.monotonic()),return_when=FIRST_COMPLETED)
        if not done:break
        for f in done:
            try:data=f.result()
            except Exception as exc:
                last=exc
                continue
            for other in pending:other.cancel()
            return data
    for f in pending:f.cancel()
    raise requests.RequestException('README temporarily unavailable') from last

def get_preview(name,combined,store,with_guide=False,about=False):
    if not valid(name):raise ValueError('invalid repository')
    key=name.lower()
    path='readme/'+key.replace('/','--')+'.json'
    old=combined(path)
    if not old or not old.get('blocks'):old=None
    if old and 'guide' in old and time.time()-old.get('at',0)<86400:return old
    def refresh():
        try:
            current=fetch_preview(name,about=about)
            data={**(old or {}),**current}
            try:store(path,data)
            except OSError:pass
            return data
        except Exception:
            if old:
                with _lock:
                    _retry_after[key]=time.monotonic()+180
            raise
        finally:
            with _lock:_active.pop(key,None)
    # An expired local copy is usable immediately, even when offline. A foreground
    # miss runs in its HTTP worker so it never queues behind background refreshes.
    with _lock:
        if old and _retry_after.get(key,0)>time.monotonic():return old
        _retry_after.pop(key,None)
        job=_active.get(key)
        owner=job is None
        if owner:
            if old:
                job=_active[key]=_refresh.submit(refresh)
            else:
                job=_active[key]=Future()
    if old:
        if with_guide and 'guide' not in old:
            try:return job.result(timeout=12)
            except Exception:pass
        return old
    if owner:
        try:job.set_result(refresh())
        except Exception as exc:job.set_exception(exc)
    return job.result(timeout=14)
