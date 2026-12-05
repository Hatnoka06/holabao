import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-19.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('安检', 'an kiểm', 'kiểm tra an ninh', 'security check', 'noun', '登机以前要过安检。', 'Dēngjī yǐqián yào guò ānjiǎn.', 'Trước khi lên máy bay phải qua an ninh.', 'You go through security before boarding.'),
    w('安排', 'an bài', 'sắp xếp', 'to arrange', 'verb', '周末你有什么安排？', 'Zhōumò nǐ yǒu shénme ānpái?', 'Cuối tuần bạn sắp xếp gì?', 'What are your weekend plans?'),
    w('棒', 'bổng (giỏi)', 'giỏi, tuyệt', 'great', 'adjective', '你做得很棒！', 'Nǐ zuò de hěn bàng!', 'Bạn làm tuyệt lắm!', 'You did great!', py='bàng'),
    w('保证', 'bảo chứng', 'bảo đảm', 'to guarantee', 'verb', '我保证按时到。', 'Wǒ bǎozhèng ànshí dào.', 'Mình đảm bảo đến đúng giờ.', 'I promise to be on time.'),
    w('本来', 'bản lai', 'vốn dĩ', 'originally', 'adverb', '我本来想去，可是没有时间。', 'Wǒ běnlái xiǎng qù, kěshì méiyǒu shíjiān.', 'Tôi vốn định đi nhưng không rảnh.', 'I meant to go but had no time.'),
    w('笨', 'bổn', 'ngốc, vụng', 'stupid; clumsy', 'adjective', '我太笨了，又做错了。', 'Wǒ tài bèn le, yòu zuò cuò le.', 'Tôi vụng quá, lại làm sai.', "How stupid of me, I've got it wrong again.", py='bèn'),
    w('便于', 'tiện ư', 'tiện cho việc', 'easy to', 'verb', '请写大一点儿，便于大家看。', 'Qǐng xiě dà yìdiǎnr, biànyú dàjiā kàn.', 'Viết to chút cho mọi người dễ xem.', 'Write larger so everyone can read it.'),
    w('标准', 'tiêu chuẩn', 'tiêu chuẩn; chuẩn', 'standard', 'adjective', '他的普通话很标准。', 'Tā de pǔtōnghuà hěn biāozhǔn.', 'Anh ấy nói tiếng phổ thông rất chuẩn.', 'His Mandarin is very standard.'),
    w('步', 'bộ', 'bước', 'step', 'noun', '请往前走一步。', 'Qǐng wǎng qián zǒu yí bù.', 'Bước lên một bước.', 'Take one step forward.', py='bù'),
    w('厂', 'xưởng', 'nhà máy', 'factory', 'noun', '他在一家汽车厂工作。', 'Tā zài yì jiā qìchēchǎng gōngzuò.', 'Anh ấy làm ở nhà máy ô tô.', 'He works at a car plant.', py='chǎng'),
    w('成为', 'thành vi', 'trở thành', 'to become', 'verb', '她想成为一名医生。', 'Tā xiǎng chéngwéi yì míng yīshēng.', 'Cô ấy muốn trở thành bác sĩ.', 'She wants to become a doctor.'),
    w('迟', 'trì', 'muộn, chậm', 'late', 'adjective', '对不起，我来迟了。', 'Duìbuqǐ, wǒ lái chí le.', 'Xin lỗi, tôi đến muộn.', "Sorry I'm late.", py='chí'),
    w('出现', 'xuất hiện', 'xuất hiện', 'to appear', 'verb', '他忽然出现在门口。', 'Tā hūrán chūxiàn zài ménkǒu.', 'Anh ấy bỗng xuất hiện ở cửa.', 'He suddenly appeared at the door.'),
    w('大大', 'đại đại', 'rất nhiều (mức độ)', 'greatly', 'adverb', '价格大大降低了。', 'Jiàgé dàdà jiàngdī le.', 'Giá giảm mạnh.', 'Prices have dropped sharply.'),
    w('大厅', 'đại sảnh', 'đại sảnh', 'hall; lobby', 'noun', '我在大厅等你。', 'Wǒ zài dàtīng děng nǐ.', 'Mình đợi bạn ở sảnh.', "I'll wait for you in the lobby."),
    w('底', 'để', 'đáy; cuối (tháng, năm)', 'bottom; end', 'noun', '我们月底考试。', 'Wǒmen yuèdǐ kǎoshì.', 'Cuối tháng chúng tôi thi.', 'Our exam is at the end of the month.', py='dǐ'),
    w('底下', 'để hạ', 'bên dưới', 'underneath', 'noun', '猫在桌子底下。', 'Māo zài zhuōzi dǐxia.', 'Mèo ở dưới bàn.', 'The cat is under the table.', py='dǐxia'),
    w('动作', 'động tác', 'động tác', 'movement', 'noun', '他的动作很快。', 'Tā de dòngzuò hěn kuài.', 'Động tác anh ấy nhanh.', 'He moves quickly.'),
    w('多么', 'đa ma', 'biết bao', 'how (exclamation)', 'adverb', '多么美的风景啊！', 'Duōme měi de fēngjǐng a!', 'Phong cảnh đẹp biết bao!', 'What a beautiful view!', py='duōme'),
    w('法', 'pháp', 'cách; luật', 'method; law', 'noun', '这个字有两种写法。', 'Zhège zì yǒu liǎng zhǒng xiěfǎ.', 'Chữ này có hai cách viết.', 'This character can be written two ways.', py='fǎ'),
    w('费', 'phí', 'phí; tốn', 'fee; to cost (effort)', 'noun', '这个月的电话费很高。', 'Zhège yuè de diànhuàfèi hěn gāo.', 'Phí điện thoại tháng này cao.', "This month's phone bill is high.", py='fèi'),
    w('幅', 'bức', 'bức (tranh)', 'measure for pictures', 'measure', '墙上有一幅地图。', 'Qiáng shàng yǒu yì fú dìtú.', 'Trên tường có tấm bản đồ.', 'There is a map on the wall.', py='fú'),
    w('赶', 'cản', 'đuổi, vội cho kịp', 'to rush for', 'verb', '我得赶最后一班车。', 'Wǒ děi gǎn zuìhòu yì bān chē.', 'Tôi phải bắt kịp chuyến xe cuối.', "I've got to catch the last bus.", py='gǎn'),
    w('感', 'cảm', 'cảm giác', 'sense; feeling', 'noun', '他很有责任感。', 'Tā hěn yǒu zérèngǎn.', 'Anh ấy rất có trách nhiệm.', 'He has a strong sense of responsibility.', py='gǎn'),
    w('干活儿', 'cán hoạt nhi', 'làm việc (tay chân)', 'to work', 'verb', '爸爸在院子里干活儿。', 'Bàba zài yuànzi lǐ gànhuór.', 'Bố làm việc ngoài sân.', 'Dad is working in the yard.', py='gànhuór'),
    w('更加', 'cánh gia', 'càng, hơn nữa', 'even more', 'adverb', '春天这里更加漂亮。', 'Chūntiān zhèlǐ gèngjiā piàoliang.', 'Mùa xuân ở đây càng đẹp.', 'It is even prettier here in spring.'),
    w('功夫', 'công phu', 'công sức; võ thuật', 'effort; kung fu', 'noun', '他在汉字上下了很多功夫。', 'Tā zài Hànzì shàng xià le hěn duō gōngfu.', 'Anh ấy bỏ nhiều công vào chữ Hán.', 'He has put a lot of work into characters.', py='gōngfu'),
    w('功课', 'công khóa', 'bài vở', 'schoolwork', 'noun', '你的功课做完了吗？', 'Nǐ de gōngkè zuò wán le ma?', 'Bài vở làm xong chưa?', 'Have you finished your schoolwork?'),
    w('共', 'cộng', 'tổng cộng', 'altogether', 'adverb', '这套书共有五本。', 'Zhè tào shū gòng yǒu wǔ běn.', 'Bộ sách này tổng cộng năm quyển.', 'This set has five books in all.', py='gòng'),
    w('套', 'sáo (bộ)', 'bộ', 'set', 'measure', '我买了一套家具。', 'Wǒ mǎi le yí tào jiājù.', 'Tôi mua một bộ đồ nội thất.', 'I bought a suite of furniture.', py='tào'),
    w('估计', 'cổ kế', 'ước tính, đoán', 'to estimate', 'verb', '我估计他不会来了。', 'Wǒ gūjì tā bú huì lái le.', 'Mình đoán anh ấy không đến.', "I reckon he won't come."),
    w('故意', 'cố ý', 'cố ý', 'deliberately', 'adverb', '对不起，我不是故意的。', 'Duìbuqǐ, wǒ bú shì gùyì de.', 'Xin lỗi, mình không cố ý.', "Sorry, I didn't mean to."),
    w('关键', 'quan kiện', 'mấu chốt', 'key', 'noun', '学好语言的关键是多练习。', 'Xué hǎo yǔyán de guānjiàn shì duō liànxí.', 'Mấu chốt học ngoại ngữ là luyện nhiều.', 'Practice is the key to a language.'),
    w('光', 'quang', 'ánh sáng; chỉ', 'light; only', 'adverb', '别光看书，也要运动。', 'Bié guāng kàn shū, yě yào yùndòng.', 'Đừng chỉ đọc sách, cũng phải vận động.', "Don't just read; exercise too.", py='guāng'),
    w('过程', 'quá trình', 'quá trình', 'process', 'noun', '学习是一个很长的过程。', 'Xuéxí shì yí gè hěn cháng de guòchéng.', 'Học là quá trình dài.', 'Learning is a long process.'),
    w('咳', 'khái', 'ho', 'to cough', 'verb', '他咳了一晚上。', 'Tā ké le yì wǎnshang.', 'Anh ấy ho cả đêm.', 'He coughed all night.', py='ké'),
    w('好好', 'hảo hảo', 'cho tốt, cẩn thận', 'properly', 'adverb', '你要好好休息。', 'Nǐ yào hǎohǎo xiūxi.', 'Bạn nghỉ cho tốt nhé.', 'Get a proper rest.'),
    w('厚', 'hậu', 'dày', 'thick', 'adjective', '这本书很厚。', 'Zhè běn shū hěn hòu.', 'Quyển này dày.', 'This book is thick.', py='hòu'),
    w('怀疑', 'hoài nghi', 'nghi ngờ', 'to doubt', 'verb', '我怀疑他说的不是真的。', 'Wǒ huáiyí tā shuō de bú shì zhēn de.', 'Tôi nghi anh ấy nói không thật.', "I doubt he's telling the truth."),
    w('获取', 'hoạch thủ', 'thu được', 'to obtain', 'verb', '网络让我们很快获取信息。', 'Wǎngluò ràng wǒmen hěn kuài huòqǔ xìnxī.', 'Mạng giúp ta lấy thông tin nhanh.', 'The web lets us get information fast.'),
    w('网络', 'võng lạc', 'mạng', 'network', 'noun', '这里没有网络。', 'Zhèlǐ méiyǒu wǎngluò.', 'Ở đây không có mạng.', 'There is no network here.'),
    w('仅', 'cận', 'chỉ', 'only', 'adverb', '他仅用了一个小时。', 'Tā jǐn yòng le yí gè xiǎoshí.', 'Anh ấy chỉ mất một tiếng.', 'It took him only an hour.', py='jǐn'),
    w('仅仅', 'cận cận', 'chỉ, vỏn vẹn', 'merely', 'adverb', '这仅仅是开始。', 'Zhè jǐnjǐn shì kāishǐ.', 'Đây mới chỉ là bắt đầu.', 'This is only the beginning.'),
    w('紧张', 'khẩn trương', 'căng thẳng, hồi hộp', 'nervous', 'adjective', '考试前我很紧张。', 'Kǎoshì qián wǒ hěn jǐnzhāng.', 'Trước thi tôi hồi hộp.', "I'm nervous before exams.", bridge=('紧张 là căng thẳng, không phải "khẩn trương" (nhanh lên).', 'Nervous, not "hurry up".')),
    w('克', 'khắc', 'gam', 'gram', 'measure', '请给我一百克。', 'Qǐng gěi wǒ yìbǎi kè.', 'Cho tôi một trăm gam.', 'A hundred grams, please.', py='kè'),
    w('空', 'không', 'trống, rỗng', 'empty', 'adjective', '这个盒子是空的。', 'Zhège hézi shì kōng de.', 'Cái hộp này rỗng.', 'This box is empty.', py='kōng'),
    w('快速', 'khoái tốc', 'nhanh chóng', 'rapid', 'adjective', '经济快速发展。', 'Jīngjì kuàisù fāzhǎn.', 'Kinh tế phát triển nhanh.', 'The economy is developing rapidly.'),
    w('老是', 'lão thị', 'cứ, luôn (khẩu ngữ)', 'always', 'adverb', '你怎么老是迟到？', 'Nǐ zěnme lǎoshi chídào?', 'Sao bạn cứ đến muộn thế?', 'Why are you always late?', py='lǎoshi'),
    w('理发', 'lý phát', 'cắt tóc', 'to get a haircut', 'verb', '我下午去理发。', 'Wǒ xiàwǔ qù lǐfà.', 'Chiều tôi đi cắt tóc.', "I'm having a haircut this afternoon."),
]

