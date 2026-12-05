from functools import partial
from esb2 import unit as _unit

unit = partial(_unit, level='C1')

unit(17, 'Văn hóa ẩm thực và giác quan', 'Taste and the senses', """
paladar|el|khẩu vị; vòm miệng|palate|n|Tiene un paladar exigente.|Khẩu vị sành.|He has a discerning palate.
regusto|el|dư vị|aftertaste|n|Deja un regusto amargo.|Để lại dư vị đắng.|It leaves a bitter aftertaste.
aroma|el|hương thơm|aroma|n|El aroma del café.|Hương cà phê.|The aroma of coffee.
efluvio|el|mùi tỏa ra|scent, emanation|n|Los efluvios del mar.|Hơi biển thoảng.|The scents of the sea.
hedor|el|mùi hôi thối|stench|n|El hedor era insoportable.|Mùi thối không chịu nổi.|The stench was unbearable.
manjar|el|cao lương mỹ vị|delicacy|n|Es un auténtico manjar.|Đúng là mỹ vị.|It's a real delicacy.
bocado|el|miếng cắn|mouthful, bite|n|Probé un bocado.|Tôi thử một miếng.|I tried a bite.
sorbo|el|ngụm|sip|n|Bebe a pequeños sorbos.|Uống từng ngụm nhỏ.|Drink in small sips.
atracón|el|bữa ăn no căng|binge|n|Me di un atracón.|Tôi chén no căng.|I stuffed myself.
comensal|el|thực khách|diner|n|Éramos diez comensales.|Bàn mười người.|There were ten of us at table.
denominación de origen|la|chỉ dẫn địa lý|designation of origin|n|Vino con denominación de origen.|Vang có chỉ dẫn địa lý.|A wine with designation of origin.
maridaje|el|kết hợp rượu–món|pairing|n|El maridaje es perfecto.|Kết hợp rượu món hoàn hảo.|The pairing is perfect.
tacto|el|xúc giác; sự khéo léo|touch; tact|n|Respondió con mucho tacto.|Đáp rất khéo.|She replied very tactfully.
penumbra|la|vùng tranh tối tranh sáng|half-light|n|La sala quedó en penumbra.|Phòng chìm trong mờ tối.|The room was in half-light.
destello|el|tia lóe|flash, glint|n|Vi un destello.|Tôi thấy tia lóe.|I saw a flash.
estruendo|el|tiếng ầm vang|din, roar|n|Un estruendo nos despertó.|Tiếng ầm làm chúng tôi thức giấc.|A crash woke us.
murmullo|el|tiếng rì rầm|murmur|n|Se oía un murmullo.|Nghe tiếng rì rầm.|A murmur could be heard.
chirrido|el|tiếng rít|screech|n|El chirrido de los frenos.|Tiếng phanh rít.|The screech of brakes.
degustar||nếm thưởng thức|to taste, savour|v|Degustamos quesos.|Chúng tôi nếm phô mai.|We tasted cheeses.
paladear||nhấm nháp tận hưởng|to relish|v|Paladea cada sorbo.|Nhấm nháp từng ngụm.|Savour every sip.
saciar||thỏa (đói, khát)|to satisfy|v|Sació su sed.|Đã cơn khát.|He quenched his thirst.
olisquear||đánh hơi|to sniff|v|El perro olisquea todo.|Chó hít ngửi mọi thứ.|The dog sniffs everything.
atisbar||thấp thoáng thấy|to make out|v|Atisbó una luz.|Thoáng thấy ánh đèn.|He made out a light.
resonar||vang dội|to resound|v:ue|Sus pasos resonaban.|Bước chân vang vọng.|His steps echoed.
suculento||béo bở, ngon lành|succulent|a|Un guiso suculento.|Món hầm ngon lành.|A succulent stew.
insípido||nhạt nhẽo|insipid|a|La sopa está insípida.|Súp nhạt.|The soup is bland.
empalagoso||ngọt gắt|cloying|a|Un postre empalagoso.|Món ngọt gắt.|A sickly sweet dessert.
agridulce||chua ngọt; vui buồn lẫn lộn|bittersweet|a|Un final agridulce.|Kết buồn vui lẫn lộn.|A bittersweet ending.
nauseabundo||buồn nôn|nauseating|a|Un olor nauseabundo.|Mùi lợm giọng.|A nauseating smell.
tenue||mờ nhạt|faint|a|Una luz tenue.|Ánh sáng mờ.|A faint light.
estridente||chói tai|shrill, strident|a|Una voz estridente.|Giọng chói.|A shrill voice.
atronador||inh tai|deafening|a|Un aplauso atronador.|Tràng vỗ tay như sấm.|Thunderous applause.
aterciopelado||mượt như nhung|velvety|a|Un vino aterciopelado.|Vang mượt.|A velvety wine.
""", [
  ('sinestesia', 'Tả cảm giác: oler a, saber a, sonar a', 'Describing sensations', 'oler / saber / sonar + a + sustantivo',
   '"Có mùi, vị, nghe như".',
   'Smells of, tastes of, sounds like.',
   [('Huele a pan recién hecho.', 'Thơm mùi bánh mới.', 'It smells of fresh bread.'),
    ('Sabe a canela.', 'Có vị quế.', 'It tastes of cinnamon.'),
    ('Eso me suena a excusa.', 'Nghe như cái cớ.', 'That sounds like an excuse.')],
   [('c', 'El agua sabe', 'a', 'cloro.', ['a', 'de', 'como a de'], 'Nước có vị clo.', 'The water tastes of chlorine.'),
    ('c', 'Aquí huele', 'a', 'quemado.', ['a', 'de', 'en'], 'Ở đây có mùi khét.', 'There is a smell of burning.'),
    ('c', 'Su nombre me', 'suena', '.', ['suena', 'huele de', 'sabe a'], 'Tên nghe quen.', 'The name rings a bell.'),
    ('o', 'La casa olía a leña y a café.', 'Nhà thơm mùi củi và cà phê.', 'The house smelt of wood smoke and coffee.')]),
  ('imperfecto-evocacion', 'Imperfecto gợi ký ức', 'The evocative imperfect', 'imperfecto en cadena',
   'Chuỗi imperfecto dựng khung cảnh, cảm giác.',
   'A run of imperfects paints a scene.',
   [('Los domingos olía a guiso.', 'Chủ nhật thơm mùi hầm.', 'On Sundays there was a smell of stew.'),
    ('Mi abuela probaba, fruncía el ceño y añadía sal.', 'Bà nếm, cau mày rồi thêm muối.', 'My gran would taste, frown and add salt.'),
    ('Nadie hablaba mientras servían.', 'Không ai nói khi dọn món.', 'No one spoke while the food was served.')],
   [('c', 'De niño', 'merendaba', 'pan con chocolate.', ['merendé una vez', 'merendaba', 'meriende'], 'Hồi nhỏ tôi hay ăn xế bánh sô-cô-la.', 'As a child I used to have bread and chocolate.'),
    ('c', 'La cocina', 'estaba', 'siempre en penumbra.', ['estuvo una vez', 'estaba', 'esté'], 'Bếp lúc nào cũng mờ tối.', 'The kitchen was always dim.'),
    ('c', 'Cada tarde', 'sonaban', 'las campanas.', ['sonaban', 'sonaron una vez', 'suenen'], 'Chiều nào chuông cũng ngân.', 'Every evening the bells rang.'),
    ('o', 'Todo sabía mejor en aquella mesa.', 'Bàn ấy món gì cũng ngon hơn.', 'Everything tasted better at that table.')]),
  ('comparacion-como-si', 'Hình ảnh so sánh', 'Similes', 'como / cual / como si + imperf. subj.',
   'So sánh giàu hình ảnh.',
   'Vivid comparisons.',
   [('Ruge como un león.', 'Gầm như sư tử.', 'It roars like a lion.'),
    ('Brillaba como si fuera de oro.', 'Lấp lánh như vàng.', 'It shone as if it were gold.'),
    ('Cayó cual hoja seca.', 'Rơi như lá khô.', 'It fell like a dry leaf.')],
   [('c', 'Sabía como si', 'llevara', 'miel.', ['lleva', 'llevara', 'lleve'], 'Vị như có mật.', 'It tasted as if it had honey in it.'),
    ('c', 'Dormía', 'como', 'un bendito.', ['como', 'cual si de', 'que'], 'Ngủ ngon lành.', 'He slept like a baby.'),
    ('c', 'Gritó como si le', 'fuera', 'la vida en ello.', ['va', 'fuera', 'vaya'], 'Hét như thể sống còn.', 'He shouted as if his life depended on it.'),
    ('o', 'El pan crujía como si acabara de salir del horno.', 'Bánh giòn như vừa ra lò.', 'The bread crackled as if straight from the oven.')]),
], [
  ('cocina-abuela', 'Căn bếp của bà', "Grandmother's kitchen", [
    (None, 'En casa de mi abuela la comida empezaba mucho antes de sentarse a la mesa.', 'Ở nhà bà, bữa ăn bắt đầu lâu trước khi ngồi vào bàn.', "At my grandmother's, the meal began long before we sat down."),
    (None, 'Empezaba con el chirrido de la puerta y un aroma a laurel que lo llenaba todo.', 'Nó bắt đầu từ tiếng cửa kẽo kẹt và mùi nguyệt quế tràn ngập.', 'It began with the creak of the door and a smell of bay leaf filling everything.'),
    (None, 'Ella cocinaba en penumbra, probaba con la cuchara de madera y no daba nunca una receta.', 'Bà nấu trong ánh mờ, nếm bằng thìa gỗ và chẳng bao giờ đưa công thức.', 'She cooked in the half-light, tasted with a wooden spoon and never gave a recipe.'),
    (None, 'Por más que lo intento, a mí el guiso no me sabe igual.', 'Cố mấy món hầm của tôi cũng không ra vị ấy.', 'However hard I try, my stew never tastes the same.'),
  ], [('Bà dùng gì để nếm?', 'What did she taste with?', [('Thìa gỗ', 'A wooden spoon'), ('Nĩa', 'A fork'), ('Ngón tay', 'Her finger')], 0),
      ('Người viết làm lại món hầm thế nào?', "How is the writer's stew?", [('Không giống vị cũ', 'It never tastes the same'), ('Ngon hơn', 'Better'), ('Chưa từng thử', 'Never tried')], 0)]),
])

