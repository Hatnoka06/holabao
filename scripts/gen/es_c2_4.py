from functools import partial
from esb2 import unit as _unit

unit = partial(_unit, level='C2')

unit(13, 'Tư tưởng và triết lý sống', 'Ideas and outlooks', """
cosmovisión|la|thế giới quan|worldview|n|Cada cultura tiene su cosmovisión.|Mỗi văn hóa có thế giới quan riêng.|Each culture has its worldview.
dicotomía|la|sự lưỡng phân|dichotomy|n|Es una falsa dicotomía.|Đó là lưỡng phân sai.|It is a false dichotomy.
aporía|la|bế tắc lý luận|aporia, logical impasse|n|El debate llega a una aporía.|Tranh luận đi vào bế tắc.|The debate reaches an impasse.
disquisición|la|bài luận bàn dài|disquisition|n|Se perdió en disquisiciones.|Sa vào luận bàn dài dòng.|He got lost in disquisitions.
elucubración|la|sự suy diễn viển vông|speculative musing|n|Son meras elucubraciones.|Chỉ là suy diễn.|These are mere speculations.
nihilismo|el|chủ nghĩa hư vô|nihilism|n|El nihilismo lo niega todo.|Hư vô phủ nhận tất cả.|Nihilism denies everything.
estoicismo|el|thái độ khắc kỷ|stoicism|n|Soportó el dolor con estoicismo.|Chịu đau theo lối khắc kỷ.|He bore the pain stoically.
hedonismo|el|chủ nghĩa khoái lạc|hedonism|n|El hedonismo busca el placer.|Khoái lạc luận tìm lạc thú.|Hedonism seeks pleasure.
probidad|la|sự liêm khiết|probity|n|Nadie duda de su probidad.|Không ai ngờ sự liêm khiết của ông.|No one doubts his probity.
vileza|la|sự hèn hạ|baseness|n|Fue un acto de vileza.|Đó là hành vi hèn hạ.|It was a base act.
desfachatez|la|sự trơ trẽn|effrontery|n|Tuvo la desfachatez de negarlo.|Trơ trẽn chối bỏ.|He had the nerve to deny it.
hipocresía|la|sự đạo đức giả|hypocrisy|n|Me irrita la hipocresía.|Đạo đức giả làm tôi bực.|Hypocrisy irritates me.
quimera|la|ảo tưởng không thành|pipe dream|n|La igualdad total es una quimera.|Bình đẳng tuyệt đối là ảo tưởng.|Total equality is a pipe dream.
utopía|la|điều không tưởng|utopia|n|Persiguen una utopía.|Họ theo đuổi điều không tưởng.|They pursue a utopia.
espejismo|el|ảo ảnh|mirage, illusion|n|El éxito fue un espejismo.|Thành công chỉ là ảo ảnh.|The success was a mirage.
devenir|el|sự vận động, dòng chảy|course, becoming|n|El devenir de la historia.|Dòng chảy lịch sử.|The course of history.
azar|el|sự ngẫu nhiên|chance|n|Nada se dejó al azar.|Không gì để may rủi.|Nothing was left to chance.
providencia|la|ý trời; phán quyết tạm|providence; court order|n|Confía en la providencia.|Tin vào ý trời.|She trusts in providence.
máxima|la|câu châm ngôn|maxim|n|Su máxima es no mentir.|Châm ngôn của anh là không nói dối.|His maxim is never to lie.
aforismo|el|cách ngôn|aphorism|n|Un libro de aforismos.|Sách cách ngôn.|A book of aphorisms.
discurrir||suy nghĩ; trôi chảy|to reason; to flow|v|Discurre con claridad.|Suy luận mạch lạc.|She reasons clearly.
rumiar||nghiền ngẫm|to mull over|v|Lleva días rumiando la idea.|Mấy ngày nghiền ngẫm ý ấy.|He has been mulling it over for days.
disentir||bất đồng ý kiến|to dissent|v:ie|Disiento de esa opinión.|Tôi không đồng ý ý kiến đó.|I dissent from that view.
comulgar||đồng tình; rước lễ|to share ideas; take communion|v|No comulgo con sus ideas.|Tôi không đồng tình tư tưởng ấy.|I don't share his ideas.
colegir||suy ra|to deduce, gather|v:i|De ello se puede colegir algo.|Từ đó có thể suy ra điều gì.|Something can be gathered from this.
ineluctable||không thể thoát|inescapable|a|Un destino ineluctable.|Số phận không thoát được.|An inescapable fate.
inexorable||không lay chuyển|inexorable|a|El paso inexorable del tiempo.|Thời gian trôi không cưỡng.|The inexorable passage of time.
perenne||trường tồn; thường xanh|perennial|a|Una duda perenne.|Mối hoài nghi muôn thuở.|A perennial doubt.
consustancial||thuộc về bản chất|inherent|a|El riesgo es consustancial a la vida.|Rủi ro thuộc bản chất đời sống.|Risk is inherent in life.
banal||tầm thường|banal|a|Una charla banal.|Cuộc tán gẫu tầm phào.|Banal chatter.
fútil||vô ích, vặt|futile, trifling|a|Un pretexto fútil.|Cớ vặt vãnh.|A flimsy pretext.
falaz||dối trá, ngụy|fallacious|a|Un razonamiento falaz.|Lập luận ngụy.|Fallacious reasoning.
""", [
  ('reduplicacion', 'Dù thế nào: diga lo que diga', 'Reduplicated subjunctive', 'subj. + lo/donde/quien… + mismo subj.',
   'Lặp subjunctive: "bất kể".',
   'Doubled subjunctive: "whatever".',
   [('Diga lo que diga, no cambiaré.', 'Anh nói gì tôi cũng không đổi.', 'Whatever he says, I will not change.'),
    ('Vayas donde vayas, te seguirá.', 'Bạn đi đâu nó theo đó.', 'Wherever you go, it will follow.'),
    ('Sea como sea, hay que decidir.', 'Thế nào cũng phải quyết.', 'Be that as it may, we must decide.')],
   [('c', 'Pase lo que', 'pase', ', estaré contigo.', ['pase', 'pasa', 'pasará'], 'Chuyện gì xảy ra tôi cũng ở bên bạn.', 'Whatever happens, I will be with you.'),
    ('c', 'Quien', 'quiera', 'que sea, que espere.', ['quiera', 'quiere', 'querrá'], 'Dù là ai cũng phải chờ.', 'Whoever it is can wait.'),
    ('c', 'Piensen lo que', 'piensen', ', es mi vida.', ['piensen', 'piensan', 'pensarán'], 'Họ nghĩ gì mặc, đời tôi.', 'Let them think what they will; it is my life.'),
    ('o', 'Hagas lo que hagas hazlo bien.', 'Làm gì cũng làm cho tốt.', 'Whatever you do, do it well.')]),
  ('que-yo-sepa', 'Theo chỗ tôi biết: que yo sepa', 'As far as I know', 'que yo + subjuntivo',
   'Giới hạn lời khẳng định.',
   'Limits a claim.',
   [('Que yo sepa, nadie disintió.', 'Theo tôi biết không ai phản đối.', 'As far as I know, no one dissented.'),
    ('Que yo recuerde, no lo dijo.', 'Theo tôi nhớ ông không nói thế.', 'As far as I remember, he did not say that.'),
    ('No ha vuelto, que yo haya visto.', 'Theo tôi thấy thì chưa về.', 'He has not come back, that I have seen.')],
   [('c', 'Que yo', 'sepa', ', sigue abierto.', ['sepa', 'sé', 'sabré'], 'Theo tôi biết vẫn còn mở.', 'As far as I know, it is still open.'),
    ('c', 'Que', 'conste', 'que yo avisé.', ['conste', 'consta', 'constará'], 'Xin ghi nhận là tôi đã báo.', 'Let it be noted that I warned you.'),
    ('c', 'Que yo', 'recuerde', ', eran tres.', ['recuerde', 'recuerdo de', 'recordaré'], 'Theo tôi nhớ có ba người.', 'As far as I recall, there were three.'),
    ('o', 'Que yo sepa no hay ninguna norma.', 'Theo tôi biết không có quy định nào.', 'As far as I know there is no rule.')]),
  ('por-no', 'Chỉ để khỏi / vì không: por no', 'So as not to: por no', 'por no + infinitivo',
   'Lý do là để tránh một điều.',
   'Motive: to avoid something.',
   [('Calló por no discutir.', 'Im để khỏi cãi.', 'He kept quiet to avoid arguing.'),
    ('Fui, por no desairarlos.', 'Tôi đi để họ khỏi mất mặt.', 'I went so as not to snub them.'),
    ('Por no pensar, cayó en la trampa.', 'Vì không nghĩ mà mắc bẫy.', 'Through not thinking, he fell into the trap.')],
   [('c', 'Mintió', 'por no', 'herirla.', ['por no', 'para que no', 'sin no'], 'Nói dối để khỏi làm cô đau.', 'He lied so as not to hurt her.'),
    ('c', 'Por no', 'molestar', ', no preguntó.', ['molestar', 'molesta', 'molestando'], 'Ngại phiền nên không hỏi.', 'Not wishing to bother anyone, she did not ask.'),
    ('c', 'Asentí', 'por', 'no llevarle la contraria.', ['por', 'de', 'a'], 'Tôi gật để khỏi trái ý.', 'I nodded rather than contradict him.'),
    ('o', 'Aceptó el cargo por no decepcionar a nadie.', 'Nhận chức để không ai thất vọng.', 'He took the post so as to disappoint no one.')]),
], [
  ('maestro', 'Bài học của thầy', "The teacher's lesson", [
    (None, 'Mi profesor de filosofía desconfiaba de las máximas que caben en una taza.', 'Thầy triết của tôi nghi ngờ những châm ngôn in vừa cái cốc.', 'My philosophy teacher distrusted maxims that fit on a mug.'),
    (None, 'Decía que casi toda dicotomía es falsa y que conviene rumiar antes de asentir.', 'Thầy bảo hầu hết lưỡng phân là sai, nên nghiền ngẫm trước khi gật.', 'He said almost every dichotomy is false and one should mull before agreeing.'),
    (None, 'Que yo recuerde, jamás nos pidió que comulgáramos con sus ideas.', 'Theo tôi nhớ, thầy chưa bao giờ bắt chúng tôi theo ý thầy.', 'As far as I recall, he never asked us to share his views.'),
    (None, 'Pensad lo que penséis, repetía, pero sabed por qué lo pensáis.', 'Nghĩ gì cũng được, thầy nhắc, nhưng hãy biết vì sao.', 'Think what you will, he would repeat, but know why you think it.'),
  ], [('Thầy nghi ngờ điều gì?', 'What did he distrust?', [('Châm ngôn dễ dãi', 'Easy maxims'), ('Sách dày', 'Thick books'), ('Câu hỏi', 'Questions')], 0),
      ('Thầy yêu cầu gì?', 'What did he ask of them?', [('Biết vì sao mình nghĩ vậy', 'Know why they think it'), ('Đồng ý với thầy', 'Agree with him'), ('Học thuộc lòng', 'Memorise')], 0)]),
])

