"""桌面应用入口，启动仅监听本机回环地址的阅读服务。

main 选择端口并打开浏览器，Handler.dispatch 分发页面、查词和项目请求。
测试时指定 GUANG_HOME 可隔离收藏、笔记和足迹，--headless 可只启动服务。
"""
from __future__ import annotations
import argparse, hashlib, json, mimetypes, os, re, subprocess, sys, tempfile, threading, time, webbrowser
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlsplit, parse_qs, unquote
import requests
import sqlite3
import socket
import platform
from releases import latest
from pictures import picture, SITES
from source import BASE, SEED, read, feed, image_type, valid, LANGS, PERIOD, manual_search
from avatars import AvatarStore
from readmes import get_preview
import languages

HOME = Path(os.getenv('GUANG_HOME') or Path(os.environ.get('LOCALAPPDATA',Path.home()))/'GuangGuangGitHub')
WEB=BASE/'web'
KEYS=(*PERIOD,'zh','fresh')
blurbs=read(SEED/'blurbs.json',{})
collection=read(SEED/'collection.json',[])
state_lock=threading.Lock()
dictionary_lock=threading.Lock()
dictionary_db=None

def lookup_words(keys):
    """Fetch the requested entries and their lemmas in one local request."""
    global dictionary_db
    if not isinstance(keys,list) or not 1<=len(keys)<=8 or not all(isinstance(k,str) and 0<len(k)<=120 for k in keys):
        raise ValueError('words')
    result={}
    with dictionary_lock:
        if dictionary_db is None:
            uri=(SEED/'words.db').resolve().as_uri()+'?mode=ro&immutable=1'
            dictionary_db=sqlite3.connect(uri,uri=True,check_same_thread=False)
        for key in dict.fromkeys(keys):
            row=dictionary_db.execute('SELECT entry FROM lex WHERE word=?',(key,)).fetchone()
            result[key]=json.loads(row[0]) if row else None
        for entry in list(result.values()):
            if entry and len(entry)>2 and entry[2] and entry[2] not in result:
                row=dictionary_db.execute('SELECT entry FROM lex WHERE word=?',(entry[2],)).fetchone()
                result[entry[2]]=json.loads(row[0]) if row else None
    return result
def write(f,data):
    f.parent.mkdir(parents=True,exist_ok=True)
    tmp=None
    try:
        with tempfile.NamedTemporaryFile(mode='wb',dir=f.parent,delete=False) as h:
            tmp=Path(h.name)
            h.write(data if isinstance(data,bytes) else json.dumps(data,ensure_ascii=False,separators=(',',':')).encode())
        os.replace(tmp,f)
    finally:
        if tmp:tmp.unlink(missing_ok=True)

def combined(relative):
    x=read(HOME/relative)
    y=read(SEED/relative)
    if not y or (x and x.get('at',0)>y.get('at',0)):return x
    return y

def trim(folder,limit):
    try:
        files=list((HOME/folder).glob('*'))
        if len(files)>limit+20:
            for f in sorted(files,key=lambda v:v.stat().st_mtime)[:-limit]:
                if f.is_file():f.unlink(missing_ok=True)
    except OSError: pass

avatars=AvatarStore(HOME/'icons', SEED/'icons', write, lambda: trim('icons',800))

def state():
    return read(HOME/'library.json') or read(HOME/'previous.json') or dict(saved=[],history=[],prefs={})