unit(18, 'Khoa học và đổi mới đạo đức', 'Innovation and its limits', """
bioética|la|đạo đức sinh học|bioethics|n|Un comité de bioética.|Ủy ban đạo đức sinh học.|A bioethics committee.
eutanasia|la|an tử|euthanasia|n|El debate sobre la eutanasia.|Tranh luận về an tử.|The euthanasia debate.
manipulación genética|la|can thiệp gen|genetic manipulation|n|La manipulación genética inquieta.|Can thiệp gen gây lo.|Genetic manipulation is worrying.
transhumanismo|el|chủ nghĩa siêu nhân hóa|transhumanism|n|El transhumanismo divide.|Siêu nhân hóa gây chia rẽ.|Transhumanism is divisive.
prótesis|la|bộ phận giả|prosthesis|n|Lleva una prótesis.|Anh mang chân giả.|He has a prosthesis.
implante|el|bộ phận cấy ghép|implant|n|Un implante coclear.|Ốc tai điện tử.|A cochlear implant.
autonomía|la|quyền tự chủ|autonomy|n|Respetan la autonomía del paciente.|Tôn trọng quyền tự quyết của bệnh nhân.|They respect patient autonomy.
principio de precaución|el|nguyên tắc phòng ngừa|precautionary principle|n|Rige el principio de precaución.|Áp dụng nguyên tắc phòng ngừa.|The precautionary principle applies.
dilema ético|el|thế khó đạo đức|ethical dilemma|n|Plantea un dilema ético.|Đặt ra thế khó đạo đức.|It poses an ethical dilemma.
avance disruptivo|el|đột phá làm thay đổi cuộc chơi|disruptive breakthrough|n|Es un avance disruptivo.|Một đột phá lật đổ.|It's a disruptive breakthrough.
aprendizaje automático|el|học máy|machine learning|n|Usan aprendizaje automático.|Họ dùng học máy.|They use machine learning.
automatización|la|tự động hóa|automation|n|La automatización destruye tareas.|Tự động hóa xóa bớt việc.|Automation eliminates tasks.
sesgo algorítmico|el|thiên kiến thuật toán|algorithmic bias|n|Denuncian sesgo algorítmico.|Họ tố thiên kiến thuật toán.|They denounce algorithmic bias.
salvaguarda|la|biện pháp bảo vệ|safeguard|n|Faltan salvaguardas.|Thiếu rào bảo vệ.|Safeguards are lacking.
resquicio|el|kẽ hở|loophole, gap|n|Se cuela por un resquicio legal.|Lọt qua kẽ luật.|It slips through a legal loophole.
legislador|el|nhà lập pháp|lawmaker|n|El legislador va por detrás.|Nhà làm luật đi sau.|Lawmakers lag behind.
donación de órganos|la|hiến tạng|organ donation|n|Fomentan la donación de órganos.|Khuyến khích hiến tạng.|They promote organ donation.
cuidados paliativos|los|chăm sóc giảm nhẹ|palliative care|n|Reciben cuidados paliativos.|Được chăm sóc giảm nhẹ.|They receive palliative care.
vientre de alquiler|el|mang thai hộ|surrogacy|n|El vientre de alquiler es polémico.|Mang thai hộ gây tranh cãi.|Surrogacy is controversial.
dignificar||làm cho xứng phẩm giá|to dignify|v|Quieren dignificar el trabajo.|Muốn đề cao giá trị lao động.|They want to dignify work.
vulnerar la intimidad||xâm phạm riêng tư|to invade privacy|p|La cámara vulnera la intimidad.|Máy quay xâm phạm riêng tư.|The camera invades privacy.
legitimar||hợp pháp hóa|to legitimise|v|No legitima el abuso.|Không biện minh cho lạm dụng.|It does not legitimise abuse.
supeditar||đặt lệ thuộc vào|to subordinate|v|Supeditan la ética al beneficio.|Đặt đạo đức dưới lợi nhuận.|They subordinate ethics to profit.
anteponer||đặt lên trước|to put before|v|Antepone la salud al dinero.|Đặt sức khỏe trên tiền.|He puts health before money.
atañer||liên quan đến|to concern|v|Esto atañe a todos.|Việc này liên quan mọi người.|This concerns everyone.
sortear la ley||lách luật|to get round the law|p|Buscan sortear la ley.|Tìm cách lách luật.|They try to get round the law.
inocuo||vô hại|harmless|a|La sustancia es inocua.|Chất này vô hại.|The substance is harmless.
nocivo||độc hại|harmful|a|Efectos nocivos.|Tác hại.|Harmful effects.
lícito éticamente||chính đáng về đạo đức|ethically permissible|p|¿Es lícito éticamente?|Về đạo đức có được không?|Is it ethically permissible?
irrenunciable||không thể từ bỏ|inalienable|a|Un derecho irrenunciable.|Quyền không thể từ bỏ.|An inalienable right.
controvertido||gây tranh cãi|controversial|a|Un fallo controvertido.|Phán quyết gây cãi.|A controversial ruling.
""", [
  ('obligacion-debe', 'deber y deber de, debería haber', 'Nuances of deber', 'deber + inf (nghĩa vụ); deber de + inf (phỏng đoán)',
   'Phân biệt nghĩa vụ và phỏng đoán.',
   'Obligation versus supposition.',
   [('Los médicos deben informar.', 'Bác sĩ phải thông tin.', 'Doctors must inform.'),
    ('Debe de tener razón.', 'Chắc anh ấy đúng.', 'He must be right.'),
    ('Se debería haber legislado antes.', 'Lẽ ra phải có luật sớm.', 'It should have been legislated earlier.')],
   [('c', 'Toda investigación', 'debe', 'respetar la dignidad.', ['debe', 'debe de', 'deberá de que'], 'Nghiên cứu nào cũng phải tôn trọng phẩm giá.', 'All research must respect dignity.'),
    ('c', 'No contesta;', 'debe de', 'estar operando.', ['debe de', 'ha de que', 'tiene que de'], 'Không nghe máy; chắc đang mổ.', "No answer; he must be operating."),
    ('c', 'Se debería', 'haber', 'consultado al comité.', ['haber', 'habido', 'ha'], 'Lẽ ra phải hỏi ủy ban.', 'The committee should have been consulted.'),
    ('o', 'Ningún avance debe anteponerse a los derechos.', 'Không tiến bộ nào được đặt trên quyền con người.', 'No advance should come before rights.')]),
  ('preguntas-retoricas', 'Câu hỏi tu từ trong lập luận', 'Rhetorical questions', '¿acaso…?, ¿quién + condicional?, ¿no será que…?',
   'Dùng để dẫn dắt hoặc phản bác.',
   'Used to lead or challenge the reader.',
   [('¿Acaso no tenemos derecho a saberlo?', 'Chẳng lẽ ta không có quyền biết?', "Don't we have a right to know?"),
    ('¿Quién se opondría a curar?', 'Ai lại phản đối chữa bệnh?', 'Who would object to curing?'),
    ('¿No será que miramos a otro lado?', 'Hay là ta đang ngoảnh mặt?', 'Could it be that we are looking away?')],
   [('c', '¿', 'Acaso', 'es lícito todo lo posible?', ['Acaso', 'Ojalá', 'Quizá que'], 'Chẳng lẽ làm được thì được làm?', 'Is everything possible therefore permissible?'),
    ('c', '¿Quién', 'querría', 'vivir doscientos años?', ['querría', 'quiera', 'quisiese de'], 'Ai muốn sống hai trăm tuổi?', 'Who would want to live two hundred years?'),
    ('c', '¿No', 'será', 'que tememos el cambio?', ['será', 'sea', 'fuera'], 'Hay là ta sợ thay đổi?', "Could it be that we fear change?"),
    ('o', '¿De qué sirve la técnica si no mejora la vida?', 'Kỹ thuật để làm gì nếu không làm đời tốt hơn?', "What use is technology if it doesn't improve life?")]),
  ('concordancia-colectivos', 'Hợp số với danh từ tập hợp', 'Agreement with collectives', 'la mayoría de + plural → V số nhiều hoặc ít',
   'Sau "la mayoría de los…" thường chia số nhiều; danh từ tập hợp đơn thì số ít.',
   'Usage after collective nouns.',
   [('La mayoría de los pacientes aceptan.', 'Phần lớn bệnh nhân chấp nhận.', 'Most patients agree.'),
    ('La gente opina de todo.', 'Người ta bàn đủ thứ.', 'People have opinions on everything.'),
    ('El comité ha decidido.', 'Ủy ban đã quyết.', 'The committee has decided.')],
   [('c', 'La gente no', 'sabe', 'qué pensar.', ['sabe', 'saben', 'sabemos'], 'Người ta không biết nghĩ sao.', "People don't know what to think."),
    ('c', 'La mayoría de los expertos', 'coinciden', '.', ['coinciden', 'coincide ellos', 'coincidimos'], 'Đa số chuyên gia đồng ý.', 'Most experts agree.'),
    ('c', 'El equipo médico', 'ha', 'actuado bien.', ['ha', 'han', 'hemos'], 'Ê-kíp y tế đã làm đúng.', 'The medical team has acted well.'),
    ('o', 'Un tercio de los encuestados se muestra en contra.', 'Một phần ba người được hỏi phản đối.', 'A third of respondents are against.')]),
], [
  ('limites', 'Làm được không có nghĩa là nên làm', 'Can is not should', [
    (None, 'Cada avance disruptivo reabre la misma pregunta: ¿debemos hacer todo lo que podemos hacer?', 'Mỗi đột phá lại mở ra câu hỏi cũ: có nên làm mọi điều ta làm được?', 'Every breakthrough reopens the same question: should we do everything we can?'),
    (None, 'El legislador suele llegar tarde y los resquicios se aprovechan deprisa.', 'Luật thường đến muộn và kẽ hở bị tận dụng nhanh.', 'Lawmakers tend to arrive late and loopholes are quickly exploited.'),
    (None, 'Invocar el principio de precaución no significa prohibir, sino exigir pruebas de que algo es inocuo.', 'Viện nguyên tắc phòng ngừa không có nghĩa là cấm, mà đòi chứng cứ rằng nó vô hại.', 'Invoking the precautionary principle does not mean banning, but demanding proof of harmlessness.'),
    (None, 'Entre el entusiasmo ciego y el miedo hay un terreno amplio para la deliberación.', 'Giữa hào hứng mù quáng và sợ hãi còn khoảng rộng cho việc cân nhắc.', 'Between blind enthusiasm and fear lies ample ground for deliberation.'),
  ], [('Nguyên tắc phòng ngừa đòi gì?', 'What does the precautionary principle require?', [('Chứng cứ vô hại', 'Proof of harmlessness'), ('Cấm hoàn toàn', 'A total ban'), ('Không cần gì', 'Nothing')], 0),
      ('Luật thường thế nào?', 'How is the law usually?', [('Đến muộn', 'It arrives late'), ('Đi trước công nghệ', 'Ahead of technology'), ('Không tồn tại', 'Non-existent')], 0)]),
])

