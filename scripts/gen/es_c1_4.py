from functools import partial
from esb2 import unit as _unit

unit = partial(_unit, level='C1')

unit(13, 'Từ ngữ tả người tinh tế', 'Describing people with precision', """
talante|el|tính khí, thái độ|disposition|n|Es de talante conciliador.|Tính hay hòa giải.|He is conciliatory by nature.
idiosincrasia|la|bản sắc riêng|idiosyncrasy|n|La idiosincrasia del pueblo.|Nét riêng của dân tộc.|The character of the people.
temple|el|bản lĩnh|mettle|n|Demostró su temple.|Chứng tỏ bản lĩnh.|He showed his mettle.
donaire|el|nét duyên dáng, hóm|grace, wit|n|Contesta con donaire.|Đáp duyên dáng.|She answers with wit.
desparpajo|el|sự dạn dĩ, tự nhiên|self-assurance, cheek|n|El niño habla con desparpajo.|Cậu bé ăn nói dạn dĩ.|The boy talks with great ease.
gallardía|la|khí phách|gallantry|n|Perdió con gallardía.|Thua mà vẫn đàng hoàng.|He lost gallantly.
cordura|la|sự tỉnh táo, biết điều|sanity, good sense|n|Impuso la cordura.|Lý trí đã thắng.|Good sense prevailed.
insensatez|la|sự dại dột|folly|n|Fue una insensatez.|Đúng là dại.|It was sheer folly.
mezquindad|la|sự nhỏ nhen|meanness|n|Actuó con mezquindad.|Cư xử nhỏ nhen.|He behaved meanly.
magnanimidad|la|sự cao thượng|magnanimity|n|Perdonó con magnanimidad.|Tha thứ cao thượng.|He forgave magnanimously.
pedantería|la|sự khoe chữ|pedantry|n|Su pedantería aburre.|Khoe chữ phát chán.|His pedantry is tiresome.
adulador|el|kẻ nịnh|flatterer|n|Se rodea de aduladores.|Quanh mình toàn kẻ nịnh.|He surrounds himself with flatterers.
embaucador|el|kẻ lừa phỉnh|swindler, con artist|n|Era un embaucador.|Hắn là tay lừa.|He was a con man.
holgazán||lười biếng|idle|a|No seas holgazán.|Đừng lười.|Don't be idle.
dicharachero||hoạt ngôn vui tính|chatty, witty|a|Un taxista dicharachero.|Bác tài vui chuyện.|A chatty taxi driver.
campechano||xuề xòa, dễ gần|down-to-earth|a|El alcalde es campechano.|Thị trưởng xuề xòa.|The mayor is down-to-earth.
engreído||tự phụ|conceited|a|Se ha vuelto engreído.|Đâm ra tự phụ.|He has become conceited.
altanero||ngạo mạn|haughty|a|Mirada altanera.|Ánh mắt ngạo.|A haughty look.
servicial||nhiệt tình giúp|obliging|a|El portero es muy servicial.|Bác gác rất nhiệt tình.|The porter is very obliging.
zalamero||ngọt nhạt|ingratiating|a|Se pone zalamero.|Giở giọng ngọt.|He turns on the charm.
huidizo||lảng tránh|evasive, elusive|a|Tiene una mirada huidiza.|Ánh mắt lấm lét.|He has a shifty look.
quisquilloso||khó tính, hay bắt bẻ|fussy, touchy|a|Es quisquilloso con la comida.|Kén ăn.|He is fussy about food.
meticuloso||tỉ mỉ|meticulous|a|Un trabajo meticuloso.|Công việc tỉ mỉ.|Meticulous work.
despistado||đãng trí|absent-minded|a|Soy muy despistada.|Tôi hay đãng trí.|I'm very absent-minded.
avispado||lanh lợi|sharp, bright|a|Un chaval avispado.|Cậu nhóc lanh.|A sharp lad.
lenguaraz||lắm mồm, hỗn|loose-tongued|a|Un tertuliano lenguaraz.|Bình luận viên mồm mép.|A loose-tongued pundit.
apocado||rụt rè|timid, diffident|a|De niño era apocado.|Hồi nhỏ nhút nhát.|He was timid as a child.
vehemente||sôi nổi, mãnh liệt|vehement|a|Una defensa vehemente.|Bênh vực nhiệt thành.|A vehement defence.
flemático||điềm nhiên|phlegmatic|a|Respondió flemático.|Đáp tỉnh bơ.|He replied coolly.
iracundo||nóng nảy|irascible|a|Un jefe iracundo.|Sếp nóng tính.|An irascible boss.
dadivoso||hào phóng|open-handed|a|Es dadivoso con todos.|Rộng rãi với mọi người.|He is generous to all.
cicatero||bủn xỉn|stingy|a|No seas cicatero.|Đừng bủn xỉn.|Don't be so stingy.
suspicaz||đa nghi|suspicious|a|Me miró suspicaz.|Nhìn tôi ngờ vực.|She eyed me suspiciously.
cándido||ngây thơ trong sáng|naive|a|Una sonrisa cándida.|Nụ cười hồn nhiên.|A guileless smile.
taimado||xảo quyệt|sly, crafty|a|Un zorro taimado.|Con cáo ranh.|A crafty fox.
sosegado||thư thái|calm, serene|a|Habla con voz sosegada.|Giọng nói thư thái.|He speaks in a calm voice.
retraído||thu mình|withdrawn|a|Está muy retraído.|Dạo này thu mình.|He is very withdrawn.
""", [
  ('sufijos-valorativos', 'Hậu tố tạo từ đánh giá', 'Evaluative word formation', '-ería, -ez, -ura, -oso, -ón, -ín',
   'Từ danh từ, tính từ tạo từ mới mang sắc thái: tonto → tontería; sensato → sensatez.',
   'Suffixes build abstract nouns and evaluative adjectives.',
   [('Decir eso fue una tontería.', 'Nói vậy thật ngớ ngẩn.', 'Saying that was silly.'),
    ('Su terquedad es legendaria.', 'Tính bướng nổi tiếng.', 'His stubbornness is legendary.'),
    ('Es un mandón.', 'Nó hay sai khiến.', "He's a bossy one.")],
   [('c', 'Respondió con una gran', 'sensatez', '.', ['sensatez', 'sensatería', 'sensatura'], 'Trả lời rất chín chắn.', 'He replied with great good sense.'),
    ('c', 'No soporto su', 'pedantería', '.', ['pedantería', 'pedantez de', 'pedantura'], 'Tôi không chịu được thói khoe chữ.', "I can't stand his pedantry."),
    ('c', 'La', 'dulzura', 'de su voz calmaba.', ['dulzura', 'dulcería', 'dulcez'], 'Giọng ngọt ngào làm dịu.', 'The sweetness of her voice was soothing.'),
    ('o', 'Tanta amabilidad me pareció sospechosa.', 'Tử tế quá tôi thấy đáng ngờ.', 'So much kindness struck me as suspicious.')]),
  ('tener-de', 'tener de + adj, lo que tiene de', 'Degree of a quality', 'lo que tiene de X lo tiene de Y; tiene poco de',
   'So sánh hai tính cách trong một người.',
   'Contrasting qualities in one person.',
   [('Lo que tiene de listo lo tiene de vago.', 'Thông minh bao nhiêu thì lười bấy nhiêu.', 'He is as lazy as he is clever.'),
    ('Tiene poco de humilde.', 'Chẳng khiêm tốn mấy.', 'There is little humble about him.'),
    ('¿Qué tiene de malo?', 'Có gì không ổn?', "What's wrong with it?")],
   [('c', 'Lo que tiene de guapo lo tiene', 'de', 'engreído.', ['de', 'a', 'en'], 'Đẹp bao nhiêu thì tự phụ bấy nhiêu.', "He's as conceited as he is handsome."),
    ('c', 'No tiene nada', 'de', 'tonta.', ['de', 'a', 'como'], 'Cô ấy chẳng ngốc chút nào.', "There's nothing stupid about her."),
    ('c', 'Tiene mucho', 'de', 'su padre.', ['de', 'a', 'con'], 'Giống bố nhiều.', 'He has a lot of his father in him.'),
    ('o', '¿Qué tiene de raro que quiera estar solo?', 'Muốn ở một mình thì có gì lạ?', "What's so strange about wanting to be alone?")]),
  ('ir-de', 'ir de, dárselas de, pasar por', 'Posing as', 'ir de / dárselas de + adj, sustantivo',
   '"Làm ra vẻ".',
   'To act or pose as.',
   [('Va de experto.', 'Làm ra vẻ chuyên gia.', 'He acts the expert.'),
    ('Se las da de valiente.', 'Ra vẻ can đảm.', 'He likes to think he is brave.'),
    ('Pasa por tímido.', 'Người ta tưởng anh nhút nhát.', 'He passes for shy.')],
   [('c', 'Se las', 'da', 'de entendido en vinos.', ['da', 'hace de', 'va'], 'Ra vẻ sành vang.', 'He fancies himself a wine expert.'),
    ('c', 'No vayas', 'de', 'víctima.', ['de', 'a', 'como a'], 'Đừng làm ra vẻ nạn nhân.', "Don't play the victim."),
    ('c', 'Pasa', 'por', 'ingenuo, pero es astuto.', ['por', 'de', 'a'], 'Tưởng ngây thơ nhưng khôn.', 'He passes for naive, but he is shrewd.'),
    ('o', 'Iba de simpático y resultó un embaucador.', 'Ra vẻ dễ mến mà hóa ra kẻ lừa.', 'He came across as nice and turned out a con man.')]),
], [
  ('retrato', 'Chân dung một người thầy', 'Portrait of a teacher', [
    (None, 'Don Anselmo no tenía nada de carismático: hablaba bajo y era algo retraído.', 'Thầy Anselmo chẳng có vẻ gì lôi cuốn: nói nhỏ và hơi thu mình.', 'There was nothing charismatic about Don Anselmo: he spoke softly and was rather withdrawn.'),
    (None, 'Sin embargo, lo que tenía de tímido lo tenía de meticuloso.', 'Nhưng nhút nhát bao nhiêu thì tỉ mỉ bấy nhiêu.', 'Yet he was as meticulous as he was shy.'),
    (None, 'Devolvía cada redacción llena de notas en tinta verde, nunca hirientes.', 'Bài nào thầy trả cũng kín ghi chú mực xanh, chẳng câu nào làm tổn thương.', 'Every essay came back covered in green-ink notes, never wounding ones.'),
    (None, 'Tardé años en entender cuánta generosidad había en aquellos márgenes.', 'Nhiều năm sau tôi mới hiểu bên lề giấy ấy chứa bao rộng lượng.', 'It took me years to understand how much generosity those margins held.'),
  ], [('Thầy là người thế nào?', 'What was the teacher like?', [('Rụt rè nhưng tỉ mỉ', 'Shy but meticulous'), ('Hoạt ngôn', 'Chatty'), ('Nóng nảy', 'Irascible')], 0),
      ('Ghi chú của thầy ra sao?', 'What were his notes like?', [('Không làm tổn thương', 'Never wounding'), ('Gay gắt', 'Harsh'), ('Rất ít', 'Very few')], 0)]),
])

