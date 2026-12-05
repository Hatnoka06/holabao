"""Soạn HSK 5–6 dạng gọn: mỗi từ một dòng `hz|hv|vi|en|pos|câu|vi|en`; pinyin sinh tự động.
Ghi đè pinyin của từ: `hz~pīnyīn|...`. Câu ví dụ đều tự viết (SPEC 10.1)."""
import json, os, re, glob, subprocess, unicodedata
import lib
from lib import ROOT, both

POS = {'n': 'noun', 'v': 'verb', 'a': 'adjective', 'adv': 'adverb', 'p': 'phrase', 'pr': 'pronoun',
       'num': 'number', 'm': 'measure', 'c': 'other', 'prep': 'other', 'o': 'other'}
# Âm đọc hay bị công cụ đọc sai: cụm -> pinyin
FIX = {'长得': ['zhǎng', 'de'], '还给': ['huán', 'gěi'], '睡着': ['shuì', 'zháo'], '长大': ['zhǎng', 'dà']}
RISKY = set('得重行乐便种处调差应着背朝切传倒量藏曾占转弹率系血降')
_D = {w['simplified']: w for w in json.load(open(os.path.join(ROOT, 'reference/zh/hsk/complete.json')))}
PUNCT = {'，': ',', '。': '.', '？': '?', '！': '!', '：': ',', '；': ',', '、': ',', '“': '"', '”': '"', '（': '(', '）': ')', '《': '"', '》': '"', '…': '…', '—': '—'}


