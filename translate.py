"""在本机 CPU 上用 OPUS-MT 将英文翻译成中文。

render 是翻译入口，模型在需要时加载。缓存键包含原文和需要原样保留的
片段，因此同一句话在不同代码上下文中可以得到不同译文。
"""
from pathlib import Path
import os, sys, re, threading
from functools import lru_cache

from technical import HEADINGS, protect, recover, split_text, tidy, _MARK, _EMOJI

engine=Path(__file__).resolve().parent/'engine'
guard=threading.Lock()
@lru_cache(maxsize=1)
def load():
    global _dll
    import sentencepiece
    _dll=os.add_dll_directory(str(engine))
    sys.path.insert(0,str(engine))
    import _ext
    # Loading from bytes supports paths containing non-ASCII characters on Windows.
    files={p.name:p.read_bytes() for p in (engine/'model').iterdir() if p.is_file()}
    model=_ext.Translator('en-zh',device='cpu',intra_threads=3,inter_threads=1,files=files)
    tokenizer=sentencepiece.SentencePieceProcessor(model_proto=(engine/'sentencepiece.model').read_bytes())
    return model,tokenizer

@lru_cache(maxsize=2500)
def sentence(text):
    if not re.search('[a-zA-Z]{2}',text) or re.search('[一-鿿]',text):return text
    model,tokenizer=load()
    result=model.translate_batch([tokenizer.encode(text,out_type=str)],beam_size=4,
        max_decoding_length=min(320,2*len(text)+8),no_repeat_ngram_size=5)[0].hypotheses[0]
    zh=tokenizer.decode(result).replace('▁',' ').strip()
    return zh if re.search('[一-鿿]',zh) else text

def _part(part,values):
    local={k:values[k] for k in _MARK.findall(part) if k in values}
    if not local:
        exact=HEADINGS.get(part.rstrip('.:!').casefold())
        if exact:return exact+('。' if part.endswith('.') else '')
        out=sentence(part)
        return part if out==part else tidy(out)
    raw=sentence(part) if re.search(r'[a-zA-Z]{2}',part) else part
    out=recover(raw,local)
    if out is not None:return out
    # Retry the surrounding prose separately if the model lost a command or name.
    return ''.join(local.get(p) or tidy(sentence(p)) for p in _MARK.split(part) if p)

@lru_cache(maxsize=2400)
def _render(text,literals):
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
    if text in literals or not re.search('[a-zA-Z]{2}',text):return text
    if exact:return exact+('。' if text.endswith('.') else '')
    if re.search(r'\{\d+\}',text):return text
    masked,values=protect(text,literals)
    if not re.search('[a-zA-Z]',masked):
        return _MARK.sub(lambda m:values[m[0]],masked)
    parts=[_part(p,values) for p in split_text(masked)]
    result=' '.join(parts)
    return result if result.strip() else text

def render(text,literals=()):
    with guard:
        return _render(text.strip(),tuple(literals))