unit(14, 'Động từ chính xác thay cho hacer, decir, poner', 'Precise verbs', """
efectuar||thực hiện|to carry out|v|Efectuaron el pago.|Họ đã thanh toán.|They made the payment.
elaborar||soạn, chế biến|to produce, draw up|v|Elaboró un informe.|Cô soạn báo cáo.|She drew up a report.
confeccionar||lập (danh sách), may|to make up, tailor|v|Confecciona la lista.|Lập danh sách đi.|Draw up the list.
perpetrar||gây (tội ác)|to perpetrate|v|Perpetraron un atentado.|Họ gây vụ tấn công.|They carried out an attack.
entablar||bắt đầu (đối thoại, quan hệ)|to strike up|v|Entablaron conversación.|Họ bắt chuyện.|They struck up a conversation.
proferir||thốt ra|to utter|v:ie|Profirió un insulto.|Buông lời chửi.|He hurled an insult.
manifestar||bày tỏ|to express, state|v:ie|Manifestó su desacuerdo.|Bày tỏ bất đồng.|He voiced his disagreement.
aseverar||quả quyết|to assert|v|Aseveró que era cierto.|Quả quyết là thật.|He asserted it was true.
musitar||lẩm bẩm|to mutter|v|Musitó una oración.|Lẩm nhẩm cầu nguyện.|She murmured a prayer.
espetar||nói thẳng vào mặt|to blurt at|v|Me espetó que mentía.|Nói thẳng là tôi dối.|He blurted out that I was lying.
colocar||đặt, xếp|to place|v|Coloca los libros.|Xếp sách đi.|Put the books in place.
depositar||đặt, gửi|to deposit|v|Depositó las llaves.|Đặt chìa xuống.|He set down the keys.
ostentar||giữ (chức); phô trương|to hold; flaunt|v|Ostenta el récord.|Giữ kỷ lục.|She holds the record.
poseer||sở hữu|to possess|v|Posee tres fincas.|Sở hữu ba trang trại.|He owns three estates.
albergar||chứa; nuôi (hy vọng)|to house; harbour|v|Alberga dudas.|Còn hoài nghi.|He harbours doubts.
experimentar un cambio||trải qua thay đổi|to undergo a change|p|La ciudad experimentó un cambio.|Thành phố đổi khác.|The city underwent a change.
suscitar||khơi dậy|to arouse|v|Suscitó polémica.|Gây tranh cãi.|It aroused controversy.
infundir||truyền (cảm giác)|to instil|v|Infunde confianza.|Tạo lòng tin.|She inspires confidence.
granjearse||giành được (cảm tình)|to earn, win|v|Se granjeó su respeto.|Giành được sự nể trọng.|He earned their respect.
cosechar éxitos||gặt hái thành công|to reap success|p|Cosechó éxitos en Europa.|Gặt hái ở châu Âu.|She enjoyed success in Europe.
asestar||giáng (đòn)|to deal (a blow)|v|Asestó un golpe.|Giáng một đòn.|He dealt a blow.
esbozar||phác ra|to sketch, outline|v|Esbozó una sonrisa.|Thoáng mỉm cười.|He gave a hint of a smile.
urdir||bày mưu|to plot|v|Urdieron un plan.|Họ bày mưu.|They hatched a plot.
sortear||né; rút thăm|to dodge; draw lots|v|Sorteó los obstáculos.|Né được trở ngại.|He got round the obstacles.
acarrear consecuencias||kéo theo hậu quả|to have consequences|p|Eso acarreará consecuencias.|Việc đó sẽ có hậu quả.|That will have consequences.
acatar órdenes||tuân lệnh|to obey orders|p|Se negó a acatar órdenes.|Không chịu tuân lệnh.|He refused to obey orders.
dirimir||phân xử|to settle (dispute)|v|Dirimen sus diferencias.|Họ phân xử bất đồng.|They settle their differences.
esgrimir||viện ra (lý lẽ)|to wield (argument)|v|Esgrimió un argumento débil.|Đưa lý lẽ yếu.|He put forward a weak argument.
enarbolar||giương (cờ, khẩu hiệu)|to raise, champion|v|Enarbolan la bandera.|Họ giương cờ.|They raise the flag.
desencadenar||châm ngòi|to trigger|v|Desencadenó la crisis.|Châm ngòi khủng hoảng.|It triggered the crisis.
sufrir un revés||gặp thất bại|to suffer a setback|p|El plan sufrió un revés.|Kế hoạch gặp trở ngại.|The plan suffered a setback.
contraer||mắc (bệnh, nợ)|to contract|v|Contrajo una deuda.|Mắc nợ.|He ran up a debt.
profesar||giữ lòng (tin, kính)|to profess, feel|v|Le profesa admiración.|Rất ngưỡng mộ ông.|She holds him in admiration.
propinar||giáng, tặng (đòn)|to give (a beating)|v|Le propinó una patada.|Đá cho một cú.|He gave him a kick.
revestir||mang (tính chất)|to have (importance)|v:i|El caso reviste gravedad.|Vụ việc nghiêm trọng.|The case is serious.
surtir efecto||có tác dụng|to take effect|p|La medida surtió efecto.|Biện pháp hiệu nghiệm.|The measure worked.
hacer hincapié||nhấn mạnh|to emphasise|p|Hizo hincapié en la salud.|Nhấn mạnh sức khỏe.|He stressed health.
poner de manifiesto||làm rõ, cho thấy|to reveal|p|Esto pone de manifiesto un fallo.|Điều này lộ ra lỗi.|This reveals a flaw.
llevar a cabo||tiến hành|to carry out|p|Llevaron a cabo el plan.|Họ thực hiện kế hoạch.|They carried out the plan.
dar pie a||tạo cớ cho|to give rise to|p|Eso da pie a dudas.|Việc đó gây nghi ngờ.|That gives rise to doubts.
""", [
  ('verbos-apoyo', 'Động từ hỗ trợ + danh từ', 'Light-verb collocations', 'tomar una decisión, prestar atención, entablar amistad',
   'Học cả cụm: động từ nào đi với danh từ nào.',
   'Learn verb and noun together.',
   [('Prestaron especial atención.', 'Họ đặc biệt chú ý.', 'They paid special attention.'),
    ('Rindieron homenaje al autor.', 'Họ tôn vinh tác giả.', 'They paid tribute to the author.'),
    ('Conviene tomar medidas.', 'Nên có biện pháp.', 'Steps should be taken.')],
   [('c', 'No me', 'prestó', 'atención.', ['prestó', 'pagó', 'hizo'], 'Không để ý đến tôi.', "He didn't pay me any attention."),
    ('c', 'Van a', 'rendir', 'homenaje a la poeta.', ['rendir', 'dar de', 'hacerse'], 'Họ sẽ tôn vinh nữ thi sĩ.', 'They are going to pay tribute to the poet.'),
    ('c', 'Hay que', 'tomar', 'una decisión.', ['tomar', 'hacer', 'agarrar de'], 'Phải ra quyết định.', 'A decision has to be made.'),
    ('o', 'El informe puso de manifiesto graves carencias.', 'Báo cáo cho thấy thiếu sót nghiêm trọng.', 'The report revealed serious shortcomings.')]),
  ('registro-elevado', 'Chọn từ theo văn cảnh', 'Choosing register', 'hacer → efectuar, elaborar, perpetrar',
   'Văn trang trọng tránh lặp hacer, decir, poner, tener.',
   'Formal writing avoids all-purpose verbs.',
   [('Efectuaron una transferencia.', 'Họ chuyển khoản.', 'They made a transfer.'),
    ('El museo alberga mil obras.', 'Bảo tàng lưu giữ nghìn tác phẩm.', 'The museum houses a thousand works.'),
    ('Manifestó su pesar.', 'Ông bày tỏ tiếc thương.', 'He expressed his sorrow.')],
   [('c', 'La policía', 'efectuó', 'varias detenciones.', ['efectuó', 'puso', 'dijo'], 'Cảnh sát bắt giữ vài người.', 'Police made several arrests.'),
    ('c', 'La noticia', 'suscitó', 'un gran revuelo.', ['suscitó', 'hizo de', 'puso'], 'Tin gây xôn xao.', 'The news caused a great stir.'),
    ('c', 'El alcalde', 'ostenta', 'el cargo desde 2019.', ['ostenta', 'tiene puesto de', 'posee en'], 'Thị trưởng giữ chức từ 2019.', 'The mayor has held the office since 2019.'),
    ('o', 'El jurado manifestó su unanimidad.', 'Ban giám khảo cho biết nhất trí.', 'The jury declared itself unanimous.')]),
  ('relativo-lo-que-es', 'Nhấn mạnh bằng lo que es / lo que se dice', 'Colloquial emphasis', 'lo que se dice, lo que es',
   '"Đúng nghĩa là".',
   'Emphatic "what you would call".',
   [('No es lo que se dice rico.', 'Không hẳn là giàu.', "He isn't exactly rich."),
    ('Fue un éxito en toda regla.', 'Thành công đúng nghĩa.', 'It was a success in every sense.'),
    ('Eso sí que es hablar claro.', 'Thế mới là nói thẳng.', "Now that's plain speaking.")],
   [('c', 'No es lo que se', 'dice', 'un experto.', ['dice', 'diga', 'dicho'], 'Không hẳn là chuyên gia.', "He's not what you'd call an expert."),
    ('c', 'Fue un fraude en toda', 'regla', '.', ['regla', 'ley de', 'forma de'], 'Lừa đảo rành rành.', 'It was an out-and-out fraud.'),
    ('c', 'Eso sí', 'que', 'es una sorpresa.', ['que', 'lo', 'de'], 'Thế mới là bất ngờ.', "Now that really is a surprise."),
    ('o', 'No fue lo que se dice un triunfo.', 'Không hẳn là thắng lợi.', 'It was not exactly a triumph.')]),
], [
  ('acta', 'Hai cách kể một cuộc họp', 'Two ways to tell a meeting', [
    (None, 'Un vecino contaría la reunión así: "Dijeron muchas cosas, hicieron un plan y se pusieron nerviosos".', 'Một cư dân sẽ kể: "Họ nói nhiều, lập kế hoạch rồi căng thẳng".', 'A resident might say: "They said lots of things, made a plan and got worked up".'),
    (None, 'El acta, en cambio, recoge que varios asistentes manifestaron su desacuerdo y que se elaboró una propuesta.', 'Biên bản thì ghi: nhiều người dự bày tỏ bất đồng và một đề xuất đã được soạn.', 'The minutes record that several attendees voiced disagreement and a proposal was drawn up.'),
    (None, 'Ninguna versión miente, pero cada una elige un registro.', 'Không bản nào sai, nhưng mỗi bản chọn một văn phong.', 'Neither version lies, but each picks a register.'),
    (None, 'Dominar un idioma es, en buena medida, saber pasar de uno a otro.', 'Giỏi một ngôn ngữ phần lớn là biết chuyển giữa hai văn phong.', 'Mastering a language is largely knowing how to switch between them.'),
  ], [('Biên bản dùng văn phong gì?', 'What register do the minutes use?', [('Trang trọng', 'Formal'), ('Khẩu ngữ', 'Colloquial'), ('Thơ ca', 'Poetic')], 0),
      ('Theo bài, giỏi ngôn ngữ là gì?', 'What is mastery, according to the text?', [('Biết chuyển văn phong', 'Switching registers'), ('Thuộc nhiều từ khó', 'Knowing hard words'), ('Nói nhanh', 'Speaking fast')], 0)]),
])

