"""Chia động từ tiếng Tây Ban Nha: presente, indefinido, imperfecto, perfecto; từ B1 thêm futuro, condicional, subjuntivo
(thứ tự: yo, tú, él, nosotros, vosotros, ellos).
Chạy `python3 esconj.py` để tự kiểm tra."""

import re

PRON = ['me', 'te', 'se', 'nos', 'os', 'se']
HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han']
PRESENT = {'ar': ['o', 'as', 'a', 'amos', 'áis', 'an'], 'er': ['o', 'es', 'e', 'emos', 'éis', 'en'], 'ir': ['o', 'es', 'e', 'imos', 'ís', 'en']}
PAST = {'ar': ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], 'er': ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron']}
PAST['ir'] = PAST['er']
IMPERFECT = {'ar': ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], 'er': ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']}
IMPERFECT['ir'] = IMPERFECT['er']

IRR_PRESENT = {
    'consensuar': 'consensúo consensúas consensúa consensuamos consensuáis consensúan',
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
    'caber': 'quepo cabes cabe cabemos cabéis caben', 'valer': 'valgo vales vale valemos valéis valen',
    'confiar': 'confío confías confía confiamos confiáis confían', 'criar': 'crío crías cría criamos criáis crían',
    'ampliar': 'amplío amplías amplía ampliamos ampliáis amplían', 'guiar': 'guío guías guía guiamos guiáis guían',
    'vaciar': 'vacío vacías vacía vaciamos vaciáis vacían', 'continuar': 'continúo continúas continúa continuamos continuáis continúan',
    'actuar': 'actúo actúas actúa actuamos actuáis actúan', 'graduar': 'gradúo gradúas gradúa graduamos graduáis gradúan',
    'averiar': 'averío averías avería averiamos averiáis averían',
    'reunirse': 'reúno reúnes reúne reunimos reunís reúnen', 'reunir': 'reúno reúnes reúne reunimos reunís reúnen',
}
IRR_PAST = {
    'ser': 'fui fuiste fue fuimos fuisteis fueron', 'ir': 'fui fuiste fue fuimos fuisteis fueron', 'dar': 'di diste dio dimos disteis dieron',
    'ver': 'vi viste vio vimos visteis vieron', 'hacer': 'hice hiciste hizo hicimos hicisteis hicieron',
    'freír': 'freí freíste frio freímos freísteis frieron',
    'reír': 'reí reíste rio reímos reísteis rieron', 'sonreír': 'sonreí sonreíste sonrió sonreímos sonreísteis sonrieron',
}
# Gốc mạnh: thân + e, iste, o, imos, isteis, ieron
STRONG = {'estar': 'estuv', 'tener': 'tuv', 'poder': 'pud', 'poner': 'pus', 'venir': 'vin', 'querer': 'quis', 'saber': 'sup', 'andar': 'anduv', 'caber': 'cup',
          'decir': 'dij', 'traer': 'traj', 'conducir': 'conduj', 'traducir': 'traduj', 'producir': 'produj', 'reducir': 'reduj', 'introducir': 'introduj'}
PARTICIPLE = {'desenvolver': 'desenvuelto', 'hacer': 'hecho', 'decir': 'dicho', 'ver': 'visto', 'poner': 'puesto', 'volver': 'vuelto', 'devolver': 'devuelto', 'escribir': 'escrito',
              'abrir': 'abierto', 'morir': 'muerto', 'romper': 'roto', 'descubrir': 'descubierto', 'resolver': 'resuelto', 'ir': 'ido',
              'envolver': 'envuelto', 'freír': 'frito',
              'describir': 'descrito', 'cubrir': 'cubierto', 'inscribir': 'inscrito', 'suscribir': 'suscrito', 'revolver': 'revuelto'}
# Động từ ghép chia theo động từ gốc
COMPOUND = {'deponer': 'poner', 'mantener': 'tener', 'obtener': 'tener', 'contener': 'tener', 'proponer': 'poner', 'suponer': 'poner', 'componer': 'poner',
            'imponer': 'poner', 'exponer': 'poner', 'disponer': 'poner', 'oponer': 'poner', 'detener': 'tener', 'sostener': 'tener',
            'entretener': 'tener', 'convenir': 'venir', 'intervenir': 'venir', 'prevenir': 'venir', 'atraer': 'traer',
            'distraer': 'traer', 'deshacer': 'hacer', 'rehacer': 'hacer'}

FUTURE = {'tener': 'tendr', 'poner': 'pondr', 'salir': 'saldr', 'venir': 'vendr', 'hacer': 'har', 'decir': 'dir', 'poder': 'podr',
          'querer': 'querr', 'saber': 'sabr', 'caber': 'cabr', 'valer': 'valdr'}
