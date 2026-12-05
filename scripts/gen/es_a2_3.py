from eslib import write_unit
from lib import G, R

def g(gid, tvi, ten, pattern, evi, een, examples, exercises):
    return G('es.a2.g.' + gid, tvi, ten, pattern, evi, een, examples, exercises, zh=False)

def r(rid, tvi, ten, lines, qs):
    return R('es.a2.r.' + rid, tvi, ten, lines, qs, zh=False)

write_unit('A2', 8, 'Nấu ăn và chỉ dẫn', 'Cooking and giving instructions', """
receta|la|công thức nấu ăn; đơn thuốc|recipe; prescription|n|Esta receta es fácil.|Công thức này dễ.|This recipe is easy.
ingrediente|el|nguyên liệu|ingredient|n|Compra los ingredientes.|Mua nguyên liệu đi.|Buy the ingredients.
sartén|la|chảo|frying pan|n|Calienta la sartén.|Làm nóng chảo.|Heat the pan.
olla|la|nồi|pot|n|Pon agua en la olla.|Đổ nước vào nồi.|Put water in the pot.
horno|el|lò nướng|oven|n|Enciende el horno.|Bật lò.|Turn on the oven.
cuenco|el|cái tô|bowl|n|Mezcla todo en un cuenco.|Trộn trong tô.|Mix everything in a bowl.
cazo|el|nồi nhỏ có cán; muôi|saucepan; ladle|n|Calienta la leche en un cazo.|Hâm sữa trong nồi nhỏ.|Warm the milk in a saucepan.
tabla de cortar||cái thớt|chopping board|p|Corta la carne en la tabla de cortar.|Thái thịt trên thớt.|Cut the meat on the chopping board.
cortar||cắt, thái|to cut|v|Corta la cebolla.|Thái hành đi.|Chop the onion.
pelar||gọt vỏ|to peel|v|Pela las patatas.|Gọt khoai.|Peel the potatoes.
picar||băm nhỏ|to chop finely|v|Pica el ajo.|Băm tỏi.|Mince the garlic.
mezclar||trộn|to mix|v|Mezcla los huevos y la leche.|Trộn trứng với sữa.|Mix the eggs and milk.
añadir||thêm vào|to add|v|Añade un poco de sal.|Thêm chút muối.|Add a little salt.
echar||cho vào, đổ|to pour, to put in|v|Echa aceite en la sartén.|Đổ dầu vào chảo.|Pour oil into the pan.
freír||chiên, rán|to fry|v|Vamos a freír las patatas.|Mình chiên khoai.|Let us fry the potatoes.
hervir||đun sôi, luộc|to boil|v:ie|Hierve el agua.|Đun sôi nước.|Boil the water.
asar||nướng (lò, vỉ)|to roast, to grill|v|Asamos pescado.|Chúng tôi nướng cá.|We grilled fish.
calentar||làm nóng|to heat|v:ie|Calienta la sopa.|Hâm súp.|Heat the soup.
enfriarse||nguội đi|to cool down|v|Deja enfriarse la tarta.|Để bánh nguội.|Let the cake cool.
remover||khuấy|to stir|v:ue|Remueve la salsa.|Khuấy nước sốt.|Stir the sauce.
servir||dọn, phục vụ|to serve|v:i|Sirve la comida caliente.|Dọn món khi còn nóng.|Serve the food hot.
tapar||đậy lại|to cover|v|Tapa la olla.|Đậy nồi.|Cover the pot.
ajo|el|tỏi|garlic|n|El ajo da sabor.|Tỏi tạo hương vị.|Garlic adds flavour.
pimiento|el|ớt chuông|pepper (vegetable)|n|Corta un pimiento rojo.|Thái một quả ớt đỏ.|Chop a red pepper.
pimienta|la|hạt tiêu|pepper (spice)|n|Añade pimienta.|Thêm tiêu.|Add pepper.
harina|la|bột mì|flour|n|Necesitamos harina.|Cần bột mì.|We need flour.
mantequilla|la|bơ|butter|n|Derrite la mantequilla.|Đun chảy bơ.|Melt the butter.
salsa|la|nước sốt|sauce|n|La salsa está rica.|Sốt ngon.|The sauce is tasty.
vinagre|el|giấm|vinegar|n|Aliña con vinagre.|Nêm giấm.|Dress it with vinegar.
miel|la|mật ong|honey|n|El té con miel ayuda.|Trà mật ong giúp đỡ.|Honey tea helps.
cucharada|la|một thìa (lượng)|spoonful|n|Una cucharada de azúcar.|Một thìa đường.|A spoonful of sugar.
pizca|la|một nhúm|pinch|n|Una pizca de sal.|Một nhúm muối.|A pinch of salt.
gramo|el|gam|gram|n|Cien gramos de queso.|Một trăm gam phô mai.|A hundred grams of cheese.
litro|el|lít|litre|n|Un litro de leche.|Một lít sữa.|A litre of milk.
crudo||sống, chưa nấu|raw|a|El pescado está crudo.|Cá còn sống.|The fish is raw.
cocido||đã luộc, chín|boiled, cooked|a|Añade el arroz cocido.|Cho cơm đã nấu.|Add the cooked rice.
frito||chiên|fried|a|Me gustan los huevos fritos.|Tôi thích trứng chiên.|I like fried eggs.
asado||nướng|roasted|a|El pollo asado está listo.|Gà nướng xong.|The roast chicken is ready.
sabroso||đậm đà, ngon|tasty|a|Un plato muy sabroso.|Món rất đậm đà.|A very tasty dish.
picante||cay|spicy|a|Esta salsa es picante.|Sốt này cay.|This sauce is spicy.
salado||mặn|salty|a|La sopa está salada.|Súp mặn.|The soup is salty.
soso||nhạt|bland|a|Está un poco soso.|Hơi nhạt.|It is a bit bland.
amargo||đắng|bitter|a|El café es amargo.|Cà phê đắng.|Coffee is bitter.
sabor|el|hương vị|flavour|n|Tiene sabor a limón.|Có vị chanh.|It tastes of lemon.
olor|el|mùi|smell|n|¡Qué buen olor!|Thơm quá!|What a lovely smell!
girar||rẽ, xoay|to turn|v|Gira a la derecha.|Rẽ phải.|Turn right.
seguir recto||đi thẳng|to go straight on|p|Sigue recto hasta la plaza.|Đi thẳng tới quảng trường.|Go straight on to the square.
cruce|el|ngã tư|crossroads|n|En el cruce, gira a la izquierda.|Tới ngã tư rẽ trái.|At the crossroads, turn left.
semáforo|el|đèn giao thông|traffic lights|n|Para en el semáforo.|Dừng ở đèn đỏ.|Stop at the lights.
rotonda|la|vòng xuyến|roundabout|n|Toma la segunda salida de la rotonda.|Ra lối thứ hai ở vòng xuyến.|Take the second exit at the roundabout.
manzana de casas||dãy phố, ô phố|block (of houses)|p|Está a dos manzanas de casas.|Cách đây hai dãy nhà.|It is two blocks away.
paso de peatones||vạch qua đường|zebra crossing|p|Cruza por el paso de peatones.|Qua đường ở vạch.|Cross at the zebra crossing.
indicar||chỉ dẫn|to indicate, to show|v|¿Me puede indicar el camino?|Chỉ đường giúp tôi được không?|Could you show me the way?
señal|la|biển báo; tín hiệu|sign; signal|n|Sigue las señales.|Đi theo biển báo.|Follow the signs.
orilla|la|bờ (sông, biển)|bank, shore|n|Camina por la orilla del río.|Đi dọc bờ sông.|Walk along the river bank.
instrucciones|las|hướng dẫn|instructions|n|Lee las instrucciones.|Đọc hướng dẫn đi.|Read the instructions.
""", [
    g('imperativo-tu', 'Mệnh lệnh khẳng định với tú', 'The affirmative tú imperative',
      'động từ ngôi él hiện tại: habla · come · escribe',
      'Mệnh lệnh thân mật giống ngôi thứ ba số ít. Giữ nguyên đổi nguyên âm: cierra, sirve, remueve.',
      'Same form as the third person singular.',
      [('Corta la cebolla y añade el ajo.', 'Thái hành rồi cho tỏi.', 'Chop the onion and add the garlic.')],
      [('c', '', 'Mezcla', ' los ingredientes.', ['Mezcla', 'Mezclas', 'Mezclo'], 'Trộn nguyên liệu đi.', 'Mix the ingredients.'),
       ('c', '', 'Sirve', ' la sopa caliente.', ['Sirve', 'Servi', 'Servir'], 'Dọn súp khi nóng.', 'Serve the soup hot.'),
       ('o', 'Gira a la izquierda en el semáforo.', 'Rẽ trái ở đèn giao thông.', 'Turn left at the lights.')]),
    g('imperativo-irregular', 'Tám mệnh lệnh bất quy tắc', 'Irregular tú commands',
      'decir → di · hacer → haz · ir → ve · poner → pon · salir → sal · ser → sé · tener → ten · venir → ven',
      'Tám từ ngắn này cần thuộc lòng.',
      'Eight short irregular commands.',
      [('Pon la mesa y ven a cenar.', 'Dọn bàn rồi ra ăn tối.', 'Set the table and come to dinner.')],
      [('c', '', 'Haz', ' la cama, por favor.', ['Haz', 'Hace', 'Hacer'], 'Dọn giường đi.', 'Make the bed, please.'),
       ('c', '', 'Ten', ' cuidado con el horno.', ['Ten', 'Tiene', 'Tenes'], 'Cẩn thận cái lò.', 'Be careful with the oven.'),
       ('o', 'Sal de casa antes de las ocho.', 'Ra khỏi nhà trước tám giờ.', 'Leave home before eight.')]),
    g('imperativo-usted', 'Mệnh lệnh lịch sự với usted', 'Polite commands with usted',
      '-ar → -e (hable) · -er/-ir → -a (coma, escriba)',
      'Đổi nguyên âm đuôi: hablar → hable, comer → coma. Dùng khi nói lịch sự (chỉ đường cho người lạ).',
      'Swap the ending vowel for polite commands.',
      [('Siga recto y gire a la derecha.', 'Ông/bà đi thẳng rồi rẽ phải.', 'Go straight on and turn right.')],
      [('c', 'Por favor, ', 'espere', ' un momento.', ['espere', 'espera', 'esperas'], 'Xin chờ một lát.', 'Please wait a moment.'),
       ('o', 'Cruce la calle por el paso de peatones.', 'Qua đường ở vạch dành cho người đi bộ.', 'Cross at the zebra crossing.')]),
], [
    r('tortilla', 'Bài đọc: Làm trứng chiên khoai', 'Reading: Making a Spanish omelette', [
        (None, 'Pela las patatas y córtalas en trozos finos.', 'Gọt khoai rồi thái lát mỏng.', 'Peel the potatoes and cut them thinly.'),
        (None, 'Fríelas en aceite con un poco de cebolla.', 'Chiên khoai với dầu và chút hành.', 'Fry them in oil with a little onion.'),
        (None, 'Bate los huevos en un cuenco y añade las patatas.', 'Đánh trứng trong tô rồi cho khoai vào.', 'Beat the eggs in a bowl and add the potatoes.'),
        (None, 'Echa todo en la sartén y dale la vuelta con cuidado.', 'Đổ vào chảo rồi lật cẩn thận.', 'Pour it into the pan and turn it over carefully.'),
    ], [('Khoai được làm gì trước?', 'What happens to the potatoes first?', [('Gọt và thái', 'Peeled and cut'), ('Luộc', 'Boiled')], 0),
        ('Trứng đánh ở đâu?', 'Where are the eggs beaten?', [('Trong tô', 'In a bowl'), ('Trong nồi', 'In a pot')], 0)]),
])

