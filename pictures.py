"""Serve bounded project pictures via the reader. The client only sends a repo and slot."""
import hashlib
import threading
import time
from urllib.parse import urljoin, urlsplit

import requests
from guide import image_url
from source import UA, image_type, valid
from network import session as reader_session

MAX_IMAGE=10*1024*1024
CACHE_BYTES=64*1024*1024
_slots=threading.BoundedSemaphore(3)
_lock=threading.Lock()
_destinations={
    'raw.githubusercontent.com','user-images.githubusercontent.com',
    'media.githubusercontent.com','private-user-images.githubusercontent.com',
    'github-production-user-asset-6210df.s3.amazonaws.com',
}
# Explicit, user-initiated site previews. Do not fetch arbitrary project homepages.
SITES={
    'localsend/localsend': [
        ('https://localsend.org/img/screenshot-pc.webp','电脑端'),
        ('https://localsend.org/img/screenshot-iphone.webp','手机端')],
    'photoprism/photoprism': [
        ('https://dl.photoprism.app/img/ui/2025/desktop-search.jpg','照片搜索'),
        ('https://dl.photoprism.app/img/ui/2025/iphone-crocus-540px.png','移动图库')],
    'toeverything/affine': [
        ('https://cdn.affine.pro/Github_hero_image2.png','工作空间')],
}


def _fetch(src):
    with reader_session() as session:
        for hop in range(3):
            with session.get(src,headers=UA,stream=True,allow_redirects=False,timeout=(5,12)) as r:
                if r.is_redirect:
                    src=urljoin(src,r.headers['Location'])
                    parts=urlsplit(src)
                    if parts.scheme!='https' or parts.netloc not in _destinations:
                        raise ValueError('image redirect')
                    continue
                r.raise_for_status()
                if int(r.headers.get('Content-Length',0))>MAX_IMAGE:
                    raise ValueError('image too large')
                data=bytearray()
                for block in r.iter_content(32768):
                    data.extend(block)
                    if len(data)>MAX_IMAGE:
                        raise ValueError('image too large')
                if not image_type(data):
                    raise ValueError('unsupported image')
                return bytes(data)
    raise ValueError('image redirect limit')


def _trim(folder):
    total=0
    for file in sorted(folder.glob('*.img'),key=lambda f:f.stat().st_mtime,reverse=True):
        total+=file.stat().st_size
        if total>CACHE_BYTES:
            file.unlink(missing_ok=True)


def picture(repo,slot,site,combined,home,write):
    if not valid(repo) or not 0<=slot<8:
        raise ValueError('invalid picture')
    key=repo.lower()
    if site:
        pics=SITES.get(key,[])
        if slot>=len(pics):
            raise ValueError('invalid website picture')
        src=pics[slot][0]
    else:
        data=combined('readme/'+key.replace('/','--')+'.json') or {}
        pics=data.get('guide',{}).get('shots',[])
        if slot>=len(pics):
            raise ValueError('missing picture')
        src=pics[slot]['src']
        if not src or image_url(repo,src)!=src:
            raise ValueError('unsupported host')
    path=home/'pictures'/(hashlib.sha256(src.encode()).hexdigest()+'.img')
    try:
        if time.time()-path.stat().st_mtime<86400:
            payload=path.read_bytes()
            if image_type(payload):
                return payload
    except OSError:
        pass
    with _slots:
        payload=_fetch(src)
    try:
        with _lock:
            write(path,payload)
            _trim(path.parent)
    except OSError:
        pass
    return payload