zh_grammar = [
    G('zh.hsk4.g.benlai', 'Vốn định … nhưng …: 本来', 'Originally: 本来',
      '本来 + dự định，可是/后来 + thay đổi',
      'Nói tình trạng hay ý định ban đầu rồi sự thay đổi.',
      'What was meant, then what happened.',
      [S('我本来不喜欢喝茶，现在每天都喝。', 'Wǒ běnlái bù xǐhuan hē chá, xiànzài měi tiān dōu hē.', 'Tôi vốn không thích trà, giờ ngày nào cũng uống.', "I didn't use to like tea; now I drink it daily.")],
      [('c', '我', '本来', '想去看电影，可是太忙了。', ['本来', '原来是', '从来'], 'Tôi vốn định xem phim nhưng bận quá.', 'I meant to see a film but was too busy.'),
       ('o', '他本来是老师后来当了记者。', 'Anh ấy vốn là giáo viên, sau làm phóng viên.', 'He was a teacher and later became a journalist.')]),
    G('zh.hsk4.g.duome', 'Câu cảm thán: 多么 … 啊', 'Exclamations: 多么',
      '多么 + tính từ + (啊)！',
      'Cảm thán mạnh, văn vẻ hơn 太…了.',
      'How …!',
      [S('能和家人在一起，多么幸福啊！', 'Néng hé jiārén zài yìqǐ, duōme xìngfú a!', 'Được ở bên gia đình hạnh phúc biết bao!', 'How lucky to be with your family!')],
      [('c', '这个孩子', '多么', '可爱啊！', ['多么', '这么多', '什么'], 'Đứa bé đáng yêu biết bao!', 'What a sweet child!'),
       ('o', '多么好的天气啊！', 'Trời đẹp biết bao!', 'What lovely weather!')]),
    G('zh.hsk4.g.guanjian', 'Nêu mấu chốt: … 的关键是 …', 'The key is …',
      '(Việc) + 的关键是 + điều quan trọng nhất',
      'Khung hay dùng trong bài viết để nêu ý chính.',
      'Useful frame in writing.',
      [S('健康的关键是好好休息。', 'Jiànkāng de guānjiàn shì hǎohǎo xiūxi.', 'Mấu chốt của sức khỏe là nghỉ ngơi tốt.', 'The key to health is proper rest.')],
      [('c', '成功的', '关键', '是不放弃。', ['关键', '结果', '过程'], 'Mấu chốt thành công là không bỏ cuộc.', 'The key to success is not giving up.'),
       ('o', '问题的关键是时间不够。', 'Mấu chốt là thiếu thời gian.', 'The crux is that there is not enough time.')]),
]

