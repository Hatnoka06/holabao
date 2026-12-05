"""Trình sinh nội dung Holabao (Python). Mỗi file uNN.py gọi write(...) để ghi một Unit JSON.
Danh sách HSK đọc từ reference/ (không commit). Câu ví dụ đều tự viết (SPEC 10.1)."""
import json, os, re, unicodedata, glob

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CONCEPTS = os.path.join(ROOT, 'content/concepts/basics.json')
LEVEL = 1        # cấp HSK đang soạn
EXCLUDE = None   # file Unit đang viết (vd 'hsk3/unit-09.json'), để chạy lại không đổi ID


def concepts(items):
    c = json.load(open(CONCEPTS))
    have = {x['id'] for x in c}
    for i, vi, en in items:
        if i not in have:
            c.append({'id': i, 'vi': vi, 'en': en}); have.add(i)
    with open(CONCEPTS, 'w') as f:
        json.dump(c, f, ensure_ascii=False, indent=2); f.write('\n')


def both(vi, en):
    return {'vi': vi, 'en': en}


def S(t, p, v, e):
    return (t, p, v, e)


def Z(slug, cid, hz, py, hv, vi, en, pos, ex, bridge=None):
    d = {'id': f'zh.hsk{LEVEL}.{slug}', 'conceptId': cid, 'hanzi': hz, 'pinyin': py, 'hanViet': hv, 'vi': vi, 'en': en,
         'pos': pos, 'level': LEVEL, 'needsReview': True,
         'examples': [{'text': e[0], 'pinyin': e[1], 'vi': e[2], 'en': e[3]} for e in ([ex] if isinstance(ex, tuple) else ex)]}
    if bridge: d['bridge'] = both(*bridge)
    return d


def _sent(t, zh):
    return {'text': t[0], 'pinyin': t[1], 'vi': t[2], 'en': t[3]} if zh else {'text': t[0], 'vi': t[1], 'en': t[2]}


def _ex(e):
    if e[0] == 'c':
        _, before, answer, after, options, vi, en = e
        return {'type': 'cloze', 'before': before, 'after': after, 'answer': answer, 'options': options, 'vi': vi, 'en': en}
    _, text, vi, en = e
    return {'type': 'order', 'text': text, 'vi': vi, 'en': en}


def G(gid, tvi, ten, pattern, evi, een, examples, exercises, zh=True):
    return {'id': gid, 'title': both(tvi, ten), 'pattern': pattern, 'explain': both(evi, een),
            'examples': [_sent(t, zh) for t in examples], 'exercises': [_ex(e) for e in exercises], 'needsReview': True}


def R(rid, tvi, ten, lines, questions, zh=True):
    out = []
    for l in lines:
        s = _sent(l[1:], zh)
        if l[0]: s['speaker'] = l[0]
        out.append(s)
    qs = [{'q': both(q[0], q[1]), 'options': [both(*o) for o in q[2]], 'answer': q[3]} for q in questions]
    return {'id': rid, 'title': both(tvi, ten), 'lines': out, 'questions': qs, 'needsReview': True}


def write(n, tvi, ten, words, grammar, readings):
    unit = {'id': f'zh.hsk{LEVEL}.u{n:02d}', 'lang': 'zh', 'level': LEVEL, 'unit': n,
            'title': both(tvi, ten), 'words': words, 'grammar': grammar, 'readings': readings}
    os.makedirs(os.path.join(ROOT, f'content/zh/hsk{LEVEL}'), exist_ok=True)
    path = f'content/zh/hsk{LEVEL}/unit-{n:02d}.json'
    with open(os.path.join(ROOT, path), 'w') as f:
        json.dump(unit, f, ensure_ascii=False, indent=2); f.write('\n')
    print(path, len(words), 'từ')


_HSK = None
def hsk_pinyin(hz):
    global _HSK
    if _HSK is None:
        _HSK = {w['simplified']: w for w in json.load(open(os.path.join(ROOT, 'reference/zh/hsk/complete.json')))}
    return _HSK[hz]['forms'][0]['transcriptions']['pinyin'].replace(' ', '')


def slugify(s):
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn').lower().replace('ü', 'v')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


_TAKEN = None
def unique(slug):
    global _TAKEN
    if _TAKEN is None:
        _TAKEN = set()
        for f in glob.glob(os.path.join(ROOT, 'content/zh/*/*.json')):
            if EXCLUDE and f.endswith(EXCLUDE): continue
            _TAKEN |= {w['id'].split('.')[-1] for w in json.load(open(f))['words']}
    s, n = slug, 2
    while s in _TAKEN:
        s = f'{slug}-{n}'; n += 1
    _TAKEN.add(s)
    return s


def W(hz, hv, vi, en, pos, ex, bridge=None, cid=None, py=None, slug=None):
    """Từ HSK: pinyin lấy từ danh sách chính thức (truyền py= để sửa), ID và concept tự sinh."""
    py = py or hsk_pinyin(hz)
    if py[0].isupper():
        py = py[0].lower() + py[1:]
    slug = unique(slug or slugify(py) or 'w')
    cid = cid or 'zh-' + slug
    concepts([(cid, vi, en)])
    return Z(slug, cid, hz, py, hv, vi, en, pos, ex, bridge)


def fix_examples(words, fixes):
    for w in words:
        t = w['examples'][0]['text']
        if t in fixes:
            a = fixes[t]; w['examples'] = [{'text': a[0], 'pinyin': a[1], 'vi': a[2], 'en': a[3]}]