unit(15, 'Thành ngữ trang nhã và tục ngữ', 'Idioms and proverbs', """
a más tardar||muộn nhất là|at the latest|p|Entrégalo el lunes a más tardar.|Nộp chậm nhất thứ Hai.|Hand it in by Monday at the latest.
a sabiendas||biết rõ mà vẫn|knowingly|p|Mintió a sabiendas.|Cố tình nói dối.|He lied knowingly.
a regañadientes||miễn cưỡng|grudgingly|p|Aceptó a regañadientes.|Miễn cưỡng nhận.|He accepted grudgingly.
a bocajarro||thẳng thừng, sát sạt|point-blank|p|Me lo preguntó a bocajarro.|Hỏi tôi thẳng thừng.|She asked me point-blank.
a ultranza||triệt để, bằng mọi giá|to the hilt|p|Defensor a ultranza.|Người bênh đến cùng.|A die-hard defender.
a todas luces||rõ rành rành|clearly|p|Es a todas luces injusto.|Rõ là bất công.|It's blatantly unfair.
a la postre||rốt cuộc|in the end|p|A la postre, tenía razón.|Rốt cuộc anh đúng.|In the end he was right.
de antemano||trước, từ đầu|beforehand|p|Gracias de antemano.|Xin cảm ơn trước.|Thanks in advance.
de refilón||liếc qua, lướt qua|in passing|p|Lo vi de refilón.|Tôi liếc thấy.|I caught a glimpse.
de capa caída||xuống dốc|in decline|p|El negocio anda de capa caída.|Việc làm ăn xuống dốc.|The business is in the doldrums.
en balde||uổng công|in vain|p|No fue en balde.|Không uổng công.|It was not in vain.
en ciernes||còn đang hình thành|budding|p|Una escritora en ciernes.|Nhà văn tương lai.|A budding writer.
con creces||dư sức, quá mức|more than amply|p|Lo compensó con creces.|Bù đắp thừa thãi.|He more than made up for it.
sin tapujos||không úp mở|openly|p|Habló sin tapujos.|Nói không giấu giếm.|He spoke openly.
por doquier||khắp nơi|everywhere|p|Había flores por doquier.|Hoa khắp nơi.|There were flowers everywhere.
a la intemperie||ngoài trời không che|in the open air|p|Durmió a la intemperie.|Ngủ ngoài trời.|He slept rough.
al socaire de||núp dưới bóng|under the shelter of|p|Creció al socaire del poder.|Lớn lên nhờ bóng quyền lực.|It grew under the wing of power.
estar en la cuerda floja||ở thế chông chênh|to be on a knife-edge|p|El ministro está en la cuerda floja.|Ghế bộ trưởng lung lay.|The minister is on shaky ground.
hacer de tripas corazón||nén lòng gắng sức|to pluck up courage|p|Hice de tripas corazón.|Tôi nén lòng làm.|I steeled myself.
poner el dedo en la llaga||chạm đúng chỗ đau|to touch a sore spot|p|Puso el dedo en la llaga.|Nói trúng chỗ đau.|He touched a raw nerve.
echar leña al fuego||đổ thêm dầu vào lửa|to add fuel to the fire|p|No eches leña al fuego.|Đừng đổ thêm dầu.|Don't add fuel to the fire.
dar gato por liebre||treo đầu dê bán thịt chó|to con someone|p|Nos dieron gato por liebre.|Chúng tôi bị lừa hàng dỏm.|We were sold a pup.
andarse por las ramas||nói lan man|to beat about the bush|p|No te andes por las ramas.|Đừng lan man.|Don't beat about the bush.
curarse en salud||phòng xa|to cover oneself|p|Avisó para curarse en salud.|Báo trước cho chắc.|He warned them to cover himself.
nadar y guardar la ropa||bắt cá hai tay cho chắc|to have it both ways|p|Quiere nadar y guardar la ropa.|Muốn được cả đôi đường.|He wants it both ways.
rizar el rizo||làm phức tạp thêm|to take it a step too far|p|Eso es rizar el rizo.|Thế là làm quá.|That's overcomplicating it.
brillar por su ausencia||vắng bóng rõ rệt|to be conspicuous by its absence|p|La puntualidad brilla por su ausencia.|Đúng giờ thì chẳng thấy.|Punctuality is conspicuous by its absence.
pasar de castaño oscuro||quá quắt lắm rồi|to be beyond a joke|p|Esto ya pasa de castaño oscuro.|Quá quắt rồi.|This is beyond a joke.
más vale tarde que nunca||muộn còn hơn không|better late than never|p|Has venido; más vale tarde que nunca.|Đến rồi, muộn còn hơn không.|You came; better late than never.
no hay mal que por bien no venga||trong rủi có may|every cloud has a silver lining|p|Perdí el tren, pero no hay mal que por bien no venga.|Lỡ tàu, nhưng trong rủi có may.|I missed the train, but every cloud has a silver lining.
a quien madruga, Dios le ayuda||dậy sớm được việc|the early bird catches the worm|p|Salgo ya: a quien madruga, Dios le ayuda.|Đi luôn, trâu chậm uống nước đục.|I'm off: the early bird catches the worm.
en casa del herrero, cuchillo de palo||dao thợ rèn lại bằng gỗ|the cobbler's children go barefoot|p|Es informático y no tiene wifi: en casa del herrero, cuchillo de palo.|Dân IT mà không có wifi.|He works in IT and has no wifi: the cobbler's children go barefoot.
ojos que no ven, corazón que no siente||mắt không thấy lòng không đau|out of sight, out of mind|p|No se lo cuentes: ojos que no ven, corazón que no siente.|Đừng kể: không biết không buồn.|Don't tell him: what the eye doesn't see, the heart doesn't grieve over.
cría cuervos y te sacarán los ojos||nuôi ong tay áo|to nurse a viper|p|Le ayudé y me denunció: cría cuervos.|Giúp nó, nó kiện tôi: nuôi ong tay áo.|I helped him and he reported me: nurse a viper.
""", [
  ('refranes-sintaxis', 'Cấu trúc câu tục ngữ', 'Proverb structures', 'quien…; más vale… que…; a + persona, …',
   'Tục ngữ lược động từ, đảo trật tự; hay bỏ lửng vế sau.',
   'Proverbs drop verbs and are often left half said.',
   [('Quien mucho abarca, poco aprieta.', 'Tham thì thâm.', 'Grasp all, lose all.'),
    ('Más vale pájaro en mano que ciento volando.', 'Một con trong tay hơn trăm con bay.', 'A bird in the hand is worth two in the bush.'),
    ('A buen entendedor, pocas palabras bastan.', 'Người khôn nói ít hiểu nhiều.', 'A word to the wise is enough.')],
   [('c', 'Más', 'vale', 'prevenir que curar.', ['vale', 'vales', 'valga de'], 'Phòng hơn chữa.', 'Prevention is better than cure.'),
    ('c', '', 'Quien', 'ríe el último, ríe mejor.', ['Que', 'Quien', 'Cual'], 'Cười sau cười lâu.', 'He who laughs last laughs longest.'),
    ('c', 'A mal tiempo, buena', 'cara', '.', ['cara', 'vista', 'cabeza'], 'Gặp khó vẫn tươi.', 'Put a brave face on it.'),
    ('o', 'No por mucho madrugar amanece más temprano.', 'Vội cũng không nhanh hơn được.', "Getting up early doesn't make dawn come sooner.")]),
  ('locuciones-adverbiales', 'Cụm trạng ngữ cố định', 'Fixed adverbial phrases', 'a + N / de + N / en + N',
   'Giới từ cố định, không thay được.',
   'The preposition is fixed.',
   [('Lo hizo a conciencia.', 'Làm kỹ lưỡng.', 'He did it thoroughly.'),
    ('Salió de puntillas.', 'Rón rén ra ngoài.', 'He tiptoed out.'),
    ('Quedó en entredicho.', 'Bị đặt dấu hỏi.', 'It was called into question.')],
   [('c', 'Aceptó a', 'regañadientes', '.', ['regañadientes', 'regañinas', 'regaños'], 'Miễn cưỡng nhận.', 'He grudgingly agreed.'),
    ('c', 'Gracias de', 'antemano', '.', ['antemano', 'anterior', 'antes mano de'], 'Cảm ơn trước.', 'Thank you in advance.'),
    ('c', 'Todo fue en', 'balde', '.', ['balde', 'cubo', 'vano de'], 'Tất cả uổng công.', 'It was all for nothing.'),
    ('o', 'Salió ganando con creces.', 'Được lợi quá lời.', 'He came out well ahead.')]),
  ('elipsis-oral', 'Tỉnh lược trong khẩu ngữ', 'Spoken ellipsis', 'ni que + imperf. subj.; ¡como para…!; que si… que si…',
   '"Làm như thể…!", "đến mức này thì…".',
   'Exclamations with an omitted main clause.',
   [('¡Ni que fueras el rey!', 'Làm như bạn là vua không bằng!', 'Anyone would think you were the king!'),
    ('¡Como para fiarse!', 'Thế mà đòi tin!', 'As if you could trust that!'),
    ('Que si el tráfico, que si la lluvia…', 'Nào tắc đường, nào mưa…', 'What with the traffic and the rain…')],
   [('c', '¡Ni que', 'tuvieras', 'cien años!', ['tienes', 'tuvieras', 'tengas'], 'Làm như trăm tuổi!', "Anyone would think you were a hundred!"),
    ('c', '¡Como', 'para', 'quejarse ahora!', ['para', 'por', 'de'], 'Giờ mà còn than nỗi gì!', 'This is hardly the moment to complain!'),
    ('c', 'Que', 'si', 'no puedo, que si estoy cansado…', ['si', 'ya', 'no'], 'Nào không được, nào mệt…', "It's all I can't, I'm tired…"),
    ('o', '¡Ni que yo lo supiera todo!', 'Làm như tôi biết hết!', 'As if I knew everything!')]),
], [
  ('tertulia', 'Chuyện bên tách cà phê', 'Over coffee', [
    ('Pilar', '¿Has leído la entrevista? Se anda por las ramas toda la página.', 'Đọc bài phỏng vấn chưa? Cả trang nói lan man.', "Have you read the interview? He beats about the bush for a whole page."),
    ('Tomás', 'Quiere nadar y guardar la ropa. A todas luces sabe que está en la cuerda floja.', 'Muốn được cả đôi đường. Rõ ràng biết ghế đang lung lay.', "He wants it both ways. He clearly knows he's on shaky ground."),
    ('Pilar', 'Y la periodista puso el dedo en la llaga con lo de las cuentas.', 'Mà cô phóng viên chạm đúng chỗ đau chuyện sổ sách.', 'And the journalist hit a raw nerve with the accounts.'),
    ('Tomás', 'Pues a la postre tendrá que hablar sin tapujos.', 'Rốt cuộc ông ta sẽ phải nói thẳng thôi.', "Well, in the end he'll have to speak frankly."),
  ], [('Nhân vật được phỏng vấn trả lời thế nào?', 'How did the interviewee answer?', [('Lan man', 'Evasively'), ('Rất thẳng', 'Very directly'), ('Không trả lời', 'Not at all')], 0),
      ('Câu hỏi nào chạm chỗ đau?', 'What hit a nerve?', [('Chuyện sổ sách', 'The accounts'), ('Chuyện gia đình', 'His family'), ('Tuổi tác', 'His age')], 0)]),
])

