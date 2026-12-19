"""在本机 CPU 上用 OPUS-MT 将英文翻译成中文。

render 是翻译入口，模型在需要时加载。缓存键包含原文和需要原样保留的
片段，因此同一句话在不同代码上下文中可以得到不同译文。
"""
from pathlib import Path
import os, sys, re, threading
from functools import lru_cache

from technical import HEADINGS, protect, split_text, _MARK, _EMOJI
from translation_quality import checked
from wording import phrase, SHORT

engine=Path(__file__).resolve().parent/'engine'
guard=threading.Lock()
@lru_cache(maxsize=1)
def runtime():
    global _dll
    _dll=os.add_dll_directory(str(engine))
    sys.path.insert(0,str(engine))
    import _ext
    return _ext

@lru_cache(maxsize=1)
def load():
    import sentencepiece
    # Loading from bytes supports paths containing non-ASCII characters on Windows.
    files={p.name:p.read_bytes() for p in (engine/'model').iterdir() if p.is_file()}
    model=runtime().Translator('en-zh',device='cpu',intra_threads=3,inter_threads=1,files=files)
    tokenizer=sentencepiece.SentencePieceProcessor(model_proto=(engine/'sentencepiece.model').read_bytes())
    return model,tokenizer

@lru_cache(maxsize=2500)
def sentence(text, alternate=False):
    if not re.search('[a-zA-Z]{2}',text) or re.search('[一-鿿]',text):return text
    model,tokenizer=load()
    result=model.translate_batch([tokenizer.encode(text,out_type=str)],beam_size=1 if alternate else 4,
        max_decoding_length=min(320,2*len(text)+8),no_repeat_ngram_size=5)[0].hypotheses[0]
    zh=tokenizer.decode(result).replace('▁',' ').strip()
    return zh if re.search('[一-鿿]',zh) else text

def _part(part,values):
    local={k:values[k] for k in _MARK.findall(part) if k in values}
    exact=HEADINGS.get(part.rstrip('.:!?').casefold())
    if exact and not local:return exact+('。' if part.endswith(('.','!')) else '')
    suggested=phrase(part,local)
    if suggested:
        result=checked(part,suggested,local)
        if result is not None:return result
    if not re.search(r'[a-zA-Z]{2}',part):
        return _MARK.sub(lambda m:local[m[0]],part)
    first=checked(part,sentence(part),local)
    if first is not None:return first
    # Only retry the failed clause. With no protected spans, change decoding
    # strategy. Otherwise translate the surrounding prose in short fragments.
    if not local:
        return checked(part,sentence(part,True),{})
    pieces=[]
    for segment in _MARK.split(part):
        if not segment:continue
        if segment in local or not re.search('[a-zA-Z]',segment):
            pieces.append(segment)
            continue
        original=segment.strip()
        joiners={'and':'和','or':'或','with':'与','for':'用于','in':'在','to':'至','the':'','a':'','an':''}
        translated=joiners.get(original.lower())
        if translated is None:
            translated=checked(original,sentence(original),{})
            if translated is None:return None
        pieces.append(' '+translated+' ')
    return checked(part,''.join(pieces),local)

@lru_cache(maxsize=2400)
def _render(text,literals):
    if not text or text in literals or not re.search('[a-zA-Z]{2}',text):return text
    # The English model only accepts English segments. Never rewrite the
    # punctuation or framework names in an already Chinese paragraph.
    if re.search('[一-鿿]',text):return text
    if re.search(r'\{\s*\d+\s*\}',text):return text
    # Translate navigation labels separately and retain the separators.
    pieces=re.split(r'(\s+[·•|]\s+)',text)
    if (len(pieces)>=5 and all(len(p)<80 for p in pieces[::2])
            and not any(re.search(r'\s[·•|]\s',v) for v in literals)):
        # A row of feature claims may include privacy limits or numbers.
        # Render longer phrases independently, leaving bare link names intact.
        def label(p):
            if p in literals:return p
            exact=HEADINGS.get(p.lower()) or SHORT.get(p.lower())
            if exact:return exact
            if len(p.split())>=3:return _render(p,tuple(v for v in literals if v in p))
            return p
        return ''.join(p if i%2 else label(p) for i,p in enumerate(pieces))
    # Decorative prefixes are outside the sentence. Unknown emoji sent to
    # the model can become spurious words at the beginning of a description.
    leading=_EMOJI.match(text)
    if leading:
        rest=text[leading.end():].lstrip()
        return text[:len(text)-len(rest)] + (_render(rest,literals) if rest else '')
    if re.fullmatch(r'(?i)(?:the|this) (?:app|application|tool) works out of the box on [\w ,.+/-]+\.?',text):
        systems=re.split(' on ',text,flags=re.I)[-1].rstrip('.')
        return '这款应用在 '+re.sub(r',? and ',' 和 ',systems).replace(', ','、')+' 上开箱即用。'
    if re.fullmatch(r'(?i)please open an issue before (?:submitting|sending|opening) a pull request\.?',text):
        return '提交合并请求前，请先创建一个 Issue 说明问题。'
    if re.fullmatch(r'(?i)(?:the|this) library is built with [\w ,.+/-]+\.?',text):
        return '这个库使用 '+re.split(' with ',text,flags=re.I)[-1].rstrip('.').replace(' and ',' 和 ')+' 开发。'
    exact=HEADINGS.get(text.rstrip('.:!').casefold())
    if exact:return exact+('。' if text.endswith('.') else '')
    if not any(v in text for v in literals) and text.rstrip('.!?:').casefold() in SHORT:
        return phrase(text,{})
    originals={}
    masked,values=protect(text,literals,originals=originals)
    if not re.search('[a-zA-Z]',masked):
        # A complete command and platform name can occupy all the slots.
        suggested=phrase(masked,values)
        if suggested:
            verified=checked(masked,suggested,values)
            if verified is not None:return verified
        return _MARK.sub(lambda m:values[m[0]],masked)
    parts=[]
    for clause in split_text(masked):
        translated=_part(clause,values)
        # Keep a failed sentence exactly as written, including code and terms.
        # Neighbouring sentences with validated translations are still useful.
        parts.append(translated or _MARK.sub(lambda m:originals[m[0]],clause))
    result=re.sub(r'(?<=[。！？]) +(?=[一-鿿])','',' '.join(parts))
    return result if result.strip() else text

def render(text,literals=()):
    with guard:
        return _render(text.strip(),tuple(literals))
