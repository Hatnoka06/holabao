"""Thêm từ tiếng Tây Ban Nha vào Unit A1 đã có. Dữ liệu mỗi dòng:
từ|mạo từ|vi|en|loại|câu ví dụ|vi|en  (loại: n v a adv p pr num o). Chạy lại không tạo trùng."""
import glob, json, os, re, unicodedata
from lib import ROOT, concepts, slugify, CONCEPTS

POS = {'n': 'noun', 'v': 'verb', 'a': 'adjective', 'adv': 'adverb', 'p': 'phrase', 'pr': 'pronoun', 'num': 'number', 'o': 'other'}
ENDINGS = {'ar': ['o', 'as', 'a', 'amos', 'áis', 'an'], 'er': ['o', 'es', 'e', 'emos', 'éis', 'en'], 'ir': ['o', 'es', 'e', 'imos', 'ís', 'en']}
PRON = ['me', 'te', 'se', 'nos', 'os', 'se']
# Động từ bất quy tắc hoặc đổi nguyên âm (viết cho dạng không phản thân)
IRREGULAR = {
    'acostar': 'acuesto acuestas acuesta acostamos acostáis acuestan', 'vestir': 'visto vistes viste vestimos vestís visten',
    'despertar': 'despierto despiertas despierta despertamos despertáis despiertan', 'sentar': 'siento sientas sienta sentamos sentáis sientan',
    'salir': 'salgo sales sale salimos salís salen', 'venir': 'vengo vienes viene venimos venís vienen', 'poner': 'pongo pones pone ponemos ponéis ponen',
    'pedir': 'pido pides pide pedimos pedís piden', 'servir': 'sirvo sirves sirve servimos servís sirven', 'probar': 'pruebo pruebas prueba probamos probáis prueban',
    'poder': 'puedo puedes puede podemos podéis pueden', 'saber': 'sé sabes sabe sabemos sabéis saben', 'conocer': 'conozco conoces conoce conocemos conocéis conocen',
    'conducir': 'conduzco conduces conduce conducimos conducís conducen', 'decir': 'digo dices dice decimos decís dicen', 'entender': 'entiendo entiendes entiende entendemos entendéis entienden',
    'volar': 'vuelo vuelas vuela volamos voláis vuelan', 'cerrar': 'cierro cierras cierra cerramos cerráis cierran', 'encontrar': 'encuentro encuentras encuentra encontramos encontráis encuentran',
    'preferir': 'prefiero prefieres prefiere preferimos preferís prefieren', 'jugar': 'juego juegas juega jugamos jugáis juegan', 'recordar': 'recuerdo recuerdas recuerda recordamos recordáis recuerdan',
    'seguir': 'sigo sigues sigue seguimos seguís siguen', 'ver': 'veo ves ve vemos veis ven', 'dar': 'doy das da damos dais dan', 'traer': 'traigo traes trae traemos traéis traen',
    'merendar': 'meriendo meriendas merienda merendamos merendáis meriendan', 'doler': 'duelo dueles duele dolemos doléis duelen', 'parecer': 'parezco pareces parece parecemos parecéis parecen',
    'conocerse': '', 'hacer': 'hago haces hace hacemos hacéis hacen', 'soñar': 'sueño sueñas sueña soñamos soñáis sueñan',
}


def conjugate(inf):
    reflexive = inf.endswith('se')
    base = inf[:-2] if reflexive else inf
    forms = IRREGULAR[base].split() if IRREGULAR.get(base) else [base[:-2] + e for e in ENDINGS[base[-2:].replace('í', 'i')]]
    return [f'{p} {f}' for p, f in zip(PRON, forms)] if reflexive else forms


