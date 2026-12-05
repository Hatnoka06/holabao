"""Chia động từ tiếng Tây Ban Nha: presente, indefinido, imperfecto, perfecto (yo, tú, él, nosotros, vosotros, ellos).
Chạy `python3 esconj.py` để tự kiểm tra."""

PRON = ['me', 'te', 'se', 'nos', 'os', 'se']
HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han']
PRESENT = {'ar': ['o', 'as', 'a', 'amos', 'áis', 'an'], 'er': ['o', 'es', 'e', 'emos', 'éis', 'en'], 'ir': ['o', 'es', 'e', 'imos', 'ís', 'en']}
PAST = {'ar': ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], 'er': ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron']}
PAST['ir'] = PAST['er']
IMPERFECT = {'ar': ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], 'er': ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']}
IMPERFECT['ir'] = IMPERFECT['er']

IRR_PRESENT = {
    'ser': 'soy eres es somos sois son', 'estar': 'estoy estás está estamos estáis están', 'ir': 'voy vas va vamos vais van',
    'tener': 'tengo tienes tiene tenemos tenéis tienen', 'hacer': 'hago haces hace hacemos hacéis hacen', 'poner': 'pongo pones pone ponemos ponéis ponen',
    'salir': 'salgo sales sale salimos salís salen', 'venir': 'vengo vienes viene venimos venís vienen', 'decir': 'digo dices dice decimos decís dicen',
    'traer': 'traigo traes trae traemos traéis traen', 'caer': 'caigo caes cae caemos caéis caen', 'oír': 'oigo oyes oye oímos oís oyen',
    'dar': 'doy das da damos dais dan', 'ver': 'veo ves ve vemos veis ven', 'saber': 'sé sabes sabe sabemos sabéis saben',
    'reír': 'río ríes ríe reímos reís ríen', 'sonreír': 'sonrío sonríes sonríe sonreímos sonreís sonríen',
    'enviar': 'envío envías envía enviamos enviáis envían', 'esquiar': 'esquío esquías esquía esquiamos esquiáis esquían',
    'oler': 'huelo hueles huele olemos oléis huelen', 'jugar': 'juego juegas juega jugamos jugáis juegan',
    'freír': 'frío fríes fríe freímos freís fríen', 'enfriar': 'enfrío enfrías enfría enfriamos enfriáis enfrían',
    'prohibir': 'prohíbo prohíbes prohíbe prohibimos prohibís prohíben', 'torcer': 'tuerzo tuerces tuerce torcemos torcéis tuercen',
    'reunirse': 'reúno reúnes reúne reunimos reunís reúnen', 'reunir': 'reúno reúnes reúne reunimos reunís reúnen',
}
IRR_PAST = {
    'ser': 'fui fuiste fue fuimos fuisteis fueron', 'ir': 'fui fuiste fue fuimos fuisteis fueron', 'dar': 'di diste dio dimos disteis dieron',
    'ver': 'vi viste vio vimos visteis vieron', 'hacer': 'hice hiciste hizo hicimos hicisteis hicieron',
    'freír': 'freí freíste frio freímos freísteis frieron',
    'reír': 'reí reíste rio reímos reísteis rieron', 'sonreír': 'sonreí sonreíste sonrió sonreímos sonreísteis sonrieron',
}
# Gốc mạnh: thân + e, iste, o, imos, isteis, ieron
STRONG = {'estar': 'estuv', 'tener': 'tuv', 'poder': 'pud', 'poner': 'pus', 'venir': 'vin', 'querer': 'quis', 'saber': 'sup', 'andar': 'anduv',
          'decir': 'dij', 'traer': 'traj', 'conducir': 'conduj', 'traducir': 'traduj', 'producir': 'produj', 'reducir': 'reduj'}
PARTICIPLE = {'hacer': 'hecho', 'decir': 'dicho', 'ver': 'visto', 'poner': 'puesto', 'volver': 'vuelto', 'devolver': 'devuelto', 'escribir': 'escrito',
              'abrir': 'abierto', 'morir': 'muerto', 'romper': 'roto', 'descubrir': 'descubierto', 'resolver': 'resuelto', 'ir': 'ido',
              'envolver': 'envuelto', 'freír': 'frito'}
# Động từ ghép chia theo động từ gốc
COMPOUND = {'mantener': 'tener', 'obtener': 'tener', 'contener': 'tener', 'proponer': 'poner', 'suponer': 'poner', 'componer': 'poner'}


def _last(stem, old, new):
    i = stem.rindex(old)
    return stem[:i] + new + stem[i + 1:]


