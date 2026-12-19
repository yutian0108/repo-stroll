"""Guard machine output before substituting the protected source strings."""
from collections import Counter
import re

from technical import _EMOJI, _MARK, _SLOT, recover

_NUMBERS = re.compile(r'\d+(?:[.,]\d+)*')
_LATIN = re.compile(r'[a-zA-Z][a-zA-Z0-9_.+#-]*')
_NEGATIVE = re.compile(r"\b(?:no|not|without|never|cannot|mustn['’]t|can['’]t|don['’]t|doesn['’]t|won['’]t)\b", re.I)
_ZH_NEGATIVE = re.compile('不|无|未(?!来)|免(?!费)|(?:^|[，。请])别(?=[一-鿿])|勿|禁止|切忌|避免|从没|没有|并非|杜绝|拒绝|而非')
_LIMITS = [
    (r'at least|no less than|not less than|minimum of', r'至少|不低于|不少于|最低|以上|≥|>='),
    (r'at most|up to|no more than|maximum of|must not exceed', r'最多|不超过|不得超过|不能超过|上限|最高|最大|高达|至多|可达|以下|≤|<='),
    (r'(?<!no )(?<!not )less than|fewer than', r'少于|小于|不到|低于|不足|<'),
    (r'(?<!no )(?<!not )more than|greater than', r'超过|多于|高于|大于|>'),
]
_BOUNDS = [(re.compile(r'\b(?:'+source+r')\s+(\{\d+\})',re.I),re.compile(target))
           for source,target in _LIMITS]
_DIRECTION = re.compile(r'\b(?:from|copy(?: the contents of)?|rename|move|convert|upgrade)\s+(\{\d+\})\s+(?:to|into)\s+(\{\d+\})',re.I)



# Constraints can disappear even if numbers survive intact. Keep tests local
# to each sentence, before restoring identifiers (which may contain "no").
_VERSION = re.compile(r'(\{\d+\})\s+(?:or|and)\s+(later|higher|newer|above|greater|earlier|lower|older|below)\b',re.I)
_RESTRICT = re.compile(r'\b(?:only|exclusively)\b(?!\s+(?:if|when|after|then))',re.I)
_PROHIBIT = re.compile(r'\b(?:prohibited|forbidden|disallowed|must not|may not|do not|never)\b',re.I)
_NOT_ALLOWED = re.compile(r'禁止|不得|不可|不能|请勿|切勿|不允许|不应|不要|不会|不支持|不接受|不建议|从不|从未|严禁|不再|无法|不准|绝不|不收集|不保存|不上传|无需|不要求|不外传|切忌|避免')
_NEGATED_SUPPORT = re.compile(r'\b(?:do(?:es)? not|cannot|can[’\x27]t|doesn[’\x27]t|never)\s+support\s+(\{\d+\})|\bbut not\s+(\{\d+\})',re.I)
_INVERTED = re.compile(r'(?:不(?:再|会|能|可|予|被)?支持|无法|禁止|不允许|不得|不能使用|不兼容|不适用|不提供)')
_DIRECTIONAL = re.compile(r'\b(?:copy(?: the contents of)?|move|rename|convert|transform|upgrade|export|migrate)\s+(?:from\s+)?(\{\d+\})\s+(?:to|into)\s+(\{\d+\})',re.I)
# Common warning forms in all supported languages. A restriction lost on the
# first leg cannot be recovered reliably by translating the pivot text again.
_WARNINGS = {
    'en':r"\b(?:no|not|never|cannot|without|forbidden|prohibited|disallowed|unsupported|unavailable|non[- ]commercial|(?:can|don|doesn|isn|won|mustn|shouldn|aren)['’]t)\b",
    'zh':r'不|无|未(?!来)|免(?!费)|勿|禁止|没有|并非|非商|拒绝|避免|严禁|而非',
    'ja':r'ない|なく|なし|せず|ません|禁止|不可|できず|不要|非対応|しな[いく]|未対応|無効|未サポート|しません|非商用|使えず',
    'es':r'\b(?:no|nunca|sin|prohibid[ao]s?|ning[uú]n[ao]?|jamás|tampoco|incompatible|innecesari[ao]s?)\b',
}
_ONLY = {
    'en':r'\b(?:only|exclusively|solely)\b',
    'zh':r'仅|只|限于|限定|限用',
    'ja':r'のみ|だけ|限定|に限|しか|専用',
    'es':r'\b(?:s[oó]lo|solamente|[uú]nicamente|exclusiv[ao]s?|exclusivamente)\b',
}