write_unit('A2', 9, 'Quà tặng và nhờ giúp', 'Gifts and favours', """
favor|el|việc giúp, ân huệ|favour|n|¿Me haces un favor?|Giúp mình một việc nhé?|Can you do me a favour?
pedir prestado||mượn|to borrow|p|Quiero pedir prestado tu paraguas.|Mình muốn mượn ô.|I want to borrow your umbrella.
prestar||cho mượn|to lend|v|¿Me prestas un bolígrafo?|Cho mượn bút nhé?|Will you lend me a pen?
entregar||trao, nộp|to hand over|v|Le entregué las llaves.|Tôi đưa chìa khóa.|I handed over the keys.
mostrar||cho xem|to show|v:ue|Te muestro las fotos.|Cho bạn xem ảnh.|I will show you the photos.
enseñar||dạy; cho xem|to teach; to show|v|Mi tía me enseñó a coser.|Dì dạy tôi may.|My aunt taught me to sew.
coser||may vá|to sew|v|Sé coser botones.|Tôi biết đính khuy.|I can sew on buttons.
llevar un regalo||mang quà|to bring a present|p|Siempre llevo un regalo.|Tôi luôn mang quà.|I always take a present.
envolver||gói lại|to wrap|v:ue|¿Me lo puede envolver?|Gói giúp tôi được không?|Could you wrap it for me?
papel de regalo||giấy gói quà|wrapping paper|p|Compra papel de regalo.|Mua giấy gói đi.|Buy wrapping paper.
lazo|el|nơ|bow, ribbon|n|Ponle un lazo rojo.|Thắt nơ đỏ nhé.|Put a red bow on it.
sorprender||làm ngạc nhiên|to surprise|v|Quiero sorprender a mi madre.|Tôi muốn làm mẹ bất ngờ.|I want to surprise my mum.
agradecer||biết ơn, cảm ơn|to thank, to be grateful for|v|Te agradezco tu ayuda.|Cảm ơn bạn đã giúp.|I am grateful for your help.
perdonar||tha thứ|to forgive|v|Perdóname, llegué tarde.|Xin lỗi, tôi đến muộn.|Forgive me, I was late.
disculparse||xin lỗi|to apologise|v|Se disculpó por el ruido.|Anh ấy xin lỗi vì ồn.|He apologised for the noise.
felicitar||chúc mừng|to congratulate|v|Llamé para felicitarla.|Tôi gọi chúc mừng cô ấy.|I phoned to congratulate her.
enhorabuena|la|lời chúc mừng|congratulations|n|¡Enhorabuena por el trabajo!|Chúc mừng công việc mới!|Congratulations on the job!
aniversario|el|ngày kỷ niệm|anniversary|n|Hoy es su aniversario.|Hôm nay là kỷ niệm của họ.|Today is their anniversary.
Navidad|la|Giáng sinh|Christmas|n|En Navidad cenamos juntos.|Giáng sinh cả nhà ăn tối.|At Christmas we eat together.
Año Nuevo|el|năm mới|New Year|n|¡Feliz Año Nuevo!|Chúc mừng năm mới!|Happy New Year!
vela|la|nến|candle|n|Sopló las velas.|Bé thổi nến.|He blew out the candles.
globo|el|bóng bay|balloon|n|Hay globos de colores.|Có bóng bay nhiều màu.|There are coloured balloons.
brindar||nâng ly chúc mừng|to toast|v|Brindamos por los novios.|Chúng tôi nâng ly chúc đôi trẻ.|We drank to the couple.
novios|los|cô dâu chú rể; người yêu|bride and groom; couple|n|Los novios están felices.|Cô dâu chú rể hạnh phúc.|The couple are happy.
joya|la|đồ trang sức|piece of jewellery|n|Le regaló una joya.|Anh tặng cô món trang sức.|He gave her some jewellery.
anillo|el|chiếc nhẫn|ring|n|El anillo es de oro.|Nhẫn vàng.|The ring is gold.
collar|el|dây chuyền|necklace|n|Lleva un collar de perlas.|Cô đeo chuỗi ngọc trai.|She wears a pearl necklace.
pendientes|los|hoa tai|earrings|n|Me gustan tus pendientes.|Mình thích hoa tai bạn.|I like your earrings.
oro|el|vàng|gold|n|El oro es caro.|Vàng đắt.|Gold is expensive.
plata|la|bạc; (Mỹ Latinh) tiền|silver; (Latin America) money|n|Compré un anillo de plata.|Tôi mua nhẫn bạc.|I bought a silver ring.
perfume|el|nước hoa|perfume|n|El perfume huele bien.|Nước hoa thơm.|The perfume smells nice.
bombones|los|sô-cô-la viên|chocolates|n|Les llevamos bombones.|Chúng tôi mang sô-cô-la.|We took them chocolates.
ramo|el|bó (hoa)|bunch, bouquet|n|Un ramo de flores.|Một bó hoa.|A bunch of flowers.
tarjeta de felicitación||thiệp chúc mừng|greetings card|p|Escribí una tarjeta de felicitación.|Tôi viết thiệp chúc.|I wrote a greetings card.
ocasión|la|dịp|occasion|n|Es una ocasión especial.|Đó là dịp đặc biệt.|It is a special occasion.
especial||đặc biệt|special|a|Quiero algo especial.|Tôi muốn thứ đặc biệt.|I want something special.
útil||hữu ích|useful|a|Es un regalo útil.|Món quà hữu ích.|It is a useful present.
inútil||vô ích|useless|a|Fue un viaje inútil.|Chuyến đi vô ích.|It was a pointless trip.
original||độc đáo|original|a|Tu idea es muy original.|Ý bạn độc đáo.|Your idea is very original.
generoso||hào phóng|generous|a|Mi abuelo era generoso.|Ông tôi hào phóng.|My grandad was generous.
agradecido||biết ơn|grateful|a|Estoy muy agradecido.|Tôi rất biết ơn.|I am very grateful.
amistad|la|tình bạn|friendship|n|Nuestra amistad es antigua.|Tình bạn của ta đã lâu.|Our friendship goes back a long way.
confianza|la|niềm tin|trust, confidence|n|Tengo confianza en ti.|Tôi tin bạn.|I trust you.
conocer en persona||gặp trực tiếp|to meet in person|p|Quiero conocer en persona a su familia.|Tôi muốn gặp gia đình họ.|I want to meet their family.
presentar||giới thiệu|to introduce|v|Te presento a mi primo.|Giới thiệu em họ mình.|Let me introduce my cousin.
saludar||chào|to greet|v|Saludó a todos.|Anh chào mọi người.|He greeted everyone.
despedirse||chào tạm biệt|to say goodbye|v:i|Nos despedimos en la puerta.|Chúng tôi chia tay ở cửa.|We said goodbye at the door.
abrazar||ôm|to hug|v|La abracé fuerte.|Tôi ôm chặt cô ấy.|I hugged her tight.
besar||hôn|to kiss|v|Besó a su hijo.|Mẹ hôn con.|She kissed her son.
prometer||hứa|to promise|v|Te prometo que iré.|Mình hứa sẽ đến.|I promise I will go.
devolver el favor||trả ơn|to return the favour|p|Un día te devolveré el favor.|Có ngày mình sẽ trả ơn.|One day I will return the favour.
regalo de boda||quà cưới|wedding present|p|Buscamos un regalo de boda.|Chúng tôi tìm quà cưới.|We are looking for a wedding present.
hacer ilusión||làm ai vui sướng|to thrill (someone)|p|Me hace ilusión verte.|Mình háo hức được gặp bạn.|I am thrilled to see you.
""", [
    g('od', 'Đại từ tân ngữ trực tiếp: lo, la, los, las', 'Direct object pronouns',
      'lo/la/los/las + động từ chia · động từ nguyên mẫu + lo/la',
      'Thay cho vật/người đã nhắc: "¿El libro? Lo tengo". Đứng trước động từ chia, hoặc dính sau nguyên mẫu và mệnh lệnh khẳng định.',
      'lo, la, los, las replace the object.',
      [('¿Las flores? Las compré ayer.', 'Hoa à? Tôi mua hôm qua.', 'The flowers? I bought them yesterday.'),
       ('Quiero verlo.', 'Tôi muốn xem nó.', 'I want to see it.')],
      [('c', '¿El paraguas? Te ', 'lo', ' presto.', ['lo', 'la', 'le'], 'Cái ô à? Mình cho bạn mượn.', 'The umbrella? I will lend it to you.'),
       ('c', '¿Las llaves? ', 'Las', ' tengo yo.', ['Las', 'Los', 'Les'], 'Chìa khóa à? Tôi cầm.', 'The keys? I have them.'),
       ('o', 'A Marta la vi ayer.', 'Hôm qua tôi gặp Marta.', 'I saw Marta yesterday.')]),
    g('oi', 'Đại từ tân ngữ gián tiếp: me, te, le, nos, os, les', 'Indirect object pronouns',
      'le/les = cho ai · thường lặp lại với "a + người"',
      '"Le regalo un libro a Ana": le và a Ana cùng chỉ một người.',
      'le/les mark the recipient.',
      [('Le envié un mensaje a mi jefe.', 'Tôi gửi tin cho sếp.', 'I sent my boss a message.')],
      [('c', 'A mis padres ', 'les', ' compré bombones.', ['les', 'los', 'le'], 'Tôi mua sô-cô-la cho bố mẹ.', 'I bought my parents chocolates.'),
       ('o', '¿Me puedes hacer un favor?', 'Bạn giúp mình một việc được không?', 'Can you do me a favour?')]),
    g('se-lo', 'Hai đại từ liền nhau: se lo, me la', 'Two pronouns together',
      'gián tiếp + trực tiếp · le/les + lo/la → se lo / se la',
      'Thứ tự: người trước, vật sau. "le lo" đổi thành "se lo".',
      'Indirect before direct; le becomes se.',
      [('¿El anillo? Se lo di a mi madre.', 'Cái nhẫn à? Tôi đưa cho mẹ rồi.', 'The ring? I gave it to my mum.')],
      [('c', '¿La carta? ', 'Se la', ' envié a Juan.', ['Se la', 'Le la', 'La se'], 'Lá thư à? Tôi gửi cho Juan rồi.', 'The letter? I sent it to Juan.'),
       ('o', '¿Me lo puede envolver?', 'Gói cái đó giúp tôi được không?', 'Could you wrap it for me?')]),
], [
    r('regalo', 'Hội thoại: Mua quà cho mẹ', 'Dialogue: A present for mum', [
        ('Thu', 'El cumpleaños de mi madre es el viernes.', 'Sinh nhật mẹ mình vào thứ Sáu.', 'My mum\'s birthday is on Friday.'),
        ('Javi', '¿Qué le vas a regalar?', 'Bạn định tặng gì?', 'What are you going to give her?'),
        ('Thu', 'He pensado en unos pendientes.', 'Mình nghĩ tới đôi hoa tai.', 'I have thought of some earrings.'),
        ('Javi', 'Yo los compraría de plata. Son bonitos y no son muy caros.', 'Mình thì mua loại bạc. Đẹp mà không đắt.', 'I would buy silver ones. They are pretty and not too dear.'),
        ('Thu', 'Buena idea. Y se los envuelvo con un lazo.', 'Hay đấy. Mình gói thắt nơ nữa.', 'Good idea. And I will wrap them with a bow.'),
    ], [('Thu định tặng gì?', 'What is Thu thinking of giving?', [('Hoa tai', 'Earrings'), ('Nước hoa', 'Perfume')], 0),
        ('Javi gợi ý loại nào?', 'What does Javi suggest?', [('Bạc', 'Silver'), ('Vàng', 'Gold')], 0)]),
])