unit(14, 'Nhà cũ và đồ vật', 'Old houses and their things', """
zaguán|el|tiền sảnh nhà cổ|entrance hall|n|Esperó en el zaguán.|Đợi ở tiền sảnh.|He waited in the entrance hall.
alféizar|el|bậu cửa sổ|windowsill|n|El gato duerme en el alféizar.|Mèo ngủ trên bậu cửa.|The cat sleeps on the sill.
dintel|el|thanh đà trên cửa|lintel|n|La fecha está en el dintel.|Năm khắc trên đà cửa.|The date is on the lintel.
quicio|el|khung bản lề cửa|door jamb|n|Se apoyó en el quicio.|Tựa vào khung cửa.|She leaned on the jamb.
desván|el|gác xép|attic|n|Guardan baúles en el desván.|Cất rương trên gác.|They keep trunks in the attic.
alacena|la|tủ ăn âm tường|larder cupboard|n|La alacena olía a miel.|Tủ ăn thơm mùi mật.|The larder smelt of honey.
brasero|el|lò than sưởi|brazier|n|Se sentaban junto al brasero.|Ngồi quanh lò than.|They sat by the brazier.
rescoldo|el|than âm ỉ|embers|n|Aún quedaba rescoldo.|Than còn âm ỉ.|Embers were still glowing.
hollín|el|bồ hóng|soot|n|Las paredes tenían hollín.|Tường bám bồ hóng.|The walls were sooty.
herrumbre|la|gỉ sét|rust|n|La reja está llena de herrumbre.|Song sắt gỉ đầy.|The grille is covered in rust.
carcoma|la|mọt gỗ|woodworm|n|La viga tiene carcoma.|Xà bị mọt.|The beam has woodworm.
polilla|la|con nhậy|moth|n|La polilla comió el abrigo.|Nhậy cắn áo khoác.|Moths ate the coat.
telaraña|la|mạng nhện|cobweb|n|Había telarañas en el techo.|Trần đầy mạng nhện.|There were cobwebs on the ceiling.
desconchón|el|mảng tường tróc|chip in plaster|n|La pared tiene un desconchón.|Tường tróc một mảng.|The wall has a chipped patch.
recoveco|el|ngóc ngách|nook|n|Conocía cada recoveco.|Thuộc từng ngóc ngách.|He knew every nook.
rendija|la|khe hở|crack, slit|n|Entraba luz por una rendija.|Sáng lọt qua khe.|Light came through a crack.
cachivache|el|đồ lặt vặt vô dụng|odds and ends|n|Tiró cuatro cachivaches.|Vứt mấy món linh tinh.|He threw out a few odds and ends.
enser|el|đồ dùng trong nhà|household goods|n|Salvaron sus enseres.|Cứu được đồ đạc.|They saved their belongings.
ajetreo|el|sự tất bật|hustle and bustle|n|El ajetreo de la mudanza.|Cảnh tất bật chuyển nhà.|The bustle of moving house.
algarabía|la|tiếng ồn ào vui|hubbub|n|Se oía la algarabía de los niños.|Nghe trẻ con ríu rít.|One heard the children's hubbub.
quehacer|el|công việc phải làm|chore, task|n|Los quehaceres de la casa.|Việc nhà.|The household chores.
achaque|el|bệnh vặt tuổi già|ailment|n|Son achaques de la edad.|Bệnh vặt tuổi già.|They are the ailments of age.
remiendo|el|miếng vá|patch, mend|n|El pantalón lleva un remiendo.|Quần có miếng vá.|The trousers have a patch.
ovillo|el|cuộn len|ball of yarn|n|El gato jugaba con un ovillo.|Mèo vờn cuộn len.|The cat played with a ball of wool.
zurcir||mạng lại|to darn|v|Zurcía calcetines.|Mạng tất.|She darned socks.
remendar||vá|to patch up|v:ie|Remendó la red.|Vá lưới.|He mended the net.
apañarse||xoay xở|to manage, get by|v|Se apaña con poco.|Xoay xở với ít ỏi.|He gets by on little.
trajinar||tất tả làm việc|to bustle about|v|Trajinaba en la cocina.|Tất tả trong bếp.|She bustled about the kitchen.
desvencijado||xộc xệch|rickety|a|Una silla desvencijada.|Ghế xộc xệch.|A rickety chair.
raído||sờn cũ|threadbare|a|Un abrigo raído.|Áo sờn.|A threadbare coat.
ajado||phai tàn|worn, faded|a|Una foto ajada.|Tấm ảnh phai.|A worn photo.
impoluto||sạch bong|spotless|a|Un mantel impoluto.|Khăn bàn sạch bong.|A spotless tablecloth.
""", [
  ('dar-por', 'Coi như: dar por + participio', 'To consider as: dar por', 'dar por + participio (concordado)',
   '"Coi là đã…".',
   '"To regard as …".',
   [('Dio por perdida la casa.', 'Coi như mất nhà.', 'He gave the house up for lost.'),
    ('Damos por terminada la mudanza.', 'Coi như chuyển xong.', 'We consider the move finished.'),
    ('Lo daban por muerto.', 'Họ tưởng ông đã chết.', 'They took him for dead.')],
   [('c', 'Dieron por', 'concluidas', 'las obras.', ['concluidas', 'concluido', 'concluir'], 'Họ coi công trình đã xong.', 'They declared the works complete.'),
    ('c', 'Ya daba la foto por', 'perdida', '.', ['perdida', 'perder', 'perdido'], 'Tôi đã tưởng mất tấm ảnh.', 'I had given the photo up for lost.'),
    ('c', 'Dalo', 'por', 'hecho.', ['por', 'de', 'como a'], 'Cứ coi như xong.', 'Consider it done.'),
    ('o', 'No des por sentado que te ayudarán.', 'Đừng mặc định họ sẽ giúp.', 'Do not take their help for granted.')]),
  ('quedar-por', 'Còn phải: quedar por + infinitivo', 'Still to be done', 'quedar (mucho) por + infinitivo',
   'Việc chưa làm.',
   'Work remaining.',
   [('Queda mucho por limpiar.', 'Còn nhiều thứ phải dọn.', 'There is much left to clean.'),
    ('Quedan dos sillas por arreglar.', 'Còn hai ghế phải sửa.', 'Two chairs remain to be mended.'),
    ('Eso está por ver.', 'Chuyện đó còn phải xem.', 'That remains to be seen.')],
   [('c', 'Aún queda el desván', 'por', 'vaciar.', ['por', 'de', 'a'], 'Còn gác xép phải dọn trống.', 'The attic is still to be cleared.'),
    ('c', 'Quedan tres cajas por', 'abrir', '.', ['abrir', 'abiertas de', 'abriendo'], 'Còn ba thùng chưa mở.', 'Three boxes are still unopened.'),
    ('c', 'Que sea una ganga está', 'por', 'ver.', ['por', 'para de', 'sin'], 'Có hời không còn phải xem.', 'Whether it is a bargain remains to be seen.'),
    ('o', 'Nos queda mucho por hacer antes del invierno.', 'Trước mùa đông còn nhiều việc.', 'We have much to do before winter.')]),
  ('llevar-participio', 'Đã làm được: llevar + participio', 'Done so far: llevar', 'llevar + participio (concordado con el objeto)',
   'Số lượng tích lũy đến giờ.',
   'Tally up to now.',
   [('Llevo pintadas dos paredes.', 'Tôi sơn được hai bức rồi.', 'I have painted two walls so far.'),
    ('Llevamos gastado un dineral.', 'Chúng tôi tiêu một đống rồi.', 'We have spent a fortune so far.'),
    ('Lleva remendadas tres redes.', 'Ông vá được ba tấm lưới.', 'He has mended three nets so far.')],
   [('c', 'Ya llevo', 'zurcidos', 'cuatro calcetines.', ['zurcido', 'zurcidos', 'zurcir'], 'Tôi mạng được bốn chiếc tất rồi.', 'I have darned four socks so far.'),
    ('c', 'Llevan', 'vendidas', 'muchas antigüedades.', ['vendidas', 'vendido', 'vender'], 'Họ bán được nhiều đồ cổ rồi.', 'They have sold many antiques so far.'),
    ('c', 'Llevamos', 'recorrida', 'media casa.', ['recorrida', 'recorrido', 'recorrer'], 'Chúng tôi đi được nửa nhà.', 'We have been through half the house.'),
    ('o', 'Llevo escritas diez cartas esta mañana.', 'Sáng nay tôi viết được mười lá thư.', 'I have written ten letters this morning.')]),
], [
  ('caseron', 'Dọn nhà của ông bà', 'Clearing the old house', [
    (None, 'Al cruzar el zaguán, nos recibió un olor a humedad y a infancia.', 'Bước qua tiền sảnh, mùi ẩm và mùi tuổi thơ đón chúng tôi.', 'As we crossed the hall, a smell of damp and childhood met us.'),
    (None, 'En la alacena seguían los tarros; en el desván, sillas desvencijadas y cuatro cachivaches.', 'Tủ ăn còn hũ; gác xép có ghế xộc xệch và vài món lặt vặt.', 'The jars were still in the larder; in the attic, rickety chairs and odds and ends.'),
    (None, 'Dimos por perdidas las fotos hasta que apareció, tras una rendija, una caja de latón.', 'Tưởng mất ảnh thì thấy sau khe hở một hộp đồng.', 'We had given the photos up for lost when a brass box appeared behind a crack.'),
    (None, 'Queda mucho por vaciar, pero ninguno de nosotros tiene prisa por terminar.', 'Còn nhiều thứ phải dọn nhưng không ai vội.', 'Much remains to be cleared, but none of us is in a hurry to finish.'),
  ], [('Họ tìm thấy gì sau khe hở?', 'What was behind the crack?', [('Một hộp đồng', 'A brass box'), ('Tiền vàng', 'Gold coins'), ('Mạng nhện', 'A cobweb')], 0),
      ('Họ có vội không?', 'Are they in a hurry?', [('Không', 'No'), ('Rất vội', 'Very'), ('Phải xong hôm nay', 'It must be done today')], 0)]),
])

