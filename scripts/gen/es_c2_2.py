from functools import partial
from esb2 import unit as _unit

unit = partial(_unit, level='C2')

unit(5, 'Chính trị và quyền lực', 'Politics and power', """
comicios|los|cuộc bầu cử|elections|n|Los comicios serán en mayo.|Bầu cử diễn ra vào tháng Năm.|The elections are in May.
sufragio|el|quyền bầu cử|suffrage|n|Lucharon por el sufragio.|Họ đấu tranh cho quyền bầu cử.|They fought for suffrage.
plebiscito|el|trưng cầu dân ý|plebiscite|n|Convocaron un plebiscito.|Họ tổ chức trưng cầu.|They called a plebiscite.
hemiciclo|el|phòng họp nghị viện|parliamentary chamber|n|El hemiciclo estaba lleno.|Phòng họp chật kín.|The chamber was packed.
bancada|la|khối nghị sĩ cùng đảng|party benches|n|La bancada aplaudió.|Khối nghị sĩ vỗ tay.|The party benches applauded.
edil|el|ủy viên hội đồng thành phố|town councillor|n|El edil presentó su renuncia.|Ủy viên hội đồng xin từ chức.|The councillor resigned.
consistorio|el|tòa thị chính|town council|n|El consistorio aprobó el plan.|Tòa thị chính thông qua kế hoạch.|The council approved the plan.
magnate|el|ông trùm tài phiệt|tycoon|n|Un magnate de la prensa.|Trùm báo chí.|A press tycoon.
cacique|el|cường hào địa phương|local political boss|n|El cacique controlaba los votos.|Cường hào thao túng phiếu.|The boss controlled the votes.
nepotismo|el|gia đình trị|nepotism|n|Lo acusan de nepotismo.|Bị cáo buộc ưu ái người nhà.|He is accused of nepotism.
clientelismo|el|chính trị ban ơn đổi phiếu|clientelism|n|El clientelismo persiste.|Nạn ban ơn đổi phiếu vẫn còn.|Clientelism persists.
oligarquía|la|chế độ đầu sỏ|oligarchy|n|Manda una oligarquía.|Một nhóm đầu sỏ cầm quyền.|An oligarchy rules.
demagogia|la|mị dân|demagoguery|n|Eso es pura demagogia.|Đó thuần túy là mị dân.|That is pure demagoguery.
sedición|la|tội nổi loạn|sedition|n|Juzgados por sedición.|Bị xử tội nổi loạn.|Tried for sedition.
asonada|la|cuộc bạo loạn quân sự|military uprising|n|La asonada fracasó.|Cuộc bạo loạn thất bại.|The uprising failed.
tránsfuga|el|kẻ đảo đảng|party defector|n|Un tránsfuga cambió la mayoría.|Một kẻ đảo đảng làm đổi đa số.|A defector changed the majority.
correligionario|el|đồng chí cùng phe|fellow party member|n|Lo defendieron sus correligionarios.|Người cùng phe bênh ông.|His party colleagues defended him.
componenda|la|thỏa hiệp mờ ám|shady deal|n|Todo fue una componenda.|Tất cả là thỏa hiệp mờ ám.|It was all a shady deal.
moción|la|kiến nghị, đề nghị biểu quyết|motion|n|Presentaron una moción de censura.|Họ đệ kiến nghị bất tín nhiệm.|They tabled a no-confidence motion.
enmienda|la|tu chính|amendment|n|La enmienda fue rechazada.|Tu chính bị bác.|The amendment was rejected.
escrutar||kiểm phiếu; dò xét|to count votes|v|Aún están escrutando los votos.|Vẫn đang kiểm phiếu.|They are still counting votes.
deponer||phế truất|to depose|v:|Depusieron al dictador.|Họ phế truất nhà độc tài.|They deposed the dictator.
sobornar||hối lộ|to bribe|v|Intentó sobornar al juez.|Định hối lộ thẩm phán.|He tried to bribe the judge.
medrar||phất lên (bằng luồn lọt)|to climb socially|v|Medró a la sombra del poder.|Phất lên nhờ núp bóng quyền lực.|He rose in the shadow of power.
consensuar||đạt đồng thuận về|to agree by consensus|v|Consensuaron el texto.|Họ thống nhất văn bản.|They agreed the text.
enconar||làm gay gắt thêm|to embitter|v|La medida enconó los ánimos.|Biện pháp làm lòng người thêm gay gắt.|The measure embittered feelings.
arreciar||dữ dội thêm|to intensify|v|Arrecian las críticas.|Chỉ trích ngày càng dữ.|Criticism is intensifying.
acérrimo||trung kiên, kịch liệt|staunch|a|Un defensor acérrimo.|Người ủng hộ trung kiên.|A staunch defender.
recalcitrante||ngoan cố|recalcitrant|a|Un sector recalcitrante.|Nhóm ngoan cố.|A diehard faction.
proclive||có khuynh hướng|prone, inclined|a|Es proclive a pactar.|Ông ta thiên về thỏa hiệp.|He is inclined to make deals.
díscolo||khó bảo, hay chống|unruly|a|Un diputado díscolo.|Nghị sĩ hay làm trái đảng.|A rebellious MP.
espurio||không chính đáng|spurious|a|Hay intereses espurios.|Có những lợi ích không chính đáng.|There are illegitimate interests.
vitalicio||trọn đời|lifelong|a|Un cargo vitalicio.|Chức vụ trọn đời.|A post for life.
""", [
  ('si-bien', 'Tuy rằng: si bien', 'Although: si bien', 'si bien + indicativo',
   'Nhượng bộ trang trọng, luôn đi với indicativo.',
   'Formal concession, always indicative.',
   [('Si bien ganó, no tiene mayoría.', 'Tuy thắng nhưng không có đa số.', 'Although he won, he lacks a majority.'),
    ('La ley es útil, si bien llega tarde.', 'Luật hữu ích, tuy đến muộn.', 'The law is useful, though late.'),
    ('Si bien hubo protestas, se aprobó.', 'Dù có phản đối vẫn được thông qua.', 'Despite protests, it passed.')],
   [('c', 'Si bien', 'es', 'legal, no es justo.', ['es', 'sea', 'fuera'], 'Hợp pháp nhưng không công bằng.', 'Though legal, it is not fair.'),
    ('c', 'Aceptó,', 'si bien', 'con reservas.', ['si bien', 'bien si', 'si no'], 'Nhận lời, tuy dè dặt.', 'He accepted, albeit with reservations.'),
    ('c', 'Si bien no', 'votó', ', apoya el texto.', ['votó', 'vote', 'votara'], 'Tuy không bỏ phiếu vẫn ủng hộ.', 'Though he did not vote, he backs it.'),
    ('o', 'Si bien el plan es caro resulta necesario.', 'Kế hoạch tuy tốn nhưng cần.', 'Though costly, the plan is needed.')]),
  ('cuando-no', 'Nếu không muốn nói là: cuando no', 'If not: cuando no', 'A, cuando no B',
   'B còn nặng hơn A.',
   'B is even stronger than A.',
   [('Fue torpe, cuando no ilegal.', 'Vụng về, nếu không muốn nói là phạm luật.', 'It was clumsy, if not illegal.'),
    ('Reciben indiferencia, cuando no desprecio.', 'Họ nhận sự thờ ơ, thậm chí khinh rẻ.', 'They meet indifference, if not contempt.'),
    ('Es ingenuo, cuando no cínico.', 'Ngây thơ, nếu không phải trơ trẽn.', 'It is naive, if not cynical.')],
   [('c', 'La gestión fue mala,', 'cuando no', 'desastrosa.', ['cuando no', 'si cuando', 'no cuando'], 'Quản lý tệ, nếu không muốn nói là thảm hại.', 'The management was bad, if not disastrous.'),
    ('c', 'Hay desinterés, cuando no', 'rechazo', '.', ['rechazo', 'rechazan', 'rechazando'], 'Có thờ ơ, thậm chí bài bác.', 'There is apathy, if not rejection.'),
    ('c', 'Responden tarde,', 'cuando', 'no con evasivas.', ['cuando', 'como', 'donde'], 'Trả lời muộn, nếu không thì lảng tránh.', 'They reply late, if not evasively.'),
    ('o', 'Su propuesta es vaga cuando no contradictoria.', 'Đề xuất mơ hồ, thậm chí mâu thuẫn.', 'His proposal is vague, if not contradictory.')]),
  ('el-que-subj', 'Việc… : el que + subjuntivo', 'The fact that: el que', 'el (hecho de) que + subjuntivo + verbo principal',
   'Đưa cả mệnh đề lên làm chủ ngữ.',
   'Turns a clause into the subject.',
   [('El que dimita no resuelve nada.', 'Việc ông ta từ chức chẳng giải quyết gì.', 'His resigning solves nothing.'),
    ('El que no haya quórum es grave.', 'Việc không đủ số đại biểu là nghiêm trọng.', 'The lack of a quorum is serious.'),
    ('Me preocupa el que nadie proteste.', 'Tôi lo việc không ai phản đối.', 'It worries me that no one protests.')],
   [('c', 'El que', 'gane', 'no cambia el problema.', ['gane', 'gana', 'ganará'], 'Ông ta có thắng cũng không đổi vấn đề.', 'His winning does not change the problem.'),
    ('c', '', 'El que', 'se abstengan es significativo.', ['El que', 'Lo cual', 'Quien de'], 'Việc họ bỏ phiếu trắng là đáng chú ý.', 'Their abstaining is telling.'),
    ('c', 'El que lo', 'sepan', 'todos agrava el caso.', ['saben', 'sepan', 'sabrán'], 'Ai cũng biết làm vụ việc thêm nặng.', 'Everyone knowing makes it worse.'),
    ('o', 'El que no respondan resulta sospechoso.', 'Họ không trả lời là đáng ngờ.', 'Their not replying is suspicious.')]),
], [
  ('mocion', 'Đêm biểu quyết', 'The night of the vote', [
    (None, 'La moción de censura llegó al hemiciclo en una atmósfera crispada.', 'Kiến nghị bất tín nhiệm ra nghị viện trong không khí căng thẳng.', 'The no-confidence motion reached a tense chamber.'),
    (None, 'El gobierno confiaba en sus correligionarios, si bien había dos diputados díscolos.', 'Chính phủ trông vào người cùng phe, tuy có hai nghị sĩ hay làm trái.', 'The government relied on its own, though two members were unruly.'),
    (None, 'Arreciaban los rumores de componendas y hasta de sobornos.', 'Tin đồn thỏa hiệp mờ ám, cả hối lộ, ngày một nhiều.', 'Rumours of shady deals, even bribes, intensified.'),
    (None, 'Al escrutar los votos, un solo tránsfuga bastó para derribar al gabinete.', 'Kiểm phiếu xong, một kẻ đảo đảng đủ lật đổ nội các.', 'When the votes were counted, a single defector brought the cabinet down.'),
  ], [('Điều gì được đồn?', 'What was rumoured?', [('Thỏa hiệp và hối lộ', 'Deals and bribes'), ('Đảo chính', 'A coup'), ('Hoãn bầu cử', 'A delay')], 0),
      ('Ai làm nội các đổ?', 'Who brought the cabinet down?', [('Một kẻ đảo đảng', 'One defector'), ('Phe đối lập đông hơn', 'A larger opposition'), ('Tòa án', 'A court')], 0)]),
])