write_unit('A2', 10, 'Công việc và học tập', 'Work and study', """
empleo|el|việc làm|job, employment|n|Busco empleo.|Tôi tìm việc.|I am looking for work.
empleado|el|nhân viên|employee|n|La empresa tiene cien empleados.|Công ty có trăm nhân viên.|The company has a hundred employees.
jefe|el|sếp|boss|n|Mi jefe es justo.|Sếp tôi công bằng.|My boss is fair.
compañero de trabajo||đồng nghiệp|colleague|p|Como con un compañero de trabajo.|Tôi ăn với đồng nghiệp.|I eat with a colleague.
sueldo|el|lương|salary|n|El sueldo es bajo.|Lương thấp.|The salary is low.
horario|el|giờ giấc, lịch|timetable, hours|n|Tengo un horario flexible.|Tôi có giờ linh hoạt.|I have flexible hours.
flexible||linh hoạt|flexible|a|Mi horario es flexible.|Giờ làm linh hoạt.|My hours are flexible.
contrato|el|hợp đồng|contract|n|Firmé el contrato.|Tôi ký hợp đồng.|I signed the contract.
firmar||ký tên|to sign|v|Firme aquí, por favor.|Xin ký ở đây.|Please sign here.
entrevista|la|phỏng vấn|interview|n|Mañana tengo una entrevista.|Mai tôi phỏng vấn.|I have an interview tomorrow.
currículum|el|sơ yếu lý lịch|CV|n|Envié mi currículum.|Tôi gửi CV.|I sent my CV.
solicitar||nộp đơn, yêu cầu|to apply for, to request|v|Voy a solicitar el puesto.|Tôi sẽ ứng tuyển.|I am going to apply for the post.
puesto|el|vị trí công việc|post, position|n|Es un buen puesto.|Đó là vị trí tốt.|It is a good position.
experiencia laboral||kinh nghiệm làm việc|work experience|p|No tengo experiencia laboral.|Tôi chưa có kinh nghiệm.|I have no work experience.
formación|la|đào tạo|training|n|Hice un curso de formación.|Tôi học khóa đào tạo.|I did a training course.
curso|el|khóa học|course|n|El curso dura un mes.|Khóa học một tháng.|The course lasts a month.
título|el|bằng cấp; tiêu đề|degree; title|n|Tiene un título universitario.|Cô có bằng đại học.|She has a university degree.
carrera|la|ngành học đại học; sự nghiệp|degree course; career|n|Estudio la carrera de Derecho.|Tôi học ngành Luật.|I am studying Law.
beca|la|học bổng|scholarship|n|Me dieron una beca.|Tôi được học bổng.|I got a scholarship.
apuntes|los|ghi chép bài học|notes (class)|n|Te presto mis apuntes.|Cho mượn vở ghi.|I will lend you my notes.
subrayar||gạch chân|to underline|v|Subraya las palabras nuevas.|Gạch chân từ mới.|Underline the new words.
repasar||ôn lại|to revise|v|Repaso antes del examen.|Tôi ôn trước khi thi.|I revise before the exam.
memorizar||học thuộc|to memorise|v|Memorizo diez palabras al día.|Mỗi ngày thuộc mười từ.|I memorise ten words a day.
traducir||dịch|to translate|v|Estoy traduciendo un texto.|Tôi đang dịch một bài.|I am translating a text.
texto|el|văn bản|text|n|El texto es corto.|Văn bản ngắn.|The text is short.
párrafo|el|đoạn văn|paragraph|n|Lee el primer párrafo.|Đọc đoạn đầu.|Read the first paragraph.
resumen|el|bản tóm tắt|summary|n|Escribe un resumen.|Viết tóm tắt đi.|Write a summary.
presentación|la|bài thuyết trình|presentation|n|Preparo una presentación.|Tôi chuẩn bị thuyết trình.|I am preparing a presentation.
proyecto|el|dự án|project|n|Trabajamos en un proyecto.|Chúng tôi làm dự án.|We are working on a project.
equipo de trabajo||nhóm làm việc|work team|p|Mi equipo de trabajo es joven.|Nhóm tôi trẻ.|My team is young.
organizar||tổ chức, sắp xếp|to organise|v|Organizo mi agenda.|Tôi sắp xếp lịch.|I organise my diary.
agenda|la|sổ lịch|diary, planner|n|Lo apunto en la agenda.|Tôi ghi vào sổ lịch.|I write it in my diary.
apuntar||ghi lại|to note down|v|Apunta mi número.|Ghi số của tôi.|Note down my number.
apuntarse||đăng ký tham gia|to sign up|v|Me apunté a un curso.|Tôi đăng ký khóa học.|I signed up for a course.
imprimir||in ra|to print|v|Imprime el documento.|In tài liệu đi.|Print the document.
impresora|la|máy in|printer|n|La impresora no funciona.|Máy in hỏng.|The printer is not working.
documento|el|tài liệu, giấy tờ|document|n|Guarda el documento.|Lưu tài liệu.|Save the document.
archivo|el|tệp tin|file|n|No encuentro el archivo.|Tôi không thấy tệp.|I cannot find the file.
adjuntar||đính kèm|to attach|v|Adjunto mi currículum.|Tôi đính kèm CV.|I attach my CV.
descargar||tải xuống|to download|v|Descarga el archivo.|Tải tệp về.|Download the file.
contraseña|la|mật khẩu|password|n|Olvidé la contraseña.|Tôi quên mật khẩu.|I forgot the password.
red|la|mạng; lưới|network; net|n|La red va lenta.|Mạng chậm.|The network is slow.
videollamada|la|cuộc gọi video|video call|n|Tenemos una videollamada.|Chúng tôi có cuộc gọi video.|We have a video call.
teletrabajar||làm việc từ xa|to work from home|v|Los viernes teletrabajo.|Thứ Sáu tôi làm ở nhà.|I work from home on Fridays.
urgente||khẩn cấp|urgent|a|Es un asunto urgente.|Việc khẩn.|It is an urgent matter.
asunto|el|vấn đề; tiêu đề thư|matter; subject line|n|Escribe el asunto del correo.|Ghi tiêu đề thư.|Write the email subject.
plazo|el|thời hạn|deadline|n|El plazo termina hoy.|Hạn hết hôm nay.|The deadline is today.
entregar a tiempo||nộp đúng hạn|to hand in on time|p|Hay que entregar a tiempo.|Phải nộp đúng hạn.|One must hand in on time.
ascender||thăng chức; đi lên|to be promoted; to go up|v:ie|Quiere ascender.|Anh ấy muốn được thăng chức.|He wants to be promoted.
despedir||sa thải; tiễn|to dismiss; to see off|v:i|La empresa no quiere despedir a nadie.|Công ty không muốn sa thải ai.|The company does not want to sack anyone.
jubilarse||nghỉ hưu|to retire|v|Mi padre se jubila en junio.|Bố tôi nghỉ hưu tháng Sáu.|My dad retires in June.
paro|el|thất nghiệp|unemployment|n|Estuvo en paro un año.|Anh thất nghiệp một năm.|He was unemployed for a year.
huelga|la|đình công|strike|n|Hoy hay huelga de trenes.|Hôm nay tàu đình công.|There is a train strike today.
exigente||đòi hỏi cao|demanding|a|Mi profesora es exigente.|Cô giáo tôi nghiêm khắc.|My teacher is demanding.
""", [
    g('gerundio', 'Estar + gerundio: đang làm', 'The present progressive',
      'estar + -ando (-ar) / -iendo (-er, -ir)',
      'Việc đang diễn ra ngay lúc nói. Bất quy tắc: leyendo, durmiendo, pidiendo, diciendo.',
      'To be doing something right now.',
      [('Estoy preparando una presentación.', 'Tôi đang chuẩn bị bài thuyết trình.', 'I am preparing a presentation.')],
      [('c', 'Ana está ', 'leyendo', ' el texto.', ['leyendo', 'leiendo', 'leer'], 'Ana đang đọc văn bản.', 'Ana is reading the text.'),
       ('c', 'Estamos ', 'trabajando', ' en el proyecto.', ['trabajando', 'trabajado', 'trabajar'], 'Chúng tôi đang làm dự án.', 'We are working on the project.'),
       ('o', 'El bebé está durmiendo.', 'Em bé đang ngủ.', 'The baby is sleeping.')]),
    g('obligacion', 'Hay que, tener que, deber', 'Expressing obligation',
      'hay que + inf (chung chung) · tengo que + inf (cá nhân)',
      '"Hay que" không nói rõ ai phải làm. "Tener que" gắn với một người.',
      'Impersonal and personal obligation.',
      [('Hay que firmar el contrato.', 'Cần ký hợp đồng.', 'The contract must be signed.'),
       ('Tengo que repasar esta noche.', 'Tối nay tôi phải ôn bài.', 'I have to revise tonight.')],
      [('c', 'Para aprender, ', 'hay que', ' practicar.', ['hay que', 'hay de', 'tiene'], 'Muốn học thì phải luyện.', 'To learn, one must practise.'),
       ('o', 'Tenemos que entregar a tiempo.', 'Chúng ta phải nộp đúng hạn.', 'We have to hand it in on time.')]),
    g('desde-hace', 'Llevar, desde hace: làm được bao lâu', 'How long something has lasted',
      'llevo + thời gian + gerundio · hiện tại + desde hace + thời gian',
      '"Llevo dos años trabajando aquí" = tôi làm ở đây được hai năm. Dùng hiện tại, không dùng quá khứ.',
      'Duration up to now.',
      [('Estudio español desde hace un año.', 'Tôi học tiếng TBN được một năm.', 'I have been studying Spanish for a year.')],
      [('c', '', 'Llevo', ' tres meses buscando empleo.', ['Llevo', 'Tengo', 'Hago'], 'Tôi tìm việc ba tháng rồi.', 'I have been job hunting for three months.'),
       ('o', 'Vivo aquí desde hace cinco años.', 'Tôi sống ở đây năm năm rồi.', 'I have lived here for five years.')]),
], [
    r('entrevista', 'Hội thoại: Buổi phỏng vấn', 'Dialogue: A job interview', [
        ('Jefa', '¿Tiene experiencia laboral?', 'Bạn có kinh nghiệm làm việc không?', 'Do you have work experience?'),
        ('Nam', 'Sí, llevo dos años trabajando en una tienda.', 'Có, em làm ở cửa hàng được hai năm.', 'Yes, I have been working in a shop for two years.'),
        ('Jefa', '¿Por qué quiere este puesto?', 'Vì sao bạn muốn vị trí này?', 'Why do you want this position?'),
        ('Nam', 'Porque quiero aprender y usar mi español.', 'Vì em muốn học hỏi và dùng tiếng TBN.', 'Because I want to learn and use my Spanish.'),
        ('Jefa', 'Muy bien. Le enviaremos un correo la próxima semana.', 'Tốt. Tuần sau chúng tôi sẽ gửi thư.', 'Very good. We will email you next week.'),
    ], [('Nam làm ở đâu?', 'Where has Nam been working?', [('Cửa hàng', 'In a shop'), ('Ngân hàng', 'In a bank')], 0),
        ('Khi nào có thư?', 'When will the email come?', [('Tuần sau', 'Next week'), ('Hôm nay', 'Today')], 0)]),
])

