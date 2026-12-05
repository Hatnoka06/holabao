from eslib import write_unit
from lib import G, R

def g(gid, tvi, ten, pattern, evi, een, examples, exercises):
    return G('es.a2.g.' + gid, tvi, ten, pattern, evi, een, examples, exercises, zh=False)

def r(rid, tvi, ten, lines, qs):
    return R('es.a2.r.' + rid, tvi, ten, lines, qs, zh=False)

write_unit('A2', 1, 'Hôm nay bạn đã làm gì?', 'What have you done today?', """
hacer la cama||dọn giường|to make the bed|p|He hecho la cama.|Tôi đã dọn giường.|I've made the bed.
poner la mesa||dọn bàn ăn|to set the table|p|Hoy he puesto la mesa.|Hôm nay tôi đã bày bàn.|I've set the table today.
fregar los platos||rửa bát|to wash the dishes|p|¿Has fregado los platos?|Bạn rửa bát chưa?|Have you washed the dishes?
barrer||quét nhà|to sweep|v|Hemos barrido el salón.|Chúng tôi đã quét phòng khách.|We've swept the living room.
planchar||ủi, là quần áo|to iron|v|He planchado la camisa.|Tôi đã là áo sơ mi.|I've ironed the shirt.
tender||phơi (quần áo)|to hang out|v:ie|He tendido la ropa.|Tôi đã phơi quần áo.|I've hung out the washing.
recoger||dọn, nhặt, đón|to tidy up, to pick up|v|He recogido la habitación.|Tôi đã dọn phòng.|I've tidied the room.
regar||tưới cây|to water|v:ie|Mi abuela ha regado las plantas.|Bà tôi đã tưới cây.|My gran has watered the plants.
planta|la|cây cảnh; tầng|plant; floor|n|La planta necesita agua.|Cây cần nước.|The plant needs water.
basura|la|rác|rubbish|n|Ya he sacado la basura.|Tôi đổ rác rồi.|I've already taken the rubbish out.
sacar||lấy ra, mang ra|to take out|v|¿Quién ha sacado al perro?|Ai đã dắt chó ra?|Who has taken the dog out?
compra|la|đồ đi chợ, việc mua sắm|shopping|n|He guardado la compra.|Tôi đã cất đồ đi chợ.|I've put the shopping away.
guardar||cất giữ|to put away|v|He guardado los libros.|Tôi đã cất sách.|I've put the books away.
desordenado||bừa bộn|messy|a|Mi habitación está desordenada.|Phòng tôi bừa bộn.|My room is messy.
ordenado||ngăn nắp|tidy|a|Es un chico muy ordenado.|Cậu ấy rất ngăn nắp.|He is a very tidy boy.
sucio||bẩn|dirty|a|Los zapatos están sucios.|Giày bẩn.|The shoes are dirty.
limpio||sạch|clean|a|La cocina está limpia.|Bếp sạch.|The kitchen is clean.
lavadora|la|máy giặt|washing machine|n|He puesto la lavadora.|Tôi đã bật máy giặt.|I've put the washing on.
lavavajillas|el|máy rửa bát|dishwasher|n|El lavavajillas no funciona.|Máy rửa bát hỏng.|The dishwasher doesn't work.
funcionar||hoạt động|to work (function)|v|El ascensor no funciona.|Thang máy không chạy.|The lift isn't working.
ascensor|el|thang máy|lift|n|Hemos subido en ascensor.|Chúng tôi đi thang máy lên.|We've gone up in the lift.
subir||đi lên|to go up|v|He subido a pie.|Tôi đã đi bộ lên.|I've walked up.
bajar||đi xuống|to go down|v|El niño ha bajado la escalera.|Bé đã xuống cầu thang.|The child has gone down the stairs.
escalera|la|cầu thang|stairs|n|La escalera es estrecha.|Cầu thang hẹp.|The stairs are narrow.
recado|el|việc vặt|errand|n|He hecho varios recados.|Tôi đã làm vài việc vặt.|I've run a few errands.
cita|la|cuộc hẹn|appointment, date|n|He tenido una cita con el médico.|Tôi có hẹn bác sĩ.|I've had a doctor's appointment.
reunión|la|cuộc họp|meeting|n|La reunión ha sido larga.|Cuộc họp dài.|The meeting has been long.
mensaje|el|tin nhắn|message|n|He recibido tu mensaje.|Tôi đã nhận tin của bạn.|I've received your message.
recibir||nhận|to receive|v|Hoy he recibido un paquete.|Hôm nay tôi nhận bưu kiện.|I've received a parcel today.
paquete|el|bưu kiện, gói|parcel, packet|n|El paquete ha llegado.|Bưu kiện đã đến.|The parcel has arrived.
enviar||gửi|to send|v|He enviado el correo.|Tôi đã gửi thư.|I've sent the email.
contestar||trả lời|to answer, to reply|v|Todavía no he contestado.|Tôi chưa trả lời.|I haven't replied yet.
olvidar||quên|to forget|v|He olvidado las llaves.|Tôi quên chìa khóa.|I've forgotten my keys.
perder||mất, lỡ|to lose, to miss|v:ie|He perdido el autobús.|Tôi lỡ xe buýt.|I've missed the bus.
encontrar||tìm thấy|to find|v:ue|¿Has encontrado las gafas?|Bạn tìm thấy kính chưa?|Have you found the glasses?
romper||làm vỡ|to break|v|El gato ha roto un vaso.|Mèo làm vỡ cốc.|The cat has broken a glass.
arreglar||sửa|to fix|v|Mi padre ha arreglado la ducha.|Bố đã sửa vòi tắm.|My dad has fixed the shower.
apagar||tắt|to switch off|v|¿Has apagado la luz?|Bạn tắt đèn chưa?|Have you switched off the light?
encender||bật|to switch on|v:ie|He encendido el ordenador.|Tôi đã bật máy tính.|I've turned the computer on.
luz|la|đèn, ánh sáng|light|n|La luz está encendida.|Đèn đang bật.|The light is on.
alguna vez||đã bao giờ|ever|p|¿Has estado alguna vez en Perú?|Bạn đã bao giờ đến Peru chưa?|Have you ever been to Peru?
todavía no||vẫn chưa|not yet|p|Todavía no he comido.|Tôi vẫn chưa ăn.|I haven't eaten yet.
esta mañana||sáng nay|this morning|p|Esta mañana he corrido.|Sáng nay tôi đã chạy.|I went running this morning.
esta semana||tuần này|this week|p|Esta semana he trabajado mucho.|Tuần này tôi làm nhiều.|I've worked a lot this week.
últimamente||dạo gần đây|lately|adv|Últimamente duermo poco.|Dạo này tôi ngủ ít.|I've been sleeping little lately.
por fin||cuối cùng cũng|at last|p|¡Por fin he terminado!|Cuối cùng cũng xong!|I've finished at last!
casi||gần như|almost|adv|Casi he terminado.|Tôi gần xong rồi.|I've almost finished.
varios||vài, mấy|several|a|He llamado varias veces.|Tôi đã gọi mấy lần.|I've called several times.
tarea|la|công việc, bài tập|task, chore|n|Las tareas de casa son aburridas.|Việc nhà chán.|Housework is boring.
compartir||chia sẻ|to share|v|Compartimos las tareas.|Chúng tôi chia nhau việc nhà.|We share the chores.
ayudar||giúp|to help|v|Mi hermano me ha ayudado.|Anh tôi đã giúp.|My brother has helped me.
""", [
    g('perfecto', 'Pretérito perfecto: đã làm (còn liên quan hiện tại)', 'The present perfect',
      'he, has, ha, hemos, habéis, han + participio (-ado / -ido)',
      'Dùng cho việc đã làm trong khoảng thời gian chưa kết thúc (hoy, esta semana, alguna vez). Phân từ: -ar → -ado, -er/-ir → -ido. Không chen từ nào giữa haber và phân từ.',
      'For past actions linked to now. Never split haber and the participle.',
      [('Hoy he estudiado mucho.', 'Hôm nay tôi học nhiều.', 'I have studied a lot today.'),
       ('¿Has comido ya?', 'Bạn ăn chưa?', 'Have you eaten yet?')],
      [('c', 'Esta mañana ', 'he', ' limpiado la cocina.', ['he', 'ha', 'has'], 'Sáng nay tôi đã dọn bếp.', 'I cleaned the kitchen this morning.'),
       ('c', 'Ellos ', 'han', ' salido ya.', ['han', 'hemos', 'has'], 'Họ đi rồi.', 'They have already left.'),
       ('o', 'Nunca he estado en España.', 'Tôi chưa từng đến Tây Ban Nha.', 'I have never been to Spain.')]),
    g('participios', 'Phân từ bất quy tắc', 'Irregular participles',
      'hacer → hecho · ver → visto · poner → puesto · decir → dicho · escribir → escrito · abrir → abierto · volver → vuelto · romper → roto',
      'Vài động từ hay dùng có phân từ riêng, phải học thuộc. Còn lại theo quy tắc -ado/-ido.',
      'Common irregular past participles.',
      [('¿Qué has hecho hoy?', 'Hôm nay bạn đã làm gì?', 'What have you done today?'),
       ('He visto esa película.', 'Tôi đã xem phim đó.', 'I have seen that film.')],
      [('c', 'He ', 'puesto', ' la mesa.', ['puesto', 'ponido', 'puso'], 'Tôi đã bày bàn.', 'I have set the table.'),
       ('c', '¿Quién ha ', 'abierto', ' la ventana?', ['abierto', 'abrido', 'abre'], 'Ai đã mở cửa sổ?', 'Who has opened the window?'),
       ('o', 'Mi madre ha escrito un mensaje.', 'Mẹ tôi đã viết tin nhắn.', 'My mum has written a message.')]),
    g('ya-todavia', 'Ya, todavía no, alguna vez, nunca', 'Already, not yet, ever, never',
      'ya + perfecto · todavía no + perfecto · ¿Alguna vez + perfecto? · nunca + perfecto',
      '"ya" = đã … rồi; "todavía no" = vẫn chưa; "alguna vez" hỏi kinh nghiệm; "nunca" = chưa từng.',
      'Time adverbs that go with the perfect.',
      [('Ya he terminado, pero Ana todavía no ha llegado.', 'Tôi xong rồi, nhưng Ana vẫn chưa đến.', 'I have finished, but Ana has not arrived yet.')],
      [('c', 'No, ', 'todavía', ' no he desayunado.', ['todavía', 'ya', 'nunca'], 'Chưa, tôi chưa ăn sáng.', 'No, I haven\'t had breakfast yet.'),
       ('o', '¿Has comido paella alguna vez?', 'Bạn đã bao giờ ăn paella chưa?', 'Have you ever eaten paella?')]),
], [
    r('sabado', 'Hội thoại: Một sáng bận rộn', 'Dialogue: A busy morning', [
        ('Mai', '¿Qué has hecho esta mañana?', 'Sáng nay bạn đã làm gì?', 'What have you done this morning?'),
        ('Carlos', 'He limpiado la cocina y he puesto la lavadora.', 'Tôi đã dọn bếp và bật máy giặt.', 'I have cleaned the kitchen and put the washing on.'),
        ('Mai', '¿Y has sacado la basura?', 'Thế đã đổ rác chưa?', 'And have you taken the rubbish out?'),
        ('Carlos', 'Todavía no. ¿Puedes ayudarme?', 'Chưa. Bạn giúp tôi được không?', 'Not yet. Can you help me?'),
        ('Mai', 'Claro. Compartimos las tareas.', 'Được. Mình chia nhau.', 'Sure. Let us share the chores.'),
    ], [('Carlos đã làm gì?', 'What has Carlos done?', [('Dọn bếp và giặt đồ', 'Cleaned and did laundry'), ('Đi chợ', 'Went shopping')], 0),
        ('Việc nào chưa làm?', 'What is not done yet?', [('Đổ rác', 'The rubbish'), ('Giặt đồ', 'The washing')], 0)]),
])