SUBJUNCTIVE = {
    'consensuar': 'consensúe consensúes consensúe consensuemos consensuéis consensúen',
    'ser': 'sea seas sea seamos seáis sean', 'estar': 'esté estés esté estemos estéis estén', 'ir': 'vaya vayas vaya vayamos vayáis vayan',
    'saber': 'sepa sepas sepa sepamos sepáis sepan', 'dar': 'dé des dé demos deis den',
    'reír': 'ría rías ría riamos riáis rían', 'sonreír': 'sonría sonrías sonría sonriamos sonriáis sonrían',
    'freír': 'fría frías fría friamos friáis frían', 'oler': 'huela huelas huela olamos oláis huelan',
    'jugar': 'juegue juegues juegue juguemos juguéis jueguen', 'torcer': 'tuerza tuerzas tuerza torzamos torzáis tuerzan',
    'prohibir': 'prohíba prohíbas prohíba prohibamos prohibáis prohíban', 'reunir': 'reúna reúnas reúna reunamos reunáis reúnan',
    'averiar': 'averíe averíes averíe averiemos averiéis averíen',
    'enviar': 'envíe envíes envíe enviemos enviéis envíen', 'esquiar': 'esquíe esquíes esquíe esquiemos esquiéis esquíen',
    'enfriar': 'enfríe enfríes enfríe enfriemos enfriéis enfríen', 'confiar': 'confíe confíes confíe confiemos confiéis confíen',
    'criar': 'críe críes críe criemos criéis críen', 'ampliar': 'amplíe amplíes amplíe ampliemos ampliéis amplíen',
    'guiar': 'guíe guíes guíe guiemos guiéis guíen', 'vaciar': 'vacíe vacíes vacíe vaciemos vaciéis vacíen',
    'continuar': 'continúe continúes continúe continuemos continuéis continúen', 'actuar': 'actúe actúes actúe actuemos actuéis actúen',
    'graduar': 'gradúe gradúes gradúe graduemos graduéis gradúen',
}


def _last(stem, old, new):
    i = stem.rindex(old)
    return stem[:i] + new + stem[i + 1:]


def _subjunctive(base, root, pre, end, change, present):
    if base in SUBJUNCTIVE:
        return SUBJUNCTIVE[base].split()
    if base == 'ver':
        return 'vea veas vea veamos veáis vean'.split()
    endings = ['e', 'es', 'e', 'emos', 'éis', 'en'] if end == 'ar' else ['a', 'as', 'a', 'amos', 'áis', 'an']
    yo = present[0]
    strong = yo[:-1]
    plain = base[:-2]
    if change and yo.endswith('o') and not yo.endswith(('go', 'zco')):
        # nosotros, vosotros quay về gốc thường; động từ -ir đổi e→i, o→u
        if end == 'ir':
            plain = _last(plain, 'o', 'u') if change == 'ue' else _last(plain, 'e', 'i')
        if base.endswith(('ger', 'gir', 'cer', 'cir')) and strong.endswith(('j', 'z')):
            plain = plain[:-1] + strong[-1]
        elif base.endswith('guir'):
            plain = plain[:-1]
        weak = plain
    else:
        weak = strong
    stems = [strong, strong, strong, weak, weak, strong]
    if base.endswith('car'):
        stems = [s[:-1] + 'qu' for s in stems]
    elif base.endswith('guar'):
        stems = [s[:-1] + 'ü' for s in stems]
    elif base.endswith('gar'):
        stems = [s + 'u' for s in stems]
    elif base.endswith('zar'):
        stems = [s[:-1] + 'c' for s in stems]
    return [s + e for s, e in zip(stems, endings)]


def _accent_last(stem):
    """Đánh dấu trọng âm lên nguyên âm cuối của gốc: habla → hablá, comie → comié."""
    plain = {'a': 'á', 'e': 'é', 'i': 'í', 'o': 'ó', 'u': 'ú'}
    return stem[:-1] + plain.get(stem[-1], stem[-1])