write_unit('A2', 11, 'Môi trường và xã hội', 'Environment and society', """
medio ambiente|el|môi trường|environment|n|Hay que proteger el medio ambiente.|Cần bảo vệ môi trường.|We must protect the environment.
naturaleza|la|thiên nhiên|nature|n|Amo la naturaleza.|Tôi yêu thiên nhiên.|I love nature.
planeta|el|hành tinh|planet|n|El planeta es nuestra casa.|Hành tinh là nhà ta.|The planet is our home.
proteger||bảo vệ|to protect|v|Protegemos los bosques.|Chúng ta bảo vệ rừng.|We protect the forests.
contaminar||gây ô nhiễm|to pollute|v|Los coches contaminan.|Ô tô gây ô nhiễm.|Cars pollute.
contaminación|la|ô nhiễm|pollution|n|La contaminación es un problema.|Ô nhiễm là vấn đề.|Pollution is a problem.
reciclar||tái chế|to recycle|v|En casa reciclamos el papel.|Nhà tôi tái chế giấy.|We recycle paper at home.
reutilizar||tái sử dụng|to reuse|v|Reutilizo las bolsas.|Tôi dùng lại túi.|I reuse bags.
contenedor|el|thùng rác lớn|container, recycling bin|n|Tira el vidrio en el contenedor.|Bỏ thủy tinh vào thùng.|Put the glass in the bin.
tirar||vứt|to throw (away)|v|No tires basura al suelo.|Đừng vứt rác xuống đất.|Do not drop litter.
plástico|el|nhựa|plastic|n|Usa menos plástico.|Dùng ít nhựa đi.|Use less plastic.
vidrio|el|thủy tinh|glass (material)|n|El vidrio se recicla.|Thủy tinh được tái chế.|Glass is recycled.
cartón|el|bìa các tông|cardboard|n|La caja es de cartón.|Hộp bằng bìa.|The box is cardboard.
energía|la|năng lượng|energy|n|Ahorramos energía.|Chúng tôi tiết kiệm điện.|We save energy.
electricidad|la|điện|electricity|n|La electricidad es cara.|Điện đắt.|Electricity is expensive.
gasolina|la|xăng|petrol|n|La gasolina ha subido.|Xăng tăng giá.|Petrol has gone up.
agua potable||nước uống được|drinking water|p|No todos tienen agua potable.|Không phải ai cũng có nước sạch.|Not everyone has drinking water.
sequía|la|hạn hán|drought|n|La sequía dura meses.|Hạn kéo dài nhiều tháng.|The drought lasts months.
inundación|la|lũ lụt|flood|n|Hubo inundaciones en el sur.|Miền nam bị lụt.|There were floods in the south.
terremoto|el|động đất|earthquake|n|El terremoto fue fuerte.|Động đất mạnh.|The earthquake was strong.
clima|el|khí hậu|climate|n|El clima está cambiando.|Khí hậu đang đổi.|The climate is changing.
temperatura|la|nhiệt độ|temperature|n|La temperatura ha subido.|Nhiệt độ tăng.|The temperature has risen.
especie|la|loài|species|n|Muchas especies están en peligro.|Nhiều loài gặp nguy.|Many species are in danger.
peligro|el|mối nguy|danger|n|El oso está en peligro.|Gấu đang gặp nguy.|The bear is in danger.
selva|la|rừng rậm|jungle, rainforest|n|La selva es muy húmeda.|Rừng rậm rất ẩm.|The rainforest is very humid.
desierto|el|sa mạc|desert|n|En el desierto casi no llueve.|Sa mạc hầu như không mưa.|It hardly rains in the desert.
océano|el|đại dương|ocean|n|El océano es inmenso.|Đại dương mênh mông.|The ocean is immense.
sociedad|la|xã hội|society|n|La sociedad cambia.|Xã hội thay đổi.|Society changes.
población|la|dân số|population|n|La población envejece.|Dân số già đi.|The population is ageing.
habitante|el|cư dân|inhabitant|n|El pueblo tiene mil habitantes.|Làng có nghìn dân.|The village has a thousand inhabitants.
gobierno|el|chính phủ|government|n|El gobierno anunció una ley.|Chính phủ công bố luật.|The government announced a law.
ley|la|luật|law|n|La ley prohíbe fumar aquí.|Luật cấm hút thuốc ở đây.|The law bans smoking here.
alcalde|el|thị trưởng|mayor|n|El alcalde habló en la radio.|Thị trưởng nói trên đài.|The mayor spoke on the radio.
ayuntamiento|el|tòa thị chính|town hall|n|El ayuntamiento está en la plaza.|Tòa thị chính ở quảng trường.|The town hall is in the square.
elecciones|las|cuộc bầu cử|elections|n|Hay elecciones en mayo.|Tháng Năm bầu cử.|There are elections in May.
votar||bỏ phiếu|to vote|v|Voté por primera vez.|Tôi bỏ phiếu lần đầu.|I voted for the first time.
impuesto|el|thuế|tax|n|Los impuestos son altos.|Thuế cao.|Taxes are high.
derecho|el|quyền; luật học|right; law (study)|n|Todos tienen derechos.|Ai cũng có quyền.|Everyone has rights.
respetar||tôn trọng|to respect|v|Respeta a los demás.|Hãy tôn trọng người khác.|Respect others.
los demás||những người khác|the others|p|Ayuda a los demás.|Hãy giúp người khác.|Help others.
voluntario|el|tình nguyện viên|volunteer|n|Soy voluntario los sábados.|Thứ Bảy tôi làm tình nguyện.|I volunteer on Saturdays.
donar||quyên tặng|to donate|v|Donamos ropa usada.|Chúng tôi quyên quần áo cũ.|We donated used clothes.
pobreza|la|nghèo đói|poverty|n|La pobreza sigue ahí.|Cái nghèo vẫn còn.|Poverty is still there.
guerra|la|chiến tranh|war|n|Nadie quiere la guerra.|Không ai muốn chiến tranh.|Nobody wants war.
paz|la|hòa bình|peace|n|Queremos vivir en paz.|Chúng tôi muốn sống hòa bình.|We want to live in peace.
solución|la|giải pháp|solution|n|Buscamos una solución.|Chúng tôi tìm giải pháp.|We are looking for a solution.
causa|la|nguyên nhân|cause|n|¿Cuál es la causa?|Nguyên nhân là gì?|What is the cause?
consecuencia|la|hậu quả|consequence|n|Tiene graves consecuencias.|Có hậu quả nghiêm trọng.|It has serious consequences.
grave||nghiêm trọng|serious|a|Es un problema grave.|Đó là vấn đề nghiêm trọng.|It is a serious problem.
aumentar||tăng|to increase|v|Aumenta el número de coches.|Số ô tô tăng.|The number of cars is increasing.
reducir||giảm|to reduce|v|Debemos reducir la basura.|Ta phải giảm rác.|We must reduce waste.
evitar||tránh|to avoid|v|Evita usar el coche.|Tránh đi ô tô.|Avoid using the car.
prohibir||cấm|to ban|v|Quieren prohibir el plástico.|Họ muốn cấm nhựa.|They want to ban plastic.
público||công cộng|public|a|Uso el transporte público.|Tôi đi phương tiện công cộng.|I use public transport.
""", [
    g('se-impersonal', '"Se" vô nhân xưng: người ta…', 'The impersonal se',
      'se + động từ ngôi ba (số ít/nhiều theo danh từ)',
      '"En España se cena tarde" (người ta ăn tối muộn). "Se venden pisos" (bán căn hộ).',
      'General statements without a subject.',
      [('Aquí se recicla el vidrio.', 'Ở đây thủy tinh được tái chế.', 'Glass is recycled here.'),
       ('Se necesitan voluntarios.', 'Cần tình nguyện viên.', 'Volunteers are needed.')],
      [('c', 'En mi país se ', 'habla', ' vietnamita.', ['habla', 'hablan', 'hablo'], 'Nước tôi nói tiếng Việt.', 'Vietnamese is spoken in my country.'),
       ('c', 'En esta tienda se ', 'venden', ' bicicletas.', ['venden', 'vende', 'vendo'], 'Tiệm này bán xe đạp.', 'Bicycles are sold in this shop.'),
       ('o', 'No se puede fumar aquí.', 'Ở đây không được hút thuốc.', 'You cannot smoke here.')]),
    g('por-para', 'Por hay para?', 'Por or para?',
      'para = mục đích, người nhận, hạn · por = lý do, đường đi, trao đổi, buổi',
      '"Este regalo es para ti"; "Gracias por tu ayuda"; "Paseo por el parque"; "por la tarde".',
      'Purpose and destination vs cause and route.',
      [('Reciclo para proteger la naturaleza.', 'Tôi tái chế để bảo vệ thiên nhiên.', 'I recycle to protect nature.'),
       ('Cerraron la calle por la inundación.', 'Đường bị đóng vì lụt.', 'The street was closed because of the flood.')],
      [('c', 'Gracias ', 'por', ' venir.', ['por', 'para', 'de'], 'Cảm ơn đã đến.', 'Thanks for coming.'),
       ('c', 'Este libro es ', 'para', ' mi hermana.', ['para', 'por', 'a'], 'Sách này cho chị tôi.', 'This book is for my sister.'),
       ('o', 'Estudio para aprobar el examen.', 'Tôi học để đỗ kỳ thi.', 'I study to pass the exam.')]),
    g('muy-mucho', 'Muy, mucho, poco, bastante', 'Muy, mucho, poco, bastante',
      'muy + tính từ/trạng từ · mucho/a/os/as + danh từ · động từ + mucho',
      '"muy" không đứng trước danh từ. "mucho" đổi giống số khi đi với danh từ.',
      'Very, much and many.',
      [('Hay mucha contaminación y es muy grave.', 'Ô nhiễm nhiều và rất nghiêm trọng.', 'There is a lot of pollution and it is very serious.')],
      [('c', 'Hay ', 'muchos', ' coches en el centro.', ['muchos', 'muy', 'mucho'], 'Trung tâm nhiều ô tô.', 'There are many cars in the centre.'),
       ('o', 'El problema es bastante grave.', 'Vấn đề khá nghiêm trọng.', 'The problem is quite serious.')]),
], [
    r('reciclaje', 'Bài đọc: Một khu phố xanh', 'Reading: A green neighbourhood', [
        (None, 'En mi barrio se recicla casi todo.', 'Khu tôi tái chế gần như mọi thứ.', 'Almost everything is recycled in my area.'),
        (None, 'Hay contenedores para el papel, el vidrio y el plástico.', 'Có thùng riêng cho giấy, thủy tinh, nhựa.', 'There are bins for paper, glass and plastic.'),
        (None, 'Muchos vecinos usan la bicicleta para ir al trabajo.', 'Nhiều hàng xóm đạp xe đi làm.', 'Many neighbours cycle to work.'),
        (None, 'Los sábados, unos voluntarios limpian el río.', 'Thứ Bảy, vài tình nguyện viên dọn sông.', 'On Saturdays some volunteers clean the river.'),
    ], [('Mọi người đi làm bằng gì?', 'How do many get to work?', [('Xe đạp', 'By bike'), ('Ô tô', 'By car')], 0),
        ('Thứ Bảy có gì?', 'What happens on Saturdays?', [('Dọn sông', 'River cleaning'), ('Chợ phiên', 'A market')], 0)]),
])