write_unit('A2', 2, 'Cuối tuần vừa qua', 'Last weekend', """
anoche||tối qua|last night|adv|Anoche vi una película.|Tối qua tôi xem phim.|I watched a film last night.
anteayer||hôm kia|the day before yesterday|adv|Anteayer llovió.|Hôm kia trời mưa.|It rained the day before yesterday.
la semana pasada||tuần trước|last week|p|La semana pasada viajé a Hue.|Tuần trước tôi đi Huế.|Last week I travelled to Hue.
el año pasado||năm ngoái|last year|p|El año pasado empecé a estudiar.|Năm ngoái tôi bắt đầu học.|I started studying last year.
hace||cách đây|ago|o|Llegué hace dos horas.|Tôi đến cách đây hai tiếng.|I arrived two hours ago.
exposición|la|triển lãm|exhibition|n|Visitamos una exposición.|Chúng tôi xem triển lãm.|We visited an exhibition.
entrada|la|vé vào cửa; lối vào|ticket; entrance|n|Compré dos entradas.|Tôi mua hai vé.|I bought two tickets.
función|la|buổi diễn|performance|n|La función empezó tarde.|Buổi diễn bắt đầu muộn.|The show started late.
discoteca|la|sàn nhảy|nightclub|n|Bailamos en la discoteca.|Chúng tôi nhảy ở sàn.|We danced at the club.
bar|el|quán bar, quán nhỏ|bar|n|Tomamos algo en un bar.|Chúng tôi uống chút ở quán.|We had a drink in a bar.
tomar algo||đi uống gì đó|to have a drink|p|¿Quedamos para tomar algo?|Hẹn đi uống gì nhé?|Shall we meet for a drink?
cenar fuera||ăn tối ngoài|to eat out|p|Ayer cenamos fuera.|Hôm qua chúng tôi ăn ngoài.|We ate out yesterday.
pasarlo bien||vui vẻ|to have a good time|p|Lo pasamos muy bien.|Chúng tôi rất vui.|We had a great time.
invitar||mời|to invite|v|Me invitaron a una boda.|Họ mời tôi dự cưới.|They invited me to a wedding.
boda|la|đám cưới|wedding|n|La boda fue preciosa.|Đám cưới rất đẹp.|The wedding was lovely.
celebrar||ăn mừng|to celebrate|v|Celebramos su cumpleaños.|Chúng tôi mừng sinh nhật.|We celebrated their birthday.
tarta|la|bánh kem|cake|n|Mi tía preparó una tarta.|Dì làm bánh kem.|My aunt made a cake.
regalar||tặng|to give (as a present)|v|Le regalé un libro.|Tôi tặng sách.|I gave them a book.
reírse||cười|to laugh|v|Nos reímos mucho.|Chúng tôi cười nhiều.|We laughed a lot.
charlar||tán gẫu|to chat|v|Charlamos hasta tarde.|Chúng tôi tán gẫu đến khuya.|We chatted until late.
quedarse en casa||ở nhà|to stay at home|p|El domingo me quedé en casa.|Chủ nhật tôi ở nhà.|I stayed in on Sunday.
excursión|la|chuyến dã ngoại|day trip|n|Hicimos una excursión.|Chúng tôi đi dã ngoại.|We went on a day trip.
bosque|el|khu rừng|forest|n|Paseamos por el bosque.|Chúng tôi đi trong rừng.|We walked through the forest.
sendero|el|đường mòn|path, trail|n|Seguimos el sendero.|Chúng tôi theo đường mòn.|We followed the trail.
picnic|el|bữa dã ngoại|picnic|n|Hicimos un picnic junto al río.|Chúng tôi ăn dã ngoại bên sông.|We had a picnic by the river.
junto a||bên cạnh, cạnh|next to, beside|p|Dormí junto a la ventana.|Tôi ngủ cạnh cửa sổ.|I slept by the window.
disfrutar||tận hưởng|to enjoy|v|Disfrutamos del paisaje.|Chúng tôi tận hưởng phong cảnh.|We enjoyed the scenery.
paisaje|el|phong cảnh|landscape|n|El paisaje es increíble.|Phong cảnh tuyệt vời.|The scenery is amazing.
increíble||khó tin, tuyệt vời|incredible|a|Fue un día increíble.|Đó là một ngày tuyệt vời.|It was an amazing day.
genial||tuyệt|great|a|La fiesta fue genial.|Bữa tiệc tuyệt.|The party was great.
horrible||kinh khủng|horrible|a|El tráfico fue horrible.|Giao thông kinh khủng.|The traffic was awful.
tráfico|el|giao thông, xe cộ|traffic|n|Hay mucho tráfico.|Xe cộ đông.|There is a lot of traffic.
atasco|el|tắc đường|traffic jam|n|Salimos tarde por el atasco.|Chúng tôi muộn vì tắc đường.|We were late because of the jam.
volver a casa||về nhà|to go home|p|Volvimos a casa a las doce.|Chúng tôi về lúc mười hai giờ.|We got home at twelve.
quedarse dormido||ngủ quên|to fall asleep|p|Me quedé dormido en el sofá.|Tôi ngủ quên trên sofa.|I fell asleep on the sofa.
tarde libre||buổi chiều rảnh|free afternoon|p|Tuve una tarde libre.|Tôi rảnh một buổi chiều.|I had a free afternoon.
libre||rảnh, tự do|free|a|¿Estás libre el sábado?|Thứ Bảy bạn rảnh không?|Are you free on Saturday?
ocupar||chiếm|to occupy, to take up|v|El trabajo ocupa mi tiempo.|Công việc chiếm thời gian.|Work takes up my time.
planear||lên kế hoạch|to plan|v|Planeamos el viaje juntos.|Chúng tôi cùng lên kế hoạch.|We planned the trip together.
decidir||quyết định|to decide|v|Decidimos ir al cine.|Chúng tôi quyết định đi xem phim.|We decided to go to the cinema.
empezar||bắt đầu (việc)|to begin|v:ie|La clase empezó a las ocho.|Lớp bắt đầu lúc tám giờ.|Class began at eight.
acabar||kết thúc|to finish|v|La película acabó tarde.|Phim hết muộn.|The film finished late.
aburrirse||thấy chán|to get bored|v|Me aburrí en la reunión.|Tôi chán trong cuộc họp.|I got bored in the meeting.
divertirse||vui chơi|to have fun|v:ie|Nos divertimos mucho.|Chúng tôi chơi rất vui.|We had a lot of fun.
enfermarse||bị ốm|to get ill|v|Mi hijo se enfermó el sábado.|Con tôi ốm hôm thứ Bảy.|My son got ill on Saturday.
cansarse||bị mệt|to get tired|v|Me cansé de caminar.|Tôi mỏi vì đi bộ.|I got tired of walking.
gastar||tiêu (tiền)|to spend (money)|v|Gasté mucho dinero.|Tôi tiêu nhiều tiền.|I spent a lot of money.
ahorrar||tiết kiệm|to save|v|Ahorré para el viaje.|Tôi để dành cho chuyến đi.|I saved for the trip.
ganar||thắng; kiếm|to win; to earn|v|Nuestro equipo ganó.|Đội ta thắng.|Our team won.
empatar||hòa (trận)|to draw|v|Los dos equipos empataron.|Hai đội hòa.|The two teams drew.
""", [
    g('indefinido-ar', 'Pretérito indefinido: động từ -ar', 'The preterite: -ar verbs',
      '-é · -aste · -ó · -amos · -asteis · -aron',
      'Việc đã xong ở một thời điểm trong quá khứ (ayer, anoche, la semana pasada). Chú ý dấu: hablé, habló. Dạng nosotros giống hiện tại.',
      'Finished past actions. Mind the accents.',
      [('Ayer cené fuera.', 'Hôm qua tôi ăn ngoài.', 'I ate out yesterday.'),
       ('Anoche bailamos mucho.', 'Tối qua chúng tôi nhảy nhiều.', 'We danced a lot last night.')],
      [('c', 'El sábado Ana ', 'visitó', ' a sus abuelos.', ['visitó', 'visita', 'visité'], 'Thứ Bảy Ana thăm ông bà.', 'Ana visited her grandparents.'),
       ('c', 'Yo ', 'compré', ' dos entradas.', ['compré', 'compró', 'compro'], 'Tôi mua hai vé.', 'I bought two tickets.'),
       ('o', 'La semana pasada trabajamos mucho.', 'Tuần trước chúng tôi làm nhiều.', 'We worked a lot last week.')]),
    g('indefinido-er-ir', 'Pretérito indefinido: động từ -er và -ir', 'The preterite: -er and -ir verbs',
      '-í · -iste · -ió · -imos · -isteis · -ieron',
      '-er và -ir dùng chung một bộ đuôi: comí, comiste, comió; salí, saliste, salió.',
      'Both groups share the same endings.',
      [('Comimos paella y bebimos zumo.', 'Chúng tôi ăn paella, uống nước ép.', 'We ate paella and drank juice.'),
       ('Salí de casa a las nueve.', 'Tôi rời nhà lúc chín giờ.', 'I left home at nine.')],
      [('c', '¿Qué ', 'comiste', ' ayer?', ['comiste', 'comes', 'comí'], 'Hôm qua bạn ăn gì?', 'What did you eat yesterday?'),
       ('c', 'Mis amigos ', 'volvieron', ' tarde.', ['volvieron', 'volvimos', 'volvió'], 'Bạn tôi về muộn.', 'My friends got back late.'),
       ('o', 'El domingo vimos una exposición.', 'Chủ nhật chúng tôi xem triển lãm.', 'On Sunday we saw an exhibition.')]),
    g('hace', 'Nói "cách đây": hace + thời gian', 'Saying "ago" with hace',
      'indefinido + hace + khoảng thời gian · Hace + thời gian + que + indefinido',
      'Llegué hace una hora = tôi đến cách đây một tiếng. Chú ý "hace" ở đây không phải "làm".',
      'hace + time = ago.',
      [('Empecé a estudiar español hace un año.', 'Tôi bắt đầu học tiếng TBN cách đây một năm.', 'I started Spanish a year ago.')],
      [('c', 'Llamé a mi madre ', 'hace', ' dos días.', ['hace', 'desde', 'en'], 'Tôi gọi mẹ cách đây hai ngày.', 'I called my mum two days ago.'),
       ('o', 'Se casaron hace tres años.', 'Họ cưới cách đây ba năm.', 'They got married three years ago.')]),
], [
    r('finde', 'Bài đọc: Cuối tuần của Linh', 'Reading: Linh\'s weekend', [
        (None, 'El sábado Linh visitó una exposición de arte.', 'Thứ Bảy Linh xem triển lãm nghệ thuật.', 'On Saturday Linh visited an art exhibition.'),
        (None, 'Después quedó con unos amigos y cenaron fuera.', 'Sau đó cô gặp bạn và đi ăn ngoài.', 'Then she met friends and ate out.'),
        (None, 'Charlaron hasta tarde y se rieron mucho.', 'Họ nói chuyện đến khuya và cười nhiều.', 'They chatted late and laughed a lot.'),
        (None, 'El domingo se quedó en casa porque se cansó.', 'Chủ nhật cô ở nhà vì mệt.', 'On Sunday she stayed in because she got tired.'),
    ], [('Thứ Bảy Linh xem gì?', 'What did Linh see on Saturday?', [('Triển lãm', 'An exhibition'), ('Trận bóng', 'A match')], 0),
        ('Chủ nhật cô làm gì?', 'What did she do on Sunday?', [('Ở nhà', 'Stayed in'), ('Đi dã ngoại', 'Went hiking')], 0)]),
])

