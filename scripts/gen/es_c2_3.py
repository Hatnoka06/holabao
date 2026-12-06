from functools import partial
from esb2 import unit as _unit

unit = partial(_unit, level='C2')

unit(9, 'Phong cảnh và thời tiết văn chương', 'Landscapes and weather in prose', """
fiordo|el|vịnh hẹp băng hà|fjord|n|Navegamos por el fiordo.|Chúng tôi đi thuyền trong vịnh hẹp.|We sailed through the fjord.
estuario|el|cửa sông|estuary|n|Las aves anidan en el estuario.|Chim làm tổ ở cửa sông.|Birds nest in the estuary.
meandro|el|khúc sông uốn|meander|n|El río forma un meandro.|Sông tạo khúc uốn.|The river forms a meander.
cauce|el|lòng sông|riverbed, channel|n|El cauce está seco.|Lòng sông khô cạn.|The riverbed is dry.
páramo|el|vùng cao hoang vắng|bleak plateau, moor|n|Cruzamos un páramo helado.|Chúng tôi băng qua vùng cao giá lạnh.|We crossed a frozen moor.
risco|el|mỏm đá cheo leo|crag|n|El águila vive en el risco.|Đại bàng sống trên mỏm đá.|The eagle lives on the crag.
barranco|el|khe sâu|ravine|n|El coche cayó al barranco.|Xe rơi xuống khe.|The car fell into the ravine.
hondonada|la|vùng trũng|hollow, dip|n|La niebla llena la hondonada.|Sương lấp đầy chỗ trũng.|Mist fills the hollow.
ensenada|la|vũng biển nhỏ|cove, inlet|n|Anclamos en una ensenada.|Chúng tôi thả neo ở vũng nhỏ.|We anchored in a cove.
marejada|la|biển động|swell, heavy sea|n|Hay marejada.|Biển đang động.|There is a heavy swell.
aguacero|el|trận mưa rào|downpour|n|Nos pilló un aguacero.|Chúng tôi mắc mưa rào.|We were caught in a downpour.
ventisca|la|bão tuyết|blizzard|n|La ventisca cerró el puerto.|Bão tuyết chặn đèo.|The blizzard closed the pass.
escarcha|la|sương muối|frost|n|Hay escarcha en el cristal.|Kính phủ sương muối.|There is frost on the glass.
arboleda|la|lùm cây|grove|n|Paseamos por la arboleda.|Chúng tôi dạo trong lùm cây.|We strolled in the grove.
maleza|la|cỏ dại, bụi rậm|undergrowth, weeds|n|La maleza invade el camino.|Cỏ dại lấn đường.|Weeds are overrunning the path.
follaje|el|tán lá|foliage|n|El follaje es espeso.|Tán lá dày.|The foliage is thick.
hojarasca|la|lá khô rụng|fallen dead leaves|n|La hojarasca cruje.|Lá khô lạo xạo.|The dead leaves crunch.
retoño|el|chồi non|shoot, sprout|n|Brotan los primeros retoños.|Chồi đầu tiên nhú.|The first shoots appear.
savia|la|nhựa cây|sap|n|La savia sube en primavera.|Nhựa cây dâng vào xuân.|The sap rises in spring.
guarida|la|hang ổ|den, lair|n|El zorro volvió a su guarida.|Cáo về hang.|The fox returned to its den.
serpentear||uốn lượn|to wind, snake|v|El sendero serpentea.|Lối mòn uốn lượn.|The path winds.
despuntar||vừa ló; nổi trội|to break, to stand out|v|Despunta el alba.|Bình minh vừa ló.|Dawn is breaking.
otear||phóng mắt nhìn xa|to scan the horizon|v|Oteaba el horizonte.|Phóng mắt nhìn chân trời.|He scanned the horizon.
escampar||tạnh mưa|to stop raining|v|Saldremos cuando escampe.|Tạnh thì ta đi.|We'll leave when it stops raining.
reverdecer||xanh tươi trở lại|to turn green again|v|El valle reverdece.|Thung lũng xanh trở lại.|The valley is turning green again.
guarecerse||trú ẩn|to take shelter|v|Nos guarecimos en una cueva.|Chúng tôi trú trong hang.|We sheltered in a cave.
frondoso||um tùm|leafy, luxuriant|a|Un bosque frondoso.|Rừng um tùm.|A leafy wood.
agreste||hoang sơ|rugged, wild|a|Un paisaje agreste.|Cảnh hoang sơ.|A rugged landscape.
yermo||cằn cỗi|barren|a|Una tierra yerma.|Đất cằn.|Barren land.
umbrío||râm mát tối|shady|a|Un rincón umbrío.|Góc râm mát.|A shady corner.
límpido||trong vắt|limpid, crystal clear|a|Un cielo límpido.|Trời trong vắt.|A limpid sky.
lozano||tươi tốt|lush, vigorous|a|Las plantas están lozanas.|Cây cối tươi tốt.|The plants look lush.
marchito||héo úa|withered|a|Flores marchitas.|Hoa héo.|Withered flowers.
""", [
  ('conforme', 'Đến đâu… đến đó: conforme / a medida que', 'As: conforme', 'conforme + indicativo / subjuntivo (futuro)',
   'Hai việc tiến triển song song.',
   'Two things progress together.',
   [('Conforme subíamos, hacía más frío.', 'Càng lên cao càng lạnh.', 'As we climbed, it got colder.'),
    ('Conforme avance el día, escampará.', 'Càng về sau trời sẽ tạnh.', 'As the day goes on, it will clear.'),
    ('A medida que crece, el río serpentea menos.', 'Sông càng lớn càng ít uốn.', 'As it grows, the river winds less.')],
   [('c', 'Conforme', 'pasaban', 'las horas, subía la marea.', ['pasaban', 'pasen', 'pasarían'], 'Giờ càng trôi, triều càng dâng.', 'As the hours passed, the tide rose.'),
    ('c', 'Conforme', 'vayan', 'llegando, que se sienten.', ['van', 'vayan', 'irán'], 'Ai đến trước thì ngồi dần vào.', 'Let them sit as they arrive.'),
    ('c', 'A', 'medida', 'que bajábamos, aparecía el valle.', ['medida', 'mitad', 'manera'], 'Càng xuống, thung lũng càng hiện ra.', 'As we descended, the valley appeared.'),
    ('o', 'Conforme anochece refresca.', 'Tối dần thì mát dần.', 'It cools as night falls.')]),
  ('participio-concertado', 'Mệnh đề phân từ', 'Participle clauses', 'participio (concordado) + sustantivo, oración',
   '"Sau khi / khi đã…"; phân từ hòa hợp danh từ.',
   '"Once …"; the participle agrees.',
   [('Pasada la tormenta, salimos.', 'Bão qua, chúng tôi ra ngoài.', 'The storm over, we went out.'),
    ('Terminados los trabajos, abrirán el paso.', 'Xong việc sẽ mở đèo.', 'Once work is done, the pass will open.'),
    ('Vista la niebla, volvimos.', 'Thấy sương mù, chúng tôi quay về.', 'Seeing the fog, we turned back.')],
   [('c', '', 'Pasadas', 'las lluvias, el campo reverdece.', ['Pasados', 'Pasadas', 'Pasando'], 'Mưa qua, đồng xanh lại.', 'After the rains, the fields turn green.'),
    ('c', '', 'Llegado', 'el invierno, el puerto se cierra.', ['Llegado', 'Llegada', 'Llegar'], 'Đông đến, đèo đóng.', 'Come winter, the pass closes.'),
    ('c', '', 'Hechas', 'las maletas, partimos.', ['Hechas', 'Hechos', 'Haciendo de'], 'Xếp đồ xong, chúng tôi đi.', 'Bags packed, we left.'),
    ('o', 'Cruzado el río acampamos en la orilla.', 'Qua sông, chúng tôi cắm trại trên bờ.', 'Having crossed the river, we camped on the bank.')]),
  ('no-bien', 'Vừa… đã: no bien / apenas', 'No sooner: no bien', 'no bien / apenas + verbo, verbo',
   'Hai việc nối ngay.',
   'One event right after another.',
   [('No bien salimos, empezó a llover.', 'Vừa ra khỏi thì mưa.', 'No sooner had we left than it rained.'),
    ('Apenas escampó, subimos.', 'Vừa tạnh là leo lên.', 'As soon as it cleared, we went up.'),
    ('No bien despunte el sol, partiremos.', 'Mặt trời vừa ló ta sẽ đi.', 'As soon as the sun rises, we will set off.')],
   [('c', 'No', 'bien', 'llegó, preguntó por ti.', ['bien', 'mal', 'más'], 'Vừa đến đã hỏi bạn.', 'No sooner had she arrived than she asked for you.'),
    ('c', '', 'Apenas', 'amaneció, bajó la niebla.', ['Apenas', 'A duras', 'Casi que'], 'Trời vừa sáng, sương xuống.', 'Day had barely broken when the fog came down.'),
    ('c', 'No bien', 'escampe', ', saldremos.', ['escampa', 'escampe', 'escampará'], 'Vừa tạnh ta sẽ đi.', 'The moment it stops, we will go.'),
    ('o', 'Apenas pisamos la cumbre volvió la ventisca.', 'Vừa đặt chân lên đỉnh, bão tuyết trở lại.', 'We had barely reached the top when the blizzard returned.')]),
], [
  ('travesia', 'Chuyến băng núi', 'The crossing', [
    (None, 'No bien despuntó el alba, salimos hacia el páramo con las mochilas al hombro.', 'Vừa rạng đông, chúng tôi khoác ba lô đi lên vùng cao.', 'As soon as dawn broke, we set off for the moor with packs on our backs.'),
    (None, 'El sendero serpenteaba entre riscos y la escarcha crujía bajo las botas.', 'Lối mòn luồn giữa mỏm đá, sương muối lạo xạo dưới ủng.', 'The path wound among crags and frost crunched under our boots.'),
    (None, 'A mediodía nos sorprendió un aguacero y hubo que guarecerse en una hondonada.', 'Giữa trưa mưa rào ập đến, phải trú trong chỗ trũng.', 'At noon a downpour caught us and we had to shelter in a hollow.'),
    (None, 'Pasada la tormenta, el valle apareció limpio y lozano, como recién estrenado.', 'Bão qua, thung lũng hiện ra sạch tươi như mới.', 'The storm over, the valley appeared fresh and lush, as if new.'),
  ], [('Giữa trưa chuyện gì xảy ra?', 'What happened at noon?', [('Mưa rào', 'A downpour'), ('Bão tuyết', 'A blizzard'), ('Lạc đường', 'They got lost')], 0),
      ('Sau bão thung lũng thế nào?', 'How was the valley afterwards?', [('Tươi sạch', 'Fresh and lush'), ('Cằn cỗi', 'Barren'), ('Ngập sương', 'Foggy')], 0)]),
])

