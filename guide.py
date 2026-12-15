"""Extract optional ways to try a project without loading any third-party pages."""
import re
from urllib.parse import urlsplit, urljoin, urlunsplit, unquote, quote

# Only GitHub-hosted images from a README may be displayed inline.
RAW = 'raw.githubusercontent.com'
ATTACHMENT = re.compile(r'^/user-attachments/assets/[\da-fA-F-]{36}$')
DECORATION = re.compile(
    r'badge|shield|sponsor|donat|patreon|opencollective|contributors?|'
    r'avatar|(?:^|[/ ._-])(?:icon|logo|flag|emoji|button|qr(?:code)?|star.history|'
    r'paypal|discord|wechat|twitter|linkedin|slack|telegram|youtube|chrome.store|'
    r'google.play|app.store|support|partner|license|build.status|status)(?:$|[/ ._-])|'
    r'赞助|捐赠|二维码|图标|徽标', re.I)
DEMO = re.compile(
    r'^(?:(?:open|launch|view|see|try|interactive|online|web|live|hosted|run|a|the|our)\s+)*'
    r'(?:demo|playground|sandbox|web app|online editor|live preview|try (?:it )?(?:now|online|in (?:your |the )?browser))'
    r'(?:\s+(?:online|now|here|app|site|in (?:your |the )?browser))?$|'
    r'^(?:在线|立即|网页|现场)(?:体验|试用|演示|使用|预览|运行)(?:地址|版)?$', re.I)


def public_url(value):
    """Only present conventional public HTTPS links for a user to open."""
    if not value or len(value)>1400 or re.search(r'[\s\\\x00-\x1f]', value):
        return ''
    try:
        parts=urlsplit(value)
        host=parts.hostname or ''
        if parts.scheme!='https' or parts.username is not None or parts.port not in (None,443):
            return ''
        if not re.fullmatch(r'(?:[a-z0-9-]+\.)+[a-z]{2,63}',host):
            return ''
        if host.endswith(('.local','.localhost','.internal','.invalid','.test','.example')) or re.search(
                r'(^|\.)example\.(com|net|org)$',host):
            return ''
        return value
    except ValueError:
        return ''


def image_url(repo, src):
    if not repo or not src or len(src)>1300 or '\\' in src or src.startswith(('#','data:','//')):
        return ''
    try:
        src=src.strip().replace(' ','%20')
        base='https://'+RAW+'/'+repo+'/HEAD/'
        u=urlsplit(urljoin(base,src))
        host=u.netloc.lower()
        path=u.path
        if u.scheme!='https':
            return ''
        if host=='github.com':
            if ATTACHMENT.fullmatch(path):
                return 'https://github.com'+path
            match=re.fullmatch(r'/([\w.-]+/[\w.-]+)/(?:blob|raw)/(.+)',path)
            if not match:
                return ''
            host=RAW
            path='/'+match[1]+'/'+match[2]
        if host not in (RAW,'user-images.githubusercontent.com','media.githubusercontent.com'):
            return ''
        if not re.search(r'\.(?:png|jpe?g|gif|webp|avif)$',path,re.I):
            return ''
        if host==RAW and len(path.strip('/').split('/'))<4:
            return ''
        return urlunsplit(('https',host,quote(unquote(path),safe='/-._~@+'),'', ''))
    except ValueError:
        return ''


def extract(doc, repo):
    """Read the original document before tables, code and images are stripped."""
    if not doc or not repo:
        return {}
    images={}
    for el in doc.find_all('img',limit=120):
        if el.find_parent(['code','pre','template','noscript']):
            continue
        link=image_url(repo,el.get('data-canonical-src') or el.get('src',''))
        alt=' '.join(el.get('alt','').split())[:100]
        label=unquote(link)+' '+alt
        if not link or link in images or DECORATION.search(label):
            continue
        if any(n.isdecimal() and int(n[:5])<limit for n,limit in
               ((el.get('width','').rstrip('px'),145),(el.get('height','').rstrip('px'),85))):
            continue
        score=3 if re.search(r'screen|preview|demo|example|compare|comparison|interface|截图|效果|演示|对比',label,re.I) else 0
        images[link]=(score,dict(src=link,alt=alt,gif=link.lower().endswith('.gif')))
    shots=[img for _,img in sorted(images.values(),key=lambda p:-p[0])[:8]]
    result={'shots':shots}
    for el in doc.select('a[href],video[src],video source[src]')[:400]:
        if el.find_parent(['code','pre','template']):
            continue
        ref=el.get('href') or el.get('src') or ''
        if re.fullmatch(r'[\w./ -]+\.(?:mp4|webm|mov)',ref,re.I) and not ref.startswith('/'):
            ref='https://github.com/'+repo+'/blob/HEAD/'+quote(ref)
        href=public_url(ref)
        if not href:
            continue
        u=urlsplit(href)
        host=u.hostname.removeprefix('www.')
        label=re.sub(r'^[^\w]+|[^\w]+$','',' '.join(el.get_text(' ',strip=True).split()))
        if not label and el.img:
            label=el.img.get('alt','').strip()
        video=(host=='youtube.com' and (u.path=='/watch' or u.path.startswith(('/embed/','/shorts/')))
               or host in ('youtu.be','asciinema.org','vimeo.com','b23.tv')
               or host=='bilibili.com' and u.path.startswith('/video/')
               or el.name in ('video','source') or u.path.lower().endswith(('.webm','.mp4','.mov'))
               or host=='github.com' and ATTACHMENT.fullmatch(u.path) and not el.img
               and re.search('video|movie|演示|视频',label,re.I))
        if video:
            result.setdefault('video',href)
        elif (DEMO.fullmatch(label) and host not in ('github.com',RAW,'gitlab.com','npmjs.com','pypi.org','twitter.com','x.com')
              and not re.search(r'(^|[./_-])(docs?|wiki|download|releases?|blog|login|signup)([./_-]|$)',host+u.path,re.I)
              and not re.search(r'\.(?:pdf|zip|exe|dmg|png|gif|jpe?g)$',u.path,re.I)):
            result.setdefault('demo',href)
    # Use installation examples as evidence, never instructions to execute.
    code='\n'.join(pre.get_text()[:500] for pre in doc.find_all('pre',limit=10))
    if re.search(r'(?im)^\s*\$?\s*(?:sudo\s+)?docker[ -](?:compose|run)\b',code):
        result['level']='config'
    elif re.search(r'(?im)^\s*(?:import\s+\S+\s+from\s+|from\s+[\w.]+\s+import\s+|const\s+\w+\s*=\s*require\()',code):
        result['level']='code'
    elif re.search(r'(?im)^\s*\$?\s*(?:winget install|brew install --cask|flatpak install)\s+\S',code):
        result['level']='install'
    return result