unit(16, 'Văn bản học thuật', 'Academic writing', """
corpus|el|ngữ liệu|corpus|n|Analizamos un corpus de cien textos.|Phân tích ngữ liệu trăm văn bản.|We analysed a corpus of a hundred texts.
marco teórico|el|khung lý thuyết|theoretical framework|n|Define el marco teórico.|Xác định khung lý thuyết.|Define the theoretical framework.
metodología|la|phương pháp luận|methodology|n|La metodología es sólida.|Phương pháp vững.|The methodology is sound.
muestreo|el|lấy mẫu|sampling|n|El muestreo fue aleatorio.|Lấy mẫu ngẫu nhiên.|Sampling was random.
variable|la|biến số|variable|n|Controlamos cada variable.|Kiểm soát từng biến.|We controlled each variable.
correlación|la|tương quan|correlation|n|Hay una correlación débil.|Tương quan yếu.|There is a weak correlation.
causalidad|la|quan hệ nhân quả|causality|n|Correlación no implica causalidad.|Tương quan không phải nhân quả.|Correlation does not imply causation.
margen de error|el|biên sai số|margin of error|n|El margen de error es del 3 %.|Sai số 3%.|The margin of error is 3%.
bibliografía|la|tài liệu tham khảo|bibliography|n|Cita la bibliografía.|Trích tài liệu tham khảo.|Cite your sources.
cita|la|trích dẫn; cuộc hẹn|quotation; appointment|n|La cita es textual.|Trích nguyên văn.|It is a direct quotation.
nota al pie|la|cước chú|footnote|n|Aclara en una nota al pie.|Giải thích ở cước chú.|Clarify it in a footnote.
apartado|el|mục, tiểu mục|section|n|Véase el apartado tres.|Xem mục ba.|See section three.
anexo|el|phụ lục|appendix|n|Los datos están en el anexo.|Số liệu ở phụ lục.|The data are in the appendix.
epígrafe|el|đề mục; lời đề từ|heading; epigraph|n|Bajo este epígrafe.|Dưới đề mục này.|Under this heading.
resumen ejecutivo|el|tóm tắt điều hành|executive summary|n|Lee el resumen ejecutivo.|Đọc phần tóm tắt.|Read the executive summary.
revisión por pares|la|bình duyệt|peer review|n|Pasó la revisión por pares.|Qua bình duyệt.|It passed peer review.
sesgo de selección|el|thiên lệch chọn mẫu|selection bias|n|Hay sesgo de selección.|Có thiên lệch chọn mẫu.|There is selection bias.
hallazgo preliminar|el|kết quả sơ bộ|preliminary finding|n|Son hallazgos preliminares.|Mới là kết quả sơ bộ.|These are preliminary findings.
objeto de estudio|el|đối tượng nghiên cứu|object of study|n|Delimita el objeto de estudio.|Khoanh đối tượng.|Delimit the object of study.
estado de la cuestión|el|tổng quan nghiên cứu|state of the art|n|Revisa el estado de la cuestión.|Rà tổng quan.|Review the literature.
postular||nêu giả định|to posit|v|El autor postula otra causa.|Tác giả giả định nguyên nhân khác.|The author posits another cause.
constatar||xác nhận qua thực tế|to establish, note|v|Constatamos un aumento.|Chúng tôi ghi nhận mức tăng.|We observed an increase.
corroborar||chứng thực|to corroborate|v|Los datos lo corroboran.|Số liệu chứng thực.|The data bear it out.
desmontar un mito||bóc trần huyền thoại|to debunk a myth|p|El estudio desmonta un mito.|Nghiên cứu bóc trần chuyện đồn.|The study debunks a myth.
inferir||suy luận|to infer|v:ie|Se infiere de los datos.|Suy ra từ số liệu.|It can be inferred from the data.
extrapolar||ngoại suy|to extrapolate|v|No se puede extrapolar.|Không thể ngoại suy.|One cannot extrapolate.
acotar||giới hạn phạm vi|to delimit|v|Acotamos el periodo.|Chúng tôi giới hạn giai đoạn.|We narrowed the period.
desglosar||phân tách chi tiết|to break down|v|Desglosa los gastos.|Bóc tách chi phí.|Break down the costs.
recopilar||thu thập|to compile|v|Recopilaron testimonios.|Họ thu thập lời kể.|They compiled testimonies.
cotejar||đối chiếu|to compare, collate|v|Coteja las fuentes.|Đối chiếu nguồn.|Check the sources against each other.
sintetizar||tổng hợp|to synthesise|v|Sintetiza las ideas.|Tổng hợp ý.|Synthesise the ideas.
exponer una tesis||trình bày luận điểm|to set out a thesis|p|Expone una tesis clara.|Nêu luận điểm rõ.|He sets out a clear thesis.
susodicho||nêu trên|aforementioned|a|El susodicho informe.|Báo cáo nói trên.|The aforesaid report.
exhaustivo||toàn diện, triệt để|exhaustive|a|Un análisis exhaustivo.|Phân tích toàn diện.|An exhaustive analysis.
somero||sơ lược|superficial, brief|a|Una revisión somera.|Rà soát sơ qua.|A cursory review.
fehacientemente||một cách xác thực|conclusively|adv|Se ha demostrado fehacientemente.|Đã chứng minh xác thực.|It has been conclusively shown.
asimismo||ngoài ra, cũng vậy|likewise|adv|Asimismo, se observa un cambio.|Ngoài ra còn thấy thay đổi.|Likewise, a change is observed.
grosso modo||đại khái|roughly|adv|Grosso modo, son iguales.|Đại thể giống nhau.|Roughly, they are the same.
""", [
  ('impersonalidad-academica', 'Phong cách phi cá nhân', 'Academic impersonality', 'se observa; nosotros de modestia; cabe + inf',
   'Bài học thuật tránh "yo": dùng se hoặc nosotros khiêm tốn.',
   'Academic prose avoids "I".',
   [('En este trabajo analizamos el fenómeno.', 'Bài này phân tích hiện tượng.', 'In this paper we analyse the phenomenon.'),
    ('Se observa una correlación.', 'Quan sát thấy tương quan.', 'A correlation is observed.'),
    ('Cabe señalar algunas limitaciones.', 'Cần nêu vài hạn chế.', 'Some limitations should be noted.')],
   [('c', 'Se', 'constatan', 'diferencias notables.', ['constata', 'constatan', 'constatamos'], 'Thấy rõ khác biệt đáng kể.', 'Notable differences are found.'),
    ('c', 'Cabe', 'destacar', 'tres hallazgos.', ['destacar', 'destacando', 'destaque'], 'Đáng chú ý ba kết quả.', 'Three findings stand out.'),
    ('c', 'Como se ha', 'señalado', 'anteriormente.', ['señalado', 'señalar', 'señalando'], 'Như đã nêu trên.', 'As noted above.'),
    ('o', 'De los datos no se puede inferir causalidad.', 'Từ số liệu không suy ra nhân quả được.', 'Causality cannot be inferred from the data.')]),
  ('cautela', 'Nói thận trọng trong khoa học', 'Hedging', 'parecería que, podría deberse a, no necesariamente',
   'Tránh khẳng định tuyệt đối.',
   'Academic hedging.',
   [('Parecería que influye la edad.', 'Dường như tuổi có ảnh hưởng.', 'Age would appear to play a part.'),
    ('Podría deberse al muestreo.', 'Có thể do cách lấy mẫu.', 'It could be due to sampling.'),
    ('Esto no implica necesariamente causalidad.', 'Điều này chưa hẳn là nhân quả.', 'This does not necessarily imply causation.')],
   [('c', 'El efecto podría', 'deberse', 'al azar.', ['deberse', 'debido', 'debiendo'], 'Hiệu ứng có thể do ngẫu nhiên.', 'The effect could be due to chance.'),
    ('c', 'No', 'necesariamente', 'significa que sea cierto.', ['necesariamente', 'necesario', 'necesidad'], 'Chưa hẳn nghĩa là đúng.', "It doesn't necessarily mean it's true."),
    ('c', '', 'Parecería', 'que los resultados coinciden.', ['Parecería', 'Parezca', 'Pareciera de'], 'Dường như kết quả trùng khớp.', 'The results would appear to agree.'),
    ('o', 'Los hallazgos deben tomarse con cautela.', 'Kết quả cần xem dè dặt.', 'The findings should be treated with caution.')]),
  ('referencias-textuales', 'Chỉ dẫn trong văn bản', 'Textual reference', 'este / dicho / tal / véase / supra',
   'dicho + danh từ = "… nói trên".',
   'dicho and tal point back.',
   [('Dicho fenómeno no es nuevo.', 'Hiện tượng nói trên không mới.', 'Said phenomenon is not new.'),
    ('Ante tal situación, conviene ampliar la muestra.', 'Trước tình hình ấy, nên mở rộng mẫu.', 'In such a situation, the sample should be enlarged.'),
    ('Véase la tabla siguiente.', 'Xem bảng sau.', 'See the following table.')],
   [('c', '', 'Dicha', 'hipótesis se descarta.', ['Dicho', 'Dicha', 'Decir'], 'Giả thuyết trên bị loại.', 'Said hypothesis is rejected.'),
    ('c', 'Ante', 'tal', 'panorama, urge investigar.', ['tal', 'tan', 'tanto'], 'Trước bức tranh ấy, cần nghiên cứu gấp.', 'Faced with such a picture, research is urgent.'),
    ('c', '', 'Véase', 'el anexo II.', ['Véase', 'Veas', 'Viéndose'], 'Xem phụ lục II.', 'See appendix II.'),
    ('o', 'Los datos susodichos figuran en el apartado anterior.', 'Số liệu nói trên ở mục trước.', 'The aforementioned data appear in the previous section.')]),
], [
  ('estudio', 'Đọc một nghiên cứu cho tỉnh táo', 'Reading a study critically', [
    (None, 'Un titular asegura que quienes toman café viven más.', 'Một tít báo quả quyết người uống cà phê sống lâu hơn.', 'A headline claims coffee drinkers live longer.'),
    (None, 'El estudio original, sin embargo, solo constata una correlación en una muestra concreta.', 'Nhưng nghiên cứu gốc chỉ ghi nhận tương quan trên một mẫu cụ thể.', 'The original study, however, only reports a correlation in a particular sample.'),
    (None, 'Podría deberse a otras variables: tal vez quienes toman café tengan, además, mejores ingresos.', 'Có thể do biến khác: biết đâu người uống cà phê còn có thu nhập khá hơn.', 'Other variables could be at work: perhaps coffee drinkers also earn more.'),
    (None, 'Antes de extrapolar, conviene leer el apartado de limitaciones.', 'Trước khi suy rộng, nên đọc mục hạn chế.', 'Before extrapolating, read the limitations section.'),
  ], [('Nghiên cứu gốc cho thấy gì?', 'What does the study actually show?', [('Chỉ có tương quan', 'Only a correlation'), ('Cà phê làm sống lâu', 'Coffee extends life'), ('Không có gì', 'Nothing')], 0),
      ('Bài khuyên đọc phần nào?', 'Which section should you read?', [('Hạn chế', 'Limitations'), ('Tiêu đề', 'The title'), ('Lời cảm ơn', 'Acknowledgements')], 0)]),
])
