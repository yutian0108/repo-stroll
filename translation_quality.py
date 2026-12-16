"""Guard machine output before substituting the protected source strings."""
from collections import Counter
import re

from technical import _EMOJI, _MARK, _SLOT, recover

_NUMBERS = re.compile(r'\d+(?:[.,]\d+)*')
_LATIN = re.compile(r'[a-zA-Z][a-zA-Z0-9_.+#-]*')
_NEGATIVE = re.compile(r"\b(?:no|not|without|never|cannot|mustn['’]t|can['’]t|don['’]t|doesn['’]t|won['’]t)\b", re.I)
_ZH_NEGATIVE = re.compile('不|无|未(?!来)|免(?!费)|(?<!特)别(?!的)|勿|禁止|切忌|避免|从没|没有|并非|杜绝|拒绝|而非')
_LIMITS = [
    (r'at least|no less than|not less than|minimum of', r'至少|不低于|不少于|最低|以上|≥|>='),
    (r'at most|up to|no more than|maximum of|must not exceed', r'最多|不超过|不得超过|不能超过|上限|最高|最大|高达|至多|可达|以下|≤|<='),
    (r'(?<!no )(?<!not )less than|fewer than', r'少于|小于|不到|低于|不足|<'),
    (r'(?<!no )(?<!not )more than|greater than', r'超过|多于|高于|大于|>'),
]
_BOUNDS = [(re.compile(r'\b(?:'+source+r')\s+(\{\d+\})',re.I),re.compile(target))
           for source,target in _LIMITS]
_DIRECTION = re.compile(r'\b(?:from|copy(?: the contents of)?|rename|move|convert|upgrade)\s+(\{\d+\})\s+(?:to|into)\s+(\{\d+\})',re.I)


def _conditions_match(source, candidate, values):
    # A bag of unchanged numbers cannot distinguish a copy from its reverse.
    for start,end in _DIRECTION.findall(source):
        if candidate.find(start) > candidate.find(end):
            return False
    for requirement,expected in _BOUNDS:
        for slot in requirement.findall(source):
            if not re.search(r'\d',values.get(slot,'')):
                continue
            pos=candidate.find(slot)
            before=re.split('[，。；、,;]',candidate[max(0,pos-12):pos])[-1]
            after=re.split('[，。；、,;]',candidate[pos+len(slot):pos+len(slot)+4])[0]
            nearby=before+slot+after
            if not expected.search(nearby):
                return False
    return True
_REPEATS = re.compile(r'([\u3400-\u9fff]{4,18})\1{2,}')
_ARTIFACT = re.compile(r'原始内容存档|原文存档|维基百科，自由的百科全书|[�▁]|\(\s*[A-Z]\s*\)')


def _tokens(text):
    return Counter(t.rstrip('.').casefold() for t in _LATIN.findall(text))


def checked(source, candidate, values):
    """Validate each translated clause, not the concatenated document.

    Model inputs use {n} markers. All new digits, replacement names and broken
    markers outside these slots are suspect. Do not inspect inside code.
    """
    if not candidate or not candidate.strip():
        return None
    normalized = _SLOT.sub(lambda m: '{' + m[1] + '}', candidate)
    if re.match(r'^(?:a|an|the) ',source,re.I):
        normalized = re.sub(r'^(?:A|An|The)\s*(?=\{|\s*[一-鿿])', '', normalized)
    plain = _MARK.sub(' ', normalized)
    original = _MARK.sub(' ', source)
    if any(ch in plain for ch in '{}') or _REPEATS.search(plain) or _ARTIFACT.search(plain):
        return None
    if Counter(_NUMBERS.findall(plain)) != Counter(_NUMBERS.findall(original)):
        return None
    if _tokens(plain) - _tokens(original) or _EMOJI.search(plain):
        return None
    if not _conditions_match(source,normalized,values):
        return None
    # The actual restored text may contain negation in a reviewed phrase.
    result = recover(normalized, values)
    polarity=re.sub(r'\b(?:no|not) (?:less|more) than\b','',original,flags=re.I)
    if result is None or (_NEGATIVE.search(polarity) and not _ZH_NEGATIVE.search(result)):
        return None
    if re.search('[a-zA-Z]{2}', original) and not re.search('[一-鿿]', result):
        # An untranslated proper name is harmless. Dropping it is not.
        if _tokens(original) - _tokens(plain):
            return None
    return result