def add(unit_no, data):
    path = os.path.join(ROOT, f'content/es/a1/unit-{unit_no:02d}.json')
    unit = json.load(open(path))
    others = [w for f in glob.glob(os.path.join(ROOT, 'content/es/*/*.json')) for w in json.load(open(f))['words']]
    words_taken = {w['word'].lower() for w in others}
    ids = {w['id'] for w in others}
    known = json.load(open(CONCEPTS))
    by_en = {c['en'].lower(): c for c in known}
    used_concepts = {w['conceptId'] for w in others}
    added = 0
    for line in data.strip().split('\n'):
        word, art, vi, en, pos, ex, exvi, exen = [x.strip() for x in line.split('|')]
        if word.lower() in words_taken:
            continue
        words_taken.add(word.lower())
        base = 'es.a1.' + slugify(word.replace('ñ', 'ny'))
        wid, n = base, 2
        while wid in ids:
            wid, n = f'{base}-{n}', n + 1
        ids.add(wid)
        hit = by_en.get(en.lower())
        # Nối với khái niệm tiếng Trung khi nghĩa Anh trùng hẳn và chưa từ TBN nào dùng
        if hit and hit['id'] not in used_concepts:
            cid = hit['id']
        else:
            cid = 'es-' + wid.split('.')[-1]
            concepts([(cid, vi, en)])
        used_concepts.add(cid)
        w = {'id': wid, 'conceptId': cid, 'word': word, 'vi': vi, 'en': en, 'pos': POS[pos], 'level': 'A1',
             'examples': [{'text': ex, 'vi': exvi, 'en': exen}], 'needsReview': True}
        if art:
            w['article'] = art
            gender = 'm' if art in ('el', 'los') else 'f'
            guess = 'm' if word.endswith('o') else 'f' if word.endswith('a') else None
            if guess != gender:
                w['gender'] = gender
        if pos == 'v':
            w['conjugation'] = {'presente': conjugate(word)}
        unit['words'].append(w)
        added += 1
    with open(path, 'w') as f:
        json.dump(unit, f, ensure_ascii=False, indent=2); f.write('\n')
    print(f'unit {unit_no}: +{added} = {len(unit["words"])}')


def write_unit(level, n, tvi, ten, data, grammar, readings):
    """Ghi một Unit mới (A2 trở lên); động từ được chia đủ các thì đã học tới cấp đó."""
    from esconj import conjugate as tenses
    low = level.lower()
    path = os.path.join(ROOT, f'content/es/{low}/unit-{n:02d}.json')
    others = [w for f in glob.glob(os.path.join(ROOT, 'content/es/*/*.json')) if f != path for w in json.load(open(f))['words']]
    taken = {w['word'].lower() for w in others}
    ids = {w['id'] for w in others}
    by_en = {c['en'].lower(): c for c in json.load(open(CONCEPTS))}
    used = {w['conceptId'] for w in others}
    words, skipped = [], []
    for line in data.strip().split('\n'):
        word, art, vi, en, pos, ex, exvi, exen = [x.strip() for x in line.split('|')]
        if word.lower() in taken:
            skipped.append(word)
            continue
        taken.add(word.lower())
        pos, _, change = pos.partition(':')
        base = f'es.{low}.' + slugify(word.replace('ñ', 'ny'))
        wid, k = base, 2
        while wid in ids:
            wid, k = f'{base}-{k}', k + 1
        ids.add(wid)
        hit = by_en.get(en.lower())
        if hit and hit['id'] not in used:
            cid = hit['id']
        else:
            cid = f'es-{low}-' + wid.split('.')[-1]
            concepts([(cid, vi, en)])
        used.add(cid)
        w = {'id': wid, 'conceptId': cid, 'word': word, 'vi': vi, 'en': en, 'pos': POS[pos], 'level': level,
             'examples': [{'text': ex, 'vi': exvi, 'en': exen}], 'needsReview': True}
        if art:
            w['article'] = art
            gender = 'm' if art in ('el', 'los') else 'f'
            guess = 'm' if word.endswith('o') else 'f' if word.endswith('a') else None
            if guess != gender:
                w['gender'] = gender
        if pos == 'v':
            w['conjugation'] = tenses(word, change or None, level not in ('A1', 'A2'), level in ('B2', 'C1', 'C2'))
        words.append(w)
    unit = {'id': f'es.{low}.u{n:02d}', 'lang': 'es', 'level': level, 'unit': n, 'title': {'vi': tvi, 'en': ten},
            'words': words, 'grammar': grammar, 'readings': readings}
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        json.dump(unit, f, ensure_ascii=False, indent=2); f.write('\n')
    print(f'{level} unit {n}: {len(words)} từ' + (f' (bỏ trùng: {", ".join(skipped)})' if skipped else ''))
