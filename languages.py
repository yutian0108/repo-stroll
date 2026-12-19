"""Optional local translation packs. Only the pack name leaves the device."""
import hashlib
import html
import os
import re
import threading
import zipfile
from functools import lru_cache
from pathlib import Path

import requests
import network
from technical import protect, split_text, _MARK, _SLOT
from domain_terms import localized_terms
from translation_quality import multilingual_safe
from translate import guard, render, runtime

# Pinned releases from github.com/argosopentech/argospm-index.
# (version, compressed bytes, SHA-256)
PACKS = {
    'zh_en': ('1_9', 74481402, '62e7af5a3a48b530e47b7b3e5c78c2de79073ecd815750d2bf3ab35b4a67da2d'),
    'en_es': ('1_0', 87503191, 'd698d0ef87ad70d5d184b7fa6965905bf4368f09a2bb9ffb165a79bac96af0c4'),
    'en_ja': ('1_1', 120470284, '16300cc4eaa85320520cabcf433b63d01be40ef6966251de72043a083408f716'),
    'ja_en': ('1_1', 117155716, '623e3477959a815eb0a5ef53e09079ae8f1f9d3bbcd230473baf28c03fb83335'),
    'es_en': ('1_9', 285208831, 'c54df2b62fceaf54a3ce5d97db6bf56efd7940063329f6778f4212d2acb370d4'),
}
LANGUAGES = ('zh', 'en', 'ja', 'es')
FILES = ('model/model.bin', 'model/shared_vocabulary.txt', 'model/shared_vocabulary.json',
         'model/config.json', 'model/source_vocabulary.txt', 'model/target_vocabulary.txt',
         'sentencepiece.model', 'bpe.model')
status_lock = threading.Lock()
progress = {}


def route(source, target):
    if source not in LANGUAGES or target not in LANGUAGES:
        raise ValueError('language')
    if source == target:
        return []
    return ([source + '_en'] if source != 'en' else []) + (['en_' + target] if target != 'en' else [])


def filename(pair):
    return 'translate-' + pair + '-' + PACKS[pair][0] + '.argosmodel'


def package(root, pair):
    return Path(root) / 'languages' / filename(pair)


def status(root):
    result = {}
    with status_lock:
        for pair, (_, size, _) in PACKS.items():
            path = package(root, pair)
            state, count = progress.get(pair, ('missing', 0))
            if path.is_file() and path.stat().st_size == size and state != 'error':
                state, count = 'ready', size
            result[pair] = dict(state=state, size=size, loaded=count)
    return result


def download(root, pair):
    dest = package(root, pair)
    tmp = dest.with_suffix('.part')
    _, size, digest = PACKS[pair]
    try:
        dest.parent.mkdir(parents=True, exist_ok=True)
        url = 'https://argos-net.com/v1/' + filename(pair)
        with network.session() as client:
            for attempt in range(2):
                offset = tmp.stat().st_size if tmp.is_file() else 0
                if offset >= size:
                    offset = 0
                headers = {'Range': 'bytes=%d-' % offset} if offset else {}
                try:
                    with client.get(url, headers=headers, stream=True, timeout=(12, 45)) as resp:
                        resp.raise_for_status()
                        if resp.status_code == 200:
                            offset = 0
                        elif resp.status_code != 206 or not resp.headers.get('Content-Range','').startswith('bytes %d-' % offset):
                            raise ValueError('range')
                        with tmp.open('ab' if offset else 'wb') as stream:
                            for chunk in resp.iter_content(64 * 1024):
                                offset += len(chunk)
                                if offset > size:
                                    raise ValueError('size')
                                stream.write(chunk)
                                with status_lock:
                                    progress[pair] = 'loading', offset
                    if offset == size and verified(tmp, digest):
                        os.replace(tmp, dest)
                        with status_lock:
                            progress.pop(pair, None)
                        return
                    tmp.unlink(missing_ok=True)
                except requests.RequestException:
                    if attempt:
                        raise
    except (OSError, ValueError, requests.RequestException):
        pass
    with status_lock:
        progress[pair] = 'error', 0


def install(root, pair):
    if pair not in PACKS:
        raise ValueError('pack')
    with status_lock:
        path = package(root, pair)
        if (pair not in progress and path.is_file() and path.stat().st_size == PACKS[pair][1]):
            return
        if progress.get(pair, (None,))[0] == 'loading':
            return
        progress[pair] = 'loading', 0
    threading.Thread(target=download, args=(root, pair), daemon=True).start()


def verified(path, digest):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest() == digest