unit(19, 'Tây Ban Nha và Mỹ Latinh: biến thể', 'Varieties of Spanish', """
variedad|la|biến thể|variety|n|Cada variedad es válida.|Biến thể nào cũng chuẩn.|Every variety is valid.
seseo|el|đọc c/z thành s|seseo|n|El seseo es general en América.|Seseo phổ biến ở châu Mỹ.|Seseo is general in the Americas.
voseo|el|dùng vos thay tú|voseo|n|El voseo es típico de Argentina.|Dùng vos đặc trưng ở Argentina.|Voseo is typical of Argentina.
yeísmo|el|đọc ll như y|yeísmo|n|El yeísmo está muy extendido.|Yeísmo rất phổ biến.|Yeísmo is very widespread.
entonación|la|ngữ điệu|intonation|n|La entonación cambia mucho.|Ngữ điệu khác nhiều.|Intonation varies a lot.
deje|el|giọng pha vùng miền|slight accent|n|Tiene un deje andaluz.|Hơi pha giọng Andalusia.|He has a touch of an Andalusian accent.
hablante|el|người nói (một thứ tiếng)|speaker|n|Hay millones de hablantes.|Có hàng triệu người nói.|There are millions of speakers.
lengua cooficial|la|ngôn ngữ đồng chính thức|co-official language|n|El gallego es lengua cooficial.|Tiếng Galicia đồng chính thức.|Galician is a co-official language.
préstamo lingüístico|el|từ vay mượn|loanword|n|"Fútbol" es un préstamo lingüístico.|"Fútbol" là từ mượn.|"Fútbol" is a loanword.
anglicismo|el|từ gốc Anh|anglicism|n|Abundan los anglicismos.|Từ gốc Anh nhiều.|Anglicisms abound.
neologismo|el|từ mới|neologism|n|La Academia acepta neologismos.|Viện Hàn lâm nhận từ mới.|The Academy accepts neologisms.
arcaísmo|el|từ cổ|archaism|n|"Asaz" es un arcaísmo.|"Asaz" là từ cổ.|"Asaz" is an archaism.
americanismo|el|từ đặc Mỹ Latinh|Americanism|n|"Platicar" es un americanismo.|"Platicar" là từ dùng ở Mỹ Latinh.|"Platicar" is a Latin American usage.
dialecto|el|phương ngữ|dialect|n|No es un dialecto menor.|Không phải phương ngữ thấp kém.|It isn't a lesser dialect.
sociolecto|el|phương ngữ xã hội|sociolect|n|Cada grupo tiene su sociolecto.|Nhóm nào cũng có lối nói riêng.|Each group has its sociolect.
bilingüismo|el|tình trạng song ngữ|bilingualism|n|El bilingüismo es habitual.|Song ngữ là bình thường.|Bilingualism is common.
mestizo|el|người lai|mestizo|n|Una cultura mestiza.|Nền văn hóa pha trộn.|A mixed culture.
indigenismo|el|từ gốc bản địa; chủ nghĩa bản địa|indigenous loan|n|"Chocolate" es un indigenismo.|"Chocolate" gốc bản địa.|"Chocolate" is an indigenous loan.
platicar||trò chuyện (Mexico)|to chat (Mexico)|v|En México se dice platicar.|Ở Mexico nói platicar.|In Mexico they say platicar.
manejar||lái xe (Mỹ Latinh); điều khiển|to drive (LatAm); handle|v|Allá dicen manejar.|Bên ấy nói manejar.|Over there they say manejar.
carro|el|xe hơi (Mỹ Latinh); xe đẩy|car (LatAm); cart|n|En Colombia es un carro.|Ở Colombia gọi là carro.|In Colombia it's a carro.
computadora|la|máy tính (Mỹ Latinh)|computer (LatAm)|n|La computadora o el ordenador.|Computadora hay ordenador đều được.|Computadora or ordenador.
guagua|la|xe buýt (Canarias, Caribe)|bus (Canaries, Caribbean)|n|En Canarias se coge la guagua.|Ở Canarias bắt guagua.|In the Canaries you catch the guagua.
chévere||hay, tuyệt (Caribe)|great (Caribbean)|a|¡Qué chévere!|Hay quá!|How cool!
pibe|el|cậu nhóc (Argentina)|kid (Argentina)|n|El pibe juega bien.|Nhóc đá hay.|The kid plays well.
chamba|la|công việc (Mexico, khẩu ngữ)|job (Mexico, slang)|n|Busco chamba.|Tôi kiếm việc.|I'm looking for work.
estandarizar||chuẩn hóa|to standardise|v|Es difícil estandarizar el habla.|Khó chuẩn hóa lời nói.|It is hard to standardise speech.
acuñar||đặt ra (từ mới); đúc tiền|to coin|v|Acuñó el término.|Ông đặt ra thuật ngữ.|He coined the term.
arraigar||bén rễ|to take root|v|La palabra arraigó.|Từ ấy đã bén rễ.|The word took root.
caer en desuso||không còn dùng|to fall into disuse|p|El término cayó en desuso.|Thuật ngữ đã không dùng nữa.|The term fell out of use.
peninsular||thuộc bán đảo Iberia|peninsular|a|El español peninsular.|Tiếng Tây Ban Nha bán đảo.|Peninsular Spanish.
hispanohablante||nói tiếng Tây Ban Nha|Spanish-speaking|a|El mundo hispanohablante.|Thế giới nói tiếng Tây Ban Nha.|The Spanish-speaking world.
""", [
  ('voseo-ustedes', 'Nhận biết vos, ustedes', 'Recognising vos and ustedes', 'vos tenés, vos sos; ustedes thay vosotros',
   'Ở nhiều nước Mỹ Latinh: ustedes thay vosotros; Argentina dùng vos.',
   'Latin American address forms.',
   [('Vos sos de acá, ¿no?', 'Bạn người ở đây hả?', "You're from here, aren't you?"),
    ('¿Ustedes vienen mañana?', 'Mai các bạn đến chứ?', 'Are you all coming tomorrow?'),
    ('¿Qué querés tomar?', 'Bạn uống gì?', 'What would you like to drink?')],
   [('c', 'En México, a unos amigos:', '¿Ustedes', 'qué opinan?', ['¿Ustedes', '¿Vosotros', '¿Vos'], 'Ở Mexico nói với bạn bè: Các cậu nghĩ sao?', 'In Mexico: What do you all think?'),
    ('c', 'En Buenos Aires: vos', 'tenés', 'razón.', ['tenés', 'tienes', 'tenéis'], 'Ở Buenos Aires: bạn đúng.', 'In Buenos Aires: you are right.'),
    ('c', 'En España, a unos amigos: ¿vosotros', 'venís', '?', ['venís', 'vienen', 'venés'], 'Ở Tây Ban Nha: các bạn đến chứ?', 'In Spain: are you coming?'),
    ('o', 'En gran parte de América no se usa vosotros.', 'Phần lớn châu Mỹ không dùng vosotros.', 'Vosotros is not used in much of the Americas.')]),
  ('indefinido-perfecto-variacion', 'Indefinido và perfecto theo vùng', 'Past tense variation', 'Hoy he comido (España) / Hoy comí (América)',
   'Mỹ Latinh và một số vùng dùng indefinido cho việc vừa xảy ra.',
   'Regional preference for recent past.',
   [('Esta mañana he visto a Juan.', 'Sáng nay tôi gặp Juan (kiểu Tây Ban Nha).', 'I saw Juan this morning (Spain).'),
    ('Esta mañana vi a Juan.', 'Sáng nay tôi gặp Juan (phổ biến ở Mỹ Latinh).', 'I saw Juan this morning (Latin America).'),
    ('¿Ya comiste?', 'Ăn chưa?', 'Have you eaten?')],
   [('c', 'En el español de España: hoy', 'he trabajado', 'mucho.', ['he trabajado', 'trabajaría', 'trabaje'], 'Kiểu Tây Ban Nha: hôm nay tôi làm nhiều.', 'Peninsular: I have worked a lot today.'),
    ('c', 'En muchos países americanos: ¿ya', 'comiste', '?', ['comiste', 'comerías', 'comas'], 'Nhiều nước Mỹ Latinh: ăn chưa?', 'In much of America: have you eaten?'),
    ('c', 'Ayer', 'llegué', 'tarde.', ['llegué', 'he llegado', 'llegaba de'], 'Hôm qua tôi đến trễ (mọi vùng).', 'I arrived late yesterday (everywhere).'),
    ('o', 'Los dos usos son correctos en su contexto.', 'Cả hai cách dùng đều đúng theo ngữ cảnh.', 'Both uses are correct in context.')]),
  ('leismo', 'leísmo, laísmo: chuẩn và không chuẩn', 'leísmo and laísmo', 'lo (chuẩn) / le (chấp nhận cho nam số ít)',
   'Dùng le thay lo cho người nam số ít được chấp nhận; "la dije" (laísmo) bị coi là sai.',
   'Le for a male person is accepted; laísmo is not.',
   [('A Pedro lo vi ayer.', 'Hôm qua tôi thấy Pedro.', 'I saw Pedro yesterday.'),
    ('A Pedro le vi ayer.', 'Cách dùng được chấp nhận ở Tây Ban Nha.', 'Accepted variant in Spain.'),
    ('A Ana le dije la verdad.', 'Tôi nói thật với Ana.', 'I told Ana the truth.')],
   [('c', 'A mi hermana', 'le', 'regalé un libro.', ['le', 'la', 'lo'], 'Tôi tặng chị cuốn sách.', 'I gave my sister a book.'),
    ('c', 'A la niña', 'la', 'vi en el parque.', ['la', 'le', 'lo'], 'Tôi thấy bé ở công viên.', 'I saw the girl in the park.'),
    ('c', 'El libro,', 'lo', 'leí en un día.', ['lo', 'le', 'la'], 'Cuốn sách tôi đọc trong một ngày.', 'I read the book in a day.'),
    ('o', 'A los niños les encanta que les cuenten cuentos.', 'Trẻ con thích được kể chuyện.', 'Children love being told stories.')]),
], [
  ('acentos', 'Một ngôn ngữ, nhiều giọng', 'One language, many voices', [
    (None, 'Quien aprende español suele preguntar dónde se habla "mejor".', 'Người học tiếng Tây Ban Nha hay hỏi nơi nào nói "chuẩn nhất".', 'Learners often ask where Spanish is spoken "best".'),
    (None, 'La pregunta parte de un error: no hay una variedad superior a las demás.', 'Câu hỏi xuất phát từ hiểu lầm: không biến thể nào hơn biến thể khác.', 'The question rests on a mistake: no variety is superior.'),
    (None, 'Un mexicano dirá "platicar" y "carro"; un español, "charlar" y "coche", y se entenderán sin esfuerzo.', 'Người Mexico nói "platicar", "carro"; người Tây Ban Nha nói "charlar", "coche", và vẫn hiểu nhau dễ dàng.', 'A Mexican says "platicar" and "carro", a Spaniard "charlar" and "coche", and they understand each other easily.'),
    (None, 'Lo sensato es elegir un modelo para hablar y abrir el oído a todos.', 'Khôn ngoan là chọn một chuẩn để nói và mở tai với mọi giọng.', 'The sensible thing is to pick one model to speak and keep your ears open to all.'),
  ], [('Theo bài, nơi nào nói chuẩn nhất?', 'Which variety is best?', [('Không biến thể nào hơn', 'None is superior'), ('Tây Ban Nha', 'Spain'), ('Mexico', 'Mexico')], 0),
      ('Bài khuyên gì?', 'What is the advice?', [('Chọn một chuẩn, nghe mọi giọng', 'Pick one model and listen to all'), ('Học mọi giọng cùng lúc', 'Learn all accents at once'), ('Tránh giọng Mỹ Latinh', 'Avoid American accents')], 0)]),
])