def conjugate(inf, change=None):
    """change: 'ie', 'ue', 'i' cho động từ đổi nguyên âm gốc."""
    reflexive = inf.endswith('se')
    base = inf[:-2] if reflexive else inf
    pre = ''
    root = base
    if base in COMPOUND:
        root = COMPOUND[base]
        pre = base[:-len(root)]
    end = base[-2:].replace('í', 'i')
    stem = base[:-2]
    vowels = 'aeiouáéíóú'

    # presente
    if base in IRR_PRESENT or root in IRR_PRESENT:
        present = [pre + f for f in IRR_PRESENT.get(root, IRR_PRESENT.get(base, '')).split()]
        if pre and root in ('tener', 'poner'):
            present = [pre + f for f in IRR_PRESENT[root].split()]
    else:
        strong = stem
        if change:
            old = 'o' if change == 'ue' else 'e'
            strong = _last(stem, old, change)
        stems = [strong, strong, strong, stem, stem, strong]
        present = [s + e for s, e in zip(stems, PRESENT[end])]
        if base.endswith(('cer', 'cir')) and len(base) > 3 and base[-4] in vowels and base not in ('cocer',):
            present[0] = stem[:-1] + 'zco'
        elif base.endswith(('ger', 'gir')):
            present[0] = stems[0][:-1] + 'jo'
        elif base.endswith('guir'):
            present[0] = stems[0][:-1] + 'o'
        elif base.endswith('uir'):
            present = [stem + e for e in ['yo', 'yes', 'ye', 'imos', 'ís', 'yen']]

    # pretérito indefinido
    if base in IRR_PAST:
        past = IRR_PAST[base].split()
    elif root in STRONG:
        s = STRONG[root]
        third = 'eron' if s.endswith('j') else 'ieron'
        past = [pre + s + e for e in ['e', 'iste', 'o', 'imos', 'isteis', third]]
        if root == 'decir' and pre:
            past = [pre + f for f in past]
    else:
        past = [stem + e for e in PAST[end]]
        if base.endswith('car'):
            past[0] = stem[:-1] + 'qué'
        elif base.endswith('gar'):
            past[0] = stem + 'ué'
        elif base.endswith('zar'):
            past[0] = stem[:-1] + 'cé'
        if end in ('er', 'ir') and stem and stem[-1] in 'aeo':
            past = [stem + e for e in ['í', 'íste', 'yó', 'ímos', 'ísteis', 'yeron']]
        elif base.endswith('uir') and not base.endswith('guir'):
            past = [stem + e for e in ['í', 'iste', 'yó', 'imos', 'isteis', 'yeron']]
        if end == 'ir' and change:
            weak = _last(stem, 'o', 'u') if change == 'ue' else _last(stem, 'e', 'i')
            past[2], past[5] = weak + 'ió', weak + 'ieron'

    # imperfecto
    special = {'ser': 'era eras era éramos erais eran', 'ir': 'iba ibas iba íbamos ibais iban', 'ver': 'veía veías veía veíamos veíais veían'}
    imperfect = special[base].split() if base in special else [stem + e for e in IMPERFECT[end]]

    # perfecto
    if base in PARTICIPLE:
        part = PARTICIPLE[base]
    elif root in PARTICIPLE:
        part = pre + PARTICIPLE[root]
    elif end == 'ar':
        part = stem + 'ado'
    elif stem and stem[-1] in 'aeo':
        part = stem + 'ído'
    else:
        part = stem + 'ido'
    perfect = [f'{h} {part}' for h in HABER]

    tenses = {'presente': present, 'indefinido': past, 'imperfecto': imperfect, 'perfecto': perfect}
    if reflexive:
        tenses = {k: [f'{p} {f}' for p, f in zip(PRON, v)] for k, v in tenses.items()}
    return tenses


if __name__ == '__main__':
    def check(verb, tense, expected, change=None):
        got = ' '.join(conjugate(verb, change)[tense])
        assert got == expected, f'{verb} {tense}: {got} != {expected}'
    check('hablar', 'indefinido', 'hablé hablaste habló hablamos hablasteis hablaron')
    check('comer', 'imperfecto', 'comía comías comía comíamos comíais comían')
    check('buscar', 'indefinido', 'busqué buscaste buscó buscamos buscasteis buscaron')
    check('empezar', 'presente', 'empiezo empiezas empieza empezamos empezáis empiezan', 'ie')
    check('empezar', 'indefinido', 'empecé empezaste empezó empezamos empezasteis empezaron', 'ie')
    check('dormir', 'indefinido', 'dormí dormiste durmió dormimos dormisteis durmieron', 'ue')
    check('pedir', 'presente', 'pido pides pide pedimos pedís piden', 'i')
    check('pedir', 'indefinido', 'pedí pediste pidió pedimos pedisteis pidieron', 'i')
    check('leer', 'indefinido', 'leí leíste leyó leímos leísteis leyeron')
    check('leer', 'perfecto', 'he leído has leído ha leído hemos leído habéis leído han leído')
    check('tener', 'indefinido', 'tuve tuviste tuvo tuvimos tuvisteis tuvieron')
    check('mantener', 'presente', 'mantengo mantienes mantiene mantenemos mantenéis mantienen')
    check('traducir', 'indefinido', 'traduje tradujiste tradujo tradujimos tradujisteis tradujeron')
    check('traducir', 'presente', 'traduzco traduces traduce traducimos traducís traducen')
    check('construir', 'presente', 'construyo construyes construye construimos construís construyen')
    check('recoger', 'presente', 'recojo recoges recoge recogemos recogéis recogen')
    check('seguir', 'presente', 'sigo sigues sigue seguimos seguís siguen', 'i')
    check('seguir', 'indefinido', 'seguí seguiste siguió seguimos seguisteis siguieron', 'i')
    check('ser', 'imperfecto', 'era eras era éramos erais eran')
    check('volver', 'perfecto', 'he vuelto has vuelto ha vuelto hemos vuelto habéis vuelto han vuelto', 'ue')
    check('ducharse', 'indefinido', 'me duché te duchaste se duchó nos duchamos os duchasteis se ducharon')
    check('torcerse', 'presente', 'me tuerzo te tuerces se tuerce nos torcemos os torcéis se tuercen', 'ue')
    check('envolver', 'perfecto', 'he envuelto has envuelto ha envuelto hemos envuelto habéis envuelto han envuelto', 'ue')
    check('freír', 'imperfecto', 'freía freías freía freíamos freíais freían')
    check('enfriarse', 'indefinido', 'me enfrié te enfriaste se enfrió nos enfriamos os enfriasteis se enfriaron')
    check('prohibir', 'indefinido', 'prohibí prohibiste prohibió prohibimos prohibisteis prohibieron')
    print('OK')