unit(15, 'Sai lầm và rắc rối', 'Blunders and predicaments', """
desatino|el|điều dại dột|folly|n|Fue un desatino.|Đó là điều dại dột.|It was folly.
despropósito|el|điều phi lý|absurdity|n|La medida es un despropósito.|Biện pháp thật phi lý.|The measure is absurd.
dislate|el|lời, việc ngớ ngẩn|howler|n|Dijo un sinfín de dislates.|Nói vô số điều ngớ ngẩn.|He talked endless nonsense.
desbarajuste|el|tình trạng bát nháo|chaos, mess|n|La oficina es un desbarajuste.|Văn phòng bát nháo.|The office is a shambles.
embrollo|el|mớ rắc rối|tangle|n|¿Cómo salimos de este embrollo?|Làm sao thoát mớ rắc rối này?|How do we get out of this tangle?
entuerto|el|điều sai trái cần sửa|wrong to be righted|n|Quiso deshacer el entuerto.|Muốn sửa điều sai.|He wanted to right the wrong.
atolladero|el|thế sa lầy|quagmire, fix|n|La reforma está en un atolladero.|Cải cách sa lầy.|The reform is bogged down.
brete|el|thế kẹt|tight spot|n|Me puso en un brete.|Đẩy tôi vào thế kẹt.|He put me in a tight spot.
percance|el|sự cố nhỏ|mishap|n|Llegamos sin percances.|Đến nơi không sự cố.|We arrived without mishap.
varapalo|el|đòn đau|heavy blow|n|La sentencia fue un varapalo.|Bản án là đòn đau.|The ruling was a heavy blow.
chasco|el|sự hụt hẫng|let-down|n|Menudo chasco.|Hụt hẫng quá.|What a let-down.
traspié|el|cú vấp|stumble, slip-up|n|Un traspié lo dejó fuera.|Một cú vấp khiến anh bị loại.|One slip-up knocked him out.
desliz|el|lỗi lỡ lầm|slip, lapse|n|Fue un desliz sin importancia.|Lỡ lầm nhỏ thôi.|It was a minor lapse.
gazapo|el|lỗi in, lỗi hớ|misprint, blooper|n|El artículo tiene un gazapo.|Bài báo có lỗi hớ.|The article has a blooper.
escarmiento|el|bài học nhớ đời|lesson from punishment|n|Que le sirva de escarmiento.|Cho nó nhớ đời.|Let that be a lesson to him.
adagio|el|ngạn ngữ|adage|n|Lo dice el viejo adagio.|Ngạn ngữ xưa nói thế.|So says the old adage.
tino|el|sự khéo, chuẩn|good judgement, aim|n|Eligió con buen tino.|Chọn rất khéo.|She chose with good judgement.
trastabillar||loạng choạng|to stumble|v|Trastabilló al bajar.|Loạng choạng khi bước xuống.|He stumbled going down.
escarmentar||rút bài học|to learn one's lesson|v:ie|No escarmienta nunca.|Chẳng bao giờ chừa.|He never learns.
atinar||đoán trúng, làm đúng|to hit on|v|No atinó a responder.|Không biết đáp sao.|He could not manage an answer.
enmendar||sửa chữa|to amend|v:ie|Quiso enmendar el error.|Muốn sửa lỗi.|She wanted to mend the error.
enderezar||uốn thẳng, chỉnh lại|to straighten out|v|Logró enderezar la situación.|Chỉnh được tình hình.|He managed to set things straight.
zafarse||thoát khỏi|to wriggle free|v|Se zafó del compromiso.|Lách khỏi lời hứa.|He wriggled out of the commitment.
escabullirse||lẻn đi|to slip away|v|Se escabulló entre la gente.|Lẻn vào đám đông.|He slipped away into the crowd.
enmarañar||làm rối tung|to entangle|v|Su mentira enmarañó todo.|Lời dối làm rối tung.|His lie tangled everything.
capear||né, chống đỡ|to weather|v|Capeó el temporal.|Vượt qua sóng gió.|He weathered the storm.
peliagudo||hóc búa|thorny, tricky|a|Un asunto peliagudo.|Việc hóc búa.|A tricky matter.
espinoso||gai góc|thorny|a|Un tema espinoso.|Đề tài gai góc.|A thorny topic.
enrevesado||rắc rối|convoluted|a|Una trama enrevesada.|Cốt truyện rắc rối.|A convoluted plot.
intrincado||chằng chịt|intricate|a|Un intrincado sistema.|Hệ thống chằng chịt.|An intricate system.
ímprobo||cực nhọc|enormous (effort)|a|Un esfuerzo ímprobo.|Nỗ lực cực nhọc.|A huge effort.
descabellado||điên rồ|crazy, far-fetched|a|No es una idea descabellada.|Đâu phải ý điên rồ.|It is not a crazy idea.
atinado||xác đáng|apt|a|Un consejo atinado.|Lời khuyên xác đáng.|Apt advice.
""", [
  ('menudo', 'Mỉa mai: ¡menudo…!', 'What a: menudo', '¡Menudo/a + sustantivo!',
   'Thường mang nghĩa ngược.',
   'Often ironic.',
   [('¡Menudo embrollo!', 'Rối kinh!', 'What a tangle!'),
    ('¡Menuda ayuda me das!', 'Giúp kiểu gì thế!', 'Some help you are!'),
    ('¡Menudo chasco se llevaron!', 'Họ hụt hẫng to!', 'What a let-down they had!')],
   [('c', '¡', 'Menuda', 'idea has tenido!', ['Menudo', 'Menuda', 'Menudamente'], 'Ý hay gớm!', 'What a bright idea!'),
    ('c', '¡', 'Menudo', 'lío has armado!', ['Menudo', 'Menuda', 'Menudos'], 'Bạn gây rối to rồi!', 'A fine mess you have made!'),
    ('c', '¡Menudos', 'despropósitos', 'dijo!', ['despropósitos', 'despropósito', 'disparatada'], 'Ông ta nói toàn điều phi lý!', 'What nonsense he talked!'),
    ('o', '¡Menudo susto nos diste ayer!', 'Hôm qua bạn làm chúng tôi hết hồn!', 'What a fright you gave us yesterday!')]),
  ('mira-que', 'Đã bảo mà: mira que…', 'Of all the: mira que', 'mira que + indicativo',
   'Trách hoặc ngạc nhiên.',
   'Reproach or surprise.',
   [('¡Mira que te lo advertí!', 'Đã cảnh báo rồi mà!', 'And I did warn you!'),
    ('Mira que es terco.', 'Bướng thật đấy.', 'He really is stubborn.'),
    ('Mira que había sitios, y aparcó ahí.', 'Thiếu gì chỗ mà lại đỗ ở đó.', 'Of all the spaces, he parked there.')],
   [('c', '¡Mira que', 'eres', 'despistado!', ['eres', 'seas', 'fueras'], 'Bạn đãng trí thật!', 'You really are absent-minded!'),
    ('c', '', 'Mira', 'que se lo dije mil veces.', ['Mira', 'Mirando', 'Mirado'], 'Tôi nói cả nghìn lần rồi mà.', 'And I told him a thousand times.'),
    ('c', 'Mira que', 'tropezar', 'dos veces en la misma piedra.', ['tropezar', 'tropiece de', 'tropezado'], 'Vấp hai lần một hòn đá thì thật.', 'Fancy making the same mistake twice.'),
    ('o', 'Mira que le avisé y no escarmienta.', 'Đã bảo mà nó không chừa.', 'I warned him, yet he never learns.')]),
  ('como-subj-amenaza', 'Mà… là: como + subjuntivo (cảnh báo)', 'Warning with como', 'como + subjuntivo, consecuencia',
   'Điều kiện mang tính đe, cảnh báo.',
   'Conditional used as a warning.',
   [('Como llegues tarde, te quedas fuera.', 'Đến muộn là ở ngoài đấy.', 'Arrive late and you are locked out.'),
    ('Como vuelva a pasar, dimito.', 'Còn xảy ra nữa là tôi nghỉ.', 'If it happens again, I resign.'),
    ('Como no lo enmiendes, tendrás problemas.', 'Không sửa là gặp rắc rối.', 'Fail to fix it and you will have trouble.')],
   [('c', 'Como', 'vuelvas', 'a mentir, se acabó.', ['vuelves', 'vuelvas', 'volverás'], 'Còn nói dối là hết.', 'Lie again and that is it.'),
    ('c', '', 'Como', 'se entere el jefe, nos mata.', ['Como', 'Aunque', 'Mientras que'], 'Sếp mà biết thì chết cả lũ.', 'If the boss finds out, we are dead.'),
    ('c', 'Como no', 'atines', ', habrá que repetir.', ['atinas', 'atines', 'atinarás'], 'Không làm trúng là phải làm lại.', 'Miss it and we start again.'),
    ('o', 'Como sigas así vas a acabar en un atolladero.', 'Cứ thế là sa lầy đấy.', 'Carry on like this and you will be in a fix.')]),
], [
  ('boda', 'Tiệc cưới suýt hỏng', 'The wedding that nearly failed', [
    (None, 'La boda de mi prima fue una cadena de percances desde primera hora.', 'Đám cưới chị họ tôi là chuỗi sự cố từ sáng sớm.', "My cousin's wedding was a chain of mishaps from the start."),
    (None, 'Las invitaciones tenían un gazapo, el novio trastabilló en la escalera y se desató el desbarajuste.', 'Thiệp có lỗi in, chú rể vấp cầu thang, thế là bát nháo.', 'The invitations had a misprint, the groom stumbled on the stairs and chaos broke out.'),
    (None, 'Cualquiera habría querido escabullirse, pero mi tía capeó el temporal con un tino admirable.', 'Ai cũng muốn lẻn đi, nhưng dì tôi chống đỡ khéo đáng phục.', 'Anyone would have slipped away, but my aunt weathered it with admirable judgement.'),
    (None, 'Al final todos coincidieron en que, sin tanto despropósito, no habría sido tan memorable.', 'Cuối cùng ai cũng bảo không lắm chuyện thế thì đã chẳng đáng nhớ.', 'In the end all agreed that without the absurdity it would not have been so memorable.'),
  ], [('Ai chống đỡ giỏi?', 'Who saved the day?', [('Người dì', 'The aunt'), ('Chú rể', 'The groom'), ('Cô dâu', 'The bride')], 0),
      ('Thiệp mời bị gì?', 'What was wrong with the invitations?', [('Lỗi in', 'A misprint'), ('Gửi muộn', 'Sent late'), ('Thất lạc', 'Lost')], 0)]),
])