unit(20, 'Tổng kết: diễn đạt tinh tế', 'Bringing it together', """
matización|la|sự nói rõ sắc thái|qualification|n|Hace falta una matización.|Cần nói rõ thêm một ý.|A qualification is needed.
salvedad|la|ngoại lệ, dè dặt|proviso|n|Con una salvedad.|Với một dè dặt.|With one proviso.
reticencia|la|sự dè dặt không muốn|reluctance|n|Aceptó con reticencia.|Nhận một cách ngần ngại.|He accepted reluctantly.
asentimiento|el|sự tán đồng|assent|n|Hizo un gesto de asentimiento.|Gật đầu đồng ý.|He nodded in assent.
discrepancia|la|sự bất đồng|discrepancy, disagreement|n|Existen discrepancias.|Có bất đồng.|There are disagreements.
aquiescencia|la|sự ưng thuận|acquiescence|n|Contó con su aquiescencia.|Được ông ngầm ưng.|It had his acquiescence.
ecuanimidad|la|sự bình tâm công bằng|even-handedness|n|Juzga con ecuanimidad.|Xét đoán công tâm.|He judges even-handedly.
vehemencia|la|sự sôi nổi mãnh liệt|vehemence|n|Lo defendió con vehemencia.|Bênh vực hăng hái.|He defended it vehemently.
entresijos|los|ngóc ngách bên trong|ins and outs|n|Conoce los entresijos.|Rành mọi ngóc ngách.|He knows the ins and outs.
quid|el|mấu chốt|crux|n|Ahí está el quid.|Mấu chốt ở đó.|That's the crux.
encrucijada|la|ngã ba đường|crossroads|n|Estamos en una encrucijada.|Ta đang ở ngã rẽ.|We are at a crossroads.
subterfugio|el|mánh lảng tránh|subterfuge|n|Sin subterfugios.|Không quanh co.|Without subterfuge.
ápice|el|chút xíu; đỉnh|iota; apex|n|No cedió un ápice.|Không nhượng một ly.|He didn't give an inch.
ocurrencia|la|ý tưởng bất chợt, câu dí dỏm|witty or odd idea|n|¡Qué ocurrencia!|Ý gì lạ thế!|What an idea!
disyuntiva|la|thế phải chọn một trong hai|dilemma, either-or|n|Ante esa disyuntiva.|Trước thế phải chọn.|Faced with that choice.
corolario|el|hệ quả tất yếu|corollary|n|El corolario es claro.|Hệ quả rõ ràng.|The corollary is clear.
colofón|el|phần kết đẹp|finishing touch|n|El colofón fue un brindis.|Kết màn là nâng ly.|It ended with a toast.
preámbulo|el|lời mở đầu|preamble|n|Sin más preámbulos.|Không dài dòng nữa.|Without further ado.
acotación|la|lời chú thêm|aside, note|n|Una breve acotación.|Chú thêm ngắn.|A brief aside.
disentimiento|el|sự không tán thành|dissent|n|Expresó su disentimiento.|Bày tỏ không tán thành.|He expressed dissent.
avenirse||chịu đồng ý|to agree, consent|v|Se avino a negociar.|Chịu đàm phán.|He agreed to negotiate.
desdecirse||nuốt lời, rút lời|to retract|v|Se desdijo al día siguiente.|Hôm sau anh rút lời.|He retracted the next day.
obviar||bỏ qua|to disregard, omit|v|No podemos obviar el coste.|Không thể bỏ qua chi phí.|We cannot ignore the cost.
ceñirse||bám sát (đề tài)|to stick to|v:i|Cíñase a los hechos.|Xin bám sát sự việc.|Stick to the facts.
explayarse||nói cho thỏa|to expand at length|v|Se explayó sobre su viaje.|Kể lể dài về chuyến đi.|He held forth about his trip.
disipar||xua tan|to dispel|v|Disipó las dudas.|Xua tan nghi ngờ.|It dispelled the doubts.
recabar apoyos||vận động ủng hộ|to seek support|p|Recaba apoyos para la ley.|Vận động ủng hộ luật.|He is seeking support for the law.
sutil||tinh tế|subtle|a|Hay una diferencia sutil.|Khác biệt tinh vi.|There is a subtle difference.
nítido||rõ nét|sharp, clear|a|Una imagen nítida.|Hình rõ nét.|A sharp image.
meridiano||rõ như ban ngày|crystal clear|a|Lo dejó meridiano.|Nói rõ như ban ngày.|He made it crystal clear.
sucinto||ngắn gọn súc tích|succinct|a|Un informe sucinto.|Báo cáo gọn.|A succinct report.
soslayable||có thể bỏ qua|avoidable|a|No es un detalle soslayable.|Không phải chi tiết bỏ qua được.|It is not a detail one can skip.
""", [
  ('conceder-matizar', 'Nhượng một phần rồi phản bác', 'Concede then counter', 'si bien es cierto que… , no lo es menos que…',
   'Mẫu tranh luận lịch sự, chặt chẽ.',
   'A polished concede-and-counter frame.',
   [('Si bien es cierto que es caro, no lo es menos que dura.', 'Đúng là đắt, nhưng cũng đúng là bền.', 'While it is true it is dear, it is no less true that it lasts.'),
    ('No le falta razón; sin embargo, olvida algo.', 'Anh không phải không có lý; nhưng quên một điều.', 'He has a point; yet he forgets something.'),
    ('Hasta ahí de acuerdo; ahora bien, hay matices.', 'Đến đó thì đồng ý; nhưng còn sắc thái.', 'Agreed so far; but there are nuances.')],
   [('c', 'Si bien es cierto que ayuda, no lo es', 'menos', 'que crea dependencia.', ['menos', 'más que no', 'poco'], 'Nó giúp thật, nhưng cũng gây lệ thuộc.', 'It helps, but it also creates dependence.'),
    ('c', 'No le', 'falta', 'razón.', ['falta', 'faltan', 'hace'], 'Anh ấy có lý.', 'He has a point.'),
    ('c', 'Aun', 'admitiendo', 'el riesgo, apoyo la medida.', ['admitiendo', 'admitir', 'admitido'], 'Dù thừa nhận rủi ro, tôi ủng hộ.', 'Even granting the risk, I support it.'),
    ('o', 'Coincido en lo esencial, aunque con una salvedad.', 'Tôi đồng ý điểm chính, với một dè dặt.', 'I agree on the essentials, with one proviso.')]),
  ('subjuntivo-resumen', 'Ôn subjuntivo: các thì phối hợp', 'Sequence of tenses', 'presente/futuro → presente subj.; pasado/condicional → imperfecto subj.',
   'Chọn thì subjuntivo theo thì câu chính.',
   'The main clause tense governs the subjunctive.',
   [('Quiero que vengas.', 'Tôi muốn bạn đến.', 'I want you to come.'),
    ('Quería que vinieras.', 'Tôi đã muốn bạn đến.', 'I wanted you to come.'),
    ('Me gustaría que hubieras venido.', 'Giá bạn đã đến.', 'I wish you had come.')],
   [('c', 'Le pediré que', 'sea', 'breve.', ['sea', 'fuera', 'sería'], 'Tôi sẽ đề nghị ông nói ngắn.', 'I will ask him to be brief.'),
    ('c', 'Sería deseable que', 'hubiera', 'consenso.', ['haya', 'hubiera', 'habrá'], 'Mong có đồng thuận.', 'A consensus would be desirable.'),
    ('c', 'Lamento que no', 'hayan', 'podido asistir.', ['han', 'hayan', 'habrían'], 'Tiếc là họ không dự được.', "I'm sorry they couldn't attend."),
    ('o', 'Habría preferido que me lo dijeras a la cara.', 'Giá bạn nói thẳng với tôi.', "I would have preferred you to tell me to my face.")]),
  ('cierre', 'Mở đầu và kết thúc bài nói', 'Opening and closing', 'para empezar, dicho esto, en suma, sin más',
   'Cụm dùng khi thuyết trình.',
   'Phrases for presentations.',
   [('Dicho esto, pasemos al segundo punto.', 'Nói vậy rồi, sang điểm hai.', "That said, let's move to the second point."),
    ('En suma, hay motivos para la esperanza.', 'Tóm lại, có lý do để hy vọng.', 'In sum, there are grounds for hope.'),
    ('Y sin más, doy paso a las preguntas.', 'Không dài dòng, xin mời đặt câu hỏi.', "Without further ado, I'll take questions.")],
   [('c', '', 'Dicho', 'esto, veamos los datos.', ['Dicho', 'Decir', 'Diciendo de'], 'Nói vậy rồi, xem số liệu.', "That said, let's see the figures."),
    ('c', 'En', 'suma', ', el balance es positivo.', ['suma', 'sumo', 'sumar'], 'Tóm lại, kết quả tích cực.', 'In sum, the balance is positive.'),
    ('c', 'Sin más', 'preámbulos', ', empecemos.', ['preámbulos', 'preguntas de', 'previos a'], 'Không dài dòng, bắt đầu.', "Without further ado, let's begin."),
    ('o', 'Permítanme una última acotación.', 'Cho tôi chú thêm một ý cuối.', 'Allow me one final remark.')]),
], [
  ('despedida', 'Lời kết một chặng học', 'The end of a stage', [
    (None, 'Si has llegado hasta aquí, ya no traduces cada frase antes de decirla.', 'Nếu học đến đây, bạn không còn dịch từng câu trước khi nói.', 'If you have come this far, you no longer translate every sentence before saying it.'),
    (None, 'Sabes insinuar, matizar y llevar la contraria sin ofender.', 'Bạn biết nói bóng gió, nói giảm và phản đối mà không làm mất lòng.', 'You can hint, qualify and disagree without giving offence.'),
    (None, 'Queda camino, por supuesto: ningún hablante, ni siquiera nativo, termina de aprender su lengua.', 'Tất nhiên còn đường dài: không ai, kể cả người bản xứ, học hết được ngôn ngữ của mình.', 'There is still a way to go: no speaker, not even a native, ever finishes learning a language.'),
    (None, 'Lee, escucha y, sobre todo, conversa con quienes no piensen como tú.', 'Hãy đọc, nghe và nhất là trò chuyện với người nghĩ khác mình.', 'Read, listen and above all talk with people who do not think like you.'),
  ], [('Theo bài, người học giờ biết làm gì?', 'What can the learner now do?', [('Phản đối mà không xúc phạm', 'Disagree without offence'), ('Dịch từng câu', 'Translate each sentence'), ('Hết cần học', 'Stop learning')], 0),
      ('Lời khuyên cuối?', 'The final advice?', [('Trò chuyện với người nghĩ khác', 'Talk with those who think differently'), ('Chỉ đọc sách', 'Only read'), ('Nghỉ ngơi', 'Rest')], 0)]),
])