unit(10, 'Lịch sử và ký ức', 'History and memory', """
efeméride|la|ngày kỷ niệm sự kiện|anniversary of an event|n|Hoy se celebra una efeméride.|Hôm nay là ngày kỷ niệm.|Today marks an anniversary.
estamento|el|đẳng cấp xã hội|social estate|n|El clero era un estamento.|Tăng lữ là một đẳng cấp.|The clergy was an estate.
vasallo|el|chư hầu|vassal|n|El vasallo juraba lealtad.|Chư hầu thề trung thành.|The vassal swore loyalty.
siervo|el|nông nô|serf|n|El siervo no podía marcharse.|Nông nô không được rời đi.|The serf could not leave.
yugo|el|ách|yoke|n|Se libraron del yugo.|Họ thoát khỏi ách.|They threw off the yoke.
éxodo|el|cuộc di tản lớn|exodus|n|El éxodo rural vació los pueblos.|Di cư khỏi nông thôn làm làng trống.|The rural exodus emptied the villages.
diáspora|la|cộng đồng ly hương|diaspora|n|La diáspora conserva la lengua.|Cộng đồng ly hương giữ tiếng.|The diaspora keeps the language.
expolio|el|sự cướp phá|plundering|n|El expolio del patrimonio.|Nạn cướp phá di sản.|The plundering of heritage.
asedio|el|cuộc vây hãm|siege|n|El asedio duró un año.|Cuộc vây hãm kéo dài một năm.|The siege lasted a year.
hambruna|la|nạn đói|famine|n|La hambruna causó miles de muertes.|Nạn đói làm hàng nghìn người chết.|The famine killed thousands.
estirpe|la|dòng dõi|lineage|n|Pertenece a una estirpe antigua.|Thuộc dòng dõi cổ.|He belongs to an ancient line.
abolengo|el|gốc gác quyền quý|ancestry|n|Una familia de abolengo.|Gia đình trâm anh.|A family of noble ancestry.
blasón|el|huy hiệu gia tộc|coat of arms|n|El blasón preside la puerta.|Huy hiệu treo trên cửa.|The coat of arms crowns the door.
legajo|el|tập hồ sơ cũ|bundle of old documents|n|Halló la carta en un legajo.|Tìm thấy thư trong tập hồ sơ cũ.|He found the letter in a bundle.
pergamino|el|giấy da|parchment|n|Un pergamino medieval.|Tờ giấy da trung cổ.|A medieval parchment.
esplendor|el|thời huy hoàng|splendour|n|La ciudad vivió su esplendor.|Thành phố từng huy hoàng.|The city had its heyday.
decadencia|la|suy tàn|decline, decadence|n|Comenzó la decadencia.|Thời suy tàn bắt đầu.|The decline began.
armisticio|el|hiệp định đình chiến|armistice|n|Firmaron el armisticio.|Họ ký đình chiến.|They signed the armistice.
capitulación|la|sự đầu hàng có điều kiện|surrender|n|La capitulación fue inevitable.|Đầu hàng là không tránh được.|Surrender was inevitable.
emancipación|la|sự giải phóng, tự lập|emancipation|n|La emancipación de las colonias.|Công cuộc giải phóng thuộc địa.|The emancipation of the colonies.
expoliar||cướp bóc|to plunder|v|Expoliaron los templos.|Họ cướp phá đền đài.|They plundered the temples.
sitiar||vây hãm|to besiege|v|Sitiaron la fortaleza.|Họ vây pháo đài.|They besieged the fortress.
capitular||đầu hàng|to capitulate|v|La guarnición capituló.|Đồn binh đầu hàng.|The garrison capitulated.
sojuzgar||đô hộ|to subjugate|v|Quisieron sojuzgar al pueblo.|Muốn đô hộ dân.|They sought to subjugate the people.
fenecer||tiêu vong|to perish, expire|v|Aquel mundo feneció.|Thế giới ấy tiêu vong.|That world perished.
rememorar||hồi tưởng|to recall, commemorate|v|Rememoran la batalla.|Họ tưởng nhớ trận đánh.|They commemorate the battle.
milenario||ngàn năm|age-old, millennial|a|Una cultura milenaria.|Nền văn hóa ngàn năm.|An age-old culture.
pretérito||đã qua, xưa|past, bygone|a|Tiempos pretéritos.|Thời đã qua.|Bygone times.
vetusto||cũ kỹ cổ xưa|ancient, decrepit|a|Un edificio vetusto.|Tòa nhà cũ kỹ.|A decrepit old building.
añejo||lâu năm|aged, long-standing|a|Una disputa añeja.|Mối tranh chấp lâu năm.|A long-standing dispute.
anacrónico||lỗi thời, sai niên đại|anachronistic|a|Una costumbre anacrónica.|Tục lỗi thời.|An anachronistic custom.
coetáneo||cùng thời|contemporary of the same period|a|Fue coetáneo de Cervantes.|Cùng thời với Cervantes.|He was a contemporary of Cervantes.
imperecedero||bất diệt|imperishable|a|Una fama imperecedera.|Danh tiếng bất diệt.|Imperishable fame.
""", [
  ('futuro-historico', 'Tương lai trong kể sử', 'The historical future', 'futuro / condicional (hecho posterior)',
   'Kể việc xảy ra sau mốc đang nói.',
   'Reports what came later in a past narrative.',
   [('Nació en 1547; años después escribirá su gran obra.', 'Sinh 1547; nhiều năm sau sẽ viết kiệt tác.', 'Born in 1547, he would later write his great work.'),
    ('Aquel joven acabaría gobernando el país.', 'Chàng trai ấy rồi sẽ cai trị đất nước.', 'That young man would end up ruling the country.'),
    ('La ciudad caería un siglo después.', 'Thành phố sẽ thất thủ một thế kỷ sau.', 'The city would fall a century later.')],
   [('c', 'En 1492 partió; nunca', 'sabría', 'dónde había llegado.', ['sabría', 'sabe', 'supiera de'], 'Ông ra đi và không bao giờ biết mình đến đâu.', 'He would never know where he had arrived.'),
    ('c', 'Aquella derrota', 'marcaría', 'el inicio de la decadencia.', ['marcaría', 'marque', 'marcara que'], 'Thất bại ấy sẽ mở đầu suy tàn.', 'That defeat would mark the start of the decline.'),
    ('c', 'El niño que entonces jugaba allí', 'sería', 'rey.', ['sería', 'sea', 'fuese de'], 'Đứa bé chơi ở đó sau này làm vua.', 'The child playing there would be king.'),
    ('o', 'Años más tarde el imperio se hundiría.', 'Nhiều năm sau đế chế sẽ sụp.', 'Years later the empire would collapse.')]),
  ('ir-a-historico', 'Chính là… mà: ir a + infinitivo (mỉa/nhấn)', 'Of all things: ir a', 'fue / vino + a + infinitivo',
   'Nhấn sự trớ trêu: "lại đi…".',
   'Stresses irony: "of all places".',
   [('Fue a morir precisamente allí.', 'Lại chết đúng ở đó.', 'Of all places, he died there.'),
    ('Fuimos a llegar el día del asedio.', 'Lại đến đúng ngày bị vây.', 'We would arrive on the very day of the siege.'),
    ('El legajo vino a aparecer cuando ya nadie lo buscaba.', 'Tập hồ sơ lại hiện ra khi chẳng ai tìm nữa.', 'The file turned up just when no one was looking.')],
   [('c', 'Fue', 'a', 'caer justo en manos enemigas.', ['a', 'de', 'en'], 'Lại rơi đúng vào tay địch.', 'It fell, of all things, into enemy hands.'),
    ('c', 'El tesoro vino a', 'aparecer', 'en una cocina.', ['aparecer', 'apareció', 'apareciendo'], 'Kho báu lại hiện ra trong bếp.', 'The treasure turned up in a kitchen.'),
    ('c', 'Fueron a', 'elegir', 'al menos indicado.', ['elegir', 'eligieron', 'elegido'], 'Lại đi chọn người kém hợp nhất.', 'They went and chose the least suitable.'),
    ('o', 'Fue a enfermar la víspera de la coronación.', 'Lại ốm đúng đêm trước lễ đăng quang.', 'He fell ill on the very eve of the coronation.')]),
  ('mero-hecho', 'Chỉ riêng việc: el mero hecho de', 'The mere fact', 'el mero hecho de + inf. / de que + subj.',
   'Nhấn: "chỉ nguyên việc…".',
   '"Just the fact that…".',
   [('El mero hecho de recordarlo duele.', 'Chỉ nhớ lại thôi đã đau.', 'Just remembering it hurts.'),
    ('El mero hecho de que existan esos legajos es un milagro.', 'Việc các hồ sơ ấy còn tồn tại đã là phép màu.', 'That those files exist at all is a miracle.'),
    ('Por el mero hecho de disentir lo exiliaron.', 'Chỉ vì bất đồng mà ông bị lưu đày.', 'He was exiled for merely dissenting.')],
   [('c', 'El', 'mero', 'hecho de sobrevivir ya era mucho.', ['mero', 'puro de', 'solo de el'], 'Sống sót thôi đã là nhiều.', 'Merely surviving was a lot.'),
    ('c', 'El mero hecho de que', 'hable', 'del tema es un avance.', ['habla', 'hable', 'hablará'], 'Việc ông chịu nói đã là tiến bộ.', 'His even talking about it is progress.'),
    ('c', 'Por el mero hecho', 'de', 'nacer allí tenían derechos.', ['de', 'a', 'que'], 'Chỉ nhờ sinh ở đó mà có quyền.', 'Merely by being born there they had rights.'),
    ('o', 'El mero hecho de preguntar era peligroso.', 'Chỉ hỏi thôi đã nguy hiểm.', 'Even asking was dangerous.')]),
], [
  ('legajo', 'Tập hồ sơ trên gác', 'The bundle in the attic', [
    (None, 'En el desván de un caserón vetusto apareció un legajo atado con una cinta.', 'Trên gác một ngôi nhà cổ lộ ra tập hồ sơ buộc dây.', 'In the attic of a decrepit mansion lay a bundle tied with ribbon.'),
    (None, 'Eran cartas de un soldado que había sufrido el asedio y la hambruna.', 'Đó là thư của người lính từng chịu vây hãm và đói.', 'They were letters from a soldier who had endured siege and famine.'),
    (None, 'En la última contaba que la guarnición iba a capitular y se despedía de los suyos.', 'Lá cuối kể đồn sắp đầu hàng và từ biệt người thân.', 'The last said the garrison was about to surrender and bade his family farewell.'),
    (None, 'Nadie sabría nunca si volvió, pero el mero hecho de leerlo lo trajo de nuevo a casa.', 'Không ai biết ông có về không, nhưng chỉ đọc thư đã đưa ông về nhà.', 'No one would ever know whether he returned, but merely reading him brought him home.'),
  ], [('Thư của ai?', 'Whose letters were they?', [('Một người lính', "A soldier's"), ('Một ông vua', "A king's"), ('Một thương nhân', "A merchant's")], 0),
      ('Lá cuối nói gì?', 'What did the last one say?', [('Đồn sắp đầu hàng', 'Surrender was near'), ('Đã thắng trận', 'They had won'), ('Xin tiền', 'He needed money')], 0)]),
])