def conjugate(inf, change=None, advanced=False, upper=False):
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
        elif base.endswith(('cer', 'cir')):
            present[0] = stems[0][:-1] + 'zo'
        elif base.endswith(('ger', 'gir')):
            present[0] = stems[0][:-1] + 'jo'
        elif base.endswith('guir'):
            present[0] = stems[0][:-1] + 'o'
        elif base.endswith('uir'):
            present = [stem + e for e in ['yo', 'yes', 'ye', 'imos', 'ís', 'yen']]

    # pretérito indefinido
    if base in IRR_PAST:
        past = IRR_PAST[base].split()
    elif root in IRR_PAST:
        past = [pre + f for f in IRR_PAST[root].split()]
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

    if end in ('er', 'ir'):  # sau ñ, ll bỏ chữ i: ciñó, escabulleron
        past = [re.sub(r'(ñ|ll)i(ó|eron)$', r'\1\2', f) for f in past]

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
    if advanced:
        future = pre + FUTURE[root] if root in FUTURE else base.replace('í', 'i')
        tenses['futuro'] = [future + e for e in ['é', 'ás', 'á', 'emos', 'éis', 'án']]
        tenses['condicional'] = [future + e for e in ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']]
        tenses['subjuntivo'] = _subjunctive(base, root, pre, end, change, present)

    if upper:
        # imperfecto de subjuntivo (-ra) suy từ ngôi ellos của indefinido
        stem_ra = past[5][:-3]
        accented = _accent_last(stem_ra)
        tenses['imperfecto de subjuntivo'] = [stem_ra + 'ra', stem_ra + 'ras', stem_ra + 'ra', accented + 'ramos', stem_ra + 'rais', stem_ra + 'ran']
        tenses['pluscuamperfecto de subjuntivo'] = [f'{h} {part}' for h in ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran']]
        tenses['condicional compuesto'] = [f'{h} {part}' for h in ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían']]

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
    def adv(verb, tense, expected, change=None):
        got = ' '.join(conjugate(verb, change, True)[tense])
        assert got == expected, f'{verb} {tense}: {got} != {expected}'
    adv('hablar', 'subjuntivo', 'hable hables hable hablemos habléis hablen')
    adv('tener', 'futuro', 'tendré tendrás tendrá tendremos tendréis tendrán')
    adv('mantener', 'condicional', 'mantendría mantendrías mantendría mantendríamos mantendríais mantendrían')
    adv('deshacer', 'indefinido', 'deshice deshiciste deshizo deshicimos deshicisteis deshicieron')
    adv('oír', 'futuro', 'oiré oirás oirá oiremos oiréis oirán')
    adv('pensar', 'subjuntivo', 'piense pienses piense pensemos penséis piensen', 'ie')
    adv('dormir', 'subjuntivo', 'duerma duermas duerma durmamos durmáis duerman', 'ue')
    adv('pedir', 'subjuntivo', 'pida pidas pida pidamos pidáis pidan', 'i')
    adv('seguir', 'subjuntivo', 'siga sigas siga sigamos sigáis sigan', 'i')
    adv('elegir', 'subjuntivo', 'elija elijas elija elijamos elijáis elijan', 'i')
    adv('empezar', 'subjuntivo', 'empiece empieces empiece empecemos empecéis empiecen', 'ie')
    adv('jugar', 'subjuntivo', 'juegue juegues juegue juguemos juguéis jueguen', 'ue')
    adv('buscar', 'subjuntivo', 'busque busques busque busquemos busquéis busquen')
    adv('volver', 'subjuntivo', 'vuelva vuelvas vuelva volvamos volváis vuelvan', 'ue')
    adv('conocer', 'subjuntivo', 'conozca conozcas conozca conozcamos conozcáis conozcan')
    adv('convencer', 'subjuntivo', 'convenza convenzas convenza convenzamos convenzáis convenzan')
    adv('tener', 'subjuntivo', 'tenga tengas tenga tengamos tengáis tengan')
    adv('averiguar', 'subjuntivo', 'averigüe averigües averigüe averigüemos averigüéis averigüen')
    adv('quejarse', 'subjuntivo', 'me queje te quejes se queje nos quejemos os quejéis se quejen')
    def up(verb, expected, change=None):
        got = ' '.join(conjugate(verb, change, True, True)['imperfecto de subjuntivo'])
        assert got == expected, f'{verb}: {got} != {expected}'
    up('hablar', 'hablara hablaras hablara habláramos hablarais hablaran')
    up('tener', 'tuviera tuvieras tuviera tuviéramos tuvierais tuvieran')
    up('ser', 'fuera fueras fuera fuéramos fuerais fueran')
    up('decir', 'dijera dijeras dijera dijéramos dijerais dijeran')
    up('leer', 'leyera leyeras leyera leyéramos leyerais leyeran')
    up('pedir', 'pidiera pidieras pidiera pidiéramos pidierais pidieran', 'i')
    up('dormir', 'durmiera durmieras durmiera durmiéramos durmierais durmieran', 'ue')
    up('ponerse', 'me pusiera te pusieras se pusiera nos pusiéramos os pusierais se pusieran')
    check('ser', 'imperfecto', 'era eras era éramos erais eran')
    check('volver', 'perfecto', 'he vuelto has vuelto ha vuelto hemos vuelto habéis vuelto han vuelto', 'ue')
    check('ducharse', 'indefinido', 'me duché te duchaste se duchó nos duchamos os duchasteis se ducharon')
    check('torcerse', 'presente', 'me tuerzo te tuerces se tuerce nos torcemos os torcéis se tuercen', 'ue')
    check('envolver', 'perfecto', 'he envuelto has envuelto ha envuelto hemos envuelto habéis envuelto han envuelto', 'ue')
    check('freír', 'imperfecto', 'freía freías freía freíamos freíais freían')
    check('enfriarse', 'indefinido', 'me enfrié te enfriaste se enfrió nos enfriamos os enfriasteis se enfriaron')
    check('prohibir', 'indefinido', 'prohibí prohibiste prohibió prohibimos prohibisteis prohibieron')
    print('OK')
