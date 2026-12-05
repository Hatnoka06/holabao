import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-14.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('数', 'số (đếm)', 'đếm', 'to count', 'verb', '请数一数有几个人。', 'Qǐng shǔ yi shǔ yǒu jǐ gè rén.', 'Đếm xem có mấy người.', 'Count how many people there are.', py='shǔ'),
    w('数字', 'số tự', 'con số', 'number; figure', 'noun', '你喜欢哪个数字？', 'Nǐ xǐhuan nǎge shùzì?', 'Bạn thích số nào?', 'Which number do you like?'),
    w('数量', 'số lượng', 'số lượng', 'quantity', 'noun', '汽车的数量增加了。', 'Qìchē de shùliàng zēngjiā le.', 'Số lượng ô tô tăng.', 'The number of cars has risen.'),
    w('大量', 'đại lượng', 'số lượng lớn', 'large amount', 'adjective', '他看了大量的书。', 'Tā kàn le dàliàng de shū.', 'Anh ấy đọc rất nhiều sách.', 'He has read a great many books.'),
    w('少量', 'thiểu lượng', 'một ít', 'small amount', 'adjective', '菜里放少量的盐就可以了。', 'Cài lǐ fàng shǎoliàng de yán jiù kěyǐ le.', 'Cho chút muối là được.', 'A little salt is enough.'),
    w('多数', 'đa số', 'đa số', 'majority', 'noun', '多数同学都同意。', 'Duōshù tóngxué dōu tóngyì.', 'Đa số bạn học đồng ý.', 'Most classmates agree.'),
    w('少数', 'thiểu số', 'thiểu số', 'minority', 'noun', '只有少数人不喜欢。', 'Zhǐyǒu shǎoshù rén bù xǐhuan.', 'Chỉ một số ít không thích.', 'Only a few dislike it.'),
    w('多样', 'đa dạng', 'đa dạng', 'varied', 'adjective', '这里的美食很多样。', 'Zhèlǐ de měishí hěn duōyàng.', 'Món ăn ở đây rất đa dạng.', 'The food here is varied.'),
    w('各', 'các', 'mỗi, các', 'each; every', 'other', '各人有各人的想法。', 'Gè rén yǒu gè rén de xiǎngfǎ.', 'Mỗi người một ý.', 'Everyone has their own ideas.', py='gè'),
    w('各个', 'các cá', 'từng', 'each one', 'other', '各个部门都很忙。', 'Gègè bùmén dōu hěn máng.', 'Phòng ban nào cũng bận.', 'Every department is busy.'),
    w('各种', 'các chủng', 'các loại', 'all kinds of', 'other', '超市里有各种水果。', 'Chāoshì lǐ yǒu gè zhǒng shuǐguǒ.', 'Siêu thị có đủ loại hoa quả.', 'The supermarket has all kinds of fruit.'),
    w('各地', 'các địa', 'khắp nơi', 'various places', 'noun', '全国各地的人都来了。', 'Quánguó gè dì de rén dōu lái le.', 'Người khắp cả nước đều đến.', 'People came from all over the country.'),
    w('全', 'toàn', 'cả, toàn', 'whole', 'adjective', '他们全家都喜欢旅游。', 'Tāmen quán jiā dōu xǐhuan lǚyóu.', 'Cả nhà họ thích du lịch.', 'The whole family loves travel.', py='quán'),
    w('全部', 'toàn bộ', 'toàn bộ', 'all', 'noun', '作业我全部做完了。', 'Zuòyè wǒ quánbù zuò wán le.', 'Bài tập tôi làm xong hết.', "I've done all the homework."),
    w('全都', 'toàn đô', 'tất cả đều', 'all (without exception)', 'adverb', '客人全都走了。', 'Kèrén quándōu zǒu le.', 'Khách về hết rồi.', 'The guests have all gone.'),
    w('全身', 'toàn thân', 'cả người', 'whole body', 'noun', '我全身都很痛。', 'Wǒ quánshēn dōu hěn tòng.', 'Tôi đau khắp người.', 'I ache all over.'),
    w('许多', 'hứa đa', 'rất nhiều', 'many', 'adjective', '公园里有许多人。', 'Gōngyuán lǐ yǒu xǔduō rén.', 'Công viên có rất nhiều người.', 'There are many people in the park.'),
    w('所有', 'sở hữu', 'mọi, tất cả', 'all', 'adjective', '所有的问题都解决了。', 'Suǒyǒu de wèntí dōu jiějué le.', 'Mọi vấn đề đã giải quyết.', 'Every problem has been solved.'),
    w('任何', 'nhiệm hà', 'bất kỳ', 'any', 'other', '任何人都可以参加。', 'Rènhé rén dōu kěyǐ cānjiā.', 'Ai cũng được tham gia.', 'Anyone may join.'),
    w('整', 'chỉnh', 'cả, tròn', 'whole; exactly', 'adjective', '现在八点整。', 'Xiànzài bā diǎn zhěng.', 'Bây giờ đúng tám giờ.', "It's eight o'clock sharp.", py='zhěng'),
    w('整个', 'chỉnh cá', 'toàn bộ, cả', 'entire', 'adjective', '整个上午我都在开会。', 'Zhěnggè shàngwǔ wǒ dōu zài kāihuì.', 'Cả buổi sáng tôi họp.', 'I was in meetings all morning.'),
    w('部分', 'bộ phận', 'phần, bộ phận', 'part', 'noun', '大部分学生住在学校。', 'Dà bùfen xuésheng zhù zài xuéxiào.', 'Phần lớn học sinh ở trường.', 'Most students live at school.', py='bùfen'),
    w('分为', 'phân vi', 'chia thành', 'to divide into', 'verb', '这本书分为三个部分。', 'Zhè běn shū fēnwéi sān gè bùfen.', 'Sách chia làm ba phần.', 'The book is divided into three parts.', py='fēnwéi'),
    w('千克', 'thiên khắc', 'ki-lô-gam', 'kilogram', 'measure', '这个西瓜有五千克。', 'Zhège xīguā yǒu wǔ qiānkè.', 'Quả dưa này năm cân.', 'This melon weighs five kilos.'),
    w('大约', 'đại ước', 'khoảng', 'approximately', 'adverb', '从这儿到学校大约十分钟。', 'Cóng zhèr dào xuéxiào dàyuē shí fēnzhōng.', 'Từ đây đến trường khoảng mười phút.', "It's about ten minutes to school."),
    w('约', 'ước', 'khoảng; hẹn', 'about; to arrange to meet', 'adverb', '我们约好星期天见。', 'Wǒmen yuē hǎo xīngqītiān jiàn.', 'Chúng tôi hẹn Chủ nhật gặp.', "We've arranged to meet on Sunday.", py='yuē'),
    w('秒', 'miểu', 'giây', 'second', 'measure', '请等十秒。', 'Qǐng děng shí miǎo.', 'Đợi mười giây.', 'Wait ten seconds.'),
    w('日期', 'nhật kỳ', 'ngày tháng', 'date', 'noun', '考试的日期改了。', 'Kǎoshì de rìqī gǎi le.', 'Ngày thi đổi rồi.', 'The exam date has changed.'),
    w('改', 'cải', 'sửa, đổi', 'to change; correct', 'verb', '请把这个字改过来。', 'Qǐng bǎ zhège zì gǎi guòlai.', 'Sửa chữ này lại.', 'Please correct this character.', py='gǎi'),
    w('日子', 'nhật tử', 'ngày tháng, cuộc sống', 'day; life', 'noun', '今天是个好日子。', 'Jīntiān shì gè hǎo rìzi.', 'Hôm nay ngày đẹp.', "Today's a lucky day.", py='rìzi'),
    w('日常', 'nhật thường', 'hằng ngày', 'everyday', 'adjective', '散步是我的日常习惯。', 'Sànbù shì wǒ de rìcháng xíguàn.', 'Đi dạo là thói quen hằng ngày của tôi.', 'Walking is part of my daily routine.'),
    w('日记', 'nhật ký', 'nhật ký', 'diary', 'noun', '她每天写日记。', 'Tā měi tiān xiě rìjì.', 'Ngày nào cô ấy cũng viết nhật ký.', 'She writes a diary daily.'),
    w('月份', 'nguyệt phần', 'tháng', 'month', 'noun', '你是几月份出生的？', 'Nǐ shì jǐ yuèfèn chūshēng de?', 'Bạn sinh tháng mấy?', 'Which month were you born in?'),
    w('世纪', 'thế kỷ', 'thế kỷ', 'century', 'noun', '现在是二十一世纪。', 'Xiànzài shì èrshíyī shìjì.', 'Bây giờ là thế kỷ 21.', "It's the 21st century."),
    w('夜', 'dạ', 'đêm', 'night', 'noun', '昨天夜里下雨了。', 'Zuótiān yèlǐ xià yǔ le.', 'Đêm qua mưa.', 'It rained in the night.', py='yè'),
    w('夜晚', 'dạ vãn', 'ban đêm', 'night-time', 'noun', '这里的夜晚很安静。', 'Zhèlǐ de yèwǎn hěn ānjìng.', 'Đêm ở đây yên tĩnh.', 'Nights here are quiet.'),
    w('早晨', 'tảo thần', 'sáng sớm', 'early morning', 'noun', '早晨的空气很好。', 'Zǎochén de kōngqì hěn hǎo.', 'Không khí sáng sớm trong lành.', 'The early-morning air is fresh.'),
    w('晚安', 'vãn an', 'chúc ngủ ngon', 'good night', 'phrase', '晚安，明天见。', 'Wǎn’ān, míngtiān jiàn.', 'Chúc ngủ ngon, mai gặp.', 'Good night, see you tomorrow.', py="wǎn'ān"),
    w('暂时', 'tạm thời', 'tạm thời', 'temporarily', 'adverb', '我暂时住在朋友家。', 'Wǒ zànshí zhù zài péngyou jiā.', 'Tôi tạm ở nhà bạn.', "I'm staying with a friend for now."),
    w('目前', 'mục tiền', 'hiện nay', 'at present', 'noun', '目前还没有消息。', 'Mùqián hái méiyǒu xiāoxi.', 'Hiện chưa có tin.', 'There is no news yet.'),
    w('眼前', 'nhãn tiền', 'trước mắt', 'before your eyes', 'noun', '眼前的问题最重要。', 'Yǎnqián de wèntí zuì zhòngyào.', 'Vấn đề trước mắt quan trọng nhất.', 'The immediate problem matters most.'),
    w('前后', 'tiền hậu', 'trước sau; khoảng', 'around (time)', 'noun', '过年前后车票很难买。', 'Guònián qiánhòu chēpiào hěn nán mǎi.', 'Quanh dịp năm mới vé xe khó mua.', 'Tickets are hard to get around New Year.'),
    w('之前', 'chi tiền', 'trước khi', 'before', 'noun', '睡觉之前别看手机。', 'Shuìjiào zhīqián bié kàn shǒujī.', 'Trước khi ngủ đừng xem điện thoại.', 'No phone before bed.'),
    w('之后', 'chi hậu', 'sau khi', 'after', 'noun', '毕业之后你去哪儿？', 'Bìyè zhīhòu nǐ qù nǎr?', 'Tốt nghiệp xong bạn đi đâu?', 'Where will you go after graduating?'),
    w('之间', 'chi gian', 'giữa', 'between', 'noun', '朋友之间要互相理解。', 'Péngyou zhījiān yào hùxiāng lǐjiě.', 'Bạn bè với nhau cần hiểu nhau.', 'Friends need to understand each other.'),
    w('之中', 'chi trung', 'trong số', 'among', 'noun', '他是同学之中最高的。', 'Tā shì tóngxué zhīzhōng zuì gāo de.', 'Trong lớp cậu ấy cao nhất.', 'He is the tallest of the class.'),
    w('之', 'chi', 'của (văn viết)', 'of (literary)', 'other', '三分之一的人没有来。', 'Sān fēn zhī yī de rén méiyǒu lái.', 'Một phần ba số người không đến.', 'A third of the people did not come.', py='zhī'),
    w('以内', 'dĩ nội', 'trong vòng', 'within', 'noun', '请在三天以内回复。', 'Qǐng zài sān tiān yǐnèi huífù.', 'Xin trả lời trong ba ngày.', 'Please reply within three days.'),
    w('内', 'nội', 'trong', 'inside', 'noun', '学校内不能开车。', 'Xuéxiào nèi bù néng kāichē.', 'Trong trường cấm lái xe.', 'No driving on campus.', py='nèi'),
    w('东部', 'đông bộ', 'miền đông', 'eastern part', 'noun', '上海在中国东部。', 'Shànghǎi zài Zhōngguó dōngbù.', 'Thượng Hải ở miền đông Trung Quốc.', 'Shanghai is in eastern China.'),
    w('西部', 'tây bộ', 'miền tây', 'western part', 'noun', '西部的风景很美。', 'Xībù de fēngjǐng hěn měi.', 'Phong cảnh miền tây đẹp.', 'The west has lovely scenery.'),
    w('南部', 'nam bộ', 'miền nam', 'southern part', 'noun', '我住在城市南部。', 'Wǒ zhù zài chéngshì nánbù.', 'Tôi ở phía nam thành phố.', 'I live in the south of the city.'),
    w('北部', 'bắc bộ', 'miền bắc', 'northern part', 'noun', '河内在越南北部。', 'Hénèi zài Yuènán běibù.', 'Hà Nội ở miền bắc Việt Nam.', 'Hanoi is in northern Vietnam.'),
    w('对面', 'đối diện', 'đối diện', 'opposite', 'noun', '银行在超市对面。', 'Yínháng zài chāoshì duìmiàn.', 'Ngân hàng đối diện siêu thị.', 'The bank is opposite the supermarket.'),
]