def action(body):
    with state_lock:
        # Read the previous snapshot once. Reuse its bytes for the backup.
        original=None
        try:
            raw=(HOME/'library.json').read_bytes()
            s=json.loads(raw)
            if not isinstance(s,dict) or not s:raise ValueError('invalid library')
            original=raw
        except (OSError,ValueError):
            s=read(HOME/'previous.json') or dict(saved=[],history=[],prefs={})
        cmd=body['op']
        t=int(time.time()*1000)
        def change(key,r,remove=False,batch=None):
            ident=r['id']
            if not valid(ident):raise ValueError('id')
            if batch is None:others=[x for x in s[key] if x['id'].lower()!=ident.lower()]
            if remove: s[key]=others
            else:
                clean={}
                for k in ('id','desc','raw','lang','color','group','title','site','tip','created','license','pushed','translation','translationRevision','note'):
                    if isinstance(r.get(k),str):clean[k]=r[k][:2000]
                for k in ('stars','forks','at'):
                    if type(r.get(k))==int:clean[k]=r[k]
                if isinstance(r.get('topics'),list):
                    clean['topics']=[a[:100] for a in r['topics'][:15] if isinstance(a,str)]
                clean['time']=t
                if batch is not None:
                    batch.setdefault(ident.lower(),clean)
                    return
                s[key]=[clean]+others
                if key=='history':s[key]=s[key][:250]
        if cmd=='views':
            rows=body.get('rows')
            if not isinstance(rows,list) or not 1<=len(rows)<=64:raise ValueError('count')
            recent={}
            for row in reversed(rows):change('history',row,batch=recent)
            s['history']=(list(recent.values())+[r for r in s['history'] if r['id'].lower() not in recent])[:250]
        elif cmd=='view':change('history',body['row'])
        elif cmd=='save':change('saved',body['row'])
        elif cmd=='unsave':change('saved',body['row'],True)
        elif cmd=='forget':change('history',body['row'],True)
        elif cmd=='clear':s['history']=[]
        elif cmd=='note':
            for obj in s['saved']:
                if obj['id'].lower()==body['id'].lower():obj['note']=str(body['text'])[:1200]
        elif cmd=='merge':
            existing={r['id'].lower() for r in s['saved']}
            for item in reversed(body['rows'][:2000]):
                if isinstance(item,dict) and valid(item.get('id')) and item['id'].lower() not in existing:
                    change('saved',item)
                    existing.add(item['id'].lower())
        elif cmd=='prefs':
            for k,v in body['prefs'].items():
                if k in ('locale','lang','theme','mode','feed','english','motion','unread','keepHistory','period') and type(v) in (bool,str):
                    s['prefs'][k]=v if type(v)==bool else v[:30]
        else:raise ValueError('command')
        if original and cmd!='clear':write(HOME/'previous.json',original)
        write(HOME/'library.json',s)
        if cmd=='clear':write(HOME/'previous.json',s)
        if cmd=='views':return dict(at=t)
        return s

def cached_feed(key,lang='',force=False,query='',page=1,provider=None):
    if key=='search':
        if not query or len(query)>200 or page not in range(1,11): raise ValueError('search')
        # Search terms and results live in memory only.
        if provider is not None:return manual_search(query,page,blurbs,provider)
        return feed(key,lang,blurbs,query,page)
    if key not in KEYS or (lang and lang not in LANGS): raise ValueError('key')
    path='feeds/'+key+('-'+hashlib.sha256(lang.encode()).hexdigest()[:14] if lang else '')+'.json'
    cached=combined(path)
    if cached and not force and time.time()-cached['at']<3600 and time.localtime(cached['at'])[:3]==time.localtime()[:3]:
        return cached
    try:
        data=feed(key,lang,blurbs)
        write(HOME/path,data)
        return data
    except Exception:
        if cached:return {**cached,'offline':True}
        raise

def detail(name,with_guide=False,about=False):
    def store(path,data):
        write(HOME/path,data)
        trim('readme',350)
    return get_preview(name,combined,store,with_guide,about)