unit(11, 'Mỹ thuật và âm nhạc', 'Fine art and music', """
bastidor|el|khung căng vải|stretcher frame|n|Tensó el lienzo en el bastidor.|Căng vải lên khung.|He stretched the canvas on the frame.
pincelada|la|nét cọ|brushstroke|n|Bastan unas pinceladas.|Chỉ vài nét cọ là đủ.|A few brushstrokes are enough.
veladura|la|lớp tráng màu mỏng|glaze|n|Aplicó una veladura azul.|Quét lớp màu xanh mỏng.|She applied a blue glaze.
claroscuro|el|tương phản sáng tối|chiaroscuro|n|Domina el claroscuro.|Làm chủ sáng tối.|He masters chiaroscuro.
retablo|el|bàn thờ trang trí|altarpiece|n|El retablo es del siglo XV.|Bàn thờ từ thế kỷ 15.|The altarpiece is from the 15th century.
tríptico|el|tranh ba tấm|triptych|n|Admiramos el tríptico.|Chúng tôi ngắm bức ba tấm.|We admired the triptych.
friso|el|diềm trang trí|frieze|n|El friso narra una batalla.|Diềm kể một trận đánh.|The frieze depicts a battle.
capitel|el|đầu cột|capital of a column|n|Cada capitel es distinto.|Mỗi đầu cột một khác.|Each capital is different.
rosetón|el|cửa sổ hoa hồng|rose window|n|La luz entra por el rosetón.|Nắng vào qua cửa hoa hồng.|Light comes through the rose window.
marchante|el|người buôn tranh|art dealer|n|El marchante fijó el precio.|Người buôn tranh định giá.|The dealer set the price.
pinacoteca|la|phòng tranh, bảo tàng hội họa|picture gallery|n|Visitó la pinacoteca.|Thăm bảo tàng hội họa.|He visited the picture gallery.
tasación|la|định giá|valuation|n|La tasación sorprendió.|Mức định giá gây bất ngờ.|The valuation came as a surprise.
acorde|el|hợp âm|chord|n|Sonó el primer acorde.|Hợp âm đầu vang lên.|The first chord sounded.
arreglo|el|bản phối; sự sửa|arrangement; repair|n|Un arreglo para cuerda.|Bản phối cho đàn dây.|An arrangement for strings.
batuta|la|đũa chỉ huy|conductor's baton|n|Tomó la batuta.|Cầm đũa chỉ huy.|She took up the baton.
escenografía|la|thiết kế sân khấu|stage design|n|La escenografía es austera.|Sân khấu giản dị.|The set design is austere.
bambalinas|las|hậu trường|behind the scenes|n|Mandaba entre bambalinas.|Điều khiển trong hậu trường.|He ran things behind the scenes.
tramoya|la|máy móc sân khấu; mưu ngầm|stage machinery|n|Se veía la tramoya.|Lộ cả máy móc sân khấu.|The stage machinery showed.
aforo|el|sức chứa|seating capacity|n|El aforo está completo.|Hết chỗ.|The house is full.
ovación|la|tràng hoan hô|ovation|n|Recibió una larga ovación.|Nhận tràng hoan hô dài.|He got a long ovation.
abucheo|el|tiếng la ó|booing|n|Hubo abucheos.|Có tiếng la ó.|There was booing.
cincelar||đục chạm|to chisel|v|Cinceló el mármol.|Đục cẩm thạch.|He chiselled the marble.
tallar||chạm khắc|to carve|v|Talla figuras de madera.|Khắc tượng gỗ.|She carves wooden figures.
desafinar||hát, đàn lạc tông|to be out of tune|v|El violín desafina.|Vĩ cầm lạc tông.|The violin is out of tune.
entonar||xướng giọng|to intone, sing in tune|v|El coro entonó el himno.|Dàn hợp xướng cất bài ca.|The choir struck up the anthem.
tararear||ngân nga|to hum|v|Tarareaba una melodía.|Ngân nga một giai điệu.|He was humming a tune.
ovacionar||hoan hô|to give an ovation|v|El público la ovacionó.|Khán giả hoan hô cô.|The audience gave her an ovation.
evocador||gợi nhớ|evocative|a|Una música evocadora.|Âm nhạc gợi nhớ.|Evocative music.
sublime||tuyệt mỹ|sublime|a|Una interpretación sublime.|Màn trình diễn tuyệt mỹ.|A sublime performance.
estrafalario||lập dị|outlandish|a|Un montaje estrafalario.|Dàn dựng lập dị.|An outlandish production.
manido||sáo mòn|hackneyed|a|Un tema manido.|Đề tài sáo mòn.|A hackneyed theme.
sobrecogedor||làm lặng người|awe-inspiring|a|Un silencio sobrecogedor.|Sự im lặng làm lặng người.|An awe-inspiring silence.
""", [
  ('tener-algo-de', 'Có chút gì đó: tener algo de', 'To have something of', 'tener algo / mucho / poco / nada de + sust./adj.',
   '"Mang dáng dấp".',
   '"There is something … about it".',
   [('El cuadro tiene algo de sueño.', 'Bức tranh có gì đó như mơ.', 'There is something dreamlike about the painting.'),
    ('No tiene nada de original.', 'Chẳng có gì độc đáo.', 'There is nothing original about it.'),
    ('Su gesto tuvo mucho de teatro.', 'Cử chỉ ấy đậm chất kịch.', 'His gesture was largely theatre.')],
   [('c', 'La obra tiene', 'algo', 'de autobiografía.', ['algo', 'alguien', 'alguno'], 'Tác phẩm có phần tự truyện.', 'The work is partly autobiographical.'),
    ('c', 'El concierto no tuvo', 'nada', 'de improvisado.', ['nada', 'nadie', 'ninguno'], 'Buổi diễn chẳng hề ngẫu hứng.', 'There was nothing improvised about it.'),
    ('c', 'Ese retablo tiene mucho', 'de', 'italiano.', ['de', 'a', 'como a'], 'Bàn thờ ấy đậm chất Ý.', 'The altarpiece is very Italian.'),
    ('o', 'Su música tiene algo de nana.', 'Nhạc của cô có gì như lời ru.', 'Her music has something of a lullaby.')]),
  ('diriase', 'Cứ như là: diríase', 'One would say', 'diríase + sust./adj. / que + indicativo',
   'Lối văn: "người ta bảo là…".',
   'Literary "one would say".',
   [('Más que un retrato, diríase una confesión.', 'Hơn là chân dung, cứ như lời thú tội.', 'More than a portrait, one would call it a confession.'),
    ('Diríase que las figuras respiran.', 'Cứ như các nhân vật đang thở.', 'The figures seem to breathe.'),
    ('Callaba, diríase ausente.', 'Im lặng, như vắng hồn.', 'He was silent, absent one might say.')],
   [('c', '', 'Diríase', 'que el mármol está vivo.', ['Diríase', 'Dígase de', 'Decirse'], 'Cứ như cẩm thạch sống.', 'One would say the marble is alive.'),
    ('c', 'Más que música,', 'diríase', 'un lamento.', ['diríase', 'diciéndose', 'dicho de'], 'Hơn là nhạc, như tiếng than.', 'Less music than lament.'),
    ('c', 'Diríase que el tiempo se', 'ha detenido', '.', ['ha detenido', 'detener', 'deteniendo'], 'Tưởng thời gian dừng lại.', 'Time seems to have stopped.'),
    ('o', 'Diríase que nadie quería marcharse.', 'Tưởng chừng chẳng ai muốn về.', 'No one seemed to want to leave.')]),
  ('todo-un', 'Quả là một: todo un', 'Quite a: todo un', 'todo un / toda una + sust.',
   'Nhấn tầm cỡ.',
   'Emphasises stature.',
   [('Fue todo un acontecimiento.', 'Quả là một sự kiện.', 'It was quite an event.'),
    ('Es toda una artista.', 'Đúng là một nghệ sĩ.', 'She is every inch an artist.'),
    ('Entrar ahí es toda una experiencia.', 'Vào đó là cả một trải nghiệm.', 'Going in is quite an experience.')],
   [('c', 'El estreno fue', 'todo un', 'éxito.', ['todo un', 'todo el de', 'un todo'], 'Buổi ra mắt đại thành công.', 'The premiere was quite a success.'),
    ('c', 'Tocar así es', 'toda una', 'hazaña.', ['toda una', 'todo un', 'toda la de'], 'Đàn được vậy là kỳ tích.', 'Playing like that is quite a feat.'),
    ('c', 'Se ha convertido en todo', 'un', 'maestro.', ['un', 'el', 'lo'], 'Đã thành bậc thầy thực thụ.', 'He has become a real master.'),
    ('o', 'Ver el tríptico fue toda una revelación.', 'Ngắm bức ba tấm là cả một khám phá.', 'Seeing the triptych was a revelation.')]),
], [
  ('estreno', 'Đêm công diễn', 'Opening night', [
    (None, 'El aforo estaba completo y entre bambalinas reinaba un nerviosismo contenido.', 'Rạp kín chỗ, hậu trường căng mà nén.', 'The house was full and there was a restrained nervousness backstage.'),
    (None, 'La joven directora tomó la batuta ante una orquesta que le doblaba la edad.', 'Nữ nhạc trưởng trẻ cầm đũa trước dàn nhạc gấp đôi tuổi mình.', 'The young conductor took the baton before players twice her age.'),
    (None, 'Un violín desafinó al principio, pero el último movimiento fue sencillamente sobrecogedor.', 'Một vĩ cầm lạc tông lúc đầu, nhưng chương cuối thật làm lặng người.', 'A violin was off at first, but the last movement was simply awe-inspiring.'),
    (None, 'Quienes habían venido a abuchear acabaron ovacionándola de pie.', 'Những người đến để la ó cuối cùng đứng dậy hoan hô.', 'Those who had come to boo ended up applauding on their feet.'),
  ], [('Lúc đầu có sự cố gì?', 'What went wrong early on?', [('Vĩ cầm lạc tông', 'A violin was off'), ('Mất điện', 'A power cut'), ('Nhạc trưởng đến muộn', 'The conductor was late')], 0),
      ('Kết thúc ra sao?', 'How did it end?', [('Khán giả đứng hoan hô', 'A standing ovation'), ('Bị la ó', 'Booing'), ('Bỏ dở', 'It stopped')], 0)]),
])