write_unit('A2', 3, 'Kỷ niệm du lịch', 'Travel memories', """
turista|el|khách du lịch|tourist|n|Hay muchos turistas.|Có nhiều khách du lịch.|There are many tourists.
guía turístico|el|hướng dẫn viên du lịch|tour guide|n|El guía turístico habla inglés.|Hướng dẫn viên nói tiếng Anh.|The tour guide speaks English.
agencia de viajes||công ty du lịch|travel agency|p|Fuimos a una agencia de viajes.|Chúng tôi đến công ty du lịch.|We went to a travel agency.
oferta|la|ưu đãi|offer, deal|n|Encontramos una buena oferta.|Chúng tôi tìm được ưu đãi tốt.|We found a good deal.
destino|el|điểm đến|destination|n|Cusco es un destino famoso.|Cusco là điểm đến nổi tiếng.|Cusco is a famous destination.
famoso||nổi tiếng|famous|a|Es un museo muy famoso.|Đó là bảo tàng nổi tiếng.|It is a very famous museum.
antiguo||cổ|old, ancient|a|Vimos una ciudad antigua.|Chúng tôi thấy thành phố cổ.|We saw an ancient city.
castillo|el|lâu đài|castle|n|Subimos al castillo.|Chúng tôi leo lên lâu đài.|We went up to the castle.
catedral|la|nhà thờ lớn|cathedral|n|La catedral es enorme.|Nhà thờ rất lớn.|The cathedral is huge.
enorme||khổng lồ|huge|a|El aeropuerto es enorme.|Sân bay khổng lồ.|The airport is huge.
monumento|el|công trình, đài kỷ niệm|monument|n|Visitamos varios monumentos.|Chúng tôi thăm vài công trình.|We visited several monuments.
puente|el|cây cầu|bridge|n|Cruzamos un puente muy antiguo.|Chúng tôi qua cây cầu cổ.|We crossed a very old bridge.
cruzar||băng qua|to cross|v|Cruzamos la plaza.|Chúng tôi băng qua quảng trường.|We crossed the square.
frontera|la|biên giới|border|n|Cruzaron la frontera en tren.|Họ qua biên giới bằng tàu.|They crossed the border by train.
costa|la|bờ biển|coast|n|La costa es preciosa.|Bờ biển tuyệt đẹp.|The coast is gorgeous.
arena|la|cát|sand|n|La arena es blanca.|Cát trắng.|The sand is white.
ola|la|con sóng|wave|n|Había olas grandes.|Có sóng lớn.|There were big waves.
precioso||tuyệt đẹp|gorgeous|a|¡Qué vista tan preciosa!|Cảnh đẹp quá!|What a gorgeous view!
vista|la|tầm nhìn, cảnh nhìn|view|n|La habitación tiene vistas al mar.|Phòng nhìn ra biển.|The room has a sea view.
habitación doble||phòng đôi|double room|p|Reservamos una habitación doble.|Chúng tôi đặt phòng đôi.|We booked a double room.
individual||một người, đơn|single (for one)|a|Quiero una habitación individual.|Tôi muốn phòng đơn.|I'd like a single room.
pensión|la|nhà nghỉ bình dân|guesthouse|n|Dormimos en una pensión.|Chúng tôi ngủ ở nhà nghỉ.|We slept in a guesthouse.
reserva|la|sự đặt chỗ|booking|n|Tengo una reserva a mi nombre.|Tôi có đặt chỗ theo tên.|I have a booking in my name.
cancelar||hủy|to cancel|v|Cancelaron el vuelo.|Họ hủy chuyến bay.|They cancelled the flight.
retraso|el|sự trễ|delay|n|Hubo un retraso de dos horas.|Trễ hai tiếng.|There was a two-hour delay.
andén|el|sân ga|platform|n|El tren sale del andén tres.|Tàu chạy từ sân ga ba.|The train leaves from platform three.
taquilla|la|quầy vé|ticket office|n|Compré el billete en la taquilla.|Tôi mua vé ở quầy.|I bought the ticket at the office.
ida y vuelta||khứ hồi|return (ticket)|p|Un billete de ida y vuelta, por favor.|Cho vé khứ hồi.|A return ticket, please.
asiento|el|chỗ ngồi|seat|n|Mi asiento está junto a la ventana.|Chỗ tôi cạnh cửa sổ.|My seat is by the window.
facturar||làm thủ tục gửi hành lý|to check in (luggage)|v|Facturamos las maletas.|Chúng tôi gửi hành lý.|We checked in our bags.
embarcar||lên máy bay/tàu|to board|v|Embarcamos a las seis.|Chúng tôi lên máy bay lúc sáu giờ.|We boarded at six.
aterrizar||hạ cánh|to land|v|El avión aterrizó tarde.|Máy bay hạ cánh muộn.|The plane landed late.
despegar||cất cánh|to take off|v|El avión despegó puntual.|Máy bay cất cánh đúng giờ.|The plane took off on time.
recorrer||đi khắp|to travel around|v|Recorrimos todo el país.|Chúng tôi đi khắp nước.|We travelled all over the country.
probar||nếm thử|to try (food)|v:ue|Probamos la comida local.|Chúng tôi nếm món địa phương.|We tried the local food.
local||địa phương|local|a|El mercado local es barato.|Chợ địa phương rẻ.|The local market is cheap.
típico||đặc trưng|typical|a|Es un plato típico de aquí.|Đó là món đặc trưng ở đây.|It is a typical local dish.
recuerdo|el|kỷ niệm; quà lưu niệm|memory; souvenir|n|Compré un recuerdo para mi madre.|Tôi mua quà lưu niệm cho mẹ.|I bought a souvenir for my mum.
postal|la|bưu thiếp|postcard|n|Le envié una postal.|Tôi gửi một bưu thiếp.|I sent a postcard.
perderse||bị lạc|to get lost|v:ie|Nos perdimos en el centro.|Chúng tôi lạc ở trung tâm.|We got lost in the centre.
centro|el|trung tâm|centre|n|El hotel está en el centro.|Khách sạn ở trung tâm.|The hotel is in the centre.
preguntar||hỏi|to ask|v|Preguntamos el camino a un señor.|Chúng tôi hỏi đường một người.|We asked a man the way.
camino|el|con đường, lối đi|way, path|n|El camino era largo.|Đường dài.|The way was long.
aventura|la|cuộc phiêu lưu|adventure|n|Fue una gran aventura.|Đó là chuyến phiêu lưu lớn.|It was a great adventure.
experiencia|la|trải nghiệm|experience|n|Una experiencia inolvidable.|Một trải nghiệm khó quên.|An unforgettable experience.
inolvidable||khó quên|unforgettable|a|Fue un viaje inolvidable.|Chuyến đi khó quên.|It was an unforgettable trip.
durar mucho||kéo dài lâu|to last a long time|p|El viaje duró mucho.|Chuyến đi kéo dài lâu.|The journey took a long time.
estancia|la|kỳ lưu trú|stay|n|La estancia fue corta.|Thời gian ở lại ngắn.|The stay was short.
equipaje de mano||hành lý xách tay|hand luggage|p|Solo llevo equipaje de mano.|Tôi chỉ có hành lý xách tay.|I only have hand luggage.
seguro de viaje||bảo hiểm du lịch|travel insurance|p|Compré un seguro de viaje.|Tôi mua bảo hiểm du lịch.|I bought travel insurance.
moneda|la|tiền tệ, đồng xu|currency, coin|n|La moneda de España es el euro.|Tiền TBN là euro.|Spain's currency is the euro.
cambiar||đổi|to change, to exchange|v|Cambié dinero en el aeropuerto.|Tôi đổi tiền ở sân bay.|I changed money at the airport.
""", [
    g('irregulares-fuerte', 'Indefinido bất quy tắc: gốc mạnh', 'Irregular preterite stems',
      'estar → estuve · tener → tuve · hacer → hice · poder → pude · venir → vine · querer → quise + -e, -iste, -o, -imos, -isteis, -ieron',
      'Nhóm này đổi gốc và dùng đuôi riêng KHÔNG dấu: tuve, tuvo, hicieron. hacer ngôi él viết "hizo".',
      'New stem plus unaccented endings.',
      [('Estuvimos en Perú una semana.', 'Chúng tôi ở Peru một tuần.', 'We were in Peru for a week.'),
       ('Hice muchas fotos.', 'Tôi chụp nhiều ảnh.', 'I took lots of photos.')],
      [('c', 'Ayer no ', 'pude', ' dormir.', ['pude', 'podí', 'puedo'], 'Hôm qua tôi không ngủ được.', 'I could not sleep.'),
       ('c', 'Ellos ', 'tuvieron', ' un problema.', ['tuvieron', 'teneron', 'tienen'], 'Họ gặp vấn đề.', 'They had a problem.'),
       ('o', 'Mi hermano vino conmigo.', 'Anh tôi đi cùng.', 'My brother came with me.')]),
    g('ser-ir', 'Ser và ir ở quá khứ giống nhau', 'Ser and ir share the preterite',
      'fui · fuiste · fue · fuimos · fuisteis · fueron',
      'Cùng một bộ cho "là/được" và "đi". Hiểu nhờ ngữ cảnh: Fui a Cusco (tôi đi Cusco) / El viaje fue genial (chuyến đi tuyệt).',
      'Context tells them apart.',
      [('Fuimos a la costa. El viaje fue genial.', 'Chúng tôi đi biển. Chuyến đi tuyệt.', 'We went to the coast. The trip was great.')],
      [('c', 'La excursión ', 'fue', ' muy divertida.', ['fue', 'fui', 'iba'], 'Chuyến dã ngoại rất vui.', 'The trip was great fun.'),
       ('o', 'Nosotros fuimos en tren.', 'Chúng tôi đi tàu.', 'We went by train.')]),
    g('cambio-vocal', 'Đổi nguyên âm ở ngôi thứ ba (-ir)', 'Third-person vowel changes',
      'pedir → pidió, pidieron · dormir → durmió, durmieron · divertirse → se divirtió',
      'Động từ -ir đổi gốc ở hiện tại thì ở indefinido chỉ đổi ở él và ellos: e→i, o→u. -ar và -er không đổi.',
      'Only él and ellos change.',
      [('Mi hijo durmió todo el viaje.', 'Con tôi ngủ suốt chuyến đi.', 'My son slept the whole way.'),
       ('Pidieron la cuenta.', 'Họ gọi tính tiền.', 'They asked for the bill.')],
      [('c', 'Ana ', 'pidió', ' un café.', ['pidió', 'pedió', 'pedí'], 'Ana gọi cà phê.', 'Ana ordered a coffee.'),
       ('o', 'Los niños se divirtieron mucho.', 'Bọn trẻ chơi rất vui.', 'The children had great fun.')]),
], [
    r('cusco', 'Hội thoại: Chuyến đi Peru', 'Dialogue: A trip to Peru', [
        ('Lan', '¿Adónde fuiste de vacaciones?', 'Bạn đi nghỉ ở đâu?', 'Where did you go on holiday?'),
        ('Pablo', 'Fui a Perú con mi familia.', 'Tôi đi Peru với gia đình.', 'I went to Peru with my family.'),
        ('Lan', '¿Qué hicisteis allí?', 'Ở đó mọi người làm gì?', 'What did you do there?'),
        ('Pablo', 'Visitamos Cusco y probamos la comida local. Un día nos perdimos.', 'Chúng tôi thăm Cusco, ăn món địa phương. Có hôm bị lạc.', 'We visited Cusco and tried the food. One day we got lost.'),
        ('Lan', '¡Qué aventura!', 'Phiêu lưu thật!', 'What an adventure!'),
    ], [('Pablo đi đâu?', 'Where did Pablo go?', [('Peru', 'Peru'), ('Tây Ban Nha', 'Spain')], 0),
        ('Chuyện gì xảy ra một hôm?', 'What happened one day?', [('Bị lạc', 'They got lost'), ('Mất hành lý', 'Lost luggage')], 0)]),
])