zh_readings = [
    R('zh.hsk4.r.kaoshiqian', 'Hội thoại: Trước kỳ thi', 'Dialogue: Before the exam', [
        ('Lan', '明天就考试了，我好紧张。', 'Míngtiān jiù kǎoshì le, wǒ hǎo jǐnzhāng.', 'Mai thi rồi, mình hồi hộp quá.', "The exam's tomorrow and I'm so nervous."),
        ('Minh', '你准备了那么久，估计不会有问题。', 'Nǐ zhǔnbèi le nàme jiǔ, gūjì bú huì yǒu wèntí.', 'Bạn chuẩn bị lâu thế, chắc không sao.', "You've prepared for ages; I reckon you'll be fine."),
        ('Lan', '可是我的普通话不太标准。', 'Kěshì wǒ de pǔtōnghuà bú tài biāozhǔn.', 'Nhưng mình nói chưa chuẩn lắm.', "But my Mandarin isn't very good."),
        ('Minh', '关键是别紧张，今天晚上好好休息。', 'Guānjiàn shì bié jǐnzhāng, jīntiān wǎnshang hǎohǎo xiūxi.', 'Quan trọng là đừng căng, tối nay nghỉ cho tốt.', "The key is to stay calm and rest well tonight."),
    ], [('Lan lo điều gì?', 'What worries Lan?', [('Nói chưa chuẩn', 'Her Mandarin'), ('Không có vé', 'No ticket')], 0),
        ('Minh khuyên gì?', 'What is the advice?', [('Nghỉ ngơi, đừng căng thẳng', 'Rest and stay calm'), ('Thức khuya học', 'Study late')], 0)]),
]

write(19, 'Diễn đạt thường dùng (1)', 'Useful words (1)', zh_words, zh_grammar, zh_readings)