def multilingual_safe(source, output, original_lang, target_lang):
    """Check masked text, leaving paths, literal examples and commands alone."""
    if not output or sorted(_MARK.findall(source)) != sorted(_MARK.findall(output)):
        return False
    before, after = (_MARK.sub(' ', s) for s in (source,output))
    if _ARTIFACT.search(after) or _REPEATS.search(after) or re.search(r'[{}]',after):
        return False
    if Counter(_NUMBERS.findall(before)) != Counter(_NUMBERS.findall(after)):
        return False
    for rules in (_WARNINGS, _ONLY):
        if re.search(rules[original_lang],before,re.I) and not re.search(rules[target_lang],after,re.I):
            return False
    if original_lang=='en':
        for a,b in _DIRECTIONAL.findall(source):
            if target_lang in ('zh','es') and output.find(a)>output.find(b):
                return False
    return True


def _scoped_constraints(source, candidate, values):
    for slot,comparison in _VERSION.findall(source):
        if not re.search(r'\d',values.get(slot,'')):
            continue
        i=candidate.find(slot)
        if i<0:
            return False
        prev=re.split(r'[，。；、,;{}]',candidate[:i])[-1][-8:]
        tail=re.split(r'[，。；、,;{}]',candidate[i+len(slot):])[0][:10]
        higher=comparison.lower() in ('later','higher','newer','above','greater')
        high=re.search('更高|以上|更新版本|更高版本|及以后|及后续|至少|最低|不低于|起的版本',prev+tail)
        low=re.search('更低|以下|更旧|更早|及以前|之前版本|最高|不高于',prev+tail)
        if not (high if higher else low) or (low if higher else high):
            return False
    for match in _NEGATED_SUPPORT.finditer(source):
        slot=match[1] or match[2]
        pos=candidate.find(slot)
        if pos<0:
            return False
        scope=re.split('[，。；,;]|但是|但|而|却',candidate[:pos])[-1][-14:]
        suffix=candidate[pos+len(slot):][:8]
        if not re.search('不|无|未|除外|除去|而非|并非|排除',scope) and not re.match(r'\s*(?:不|未|除外)',suffix):
            return False
    return True


def _conditions_match(source, candidate, values):
    # A bag of unchanged numbers cannot distinguish a copy from its reverse.
    if not _scoped_constraints(source,candidate,values):return False
    for start,end in _DIRECTION.findall(source)+_DIRECTIONAL.findall(source):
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
_ARTIFACT = re.compile(r'原始内容存档|原文存档|⁇|中文\s*[（(]简体[)）]|英语\s*[（(]美国[)）]|维基百科，自由的百科全书|[�▁]|\(\s*[A-Z]\s*\)')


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
    polarity=re.sub(r"\b(?:no-frills|no problem|never been easier|never more than an email away)\b",'',polarity,flags=re.I)
    if result is None or (_NEGATIVE.search(polarity) and not _ZH_NEGATIVE.search(result)):
        return None
    if _RESTRICT.search(original) and not re.search(_ONLY['zh'],result):
        return None
    # Conditional absence and uncertainty are not prohibitions. Keep the
    # polarity check above, and continue checking any later prohibition.
    directives=re.sub(r'\b(?:if (?:you|we|they) do not have|may not always be)\b','',polarity,flags=re.I)
    if _PROHIBIT.search(directives) and not _NOT_ALLOWED.search(result):
        return None
    if (not re.search(_WARNINGS['en'],original,re.I) and _INVERTED.search(plain)
            and re.search(r'\b(?:supports?|allows?|compatible|available|enabled)\b',original,re.I)):
        return None
    if re.search('[a-zA-Z]{2}', original) and not re.search('[一-鿿]', result):
        # An untranslated proper name is harmless. Dropping it is not.
        if _tokens(original) - _tokens(plain):
            return None
    return result