class Bpe:
    """The Spanish input package uses subword BPE v0.2 instead of SentencePiece."""
    def __init__(self, raw):
        lines = raw.decode('utf8').splitlines()
        if lines[0] != '#version: 0.2':
            raise ValueError('BPE version')
        self.rank = {tuple(line.split()): i for i, line in enumerate(lines[1:])}

    def encode(self, text, out_type=str):
        tokens = []
        for word in re.findall(r'\w+|[^\s\w]', text):
            units = list(word)
            units[-1] += '</w>'
            while len(units) > 1:
                pairs = zip(units, units[1:])
                best = min(((self.rank[p], p) for p in pairs if p in self.rank), default=None)
                if not best:
                    break
                a, b = best[1]
                merged = []
                i = 0
                while i < len(units):
                    if units[i:i+2] == [a, b]:
                        merged.append(a+b)
                        i += 2
                    else:
                        merged.append(units[i])
                        i += 1
                units = merged
            tokens.extend(v+'@@' for v in units[:-1])
            tokens.append(units[-1].removesuffix('</w>'))
        return tokens

    def decode(self, tokens):
        s = html.unescape(' '.join(tokens).replace('@@ ', '').replace(' @-@ ', '-'))
        return re.sub(r'\s+([,.!?;:])', r'\1', s)


@lru_cache(maxsize=2)
def model(root, pair):
    import sentencepiece
    path = package(root, pair)
    if not path.is_file():
        raise FileNotFoundError(pair)
    if not verified(path, PACKS[pair][2]):
        with status_lock:
            progress[pair] = 'error', 0
        raise ValueError('checksum')
    with zipfile.ZipFile(path) as archive:
        # Read only the whitelisted data files, never extract executable files.
        data = {name.split('/', 1)[1]: archive.read(name) for name in archive.namelist()
                if '/' in name and name.split('/', 1)[1] in FILES}
    tokenizer = (Bpe(data.pop('bpe.model')) if 'bpe.model' in data else
                 sentencepiece.SentencePieceProcessor(model_proto=data.pop('sentencepiece.model')))
    files = {Path(k).name: v for k, v in data.items()}
    return runtime().Translator(pair, device='cpu', intra_threads=3, inter_threads=1, files=files), tokenizer


def infer(text, engine_pair):
    translator, tokenizer = engine_pair
    output = translator.translate_batch([tokenizer.encode(text, out_type=str)], beam_size=3,
        max_decoding_length=340, no_repeat_ngram_size=5)[0].hypotheses[0]
    return tokenizer.decode(output).replace('▁',' ').strip()


# Expand platform names and UI terms separately from a Chinese sentence.
# Keep the matching English phrases as literals across a second translation.
HEADINGS = {
    'installation': ('インストール', 'Instalación'),
    'install': ('インストール', 'Instalar'),
    'usage': ('使い方', 'Uso'),
    'quick start': ('クイックスタート', 'Inicio rápido'),
    'getting started': ('はじめに', 'Primeros pasos'),
    'features': ('機能', 'Características'),
    'license': ('ライセンス', 'Licencia'),
    'documentation': ('ドキュメント', 'Documentación'),
    'contributing': ('貢献するには', 'Cómo contribuir'),
    'examples': ('使用例', 'Ejemplos'),
    'requirements': ('動作要件', 'Requisitos'),
    'configuration': ('設定', 'Configuración'),
    'download': ('ダウンロード', 'Descargar'),
    'overview': ('概要', 'Descripción general'),
    'troubleshooting': ('トラブルシューティング', 'Solución de problemas'),
}
GLOSSARY = {
    '微信小程序用户前端': ('WeChat Mini Program frontend', 'WeChat ミニプログラムのフロントエンド', 'interfaz del miniprograma de WeChat'),
    '微信小程序': ('WeChat Mini Program', 'WeChat ミニプログラム', 'miniprograma de WeChat'),
    '支付宝小程序': ('Alipay Mini Program', 'Alipay ミニプログラム', 'miniprograma de Alipay'),
    '管理员前端': ('admin frontend', '管理者向けフロントエンド', 'interfaz de administración'),
    '用户前端': ('user frontend', 'ユーザー向けフロントエンド', 'interfaz de usuario'),
    '用户移动端': ('mobile client', 'モバイルクライアント', 'cliente móvil'),
    '前后端分离': ('separate frontend and backend', 'フロントエンドとバックエンドの分離', 'frontend y backend separados'),
    '后端': ('backend', 'バックエンド', 'backend'),
    '前端': ('frontend', 'フロントエンド', 'frontend'),
    '小程序': ('mini program', 'ミニプログラム', 'miniprograma'),
    '又一个小商城': ('Another small online store', '小規模なオンラインストア', 'Otra pequeña tienda en línea'),
    '商城项目': ('e-commerce project', 'EC プロジェクト', 'proyecto de comercio electrónico'),
    '微信': ('WeChat', 'WeChat', 'WeChat'),
    '支付宝': ('Alipay', 'Alipay', 'Alipay'),
}
TECH_TERMS = re.compile('|'.join(sorted(GLOSSARY,key=len,reverse=True)))


