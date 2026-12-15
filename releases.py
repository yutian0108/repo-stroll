"""On-demand discovery of desktop artifacts in a repository's latest stable release."""
import json
import re
import threading
import time
from urllib.parse import quote, unquote, urlsplit

import requests
from bs4 import BeautifulSoup

from source import UA, valid
from network import session as reader_session

_SKIP = re.compile(r'(?:^|[._-])(?:src|source(?:code)?|sources|debug|symbols?|pdb|sha\d+|checksums?|'
                   r'update[r]?|uninstall|cli|sdk|server|library|plugins?|driver|bootstrap|'
                   r'test|android|ios|riscv\w*|ppc\w*|armv[567]\w*|armhf|arm32|arm(?!-64)|musl|mips\w*)'
                   r'(?:[._-]|$)',re.I)
_FORMATS = {
    '.exe':('windows','可执行文件'), '.msi':('windows','安装包'),
    '.msix':('windows','安装包'), '.msixbundle':('windows','安装包'),
    '.dmg':('mac','磁盘映像'), '.pkg':('mac','安装包'),
    '.appimage':('linux','便携版'), '.deb':('linux','Debian / Ubuntu'),
    '.rpm':('linux','Fedora / RHEL')
}
_CACHE={}
_LOCK=threading.Lock()
_RETRY=0


def artifact(repo, href, size=0):
    """Keep filenames and architecture visible. Never assume an unknown CPU is x64."""
    if not isinstance(href,str) or len(href)>1400 or '\\' in href:
        return
    try:
        u=urlsplit(href)
    except ValueError:
        return
    if u.scheme!='https' or u.netloc!='github.com' or u.query or u.fragment:
        return
    prefix='/'+repo+'/releases/download/'
    if not u.path.lower().startswith(prefix.lower()):
        return
    rest=u.path[len(prefix):].split('/')
    if len(rest)!=2 or any(not part or unquote(part) in ('.','..') for part in rest):
        return
    name=unquote(rest[-1])
    if not re.fullmatch(r'[\w .()+-]{1,220}',name) or _SKIP.search(name):
        return
    lower=name.lower()
    portable='portable' in lower or 'standalone' in lower
    ext='.'+lower.split('.')[-1]
    if ext=='.zip':
        if re.search(r'(?:^|[._ -])win(?:dows)?(?:32|64)?(?:[._ -]|$)',lower):
            os='windows'
        elif re.search(r'mac(?:os|osx)?|darwin',lower):
            os='mac'
        elif 'linux' in lower:
            os='linux'
        else:
            return
        kind='便携版' if portable else '压缩包'
    elif ext in _FORMATS:
        os,kind=_FORMATS[ext]
        if ext=='.exe':
            if portable:
                kind='便携版'
            elif 'setup' in lower or 'install' in lower:
                kind='安装包'
    else:
        return
    if re.search(r'universal|all.arch',lower):
        cpu='universal'
    elif re.search(r'arm-?64|aarch64|apple.silicon',lower):
        cpu='arm64'
    elif re.search(r'amd64|x86[_-]64|x64|win(?:dows)?64|linux64|intel64',lower):
        cpu='x64'
    elif re.search(r'i[3-6]86|x86|ia32|win(?:dows)?32',lower):
        cpu='x86'
    else:
        cpu='unknown'
    return dict(name=name,url=href,size=size,os=os,arch=cpu,kind=kind)


def _fetch(session,url,redirect=False):
    with session.get(url,timeout=(3.2,5),stream=True,allow_redirects=False) as res:
        if redirect and res.is_redirect:
            return res.headers['Location']
        res.raise_for_status()
        data=bytearray()
        for block in res.iter_content(32768):
            data.extend(block)
            if len(data)>4_000_000:
                raise ValueError('oversize release')
        return bytes(data)


def _html(session,repo):
    base='https://github.com/'+repo+'/releases/'
    page=_fetch(session,base+'latest',True)
    if isinstance(page,bytes):
        return dict(version='',files=[])
    if page.startswith('/'):
        page='https://github.com'+page
    if page.lower().rstrip('/')==base.lower().rstrip('/'):
        return dict(version='',files=[])
    prefix=base+'tag/'
    if not page.lower().startswith(prefix.lower()):
        raise ValueError('unexpected release location')
    tag=unquote(page[len(prefix):])
    if not tag or len(tag)>200 or any(x in ('','.','..') for x in tag.split('/')):
        raise ValueError('bad release tag')
    raw=_fetch(session,base+'expanded_assets/'+quote(tag,safe=''))
    doc=BeautifulSoup(raw,'html.parser')
    files=[]
    for a in doc.select('a[href*="/releases/download/"]'):
        path=a['href']
        item=artifact(repo,'https://github.com'+path if path.startswith('/') else path)
        if item:
            files.append(item)
    return dict(version=tag,files=files)


def fetch_latest(repo):
    global _RETRY
    with reader_session() as session:
        session.headers.update(UA)
        if time.monotonic()>=_RETRY:
            try:
                data=json.loads(_fetch(session,'https://api.github.com/repos/'+repo+'/releases/latest'))
                if data.get('draft') or data.get('prerelease'):
                    return dict(version='',files=[])
                files=[item for a in data['assets'] if (item:=artifact(repo,a.get('browser_download_url'),a.get('size',0)))]
                return dict(version=data['tag_name'],files=files)
            except requests.HTTPError as exc:
                if exc.response.status_code==404:
                    return dict(version='',files=[])
                if exc.response.status_code in (403,429):
                    _RETRY=time.monotonic()+300
            except (requests.RequestException,KeyError,ValueError):
                pass
        return _html(session,repo)


def latest(repo):
    if not valid(repo):
        raise ValueError('invalid repository')
    key=repo.lower()
    with _LOCK:
        cached=_CACHE.get(key)
        if cached and cached[0]>time.monotonic():
            return cached[1]
    try:
        result=fetch_latest(repo)
    except (ValueError,requests.RequestException):
        return dict(version='',files=[],offline=True)
    with _LOCK:
        if len(_CACHE)>=128:
            _CACHE.pop(next(iter(_CACHE)))
        _CACHE[key]=(time.monotonic()+1800,result)
    return result