zh_grammar = [
    G('zh.hsk4.g.fenshu', 'Phân số và phần trăm: … 分之 …', 'Fractions: 分之',
      'mẫu số + 分之 + tử số · 百分之 + số',
      'Đọc mẫu số trước: 三分之二 là hai phần ba; 百分之八十 là tám mươi phần trăm. Ngược thứ tự tiếng Việt.',
      'Denominator first.',
      [S('百分之八十的学生通过了考试。', 'Bǎi fēn zhī bāshí de xuésheng tōngguò le kǎoshì.', '80% học sinh thi đỗ.', 'Eighty per cent of students passed.')],
      [('c', '三分', '之', '一的人喜欢茶。', ['之', '的', '是'], 'Một phần ba thích trà.', 'A third like tea.'),
       ('o', '百分之五十的人同意。', '50% đồng ý.', 'Fifty per cent agree.')]),
    G('zh.hsk4.g.renhe', 'Bất kỳ: 任何 … 都', 'Any: 任何 … 都',
      '任何 + danh từ + 都 + (不) + động từ',
      '任何 đứng trước danh từ, vế sau có 都. Không thêm 的 sau 任何.',
      'Any … at all.',
      [S('我没有任何问题。', 'Wǒ méiyǒu rènhé wèntí.', 'Tôi không có câu hỏi nào.', 'I have no questions at all.')],
      [('c', '', '任何', '时候都可以给我打电话。', ['任何', '所以', '各种'], 'Lúc nào cũng gọi cho mình được.', 'Ring me any time.'),
       ('o', '任何人都会犯错。', 'Ai cũng có thể mắc lỗi.', 'Anyone can make a mistake.')]),
    G('zh.hsk4.g.zhijian', 'Văn viết: 之前, 之后, 之间, 之中', '之 phrases',
      'sự việc + 之前/之后 · A 和 B 之间 · … 之中',
      'Dạng trang trọng của 以前, 以后, giữa, trong. 之间 cần hai bên hoặc một nhóm.',
      'Formal position and time words.',
      [S('吃饭之前要洗手。', 'Chī fàn zhīqián yào xǐ shǒu.', 'Trước khi ăn phải rửa tay.', 'Wash your hands before eating.')],
      [('c', '两个城市', '之间', '有高速公路。', ['之间', '之后', '之前'], 'Giữa hai thành phố có cao tốc.', 'There is a motorway between the two cities.'),
       ('o', '下课之后我们去打球。', 'Tan học mình đi chơi bóng.', "Let's play ball after class.")]),
]
zh_grammar[2]['exercises'][0] = {'type': 'cloze', 'before': '两个城市', 'after': '的距离不远。', 'answer': '之间', 'options': ['之间', '之后', '之前'], 'vi': 'Khoảng cách giữa hai thành phố không xa.', 'en': "The two cities aren't far apart."}
zh_grammar[1]['exercises'][1] = {'type': 'order', 'text': '任何人都可能做错。', 'vi': 'Ai cũng có thể làm sai.', 'en': 'Anyone can get it wrong.'}