def convert(text, literals, engine_pair, source, target=None, replacements=None):
    # Chinese translations of glossary terms must never enter another language.
    target = target or ('es' if source=='en' else 'en')
    terms = TECH_TERMS.findall(text) if source=='zh' else []
    spans = localized_terms(text, target) if source=='en' else ()
    masked, values = protect(text, [*literals,*terms], translate_terms=False, localized_spans=spans)
    if source=='zh':
        values = {k:GLOSSARY[v][0] if v in GLOSSARY and v not in literals else v for k,v in values.items()}
    if replacements:
        values = {k:replacements.get(v,v) for k,v in values.items()}
    script = {'zh':r'[一-鿿]', 'ja':r'[一-鿿ぁ-ヿ]', 'es':r'[a-záéíóúñü]', 'en':r'[a-z]'}[source]
    def prose(s):
        return re.search(script, s, re.I)
    def segment(s):
        if not prose(s):
            return s
        stack = len(_MARK.findall(s)) >= 3 and '=' in s and '+' in s
        # Slot-only modifiers need a different word order in these languages.
        # Leave explicit inline code untouched even when it spells a term.
        if source=='en' and target in ('es','ja'):
            match=re.fullmatch(r'(?i)use (\{\d+\}) (\{\d+\}) with (\{\d+\})\.',s)
            if match and values[match[2]] in ('合字','ligaduras'):
                name,term,tool=match.groups()
                if target=='ja':return f'{tool} で {name} の{term}を使用します。'
                return f'Usa las {term} de {name} con {tool}.'
            match=re.fullmatch(r'(?i)this game (\{\d+\}) uses (\{\d+\}) (\{\d+\}) (\{\d+\})\.',s)
            if match and values[match[1]] in ('移植版','versión adaptada') and values[match[3]] in ('ポート','puerto'):
                game,protocol,port,num=match.groups()
                if target=='ja':return f'このゲームの{game}は {protocol} {port} {num} を使用します。'
                return f'Esta {game} del juego usa el {port} {protocol} {num}.'
        if not stack:
            translated = _SLOT.sub(lambda m:'{'+m[1]+'}', infer(s, engine_pair))
            if translated.strip() and multilingual_safe(s,translated,source,target):
                return translated
        if not _MARK.search(s):
            return None
        # If a slot disappeared, retry only the surrounding prose. Never
        # continue a pivot with a partially translated warning.
        fragments = [segment(v) for v in _MARK.split(s) if v.strip()]
        if None in fragments:
            return None
        retry = ' '.join(fragments)
        return retry if multilingual_safe(s,retry,source,target) else None
    if not prose(masked) and not terms and not replacements:
        return _MARK.sub(lambda m: values[m[0]], masked)
    parts = [segment(s) for s in split_text(masked, limit=165)]
    if None in parts:
        return text
    out = ' '.join(parts)
    if sorted(_MARK.findall(out)) != sorted(values):
        return text
    # Tidy spacing on the masked string. A final whitespace pass over
    # restored code would alter quoted arguments, indentation and paths.
    out = _MARK.sub(lambda m:' '+m[0]+' ',out)
    out = re.sub(r' +([.,。！？、，])', r'\1', ' '.join(out.split()))
    if source == 'zh':
        out = out.replace('。', '.').replace('，', ',')
    if target == 'ja':
        out = re.sub(r'(?<=[ぁ-鿿])\. ', '。', out)
    out = _MARK.sub(lambda m: values[m[0]], out)
    if sorted(re.findall(r'\d+',text)) != sorted(re.findall(r'\d+',out)):
        return text
    return out or text


def translate(root, text, literals, source, target):
    steps = route(source, target)
    if source == 'en' and target in ('es', 'ja'):
        heading = HEADINGS.get(text.strip().lower().rstrip(':'))
        if heading and text not in literals:
            return heading[0 if target == 'ja' else 1]
    if not text or text in literals or re.search(r'\{\s*\d+\s*\}', text):
        return text
    result = text
    pivot_terms = {}
    if source == 'zh' and target in ('ja', 'es'):
        column = LANGUAGES.index(target)-1
        pivot_terms = {GLOSSARY[t][0]: GLOSSARY[t][column] for t in TECH_TERMS.findall(text) if t not in literals}
    for pair in steps:
        if pair == 'en_zh':
            translated = render(result, literals)
        else:
            with guard:
                protected = [*literals,*pivot_terms] if pair.startswith('en_') else literals
                src, dest = pair.split('_')
                translated = convert(result, protected, model(root, pair), src, dest,
                                     pivot_terms if src=='en' else None)
        if translated == result:
            return text
        result = translated
    return result