unit(6, 'Văn chương và thủ pháp', 'Literature and style', """
soneto|el|thơ xonê|sonnet|n|Escribió un soneto.|Anh viết một bài xonê.|He wrote a sonnet.
endecasílabo|el|câu thơ mười một âm tiết|hendecasyllable|n|El verso es un endecasílabo.|Câu thơ mười một âm tiết.|The line is a hendecasyllable.
hipérbaton|el|phép đảo trật tự từ|hyperbaton|n|El hipérbaton complica la lectura.|Phép đảo từ làm khó đọc.|The inverted word order makes it hard to read.
oxímoron|el|nghịch hợp|oxymoron|n|"Silencio atronador" es un oxímoron.|“Im lặng đinh tai” là nghịch hợp.|"Deafening silence" is an oxymoron.
metonimia|la|hoán dụ|metonymy|n|Es una metonimia habitual.|Đó là hoán dụ quen thuộc.|It is a common metonymy.
anáfora|la|điệp ngữ đầu câu|anaphora|n|La anáfora marca el ritmo.|Điệp ngữ tạo nhịp.|The anaphora sets the rhythm.
aliteración|la|điệp phụ âm|alliteration|n|La aliteración imita el viento.|Điệp âm mô phỏng tiếng gió.|The alliteration mimics the wind.
epíteto|el|tính ngữ tô điểm|epithet|n|"Blanca nieve" lleva un epíteto.|“Tuyết trắng” có tính ngữ tô điểm.|"White snow" carries an epithet.
peripecia|la|biến cố, truân chuyên|incident, vicissitude|n|Cuenta las peripecias del viaje.|Kể những truân chuyên chuyến đi.|It recounts the journey's ups and downs.
andanzas|las|những cuộc phiêu bạt|wanderings, exploits|n|Las andanzas de un pícaro.|Chuyện phiêu bạt của một tên láu cá.|The exploits of a rogue.
urdimbre|la|sợi dọc; kết cấu ngầm|warp, underlying structure|n|La urdimbre del relato es compleja.|Kết cấu ngầm của truyện phức tạp.|The story's fabric is complex.
costumbrismo|el|văn phong tục|literature of local customs|n|El costumbrismo retrata la vida diaria.|Văn phong tục vẽ đời thường.|Costumbrismo portrays daily life.
esperpento|el|lối nghịch dị; thứ lố bịch|grotesque caricature|n|La escena es un esperpento.|Cảnh ấy lố bịch đến méo mó.|The scene is grotesque.
folletín|el|truyện dài kỳ mùi mẫn|serial melodrama|n|Su vida parece un folletín.|Đời anh như truyện dài kỳ.|His life reads like a melodrama.
proemio|el|lời mở đầu|preface, proem|n|El proemio anuncia el tema.|Lời mở đầu nêu chủ đề.|The preface announces the theme.
mamotreto|el|cuốn sách dày cộp|doorstop of a book|n|Se leyó aquel mamotreto.|Đọc hết cuốn dày cộp ấy.|He got through that doorstop.
juglar|el|nghệ nhân hát rong|minstrel|n|Los juglares cantaban gestas.|Nghệ nhân hát rong kể chiến công.|Minstrels sang of heroic deeds.
hilvanar||khâu lược; xâu chuỗi ý|to string ideas together|v|Hilvana anécdotas con gracia.|Xâu chuỗi giai thoại duyên dáng.|He strings anecdotes together nicely.
bosquejar||phác thảo|to sketch out|v|Bosquejó la trama.|Cô phác cốt truyện.|She sketched the plot.
destilar||chưng cất; toát lên|to exude|v|El libro destila melancolía.|Cuốn sách toát lên u hoài.|The book exudes melancholy.
pergeñar||viết nháp vội|to rough out|v|Pergeñó unas líneas.|Viết vội vài dòng.|He roughed out a few lines.
plagiar||đạo văn|to plagiarise|v|Lo acusan de plagiar la novela.|Bị tố đạo tiểu thuyết.|He is accused of plagiarising the novel.
glosar||chú giải|to gloss, comment on|v|Glosa los versos uno a uno.|Chú giải từng câu thơ.|She glosses the lines one by one.
bucólico||điền viên|pastoral, bucolic|a|Un paisaje bucólico.|Cảnh điền viên.|A pastoral landscape.
onírico||như trong mơ|dreamlike|a|Un ambiente onírico.|Không khí như mơ.|A dreamlike atmosphere.
críptico||khó hiểu, bí hiểm|cryptic|a|Un final críptico.|Kết thúc bí hiểm.|A cryptic ending.
sobrio||giản dị, tiết chế; tỉnh táo|sober, restrained|a|Una prosa sobria.|Văn xuôi tiết chế.|Restrained prose.
recargado||rườm rà|overwrought|a|Un estilo recargado.|Văn phong rườm rà.|An overwrought style.
inefable||không tả nổi|ineffable|a|Sintió una paz inefable.|Cảm thấy bình yên khó tả.|She felt an ineffable peace.
inverosímil||khó tin|implausible|a|Un giro inverosímil.|Bước ngoặt khó tin.|An implausible twist.
premonitorio||mang tính điềm báo|premonitory|a|Un sueño premonitorio.|Giấc mơ điềm báo.|A premonitory dream.
inédito||chưa công bố|unpublished|a|Un poema inédito.|Bài thơ chưa công bố.|An unpublished poem.
""", [
  ('ra-pluscuamperfecto', 'Dạng -ra thay pluscuamperfecto', 'The literary -ra pluperfect', 'el/la … que + -ra (= había + participio)',
   'Chỉ gặp trong văn viết: "que escribiera" = "que había escrito".',
   'Literary: "que escribiera" = "que había escrito".',
   [('Releyó la carta que escribiera de joven.', 'Ông đọc lại lá thư từng viết thời trẻ.', 'He reread the letter he had written when young.'),
    ('Volvió a la casa donde naciera.', 'Bà trở về ngôi nhà nơi mình sinh ra.', 'She went back to the house where she had been born.'),
    ('El poeta que fuera célebre murió solo.', 'Nhà thơ từng nổi tiếng chết trong cô độc.', 'The once famous poet died alone.')],
   [('c', 'Recordó lo que le', 'dijera', 'su padre.', ['dijera', 'diga', 'dirá'], 'Nhớ lại lời cha từng dặn.', 'He recalled what his father had told him.'),
    ('c', 'Regresó al pueblo que', 'abandonara', 'años atrás.', ['abandonara', 'abandone', 'abandonaría'], 'Trở lại ngôi làng đã rời nhiều năm trước.', 'He returned to the village he had left years before.'),
    ('c', 'El amigo que tanto la', 'ayudara', 'no vino.', ['ayudara', 'ayude', 'ayudará'], 'Người bạn từng giúp cô rất nhiều không đến.', 'The friend who had helped her so much did not come.'),
    ('o', 'Quemó los versos que escribiera en secreto.', 'Ông đốt những vần thơ từng viết lén.', 'He burned the verses he had written in secret.')]),
  ('encliticos', 'Đại từ gắn sau động từ (văn cổ)', 'Literary enclitics', 'verbo conjugado + pronombre (díjole, fuese)',
   'Lối văn cổ: "díjole" = "le dijo".',
   'Archaic style: "díjole" = "le dijo".',
   [('Acercose el caballero y saludola.', 'Hiệp sĩ tiến lại chào nàng.', 'The knight drew near and greeted her.'),
    ('Díjole que no temiera.', 'Bảo nàng đừng sợ.', 'He told her not to be afraid.'),
    ('Fuese sin mirar atrás.', 'Đi mà không ngoảnh lại.', 'He left without looking back.')],
   [('c', '"Le respondió" en estilo antiguo es "', 'respondiole', '".', ['respondiole', 'lerespondió', 'respondele'], 'Viết kiểu cổ.', 'Written the old way.'),
    ('c', '', 'Sentose', 'junto al fuego y calló.', ['Sentose', 'Siéntase', 'Sentarse'], 'Ngồi xuống bên lửa rồi im.', 'He sat by the fire and fell silent.'),
    ('c', 'Mirolos largo rato y', 'marchose', '.', ['marchose', 'márchese', 'marcharse'], 'Nhìn họ hồi lâu rồi đi.', 'He looked at them long and left.'),
    ('o', 'Preguntole el anciano de dónde venía.', 'Cụ già hỏi chàng từ đâu đến.', 'The old man asked him where he came from.')]),
  ('cuanto-todo', 'Mọi điều: cuanto', 'All that: cuanto', 'cuanto/a/os/as (+ sust.) = todo lo que',
   '"Tất cả những gì".',
   '"All that".',
   [('Le conté cuanto sabía.', 'Tôi kể hết những gì biết.', 'I told him all I knew.'),
    ('Cuantos lo leyeron lloraron.', 'Ai đọc cũng khóc.', 'All who read it wept.'),
    ('Vendió cuanto tenía.', 'Bán hết những gì có.', 'He sold all he had.')],
   [('c', 'Haré', 'cuanto', 'pueda.', ['cuanto', 'cuándo', 'cuyo'], 'Tôi sẽ làm hết sức.', 'I will do all I can.'),
    ('c', '', 'Cuantas', 'cartas envió quedaron sin respuesta.', ['Cuantas', 'Cuantos', 'Cuanto'], 'Bao nhiêu thư gửi đi đều không hồi âm.', 'All the letters she sent went unanswered.'),
    ('c', 'Todo', 'cuanto', 'dijo era cierto.', ['cuanto', 'cual', 'cuyo'], 'Mọi điều anh nói đều đúng.', 'All he said was true.'),
    ('o', 'Leía cuanto caía en sus manos.', 'Vớ được gì đọc nấy.', 'She read whatever came to hand.')]),
], [
  ('poema', 'Bài thơ trong ngăn kéo', 'The poem in the drawer', [
    (None, 'Entre los papeles del viejo maestro apareció un soneto inédito.', 'Trong giấy tờ của thầy giáo già lộ ra một bài xonê chưa công bố.', "Among the old teacher's papers an unpublished sonnet turned up."),
    (None, 'No era un texto recargado; al contrario, su prosa sobria destilaba una melancolía inefable.', 'Không rườm rà; trái lại lời giản dị toát nỗi buồn khó tả.', 'It was not overwrought; its restraint exuded an ineffable melancholy.'),
    (None, 'Hablaba de la casa donde naciera y de un amigo que nunca volvió.', 'Bài thơ nói về ngôi nhà nơi ông sinh và người bạn không trở lại.', 'It spoke of the house where he had been born and a friend who never returned.'),
    (None, 'Sus alumnos decidieron publicarlo con un breve proemio y sin glosar ni un verso.', 'Học trò quyết định in kèm lời mở ngắn, không chú giải câu nào.', 'His pupils published it with a short preface and not a line of commentary.'),
  ], [('Họ tìm thấy gì?', 'What did they find?', [('Bài xonê chưa công bố', 'An unpublished sonnet'), ('Tiểu thuyết đạo văn', 'A plagiarised novel'), ('Lá thư nợ', 'A debt letter')], 0),
      ('Học trò in thế nào?', 'How was it published?', [('Kèm lời mở ngắn', 'With a short preface'), ('Kèm chú giải dài', 'With long notes'), ('Viết lại', 'Rewritten')], 0)]),
])