def _base(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn' or c == '̈')


def _toneless(s):
    return unicodedata.normalize('NFC', s) == unicodedata.normalize('NFC', _base(s))


def dict_syl(w):
    forms = _D[w]['forms']
    f = next((f for f in forms if not f['transcriptions']['pinyin'][0].isupper()), forms[0])
    return f['transcriptions']['pinyin'].replace('u:', 'ü').replace('r5', 'r').split()


def segment(text, extra):
    out, i = [], 0
    while i < len(text):
        if text[i:i + 2] == '个人' and i and text[i - 1] in '一二两三四五六七八九十几这那每哪某多半':
            out += ['个', '人']; i += 2; continue
        for L in range(min(5, len(text) - i), 1, -1):
            if text[i:i + L] in extra or text[i:i + L] in _D:
                out.append(text[i:i + L]); i += L; break
        else:
            out.append(text[i]); i += 1
    return out


def sentences(texts, override):
    """override: {từ: [âm tiết]} cho từ vựng của lô này và FIX."""
    res = subprocess.run(['node', os.path.join(ROOT, 'scripts/gen/py.mjs')], input=json.dumps(texts), capture_output=True, text=True, check=True, cwd=ROOT)
    out = []
    for text, chars in zip(texts, json.loads(res.stdout)):
        assert ''.join(c['ch'] for c in chars) == text, text
        line, i, cap = '', 0, True
        for seg in segment(text, override):
            cs = chars[i:i + len(seg)]; i += len(seg)
            if not all(c['zh'] for c in cs):
                for c in cs:
                    p = PUNCT.get(c['ch'], c['ch'])
                    if c['ch'] in '“（《': line += ' ' + p; continue
                    line += p
                    if c['ch'] in '。？！': cap = True
                continue
            syl = [c['py'] for c in cs]
            if seg == '得':
                j = i - len(seg)
                syl = ['děi'] if j == 0 or text[j - 1] in '我你他她们就还也都总只可必，。又先' else ['de']
            if seg in override:
                syl = list(override[seg])
            elif len(seg) > 1 and seg in _D:
                d = dict_syl(seg)
                if len(d) == len(syl):
                    syl = [x.lower() if _toneless(x) and _base(x) == _base(y) else y for x, y in zip(d, syl)]
                    proper = d[0][0].isupper()
                    if proper: syl[0] = syl[0][0].upper() + syl[0][1:]
            word = syl[0]
            for s in syl[1:]:
                word += ("'" if _base(s)[0] in 'aoe' else '') + s
            if cap: word = word[0].upper() + word[1:]; cap = False
            if line and not line.endswith(('(', ' "')): line += ' '
            line += word
        out.append(line.replace("'", '’'))
    return out


def _have():
    out = set()
    for f in glob.glob(os.path.join(ROOT, 'content/zh/*/*.json')):
        if lib.EXCLUDE and f.endswith(lib.EXCLUDE): continue
        out |= {w['hanzi'] for w in json.load(open(f))['words']}
    return out


ALWAYS = ['没', '话', '房', '王', '李', '林']


def unknown(text, known):
    """Giống validate.ts: chữ không ghép được từ các từ đã biết."""
    best = [''] * (len(text) + 1)
    for i in range(len(text) - 1, -1, -1):
        han = '\u4e00' <= text[i] <= '\u9fff'
        erhua = text[i] == '儿' and i > 0 and '\u4e00' <= text[i - 1] <= '\u9fff'
        pick = text[i] + best[i + 1] if han and not erhua else best[i + 1]
        for end in range(i + 1, len(text) + 1):
            if len(best[end]) < len(pick) and text[i:end] in known:
                pick = best[end]
        best[i] = pick
    return best[0]


def unit(level, n, tvi, ten, data, grammar, readings, fix=None):
    lib.LEVEL = level
    lib.EXCLUDE = f'hsk{level}/unit-{n:02d}.json'
    lib._TAKEN = None
    have = _have()
    rows, skipped, override = [], [], dict(FIX, **{k: v.split() for k, v in (fix or {}).items()})
    for line in data.strip().split('\n'):
        hz, hv, vi, en, pos, zt, zv, ze = line.split('|')
        hz, _, py = hz.partition('~')
        if hz in have: skipped.append(hz); continue
        have.add(hz)
        syl = py.split() if py else dict_syl(hz)
        syl = [s.lower() for s in syl]
        if py or len(hz) > 1: override[hz] = syl
        rows.append((hz, ''.join(syl) if len(syl) < 2 else _join(syl), hv, vi, en, pos, zt, zv, ze))

    texts = [r[6] for r in rows]
    for g in grammar: texts += [e[0] for e in g[6]]
    for r in readings: texts += [l[1] for l in r[3]]
    done = sentences(texts, override)
    for t, p in zip(texts, done):
        if RISKY & set(t): print('  ?', t, p)
    py = iter(done)
    known = set(ALWAYS) | have | {w for w, d in _D.items() if any(f'newest-{i}' in d['level'] for i in range(1, level + 1))}
    extra_ex = []
    for g in grammar:
        for q in g[7]: extra_ex.append(q[1] if q[0] == 'o' else q[1] + q[2] + q[3])
    for t in texts + extra_ex:
        u = unknown(t, known)
        if u: print('  NGOÀI', t, '⟶', u)

    words = [lib.W(hz, hv, vi, en, POS[pos], (zt, next(py), zv, ze), py=wpy) for hz, wpy, hv, vi, en, pos, zt, zv, ze in rows]
    gs = []
    for gid, gvi, gen, pattern, evi, een, ex, qs in grammar:
        ex2 = [(t, next(py), v, e) for t, v, e in ex]
        gs.append(lib.G(f'zh.hsk{level}.g.{gid}', gvi, gen, pattern, evi, een, ex2, qs))
    rs = []
    for rid, rvi, ren, lines, qs in readings:
        ls = [(sp, t, next(py), v, e) for sp, t, v, e in lines]
        rs.append(lib.R(f'zh.hsk{level}.r.{rid}', rvi, ren, ls, qs))
    lib.write(n, tvi, ten, words, gs, rs)
    if skipped: print('  bỏ trùng:', ' '.join(skipped))
    extra = [r[0] for r in rows if r[0] not in _D or f'newest-{level}' not in _D[r[0]]['level']]
    if extra: print('  ngoài danh sách cấp này:', ' '.join(extra))
    multi = [f'{r[0]}={r[1]}' for r in rows if len({f['transcriptions']['pinyin'].lower() for f in _D.get(r[0], {}).get('forms', [])}) > 1]
    if multi: print('  kiểm âm:', ' '.join(multi))


def _join(syl):
    w = syl[0]
    for s in syl[1:]:
        w += ('’' if _base(s)[0] in 'aoe' else '') + s
    return w
