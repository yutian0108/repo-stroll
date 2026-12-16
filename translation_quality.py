"""Guard machine output before substituting the protected source strings."""
from collections import Counter
import re

from technical import _EMOJI, _MARK, _SLOT, recover

_NUMBERS = re.compile(r'\d+(?:[.,]\d+)*')
_LATIN = re.compile(r'[a-zA-Z][a-zA-Z0-9_.+#-]*')
_NEGATIVE = re.compile(r"\b(?:no|not|without|never|cannot|mustn['’]t|can['’]t|don['’]t|doesn['’]t|won['’]t)\b", re.I)
_ZH_NEGATIVE = re.compile('不|无|未|免|别|勿|禁止|切忌|避免|从没|没有|并非|杜绝|拒绝')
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
    # The actual restored text may contain negation in a reviewed phrase.
    result = recover(normalized, values)
    if result is None or (_NEGATIVE.search(original) and not _ZH_NEGATIVE.search(result)):
        return None
    if re.search('[a-zA-Z]{2}', original) and not re.search('[一-鿿]', result):
        # An untranslated proper name is harmless. Dropping it is not.
        if _tokens(original) - _tokens(plain):
            return None
    return result