unit(7, 'Tâm trạng và khí chất', 'Moods and temperament', """
desazón|la|nỗi bứt rứt|unease|n|Sentía una desazón constante.|Cứ bứt rứt không yên.|She felt a constant unease.
zozobra|la|nỗi thắc thỏm|anxiety, disquiet|n|Vivieron horas de zozobra.|Trải qua nhiều giờ thắc thỏm.|They lived through anxious hours.
congoja|la|nỗi nghẹn ngào|anguish|n|La congoja le impedía hablar.|Nghẹn ngào không nói được.|Anguish stopped him speaking.
pesadumbre|la|nỗi buồn nặng trĩu|heaviness of heart|n|Lo dijo con pesadumbre.|Nói với lòng nặng trĩu.|He said it with a heavy heart.
abatimiento|el|sự suy sụp|dejection|n|Cayó en el abatimiento.|Rơi vào suy sụp.|He sank into dejection.
tedio|el|nỗi chán chường|tedium|n|El tedio de los domingos.|Nỗi chán những ngày Chủ nhật.|The tedium of Sundays.
ojeriza|la|ác cảm|grudge, dislike|n|El jefe le tiene ojeriza.|Sếp ghét anh ta.|The boss has it in for him.
resquemor|el|nỗi ấm ức|lingering resentment|n|Quedó cierto resquemor.|Còn chút ấm ức.|Some resentment lingered.
desdén|el|sự khinh khỉnh|disdain|n|Nos miró con desdén.|Nhìn chúng tôi khinh khỉnh.|He looked at us with disdain.
entereza|la|sự vững vàng|fortitude|n|Afrontó el golpe con entereza.|Đón cú sốc vững vàng.|She faced the blow with fortitude.
arrojo|el|sự quả cảm|daring|n|Actuó con arrojo.|Hành động quả cảm.|He acted boldly.
pudor|el|sự e thẹn, kín đáo|modesty, reserve|n|Habló sin pudor.|Nói không chút ngượng.|He spoke without any reserve.
bochorno|el|sự ngượng chín; trời oi|embarrassment; sultriness|n|Qué bochorno pasé.|Tôi ngượng chín người.|I was so embarrassed.
pasmo|el|sự sửng sốt|astonishment|n|Para pasmo de todos, dimitió.|Trước sự sửng sốt của mọi người, ông từ chức.|To everyone's astonishment, he resigned.
júbilo|el|niềm hân hoan|jubilation|n|Hubo gritos de júbilo.|Vang tiếng reo hân hoan.|There were shouts of joy.
frenesí|el|cơn cuồng nhiệt|frenzy|n|Bailaban con frenesí.|Nhảy cuồng nhiệt.|They danced in a frenzy.
ofuscación|la|cơn mờ mắt|blind confusion|n|Actuó en un momento de ofuscación.|Hành động lúc mờ mắt.|He acted in a moment of blind confusion.
abrumar||làm choáng ngợp|to overwhelm|v|Me abruma tanta atención.|Quan tâm quá làm tôi ngợp.|So much attention overwhelms me.
desconcertar||làm bối rối|to disconcert|v:ie|Su calma nos desconcierta.|Sự bình thản của anh làm chúng tôi bối rối.|His calm disconcerts us.
anonadar||làm sững sờ|to stun|v|La noticia lo anonadó.|Tin ấy làm anh sững sờ.|The news stunned him.
amilanarse||chùn bước|to be daunted|v|No se amilana ante nada.|Chẳng chùn bước trước điều gì.|Nothing daunts her.
envalentonarse||làm liều vì được đà|to grow bold|v|Se envalentonó con el aplauso.|Được vỗ tay liền bạo hơn.|The applause emboldened him.
enternecer||làm mủi lòng|to move to tenderness|v|Su gesto me enterneció.|Cử chỉ ấy làm tôi mủi lòng.|The gesture touched me.
exasperar||làm phát điên|to exasperate|v|Su lentitud exaspera.|Sự chậm chạp làm phát điên.|His slowness is exasperating.
crispar||làm căng thẳng|to put on edge|v|El ruido me crispa los nervios.|Tiếng ồn làm tôi căng thẳng.|The noise sets my nerves on edge.
sosegar||trấn an|to calm|v:ie|La música lo sosiega.|Âm nhạc làm anh bình tâm.|Music calms him.
aplacar||xoa dịu|to placate|v|Nada aplacó su ira.|Không gì xoa được cơn giận.|Nothing placated his anger.
impertérrito||không hề nao núng|unflinching|a|Siguió impertérrito.|Vẫn thản nhiên không nao núng.|He carried on unmoved.
estupefacto||sững sờ|flabbergasted|a|Nos quedamos estupefactos.|Chúng tôi sững người.|We were flabbergasted.
cabizbajo||cúi đầu ủ rũ|crestfallen|a|Volvió cabizbajo.|Trở về ủ rũ.|He came back crestfallen.
ufano||hí hửng, tự đắc|proud, pleased with oneself|a|Andaba muy ufano.|Đi đứng hí hửng.|He strutted about pleased with himself.
irascible||dễ nổi nóng|irascible|a|Es un hombre irascible.|Ông ấy dễ nổi nóng.|He is an irascible man.
""", [
  ('ni-que', 'Làm như thể: ¡ni que…!', 'Anyone would think', '¡Ni que + imperfecto de subjuntivo!',
   'Mỉa: "làm như thể…".',
   'Ironic: "anyone would think…".',
   [('¡Ni que fueras el dueño!', 'Làm như bạn là chủ vậy!', 'Anyone would think you owned the place!'),
    ('¡Ni que me debieras dinero!', 'Cứ như nợ tiền tôi!', 'You act as if you owed me money!'),
    ('¡Ni que hubiera pasado una desgracia!', 'Làm như có tai họa không bằng!', 'You would think a disaster had happened!')],
   [('c', '¡Ni que', 'fuera', 'tan grave!', ['fuera', 'es', 'será'], 'Làm như nghiêm trọng lắm!', 'As if it were that serious!'),
    ('c', '¡', 'Ni que', 'no nos conociéramos!', ['Ni que', 'No que', 'Ni si'], 'Cứ như ta không quen biết!', 'As if we did not know each other!'),
    ('c', '¡Ni que', 'tuvieras', 'cien años!', ['tienes', 'tuvieras', 'tendrás'], 'Làm như bạn trăm tuổi!', 'You would think you were a hundred!'),
    ('o', '¡Ni que se acabara el mundo!', 'Làm như tận thế vậy!', 'As if the world were ending!')]),
  ('con-lo-que', 'Với bao nhiêu… mà: con lo + adj. + que', 'Considering how', 'con lo + adj./adv. + que + verbo',
   'Nêu điều lẽ ra dẫn đến kết quả khác.',
   'States what should have led elsewhere.',
   [('Con lo tranquilo que es, y gritó.', 'Hiền thế mà lại quát.', 'Calm as he is, he shouted.'),
    ('Con lo que estudió, y suspendió.', 'Học nhiều thế mà trượt.', 'After all that study, she failed.'),
    ('Con lo bien que cantas, anímate.', 'Hát hay thế thì mạnh dạn lên.', 'You sing so well, go on.')],
   [('c', 'Con lo', 'lista', 'que es ella, cayó en la trampa.', ['lista', 'listo', 'listeza'], 'Khôn thế mà vẫn mắc bẫy.', 'Clever as she is, she fell for it.'),
    ('c', '', 'Con', 'lo que llovió, y no hay agua.', ['Con', 'Por', 'De'], 'Mưa thế mà vẫn thiếu nước.', 'All that rain and still no water.'),
    ('c', 'Con lo', 'que', 'me costó, no pienso tirarlo.', ['que', 'cual', 'quien'], 'Tốn công thế, tôi không vứt đâu.', 'After what it cost me, I am not binning it.'),
    ('o', 'Con lo ufano que iba y volvió cabizbajo.', 'Đi hí hửng thế mà về ủ rũ.', 'He left so proud and came back crestfallen.')]),
  ('tanto-mas', 'Càng… vì: tanto más cuanto que', 'All the more since', 'tanto más… cuanto que + indicativo',
   'Lý do làm tăng mức độ.',
   'A reason that heightens the degree.',
   [('Me duele, tanto más cuanto que confiaba en él.', 'Tôi đau, càng đau vì đã tin anh ta.', 'It hurts all the more since I trusted him.'),
    ('Es admirable, tanto más cuanto que estaba enferma.', 'Đáng phục, càng phục vì cô đang ốm.', 'Admirable, all the more as she was ill.'),
    ('Sorprende, tanto más cuanto que nadie lo pidió.', 'Đáng ngạc nhiên vì chẳng ai yêu cầu.', 'Surprising, the more so as no one asked.')],
   [('c', 'Fue grave, tanto más', 'cuanto que', 'había niños.', ['cuanto que', 'como que', 'cuando que'], 'Nghiêm trọng, càng nặng vì có trẻ em.', 'Serious, all the more as children were there.'),
    ('c', 'Es raro,', 'tanto', 'más cuanto que avisamos.', ['tanto', 'tan', 'mucho'], 'Càng lạ vì ta đã báo.', 'Odd, especially as we gave notice.'),
    ('c', 'Me alegra, tanto', 'más', 'cuanto que no lo esperaba.', ['más', 'menos de', 'mucho'], 'Càng vui vì không ngờ.', 'I am all the happier as I did not expect it.'),
    ('o', 'Lo siento tanto más cuanto que fue culpa mía.', 'Tôi càng tiếc vì lỗi ở tôi.', 'I regret it all the more as it was my fault.')]),
], [
  ('concurso', 'Đêm công bố giải', 'Prize night', [
    (None, 'Mi hermano, que es de natural irascible, llevaba toda la tarde con una zozobra insoportable.', 'Anh tôi tính dễ nóng, cả chiều thắc thỏm không chịu nổi.', 'My brother, irascible by nature, had been unbearably anxious all afternoon.'),
    (None, 'Nada lo sosegaba: ni la música ni las bromas, que más bien le crispaban los nervios.', 'Không gì trấn an được: nhạc hay đùa chỉ làm anh thêm căng.', 'Nothing calmed him; music and jokes only set him on edge.'),
    (None, 'Cuando dijeron su nombre, se quedó estupefacto, como si no fuera con él.', 'Khi đọc tên anh, anh sững sờ như chuyện của ai khác.', 'When his name was read out he was flabbergasted, as though it were someone else.'),
    (None, 'Con lo seguro que estaba de perder, subió al escenario sin haber preparado ni una palabra.', 'Vì đinh ninh sẽ thua, anh lên sân khấu không chuẩn bị chữ nào.', 'So sure had he been of losing that he went up without a word prepared.'),
  ], [('Điều gì làm anh thêm căng?', 'What set him on edge?', [('Những câu đùa', 'The jokes'), ('Sự im lặng', 'Silence'), ('Cái lạnh', 'The cold')], 0),
      ('Anh lên sân khấu thế nào?', 'How did he go on stage?', [('Không chuẩn bị gì', 'Unprepared'), ('Với bài diễn văn dài', 'With a long speech'), ('Từ chối lên', 'He refused')], 0)]),
])