write_unit('A2', 12, 'Dự định và lời mời', 'Plans and invitations', """
plan|el|kế hoạch|plan|n|¿Tienes planes para hoy?|Hôm nay bạn có kế hoạch gì?|Do you have plans today?
propósito|el|quyết tâm, mục đích|resolution, aim|n|Mi propósito es leer más.|Mình quyết đọc nhiều hơn.|My resolution is to read more.
sueño|el|giấc mơ; cơn buồn ngủ|dream; sleepiness|n|Mi sueño es viajar.|Mơ ước của tôi là đi du lịch.|My dream is to travel.
meta|la|mục tiêu|goal|n|Mi meta es aprobar el DELE.|Mục tiêu là đỗ DELE.|My goal is to pass the DELE.
futuro|el|tương lai|future|n|Pienso en el futuro.|Tôi nghĩ về tương lai.|I think about the future.
próximo||tới, kế tiếp|next|a|El próximo año iré a España.|Năm tới tôi sẽ đi TBN.|Next year I will go to Spain.
pasado mañana||ngày kia|the day after tomorrow|p|Nos vemos pasado mañana.|Hẹn ngày kia.|See you the day after tomorrow.
dentro de||trong (bao lâu) nữa|in (time from now)|p|Salgo dentro de diez minutos.|Mười phút nữa tôi đi.|I am leaving in ten minutes.
pronto||sớm|soon|adv|Volveré pronto.|Tôi sẽ sớm về.|I will be back soon.
algún día||một ngày nào đó|some day|p|Algún día visitaré Perú.|Một ngày nào đó tôi sẽ đến Peru.|Some day I will visit Peru.
quizás||có lẽ|perhaps|adv|Quizás voy al cine.|Có lẽ tôi đi xem phim.|Perhaps I will go to the cinema.
a lo mejor||biết đâu, có lẽ|maybe|p|A lo mejor llueve.|Biết đâu trời mưa.|Maybe it will rain.
seguramente||chắc là|probably|adv|Seguramente llegará tarde.|Chắc là anh ấy đến muộn.|He will probably be late.
por supuesto||dĩ nhiên|of course|p|Por supuesto que sí.|Dĩ nhiên rồi.|Of course.
de acuerdo||đồng ý|agreed|p|De acuerdo, nos vemos.|Được, hẹn gặp.|All right, see you.
lo siento||tôi rất tiếc|I am sorry|p|Lo siento, no puedo.|Tiếc quá, mình không được.|I am sorry, I cannot.
encantado||rất vui lòng, hân hạnh|delighted|a|Iré encantado.|Mình rất vui lòng đến.|I would be delighted to go.
invitación|la|lời mời|invitation|n|Gracias por la invitación.|Cảm ơn lời mời.|Thanks for the invitation.
aceptar||nhận lời, chấp nhận|to accept|v|Acepté la invitación.|Tôi nhận lời.|I accepted the invitation.
rechazar||từ chối|to refuse, to reject|v|No quiero rechazar la oferta.|Tôi không muốn từ chối.|I do not want to turn down the offer.
proponer||đề nghị|to suggest|v|Propongo ir a la playa.|Tôi đề nghị đi biển.|I suggest going to the beach.
apetecer||thấy muốn|to feel like|v|¿Te apetece un helado?|Bạn muốn ăn kem không?|Do you fancy an ice cream?
venir bien||tiện, hợp|to suit (time)|p|¿Te viene bien el jueves?|Thứ Năm tiện không?|Does Thursday suit you?
estar ocupado||đang bận|to be busy|p|Voy a estar ocupado.|Mình sẽ bận.|I am going to be busy.
confirmar||xác nhận|to confirm|v|Confirma antes del viernes.|Xác nhận trước thứ Sáu.|Confirm before Friday.
avisar||báo cho biết|to let know|v|Avísame si llegas tarde.|Đến muộn thì báo mình.|Let me know if you are late.
aplazar||hoãn lại|to postpone|v|Aplazaron la reunión.|Họ hoãn họp.|They postponed the meeting.
anular||hủy bỏ|to call off|v|Tuve que anular la cita.|Tôi phải hủy hẹn.|I had to call off the appointment.
puntual||đúng giờ|punctual|a|Sé puntual, por favor.|Xin đúng giờ.|Please be punctual.
reunirse||họp mặt|to get together|v|Nos reunimos los domingos.|Chủ nhật chúng tôi họp mặt.|We get together on Sundays.
barbacoa|la|tiệc nướng ngoài trời|barbecue|n|Haremos una barbacoa.|Chúng tôi sẽ nướng ngoài trời.|We will have a barbecue.
festival|el|lễ hội, liên hoan|festival|n|Hay un festival de música.|Có liên hoan âm nhạc.|There is a music festival.
feria|la|hội chợ, lễ hội phố|fair|n|La feria empieza en abril.|Hội bắt đầu tháng Tư.|The fair starts in April.
desfile|el|diễu hành|parade|n|Vimos el desfile.|Chúng tôi xem diễu hành.|We watched the parade.
fuegos artificiales|los|pháo hoa|fireworks|n|Hay fuegos artificiales a las doce.|Nửa đêm có pháo hoa.|There are fireworks at midnight.
acampar||cắm trại|to camp|v|Vamos a acampar en la montaña.|Chúng tôi sẽ cắm trại trên núi.|We are going to camp in the mountains.
tienda de campaña||lều trại|tent|p|Llevo la tienda de campaña.|Tôi mang lều.|I will bring the tent.
saco de dormir||túi ngủ|sleeping bag|p|No olvides el saco de dormir.|Đừng quên túi ngủ.|Do not forget your sleeping bag.
linterna|la|đèn pin|torch|n|Necesitamos una linterna.|Cần đèn pin.|We need a torch.
voluntad|la|ý chí|will, willpower|n|Tiene mucha voluntad.|Anh ấy rất có ý chí.|He has great willpower.
intentar||cố gắng, thử|to try|v|Voy a intentar hablar más.|Mình sẽ cố nói nhiều hơn.|I will try to speak more.
conseguir||đạt được|to achieve, to get|v:i|Quiero conseguir el nivel B1.|Tôi muốn đạt B1.|I want to reach B1.
lograr||đạt được, làm được|to manage to|v|Logré dormir.|Tôi đã ngủ được.|I managed to sleep.
mejorar el nivel||nâng trình độ|to improve one's level|p|Quiero mejorar el nivel.|Tôi muốn nâng trình độ.|I want to improve my level.
practicar a diario||luyện hằng ngày|to practise daily|p|Hay que practicar a diario.|Phải luyện hằng ngày.|One has to practise daily.
nivel|el|trình độ, mức|level|n|¿Qué nivel tienes?|Trình độ bạn tới đâu?|What level are you?
esperar con ganas||mong đợi|to look forward to|p|Espero con ganas las vacaciones.|Tôi mong kỳ nghỉ.|I am looking forward to the holidays.
ganas|las|sự muốn, hứng|desire, urge|n|Tengo ganas de verte.|Mình muốn gặp bạn.|I am keen to see you.
ilusión|la|niềm háo hức|excitement, hope|n|Me hace mucha ilusión.|Mình háo hức lắm.|I am really excited.
suerte en el examen||chúc thi tốt|good luck in the exam|p|¡Mucha suerte en el examen!|Chúc thi tốt!|Good luck in the exam!
ojalá||mong sao|hopefully|adv|Ojalá haga sol.|Mong trời nắng.|I hope it is sunny.
cambiar de idea||đổi ý|to change one's mind|p|He cambiado de idea.|Mình đổi ý rồi.|I have changed my mind.
tener pensado||đã tính|to have in mind|p|Tengo pensado mudarme.|Mình tính chuyển nhà.|I have been thinking of moving.
""", [
    g('ir-a', 'Ir a + nguyên mẫu: sắp, định', 'Ir a + infinitive',
      'voy, vas, va, vamos, vais, van + a + inf',
      'Cách đơn giản nhất để nói tương lai gần và dự định.',
      'The near future.',
      [('Vamos a acampar este verano.', 'Hè này chúng tôi sẽ cắm trại.', 'We are going to camp this summer.')],
      [('c', 'Mañana ', 'voy a', ' estudiar.', ['voy a', 'voy de', 'voy'], 'Mai tôi sẽ học.', 'I am going to study tomorrow.'),
       ('c', '¿Qué vais ', 'a', ' hacer?', ['a', 'de', 'que'], 'Các bạn định làm gì?', 'What are you going to do?'),
       ('o', 'Ellos van a mudarse pronto.', 'Họ sắp chuyển nhà.', 'They are going to move soon.')]),
    g('si-presente', 'Si + hiện tại: nếu... thì', 'Real conditions',
      'si + hiện tại, hiện tại / ir a / mệnh lệnh',
      'Điều kiện có thể xảy ra. Không dùng tương lai ngay sau "si".',
      'If + present for likely conditions.',
      [('Si hace sol, iremos a la playa.', 'Nếu nắng, chúng ta sẽ ra biển.', 'If it is sunny, we will go to the beach.')],
      [('c', 'Si ', 'tienes', ' tiempo, llámame.', ['tienes', 'tendrás', 'tengas'], 'Nếu rảnh, gọi mình nhé.', 'If you have time, call me.'),
       ('o', 'Si no llueve, vamos a pasear.', 'Nếu không mưa, mình đi dạo.', 'If it does not rain, we will go for a walk.')]),
    g('invitar', 'Mời, nhận lời, từ chối', 'Inviting and replying',
      '¿Te apetece + inf? · ¿Quieres venir? · Me gustaría, pero... · Lo siento, es que...',
      '"Es que…" để giải thích lý do khi từ chối cho mềm mại.',
      'Polite invitations and refusals.',
      [('¿Te apetece cenar conmigo? Me encantaría.', 'Muốn ăn tối với mình không? Rất vui.', 'Do you fancy dinner with me? I would love to.')],
      [('c', 'Me ', 'gustaría', ' ir, pero tengo que trabajar.', ['gustaría', 'gusto', 'gustan'], 'Mình muốn đi lắm nhưng phải làm.', 'I would like to go, but I have to work.'),
       ('o', 'Lo siento, es que estoy ocupado.', 'Tiếc quá, tại mình bận.', 'Sorry, it is just that I am busy.')]),
], [
    r('verano', 'Hội thoại: Kế hoạch mùa hè', 'Dialogue: Summer plans', [
        ('Dani', '¿Qué vas a hacer este verano?', 'Hè này bạn định làm gì?', 'What are you going to do this summer?'),
        ('Vy', 'Voy a hacer un curso de español en Valencia.', 'Mình sẽ học một khóa tiếng TBN ở Valencia.', 'I am going to take a Spanish course in Valencia.'),
        ('Dani', '¡Qué bien! Si tienes tiempo, ven a la feria con nosotros.', 'Hay quá! Rảnh thì đi hội với bọn mình.', 'Great! If you have time, come to the fair with us.'),
        ('Vy', 'Me encantaría. Te aviso la semana que viene.', 'Mình rất muốn. Tuần sau mình báo.', 'I would love to. I will let you know next week.'),
    ], [('Vy định làm gì?', 'What is Vy going to do?', [('Học tiếng TBN', 'A Spanish course'), ('Đi làm', 'Work')], 0),
        ('Khi nào Vy trả lời?', 'When will Vy reply?', [('Tuần sau', 'Next week'), ('Ngay bây giờ', 'Right now')], 0)]),
])