unit(12, 'Lễ nghi và ngoại giao', 'Courtesy and diplomacy', """
venia|la|sự cho phép trang trọng|leave, permission|n|Con la venia, señoría.|Xin phép quý tòa.|By your leave, Your Honour.
beneplácito|el|sự chuẩn y|approval, blessing|n|Obtuvo el beneplácito del rector.|Được hiệu trưởng chuẩn y.|It got the rector's blessing.
deferencia|la|sự trọng thị|deference, consideration|n|Tuvo la deferencia de avisar.|Có nhã ý báo trước.|He had the courtesy to let us know.
miramiento|el|sự nể nang|consideration, qualms|n|Lo echaron sin miramientos.|Họ đuổi anh ta không nể nang.|They threw him out unceremoniously.
agasajo|el|sự khoản đãi|lavish welcome|n|Lo recibieron con agasajos.|Đón tiếp trọng hậu.|He was received lavishly.
desplante|el|hành động hắt hủi|snub, rude gesture|n|Nos hizo un desplante.|Anh ta tỏ thái độ hắt hủi.|He snubbed us.
desaire|el|sự làm mất mặt|slight|n|No aceptar sería un desaire.|Không nhận là làm mất lòng.|Refusing would be a slight.
afrenta|la|nỗi sỉ nhục|affront|n|Lo tomó como una afrenta.|Coi đó là sỉ nhục.|He took it as an affront.
agravio|el|điều xúc phạm, bất công|grievance|n|Arrastran viejos agravios.|Còn mang mối hận cũ.|They nurse old grievances.
desagravio|el|sự tạ lỗi bù đắp|amends|n|Organizaron un acto de desagravio.|Tổ chức lễ tạ lỗi.|They held a ceremony of amends.
avenencia|la|sự hòa thuận, thỏa hiệp|agreement, accord|n|No hubo avenencia.|Không đạt thỏa thuận.|No accord was reached.
desavenencia|la|sự bất hòa|disagreement, rift|n|Surgieron desavenencias.|Nảy sinh bất hòa.|Rifts emerged.
comitiva|la|đoàn tùy tùng|procession, delegation|n|La comitiva llegó tarde.|Đoàn đến muộn.|The delegation arrived late.
séquito|el|đoàn hầu cận|retinue|n|Viajaba con su séquito.|Đi cùng đoàn hầu cận.|He travelled with his retinue.
homenajeado|el|người được vinh danh|honouree|n|El homenajeado dio las gracias.|Người được vinh danh cảm ơn.|The honouree gave thanks.
parabién|el|lời chúc mừng|congratulations|n|Recibió muchos parabienes.|Nhận nhiều lời chúc.|She received many congratulations.
condolencias|las|lời chia buồn|condolences|n|Les envió sus condolencias.|Gửi lời chia buồn.|He sent them his condolences.
venerar||tôn kính|to venerate|v|Veneran a sus mayores.|Họ tôn kính bậc trên.|They venerate their elders.
congraciarse||lấy lòng|to ingratiate oneself|v|Quiere congraciarse con el jefe.|Muốn lấy lòng sếp.|He wants to get in with the boss.
desairar||làm mất mặt|to snub|v|No quiero desairar a nadie.|Tôi không muốn làm ai mất mặt.|I don't want to snub anyone.
excusarse||cáo lỗi|to excuse oneself|v|Se excusó por no asistir.|Cáo lỗi vì vắng mặt.|He sent his apologies.
deferente||trọng thị|deferential|a|Un trato deferente.|Đối xử trọng thị.|Deferential treatment.
solícito||ân cần|solicitous, attentive|a|Un camarero solícito.|Người phục vụ ân cần.|An attentive waiter.
obsequioso||chiều chuộng quá mức|obsequious|a|Se mostró obsequioso.|Tỏ ra xun xoe.|He was obsequious.
ceremonioso||khách sáo|ceremonious|a|Un saludo ceremonioso.|Lời chào khách sáo.|A ceremonious greeting.
circunspecto||thận trọng, dè giữ|circumspect|a|Fue muy circunspecto.|Rất giữ kẽ.|He was very circumspect.
comedido||chừng mực|measured, restrained|a|Una respuesta comedida.|Câu trả lời chừng mực.|A measured reply.
descortés||bất lịch sự|discourteous|a|Sería descortés irse.|Bỏ về thì bất lịch sự.|Leaving would be rude.
impertinente||xấc xược|impertinent|a|Una pregunta impertinente.|Câu hỏi xấc.|An impertinent question.
servil||khúm núm|servile|a|Una actitud servil.|Thái độ khúm núm.|A servile attitude.
""", [
  ('imperfecto-cortesia', 'Lịch sự bằng imperfecto', 'The courtesy imperfect', 'quería / venía a / pensaba + inf.',
   'Dùng quá khứ để lời xin mềm hơn.',
   'The past softens a request.',
   [('Quería pedirle un favor.', 'Tôi muốn nhờ ông một việc.', 'I wanted to ask you a favour.'),
    ('Venía a presentar mis disculpas.', 'Tôi đến để xin lỗi.', 'I have come to apologise.'),
    ('¿Qué deseaba el señor?', 'Thưa ông cần gì ạ?', 'What would sir like?')],
   [('c', 'Buenos días,', 'quería', 'hablar con la directora.', ['quería', 'quiera', 'querré'], 'Chào anh, tôi muốn gặp giám đốc.', 'Good morning, I wanted to speak to the director.'),
    ('c', '', 'Venía', 'a ver si podía ayudarme.', ['Venía', 'Venga', 'Vendré'], 'Tôi đến xem anh giúp được không.', 'I came to see if you could help.'),
    ('c', 'Pensábamos', 'invitarles', 'a cenar.', ['invitarles', 'les invitamos', 'invitados'], 'Chúng tôi định mời quý vị ăn tối.', 'We were thinking of inviting you to dinner.'),
    ('o', 'Quería agradecerle su deferencia.', 'Tôi muốn cảm ơn nhã ý của ông.', 'I wanted to thank you for your consideration.')]),
  ('no-vaya-a', 'Kẻo mà: no vaya a ser que / no sea que', 'Lest: no vaya a ser que', 'acción + no vaya a ser que + subjuntivo',
   'Đề phòng điều không muốn.',
   'Precaution against something.',
   [('Confirme la hora, no vaya a ser que cambie.', 'Xác nhận giờ kẻo đổi.', 'Confirm the time, in case it changes.'),
    ('Saluda a todos, no sea que alguien se ofenda.', 'Chào mọi người kẻo ai phật ý.', 'Greet everyone lest someone take offence.'),
    ('Me callé, no fuera que lo tomara a mal.', 'Tôi im kẻo anh ta hiểu lầm.', 'I kept quiet lest he take it badly.')],
   [('c', 'Llama antes, no vaya a ser que no', 'estén', '.', ['están', 'estén', 'estarán'], 'Gọi trước kẻo họ vắng.', 'Ring first in case they are out.'),
    ('c', 'No lo digas,', 'no sea que', 'se entere.', ['no sea que', 'no es que', 'a no ser'], 'Đừng nói kẻo anh ta biết.', "Don't say it lest he find out."),
    ('c', 'Se excusó, no fuera que lo', 'consideraran', 'descortés.', ['consideran', 'consideraran', 'considerarán'], 'Ông cáo lỗi kẻo bị coi là bất lịch sự.', 'He apologised lest he be thought rude.'),
    ('o', 'Lleva corbata no vaya a ser que haya protocolo.', 'Thắt cà vạt kẻo có nghi thức.', 'Wear a tie in case it is formal.')]),
  ('si-me-permite', 'Rào đón: si me permite / con la venia', 'Hedging politely', 'si me permite(n) / permítame que + subj.',
   'Mở lời phản đối cho nhã nhặn.',
   'Opens a disagreement gracefully.',
   [('Si me permite, discrepo.', 'Nếu được phép, tôi không đồng ý.', 'If I may, I disagree.'),
    ('Permítame que lo dude.', 'Cho phép tôi nghi ngờ.', 'Allow me to doubt it.'),
    ('Si no le importa, preferiría aclararlo.', 'Nếu ông không phiền, tôi muốn làm rõ.', 'If you do not mind, I would like to clarify.')],
   [('c', 'Permítame que le', 'diga', 'algo.', ['digo', 'diga', 'decir'], 'Cho phép tôi nói một điều.', 'Allow me to tell you something.'),
    ('c', 'Si me', 'permite', ', añadiré un dato.', ['permite', 'permita', 'permitirá'], 'Nếu được phép, tôi thêm một số liệu.', 'If I may, I will add a fact.'),
    ('c', 'Con la', 'venia', 'de la presidencia, tomo la palabra.', ['venia', 'venida', 'vena'], 'Được chủ tọa cho phép, tôi xin phát biểu.', 'With the chair\'s leave, I take the floor.'),
    ('o', 'Si no les importa empezaremos ya.', 'Nếu quý vị không phiền, ta bắt đầu.', 'If you do not mind, we will begin.')]),
], [
  ('recepcion', 'Tiệc chiêu đãi', 'The reception', [
    (None, 'La comitiva llegó con una hora de retraso y el ambiente ya estaba tenso.', 'Đoàn đến muộn một tiếng, không khí đã căng.', 'The delegation arrived an hour late and the mood was already tense.'),
    (None, 'El anfitrión, ceremonioso pero comedido, evitó cualquier gesto que sonara a reproche.', 'Chủ nhà khách sáo mà chừng mực, tránh mọi cử chỉ như trách móc.', 'The host, formal yet restrained, avoided anything that sounded like reproach.'),
    (None, 'El embajador se excusó con deferencia, no fuera que lo tomaran por un desaire.', 'Đại sứ cáo lỗi trọng thị kẻo bị coi là khinh thường.', 'The ambassador apologised graciously lest it be taken as a snub.'),
    (None, 'Al final de la velada, las viejas desavenencias parecían, al menos por esa noche, olvidadas.', 'Cuối tối, bất hòa cũ dường như được quên, ít nhất đêm ấy.', 'By the end of the evening old rifts seemed forgotten, at least for that night.'),
  ], [('Đoàn đến thế nào?', 'How did the delegation arrive?', [('Muộn một tiếng', 'An hour late'), ('Đúng giờ', 'On time'), ('Không đến', 'Not at all')], 0),
      ('Vì sao đại sứ cáo lỗi?', 'Why did the ambassador apologise?', [('Kẻo bị coi là khinh thường', 'Lest it seem a snub'), ('Vì làm đổ rượu', 'He spilt wine'), ('Vì về sớm', 'He left early')], 0)]),
])