unit(8, 'Khẩu ngữ đậm chất', 'Colourful everyday Spanish', """
chiringuito|el|quán bãi biển|beach bar|n|Comimos en un chiringuito.|Chúng tôi ăn ở quán bãi biển.|We ate at a beach bar.
curro|el|việc làm (khẩu ngữ)|job (slang)|n|Salgo tarde del curro.|Tôi tan làm muộn.|I get off work late.
guiri|el|ông Tây, khách nước ngoài|foreign tourist (slang)|n|La playa está llena de guiris.|Bãi đầy khách Tây.|The beach is full of foreigners.
follón|el|vụ lộn xộn|mess, fuss|n|Se armó un follón.|Nổ ra một vụ om sòm.|A right fuss broke out.
juerga|la|cuộc chơi bời|night of revelry|n|Estuvieron de juerga.|Họ đi chơi bời.|They were out partying.
cachondeo|el|trò cười cợt|messing about|n|Esto es un cachondeo.|Chuyện này đúng là trò đùa.|This is a joke.
guasa|la|giọng bông đùa|joking tone|n|Lo dijo con guasa.|Nói giọng đùa.|He said it jokingly.
morro|el|sự trơ tráo (khẩu ngữ); mõm|cheek, nerve|n|¡Qué morro tienes!|Bạn trơ thật!|You have some nerve!
caradura|el|kẻ mặt dày|cheeky so-and-so|n|Ese tío es un caradura.|Gã đó mặt dày.|That guy has no shame.
pelmazo|el|người quấy rầy dai|bore, pest|n|No seas pelmazo.|Đừng lải nhải nữa.|Don't be a pest.
cenizo|el|người xui xẻo, ám quẻ|jinx, gloom merchant|n|No seas cenizo.|Đừng nói gở.|Don't be such a jinx.
chivato|el|kẻ mách lẻo|snitch|n|Alguien fue el chivato.|Có kẻ mách lẻo.|Somebody snitched.
pardillo|el|người ngây ngô dễ lừa|mug, greenhorn|n|Me tomó por un pardillo.|Tưởng tôi khờ.|He took me for a mug.
lumbrera|la|bậc thông thái (hay mỉa)|genius, bright spark|n|No es ninguna lumbrera.|Chẳng phải thiên tài gì.|He is no genius.
mogollón|el|cả đống (khẩu ngữ)|loads|n|Había un mogollón de gente.|Người đông cả đống.|There were loads of people.
timo|el|trò lừa tiền|swindle|n|Esa oferta es un timo.|Ưu đãi đó là lừa.|That offer is a con.
rollo|el|chuyện chán ngắt|drag, bore|n|La charla fue un rollo.|Buổi nói chuyện chán ngắt.|The talk was a drag.
resaca|la|cơn mệt sau say|hangover|n|Tengo una resaca tremenda.|Tôi mệt vì say tối qua.|I have a terrible hangover.
molar||thấy hay, khoái (khẩu ngữ)|to be cool|v|Me mola tu chaqueta.|Áo bạn ngầu đấy.|I love your jacket.
flipar||sửng sốt, khoái (khẩu ngữ)|to be amazed (slang)|v|Vas a flipar.|Bạn sẽ choáng.|You are going to be amazed.
currar||làm lụng (khẩu ngữ)|to work (slang)|v|Mañana me toca currar.|Mai tôi phải đi làm.|I have to work tomorrow.
pringar||bị dính phần cực|to get landed with it|v|Siempre pringo yo.|Lúc nào tôi cũng lãnh đủ.|I always get landed with it.
escaquearse||trốn việc|to skive off|v|Se escaquea de fregar.|Trốn rửa bát.|He skives off the washing up.
pirarse||chuồn|to clear off|v|Me piro ya.|Tôi chuồn đây.|I'm off.
apalancarse||ngồi lì một chỗ|to settle in and not budge|v|Se apalancó en el sofá.|Nằm lì trên sô-pha.|He parked himself on the sofa.
vacilar||trêu chọc; do dự|to tease; to hesitate|v|¿Me estás vacilando?|Bạn trêu tôi đấy à?|Are you having me on?
gorronear||ăn chực, xin xỏ|to sponge off others|v|Siempre gorronea tabaco.|Lúc nào cũng xin thuốc.|He's always cadging cigarettes.
remolonear||lề mề trốn việc|to dawdle|v|Deja de remolonear.|Đừng lề mề nữa.|Stop dawdling.
guay||hay, ngầu|great, cool|a|Tu piso está muy guay.|Căn hộ của bạn hay quá.|Your flat is really cool.
empanado||lơ ngơ|spaced out|a|Hoy estoy empanado.|Hôm nay tôi lơ ngơ.|I'm spaced out today.
forrado||giàu sụ; được bọc|loaded, very rich|a|Su tío está forrado.|Chú anh ta giàu sụ.|His uncle is loaded.
tieso||nhẵn túi; cứng đơ|broke; stiff|a|A fin de mes ando tieso.|Cuối tháng tôi nhẵn túi.|I'm broke at month's end.
""", [
  ('vaya-si', 'Khẳng định mạnh: ¡vaya si…!', 'Emphatic: you bet', '¡Vaya si + indicativo!',
   '"Chứ còn gì nữa".',
   '"I certainly did / it certainly is".',
   [('¿Que si me acuerdo? ¡Vaya si me acuerdo!', 'Nhớ không ư? Nhớ quá đi chứ!', 'Do I remember? I certainly do!'),
    ('¡Vaya si molaba!', 'Hay ghê chứ!', 'It was cool all right!'),
    ('¡Vaya si curramos ayer!', 'Hôm qua cày thật lực!', 'Did we work yesterday!')],
   [('c', '¡Vaya', 'si', 'lo sabía!', ['si', 'que no', 'como si'], 'Biết quá đi chứ!', 'He knew all right!'),
    ('c', '¡', 'Vaya', 'si me timaron!', ['Vaya', 'Vete', 'Venga a'], 'Bị lừa thật rồi!', 'They conned me good and proper!'),
    ('c', '¡Vaya si', 'comió', 'el guiri!', ['comió', 'coma', 'comiera'], 'Ông Tây ăn khỏe thật!', 'That tourist could eat!'),
    ('o', '¡Vaya si se armó un buen follón!', 'Om sòm to thật!', 'There was quite a row!')]),
  ('ya-podria', 'Lẽ ra có thể: ya + podría', 'You might at least', 'ya + podrías / podía + infinitivo',
   'Trách nhẹ.',
   'A mild reproach.',
   [('Ya podrías echar una mano.', 'Bạn phụ một tay thì có sao.', 'You might lend a hand.'),
    ('Ya podían haber avisado.', 'Họ báo trước thì đã sao.', 'They could have told us.'),
    ('Ya podría dejar de gorronear.', 'Anh ta thôi ăn chực đi chứ.', 'He might stop sponging.')],
   [('c', 'Ya', 'podrías', 'llamar de vez en cuando.', ['podrías', 'puedas', 'pudiste de'], 'Thỉnh thoảng gọi một cuộc chứ.', 'You might ring now and then.'),
    ('c', '', 'Ya', 'podían bajar la música.', ['Ya', 'Aún no', 'Ni'], 'Họ vặn nhỏ nhạc thì tốt.', 'They might turn the music down.'),
    ('c', 'Ya podrías haberlo', 'dicho', 'antes.', ['dicho', 'decir', 'diciendo'], 'Nói sớm hơn có phải tốt không.', 'You could have said so sooner.'),
    ('o', 'Ya podrías fregar tú alguna vez.', 'Thỉnh thoảng bạn rửa bát đi chứ.', 'You might wash up once in a while.')]),
  ('a-que', 'Đố đấy: ¿a que…?', 'I bet: a que', '¿A que + indicativo? / ¡A que + indicativo!',
   'Đánh cược hoặc dọa vui.',
   'A bet or a playful threat.',
   [('¿A que no lo adivinas?', 'Đố bạn đoán được.', 'Bet you can\'t guess.'),
    ('¿A que mola?', 'Hay đúng không?', 'Cool, isn\'t it?'),
    ('¡A que me piro!', 'Tôi bỏ đi bây giờ đấy!', 'I\'ll walk out, just you see!')],
   [('c', '¿A que no', 'sabes', 'quién vino?', ['sabes', 'sepas', 'supieras'], 'Đố biết ai đến.', 'Bet you do not know who came.'),
    ('c', '¿', 'A que', 'está bueno?', ['A que', 'Para que', 'De que'], 'Ngon đúng không?', 'Tasty, isn\'t it?'),
    ('c', '¡A que te', 'quedas', 'sin cenar!', ['quedas', 'quedes', 'quedarías de'], 'Coi chừng nhịn cơm tối đấy!', 'You\'ll go without supper!'),
    ('o', '¿A que no te atreves a probarlo?', 'Đố bạn dám thử.', 'Bet you daren\'t try it.')]),
], [
  ('piso', 'Chuyện ở trọ', 'Flat share', [
    ('Nuria', 'Oye, ya podrías fregar tú alguna vez, que siempre pringo yo.', 'Này, bạn rửa bát một lần đi, lúc nào mình cũng lãnh đủ.', 'Hey, you might wash up for once; I always get stuck with it.'),
    ('Dani', 'Es que he currado mogollón y estoy muerto.', 'Mình làm cả đống việc, mệt chết.', "I've worked loads and I'm shattered."),
    ('Nuria', '¿Currado? ¡Vaya morro! Si te has pasado la tarde apalancado en el sofá.', 'Làm á? Trơ thật! Cả chiều bạn nằm lì trên sô-pha.', "Worked? What a nerve! You've been parked on the sofa all afternoon."),
    ('Dani', 'Vale, vale, no te pongas así. Friego y luego te invito en el chiringuito.', 'Rồi rồi, đừng căng. Mình rửa rồi mời bạn ở quán biển.', "All right, don't be like that. I'll wash up and then treat you at the beach bar."),
  ], [('Nuria phàn nàn gì?', "What is Nuria's complaint?", [('Luôn phải rửa bát', 'Always washing up'), ('Tiền nhà', 'The rent'), ('Tiếng ồn', 'Noise')], 0),
      ('Dani đề nghị gì?', 'What does Dani offer?', [('Rửa bát và mời đi quán', 'Wash up and treat her'), ('Dọn đi', 'Move out'), ('Trả tiền thuê', 'Pay rent')], 0)]),
])