unit(16, 'Tổng kết: sắc thái bậc thầy', 'Review: mastery of nuance', """
matiz|el|sắc thái|nuance|n|Capta cada matiz.|Bắt được từng sắc thái.|She catches every nuance.
soltura|la|sự lưu loát tự nhiên|fluency, ease|n|Habla con soltura.|Nói lưu loát.|He speaks with ease.
dominio|el|sự thành thạo|command, mastery|n|Su dominio del idioma asombra.|Trình độ ngôn ngữ đáng kinh ngạc.|Her command of the language is astonishing.
pericia|la|tay nghề|expertise|n|Hace falta mucha pericia.|Cần tay nghề cao.|It takes great expertise.
maestría|la|sự điêu luyện|mastery|n|Narra con maestría.|Kể chuyện điêu luyện.|He narrates masterfully.
destreza|la|kỹ năng khéo|skill, dexterity|n|La destreza se adquiere.|Kỹ năng rèn mà có.|Skill is acquired.
léxico|el|vốn từ|lexicon|n|Tiene un léxico rico.|Vốn từ phong phú.|She has a rich vocabulary.
giro|el|lối nói; bước ngoặt|turn of phrase; twist|n|Es un giro muy andaluz.|Đó là lối nói rất vùng Andalusia.|It is a very Andalusian turn of phrase.
modismo|el|thành ngữ đặc ngữ|idiom|n|Los modismos no se traducen.|Đặc ngữ không dịch được.|Idioms do not translate.
localismo|el|từ địa phương|regional expression|n|Es un localismo.|Đó là từ địa phương.|It is a regionalism.
cultismo|el|từ bác học|learned word|n|"Óptimo" es un cultismo.|“Óptimo” là từ bác học.|"Óptimo" is a learned word.
barbarismo|el|từ dùng sai, lai căng|barbarism in language|n|Evita los barbarismos.|Tránh từ lai căng.|Avoid barbarisms.
solecismo|el|lỗi cú pháp|syntactic error|n|La frase tiene un solecismo.|Câu mắc lỗi cú pháp.|The sentence contains a solecism.
muestrario|el|bộ mẫu|sample collection|n|Un muestrario de estilos.|Bộ mẫu các phong cách.|A sampler of styles.
trayecto|el|chặng đường|journey, stretch|n|Fue un largo trayecto.|Một chặng đường dài.|It was a long journey.
afán|el|lòng hăm hở|eagerness, zeal|n|Estudia con afán.|Học hăm hở.|He studies eagerly.
constancia|la|sự bền bỉ; bằng chứng|perseverance; record|n|La constancia da frutos.|Bền bỉ sẽ có quả.|Perseverance bears fruit.
meta|la|đích|goal|n|Alcanzaste la meta.|Bạn đã tới đích.|You reached the goal.
colofón|el|đoạn kết, điểm chót|culmination|n|Como colofón, hubo una cena.|Kết lại là bữa tối.|To crown it all, there was a dinner.
afianzar||củng cố|to consolidate|v|Conviene afianzar lo aprendido.|Nên củng cố điều đã học.|It's wise to consolidate what you've learnt.
pulir||trau chuốt|to polish|v|Quiero pulir mi estilo.|Tôi muốn trau chuốt văn phong.|I want to polish my style.
atesorar||tích trữ như báu vật|to treasure up|v|Atesora palabras raras.|Cô sưu tầm từ hiếm.|She treasures rare words.
desenvolverse||xoay xở thành thạo|to cope, get along|v:ue|Se desenvuelve sin problemas.|Xoay xở không khó.|He manages without difficulty.
trasladar||chuyển sang|to convey, transfer|v|Es difícil trasladar el humor.|Khó chuyển tải sự hài hước.|Humour is hard to convey.
matizado||có sắc thái, cân nhắc|nuanced|a|Una opinión matizada.|Ý kiến nhiều sắc thái.|A nuanced opinion.
fluido||trôi chảy|fluent, fluid|a|Un español fluido.|Tiếng Tây Ban Nha trôi chảy.|Fluent Spanish.
castizo||đậm chất bản xứ|authentically traditional|a|Un habla castiza.|Lời nói đậm chất bản xứ.|A truly local way of speaking.
atildado||chải chuốt|polished, fastidious|a|Una prosa atildada.|Văn chải chuốt.|Fastidious prose.
llano||giản dị, bằng phẳng|plain, down-to-earth|a|Usa un lenguaje llano.|Dùng lời lẽ giản dị.|She uses plain language.
idóneo||thích hợp nhất|ideal, suitable|a|La palabra idónea.|Từ thích hợp nhất.|The ideal word.
inagotable||vô tận|inexhaustible|a|Un tema inagotable.|Đề tài vô tận.|An inexhaustible subject.
desenvoltura|la|sự tự tin trôi chảy|self-assured ease|n|Se expresa con desenvoltura.|Diễn đạt tự tin trôi chảy.|She expresses herself with assurance.
agudeza|la|sự sắc sảo|sharpness, wit|n|Respondió con agudeza.|Đáp sắc sảo.|He replied wittily.
sutileza|la|sự tinh tế|subtlety|n|Aprecia las sutilezas.|Trân trọng những điều tinh tế.|She appreciates subtleties.
polisemia|la|hiện tượng đa nghĩa|polysemy|n|La polisemia crea chistes.|Đa nghĩa tạo ra câu đùa.|Polysemy creates jokes.
extranjerismo|el|từ ngoại lai|foreign loanword|n|"Marketing" es un extranjerismo.|“Marketing” là từ ngoại lai.|"Marketing" is a loanword.
tecnicismo|el|thuật ngữ chuyên môn|technical term|n|Evita los tecnicismos.|Tránh thuật ngữ chuyên môn.|Avoid jargon terms.
coletilla|la|câu đệm cuối lời|tag phrase|n|Añade siempre la misma coletilla.|Luôn thêm một câu đệm.|He always adds the same tag.
hondura|la|chiều sâu|depth|n|Un poema de gran hondura.|Bài thơ rất sâu.|A poem of great depth.
esmero|el|sự chăm chút|great care|n|Escribe con esmero.|Viết chăm chút.|He writes with great care.
perfeccionar||hoàn thiện|to perfect|v|Quiere perfeccionar su acento.|Muốn hoàn thiện giọng.|She wants to perfect her accent.
esmerarse||dốc công chăm chút|to take great pains|v|Se esmeró en la redacción.|Dốc công trau chuốt bài viết.|He took pains over the wording.
""", [
  ('lo-que-se-dice', 'Đúng nghĩa là: lo que se dice', 'What you would call', 'lo que se dice + adj./sust.',
   'Nhấn "đúng nghĩa".',
   '"Truly, what one calls…".',
   [('Es lo que se dice un maestro.', 'Đúng là bậc thầy.', 'He is what you would call a master.'),
    ('Fácil, lo que se dice fácil, no es.', 'Gọi là dễ thì không.', 'Easy, truly easy, it is not.'),
    ('No habla lo que se dice mucho.', 'Anh không nói nhiều cho lắm.', 'He is not exactly talkative.')],
   [('c', 'Es', 'lo', 'que se dice una experta.', ['lo', 'la', 'el'], 'Đúng là chuyên gia.', 'She is a real expert.'),
    ('c', 'No es lo que se', 'dice', 'barato.', ['dice', 'diga', 'dijera de'], 'Gọi là rẻ thì không.', 'It is not exactly cheap.'),
    ('c', 'Llano, lo que se dice', 'llano', ', no es.', ['llano', 'llana', 'llanamente de'], 'Giản dị thì chưa hẳn.', 'Plain it is not, exactly.'),
    ('o', 'No soy lo que se dice un orador.', 'Tôi không hẳn là diễn giả.', 'I am not what you would call a speaker.')]),
  ('de-ahi-a', 'Từ đó đến… là cả khoảng cách', 'It is a far cry from', 'de ahí a + inf. / a que + subj. + hay un abismo',
   '"Từ A đến B còn xa".',
   '"From that to … is a long way".',
   [('Entiende todo; de ahí a hablarlo con soltura hay un trecho.', 'Hiểu hết, nhưng nói lưu loát còn xa.', 'She understands it all; speaking fluently is another matter.'),
    ('Criticó el plan, pero de ahí a que dimita hay un abismo.', 'Có chê kế hoạch, nhưng đến mức từ chức thì còn xa.', 'He criticised it, but resigning is a far cry.'),
    ('De leer a escribir bien hay mucho camino.', 'Từ đọc đến viết hay còn dài.', 'It is a long way from reading to writing well.')],
   [('c', 'Le gusta cantar, pero de ahí a', 'vivir', 'de ello hay un trecho.', ['vivir', 'vive', 'viviendo'], 'Thích hát nhưng sống bằng nghề thì còn xa.', 'Liking singing is far from living off it.'),
    ('c', 'Dudó, pero de ahí a que', 'mintiera', 'hay un abismo.', ['mentía', 'mintiera', 'mentirá'], 'Có do dự, nhưng bảo nói dối thì khác xa.', 'He hesitated, which is far from lying.'),
    ('c', 'De', 'ahí', 'a la maestría queda mucho.', ['ahí', 'hay', 'ay'], 'Từ đó đến điêu luyện còn dài.', 'Mastery is still a long way off.'),
    ('o', 'De entender a dominar hay un largo trecho.', 'Từ hiểu đến thành thạo là đường dài.', 'Understanding is a long way from mastering.')]),
  ('no-queda-sino', 'Chỉ còn cách: no queda sino / más que', 'Nothing for it but', 'no (me) queda sino / más que + infinitivo',
   '"Chỉ còn nước…".',
   '"There is nothing left but to…".',
   [('No queda sino seguir practicando.', 'Chỉ còn cách luyện tiếp.', 'There is nothing for it but to keep practising.'),
    ('No me queda más que felicitarte.', 'Tôi chỉ còn biết chúc mừng bạn.', 'I can only congratulate you.'),
    ('No quedó sino rendirse a la evidencia.', 'Đành chịu trước sự thật.', 'There was nothing but to accept the evidence.')],
   [('c', 'No queda', 'sino', 'empezar de nuevo.', ['sino', 'si no que', 'pero'], 'Chỉ còn cách làm lại.', 'We can only start over.'),
    ('c', 'No me queda más', 'que', 'darte las gracias.', ['que', 'de', 'a'], 'Tôi chỉ còn biết cảm ơn bạn.', 'All I can do is thank you.'),
    ('c', 'No quedaba sino', 'esperar', '.', ['esperar', 'esperaba', 'esperando'], 'Chỉ còn nước chờ.', 'There was nothing to do but wait.'),
    ('o', 'Ya no queda sino disfrutar del idioma.', 'Giờ chỉ việc tận hưởng ngôn ngữ.', 'All that remains is to enjoy the language.')]),
], [
  ('final', 'Lá thư cuối khóa', 'A closing letter', [
    (None, 'Si has llegado hasta aquí, ya no eres lo que se dice un principiante.', 'Nếu đến được đây, bạn không còn là người mới nữa.', 'If you have got this far, you are hardly a beginner now.'),
    (None, 'De reconocer un giro a usarlo con soltura hay un trecho, y solo se recorre hablando.', 'Từ nhận ra lối nói đến dùng trôi chảy còn một chặng, chỉ đi được bằng cách nói.', 'From recognising an idiom to using it with ease is a long way, covered only by speaking.'),
    (None, 'Lee despacio, escucha a gente de muchos países y atesora las palabras que te gusten.', 'Đọc chậm, nghe người nhiều nước và giữ những từ bạn thích.', 'Read slowly, listen to people from many countries and treasure the words you like.'),
    (None, 'No queda sino desearte buen viaje: el idioma, por fortuna, es inagotable.', 'Chỉ còn chúc bạn đi đường may mắn: ngôn ngữ, may thay, vô tận.', 'It only remains to wish you well: the language, happily, is inexhaustible.'),
  ], [('Làm sao đi hết chặng đường?', 'How is the gap covered?', [('Bằng cách nói', 'By speaking'), ('Chỉ học ngữ pháp', 'Grammar alone'), ('Chờ đợi', 'By waiting')], 0),
      ('Ngôn ngữ được tả thế nào?', 'How is the language described?', [('Vô tận', 'Inexhaustible'), ('Đã học xong', 'Finished'), ('Quá khó', 'Too hard')], 0)]),
])