zh_readings = [
    R('zh.hsk4.r.xuexiao-shuzi', 'Bài đọc: Trường tôi qua con số', 'Reading: My school in numbers', [
        (None, '我们学校有大约三千个学生。', 'Wǒmen xuéxiào yǒu dàyuē sānqiān gè xuésheng.', 'Trường tôi có khoảng ba nghìn học sinh.', 'Our school has about three thousand students.'),
        (None, '其中百分之二十是留学生，他们来自世界各地。', 'Qízhōng bǎi fēn zhī èrshí shì liúxuéshēng, tāmen láizì shìjiè gè dì.', 'Trong đó 20% là du học sinh đến từ khắp thế giới.', 'Twenty per cent are from abroad, from all over the world.'),
        (None, '多数学生住在学校里，少数住在学校外面。', 'Duōshù xuésheng zhù zài xuéxiào lǐ, shǎoshù zhù zài xuéxiào wàimiàn.', 'Đa số ở trong trường, số ít ở ngoài.', 'Most live on campus, a few outside.'),
        (None, '学校的活动很多样，任何人都可以参加。', 'Xuéxiào de huódòng hěn duōyàng, rènhé rén dōu kěyǐ cānjiā.', 'Hoạt động rất đa dạng, ai cũng tham gia được.', 'There are all sorts of activities, open to anyone.'),
    ], [('Trường có khoảng bao nhiêu học sinh?', 'About how many students?', [('Ba nghìn', 'Three thousand'), ('Ba trăm', 'Three hundred')], 0),
        ('Bao nhiêu phần trăm là du học sinh?', 'What share are international?', [('20%', '20%'), ('80%', '80%')], 0)]),
]

write(14, 'Số lượng, thời gian, phương vị', 'Quantity, time and place', zh_words, zh_grammar, zh_readings)