class Handler(BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    timeout=12
    def setup(self):
        super().setup()
        self.connection.setsockopt(socket.IPPROTO_TCP,socket.TCP_NODELAY,1)
    def log_message(self,*args):pass
    def send(self,data,status=200,kind='application/json; charset=utf-8',cache=False):
        if not isinstance(data,bytes):data=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
        if status>=400:self.close_connection=True
        self.send_response(status)
        if self.close_connection:self.send_header('Connection','close')
        self.send_header('Content-Type',kind)
        self.send_header('Content-Length',str(len(data)))
        self.send_header('Cache-Control','private, max-age=86400' if cache else 'no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Content-Security-Policy',"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
        self.end_headers()
        self.wfile.write(data)
    def dispatch(self,post=False):
        host=self.headers.get('Host')
        expected='127.0.0.1:'+str(self.server.server_port)
        if host!=expected or self.headers.get('Origin','http://'+expected)!='http://'+expected or self.headers.get('Sec-Fetch-Site')=='cross-site':
            return self.send({},403)
        u=urlsplit(self.path)
        p=u.path
        q={k:v[0] for k,v in parse_qs(u.query).items()}
        self.server.active=time.monotonic()
        if post:
            size=int(self.headers.get('Content-Length',0))
            if not 0<size<=8_000_000 or self.headers.get('Content-Type')!='application/json':return self.send({},400)
            body=json.loads(self.rfile.read(size))
            if p=='/api/library':return self.send(action(body))
            if p=='/api/lookup':return self.send(lookup_words(body['keys']))
            if p=='/api/translate':
                text=body['text']
                if not isinstance(text,str) or len(text)>1000:raise ValueError('size')
                literals=body.get('literals',[])
                if not isinstance(literals,list) or len(literals)>48 or not all(isinstance(t,str) and len(t)<=200 for t in literals):
                    raise ValueError('literals')
                result=languages.translate(HOME,text,literals,body.get('source','en'),body.get('target','zh'))
                return self.send(dict(text=result))
            if p=='/api/languages':
                languages.install(HOME,body['pair'])
                return self.send(languages.status(HOME))
            if p=='/api/search':
                provider=body.get('provider','') if body.get('manual') is True else None
                return self.send(cached_feed('search','',False,body['q'].strip(),int(body.get('page',1)),provider))
            return self.send({},404)
        if p=='/api/ping':return self.send(dict(name='GuangGuangGitHub',version=2,release='1.4.1'))
        if p=='/api/languages':return self.send(languages.status(HOME))
        if p=='/api/start':
            return self.send(dict(feeds={key:combined('feeds/'+key+'.json') for key in KEYS},
                collection=collection,library=state(),languages=list(LANGS),cachedAvatars=avatars.known(),
                packs=languages.status(HOME),system=platform.system().lower(),cpu=platform.machine().lower(),siteShots=SITES))
        if p=='/api/library':return self.send(state())
        if p=='/api/feed':
            return self.send(cached_feed(q['key'],q.get('lang',''),q.get('force')=='1'))
        if p=='/api/preview':return self.send(detail(q['id'],q.get('guide')=='1',q.get('about')=='1'))
        if p=='/api/releases':return self.send(latest(q['id']))
        if p=='/api/picture':
            data=picture(q['id'],int(q['slot']),q.get('site')=='1',combined,HOME,write)
            return self.send(data,kind=image_type(data),cache=True)
        if p.startswith('/avatar/'):
            owner=unquote(p[8:]).lower()
            if not valid(owner+'/x'):return self.send({},404)
            data=avatars.get(owner)
            if not data:return self.send({},503)
            return self.send(data,kind=image_type(data),cache=True)
        if p=='/':p='/index.html'
        if re.fullmatch(r'/[a-zA-Z0-9_.-]+',p) and (WEB/p[1:]).is_file():
            f=WEB/p[1:]
            kind={'.js':'text/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.gz':'application/gzip','.json':'application/json'}.get(f.suffix) or mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
            return self.send(f.read_bytes(),kind=kind,cache=f.suffix in ('.woff2','.png'))
        self.send({},404)
    def handle_api(self,post=False):
        try:self.dispatch(post)
        except (BrokenPipeError,ConnectionResetError,ConnectionAbortedError):pass
        except requests.HTTPError as err:
            self.send({'error':'limit' if err.response.status_code in (429,403) else 'network'},503)
        except requests.RequestException:self.send({'error':'network'},503)
        except (ValueError,KeyError,TypeError):self.send({'error':'invalid'},400)
        except Exception as exc:self.send({'error':type(exc).__name__},500)
    def do_GET(self):self.handle_api()
    def do_POST(self):self.handle_api(True)

def launch(origin):
    for env,rel in [('ProgramFiles(x86)','Microsoft/Edge/Application/msedge.exe'),('ProgramFiles','Google/Chrome/Application/chrome.exe'),('LOCALAPPDATA','Google/Chrome/Application/chrome.exe')]:
        exe=Path(os.getenv(env,'C:/'))/rel
        if exe.is_file():
            try:
                subprocess.Popen([str(exe),'--app='+origin+'/', '--window-size=1400,940','--no-first-run'])
                return
            except OSError:pass
    webbrowser.open(origin+'/')

def main():
    cli=argparse.ArgumentParser()
    cli.add_argument('--headless',action='store_true')
    cli.add_argument('--port',type=int,default=43728)
    cli.add_argument('--idle',type=int,default=300)
    args=cli.parse_args()
    HOME.mkdir(parents=True,exist_ok=True)
    ThreadingHTTPServer.allow_reuse_address=False
    ThreadingHTTPServer.request_queue_size=64
    for port in range(args.port,args.port+8):
        origin='http://127.0.0.1:'+str(port)
        try:
            server=ThreadingHTTPServer(('127.0.0.1',port),Handler)
            break
        except OSError:
            try:
                if requests.get(origin+'/api/ping',timeout=1).json()['name']=='GuangGuangGitHub':
                    if not args.headless:launch(origin)
                    return
            except Exception:pass
    else:
        raise RuntimeError('没有可用的本地端口')
    server.timeout=1
    server.active=time.monotonic()
    if sys.stdout:print(origin,flush=True)
    if not args.headless:launch(origin)
    with server:
        while time.monotonic()-server.active<args.idle:server.handle_request()

if __name__=='__main__':
    try:main()
    except Exception as e:
        if sys.stderr:raise
        import ctypes
        ctypes.windll.user32.MessageBoxW(0,'启动失败，请重新打开。\n'+str(e),'逛逛 GitHub',16)
