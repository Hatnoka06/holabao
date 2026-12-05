import lib
lib.LEVEL = 3
lib.EXCLUDE = 'hsk3/unit-12.json'
from lib import *

zh_words = [
    W('不行', 'bất hành', 'không được', "won't do; no", 'phrase', S('明天不行，后天可以吗？', 'Míngtiān bùxíng, hòutiān kěyǐ ma?', 'Mai không được, ngày kia được không?', "Tomorrow's no good. How about the day after?")),
    W('行', 'hành', 'được, ổn', 'okay; capable', 'adjective', S('行，就这么办吧。', 'Xíng, jiù zhème bàn ba.', 'Được, cứ làm thế đi.', "Okay, let's do that."), py='xíng'),
    W('不用', 'bất dụng', 'không cần', 'need not', 'adverb', S('明天不用上班。', 'Míngtiān búyòng shàngbān.', 'Mai không cần đi làm.', "I don't have to work tomorrow."), py='búyòng'),
    W('最好', 'tối hảo', 'tốt nhất là', 'had better', 'adverb', S('你最好早一点儿出发。', 'Nǐ zuìhǎo zǎo yìdiǎnr chūfā.', 'Bạn nên xuất phát sớm một chút.', "You'd better leave a bit earlier.")),
    W('怎样', 'chẩm dạng', 'thế nào', 'how', 'other', S('怎样才能学好中文？', 'Zěnyàng cái néng xué hǎo Zhōngwén?', 'Làm thế nào mới học giỏi tiếng Trung?', 'How can I learn Chinese well?')),
    W('挺', 'đĩnh', 'khá, rất (khẩu ngữ)', 'quite', 'adverb', S('这个电影挺好看的。', 'Zhège diànyǐng tǐng hǎokàn de.', 'Phim này khá hay đấy.', 'This film is pretty good.'), bridge=('挺 … 的 là cách nói thân mật của 很.', 'Colloquial "quite": 挺…的.')),
    W('可', 'khả', 'thật là (nhấn mạnh); nhưng', 'really (emphatic); but', 'adverb', S('今天可冷了！', 'Jīntiān kě lěng le!', 'Hôm nay lạnh thật đấy!', "It's really cold today!")),
    W('到处', 'đáo xứ', 'khắp nơi', 'everywhere', 'adverb', S('公园里到处都是花。', 'Gōngyuán lǐ dàochù dōu shì huā.', 'Trong công viên đâu đâu cũng là hoa.', 'There are flowers everywhere in the park.')),
    W('一边', 'nhất biên', 'vừa … vừa …', 'while (doing)', 'adverb', S('他一边吃饭，一边看手机。', 'Tā yìbiān chī fàn, yìbiān kàn shǒujī.', 'Anh ấy vừa ăn cơm vừa xem điện thoại.', 'He looks at his phone while eating.'), py='yìbiān'),
    W('中间', 'trung gian', 'ở giữa', 'middle', 'noun', S('银行在商店和饭馆中间。', 'Yínháng zài shāngdiàn hé fànguǎn zhōngjiān.', 'Ngân hàng ở giữa cửa hàng và quán ăn.', 'The bank is between the shop and the restaurant.')),
    W('中', 'trung', 'trong, giữa', 'in, among', 'noun', S('在我的朋友中，他中文最好。', 'Zài wǒ de péngyou zhōng, tā Zhōngwén zuì hǎo.', 'Trong số bạn bè tôi, anh ấy giỏi tiếng Trung nhất.', 'Among my friends, his Chinese is best.'), py='zhōng'),
    W('面前', 'diện tiền', 'trước mặt', 'in front of', 'noun', S('他站在我面前。', 'Tā zhàn zài wǒ miànqián.', 'Anh ấy đứng trước mặt tôi.', 'He stood in front of me.')),
    W('向', 'hướng', 'về phía; hướng tới', 'towards', 'other', S('一直向前走。', 'Yìzhí xiàng qián zǒu.', 'Cứ đi thẳng về phía trước.', 'Go straight ahead.'), py='xiàng'),
    W('为', 'vị', 'vì, cho', 'for', 'other', S('妈妈为我做了一个蛋糕。', 'Māma wèi wǒ zuò le yí gè dàngāo.', 'Mẹ làm cho tôi một cái bánh.', 'Mum made a cake for me.'), py='wèi'),
    W('分开', 'phân khai', 'tách ra, chia ra', 'to separate', 'verb', S('请把这两个箱子分开放。', 'Qǐng bǎ zhè liǎng gè xiāngzi fēnkāi fàng.', 'Hãy để riêng hai cái thùng này ra.', 'Please put these two boxes apart.')),
    W('干', 'cán', 'làm', 'to do', 'verb', S('你在干什么？', 'Nǐ zài gàn shénme?', 'Bạn đang làm gì đấy?', 'What are you doing?'), py='gàn', bridge=('干 (gàn) = 做, dùng trong khẩu ngữ.', 'Colloquial for 做.')),
    W('关', 'quan', 'đóng, tắt', 'to close; to turn off', 'verb', S('出门的时候请关灯。', 'Chūmén de shíhou qǐng guān dēng.', 'Khi ra ngoài nhớ tắt đèn.', 'Please turn off the lights when you leave.'), py='guān'),
    W('起', 'khởi', 'dậy, lên', 'to rise', 'verb', S('我每天六点起。', 'Wǒ měi tiān liù diǎn qǐ.', 'Ngày nào tôi cũng dậy lúc sáu giờ.', 'I get up at six every day.')),
    W('记', 'ký', 'ghi, nhớ', 'to note; to remember', 'verb', S('请把我的电话号码记下来。', 'Qǐng bǎ wǒ de diànhuà hàomǎ jì xiàlai.', 'Hãy ghi lại số điện thoại của tôi.', 'Please write down my number.'), py='jì'),
    W('段', 'đoạn', 'đoạn, quãng', 'section, period', 'measure', S('这段时间我很忙。', 'Zhè duàn shíjiān wǒ hěn máng.', 'Dạo này tôi rất bận.', "I've been busy lately."), py='duàn'),
    W('马', 'mã', 'ngựa', 'horse', 'noun', S('你骑过马吗？', 'Nǐ qí guo mǎ ma?', 'Bạn đã từng cưỡi ngựa chưa?', 'Have you ever ridden a horse?'), py='mǎ'),
    W('市', 'thị', 'thành phố; chợ', 'city; market', 'noun', S('他住在北京市。', 'Tā zhù zài Běijīng Shì.', 'Anh ấy sống ở thành phố Bắc Kinh.', 'He lives in Beijing.'), py='shì'),
    W('室', 'thất', 'phòng', 'room', 'noun', S('教室在二层。', 'Jiàoshì zài èr céng.', 'Phòng học ở tầng hai.', 'The classroom is on the second floor.'), py='shì', bridge=('室 hay đứng cuối từ: 教室, 办公室.', 'Suffix in 教室, 办公室.')),
    W('园', 'viên', 'vườn', 'garden', 'noun', S('这个公园很大。', 'Zhège gōngyuán hěn dà.', 'Công viên này rất rộng.', 'This park is big.'), py='yuán', bridge=('园 hay đứng cuối từ: 公园, 花园, 动物园.', 'Suffix in 公园, 花园.')),
    W('子', 'tử', 'con; (hậu tố danh từ)', 'child; noun suffix', 'noun', S('桌子、椅子、杯子都是名词。', 'Zhuōzi, yǐzi, bēizi dōu shì míngcí.', 'Bàn, ghế, cốc đều là danh từ.', 'Table, chair and cup are all nouns.'), py='zǐ', bridge=('Làm hậu tố thì đọc nhẹ zi: 桌子, 椅子.', 'Read zi as a suffix.')),
]
fix_examples(zh_words, {
    '桌子、椅子、杯子都是名词。': S('桌子、椅子、杯子都有子。', 'Zhuōzi, yǐzi, bēizi dōu yǒu zi.', 'Bàn, ghế, cốc đều có chữ 子.', 'Table, chair and cup all end in 子.'),
    '他住在北京市。': S('他在北京市工作。', 'Tā zài Běijīng Shì gōngzuò.', 'Anh ấy làm việc ở thành phố Bắc Kinh.', 'He works in Beijing.'),
})

zh_grammar = [
    G('zh.hsk3.g.yibian', 'Vừa … vừa …: 一边 A，一边 B', 'Doing two things at once: 一边 … 一边',
      'Chủ ngữ + 一边 + động từ A，一边 + động từ B',
      'Hai hành động diễn ra cùng lúc: 他一边听歌，一边跑步. Hai động từ phải là hành động làm được cùng lúc.',
      'Two simultaneous actions.',
      [S('我们一边吃饭，一边聊天儿。', 'Wǒmen yìbiān chī fàn, yìbiān liáotiānr.', 'Chúng tôi vừa ăn vừa trò chuyện.', 'We chatted while eating.')],
      [('c', '他一边洗澡，', '一边', '唱歌。', ['一边', '一起', '一直'], 'Anh ấy vừa tắm vừa hát.', 'He sings in the shower.'),
       ('o', '妈妈一边做饭一边听新闻。', 'Mẹ vừa nấu cơm vừa nghe tin tức.', 'Mum listens to the news while cooking.')]),
    G('zh.hsk3.g.ting-de', 'Khẩu ngữ: 挺 … 的, 可 … 了, 不用, 最好', 'Spoken Chinese: 挺…的, 可…了',
      '挺 + tính từ + 的 (khá) · 可 + tính từ + 了 (thật là) · 不用 + động từ (không cần) · 最好 + động từ (tốt nhất nên)',
      'Mấy cách nói rất hay gặp khi nói chuyện: 挺好的 (khá tốt), 可好吃了 (ngon thật), 不用谢 (khỏi cảm ơn), 你最好早点儿睡 (tốt nhất bạn ngủ sớm).',
      'Common spoken patterns.',
      [S('这儿的环境挺好的。', 'Zhèr de huánjìng tǐng hǎo de.', 'Môi trường ở đây khá tốt.', "It's pretty nice here."),
       S('你不用来接我。', 'Nǐ búyòng lái jiē wǒ.', 'Bạn không cần đến đón tôi.', "You don't need to pick me up.")],
      [('c', '这个蛋糕', '挺', '好吃的。', ['挺', '最', '太'], 'Bánh này khá ngon.', "This cake is pretty good."),
       ('o', '你最好带一把伞。', 'Tốt nhất bạn mang theo ô.', "You'd better take an umbrella.")]),
    G('zh.hsk3.g.xiang', 'Hướng và đối tượng: 向, 为', 'Direction and beneficiary: 向 / 为',
      '向 + hướng / người + động từ · 为 + người + động từ (làm vì ai)',
      '向 chỉ hướng chuyển động: 向前走, 向左看. 为 chỉ người được hưởng: 妈妈为我做饭.',
      '向 = towards; 为 = for someone.',
      [S('到了路口向右走。', 'Dào le lùkǒu xiàng yòu zǒu.', 'Đến ngã tư rẽ phải.', 'Turn right at the intersection.'),
       S('我们为你准备了礼物。', 'Wǒmen wèi nǐ zhǔnbèi le lǐwù.', 'Chúng tôi chuẩn bị quà cho bạn.', "We've prepared a gift for you.")],
      [('c', '一直', '向', '前走。', ['向', '为', '对'], 'Cứ đi thẳng.', 'Go straight ahead.'),
       ('o', '姐姐为我买了一本书。', 'Chị mua cho tôi một quyển sách.', 'My sister bought me a book.')]),
]

zh_readings = [
    R('zh.hsk3.r.zuihao', 'Hội thoại: Lời khuyên', 'Dialogue: Advice', [
        ('Lan', '你在干什么呢？', 'Nǐ zài gàn shénme ne?', 'Bạn đang làm gì đấy?', 'What are you up to?'),
        ('Minh', '我一边听歌，一边复习，下个星期要考试了。', 'Wǒ yìbiān tīng gē, yìbiān fùxí, xià gè xīngqī yào kǎoshì le.', 'Mình vừa nghe nhạc vừa ôn bài, tuần sau thi rồi.', "I'm revising with music on; exams are next week."),
        ('Lan', '你最好把音乐关了，这样复习得更好。', 'Nǐ zuìhǎo bǎ yīnyuè guān le, zhèyàng fùxí de gèng hǎo.', 'Bạn nên tắt nhạc đi, như vậy ôn sẽ tốt hơn.', "You'd better turn the music off; you'll revise better."),
        ('Minh', '行，听你的。这段时间我可忙了！', 'Xíng, tīng nǐ de. Zhè duàn shíjiān wǒ kě máng le!', 'Được, nghe bạn. Dạo này mình bận thật đấy!', 'Okay, you win. I have been so busy lately!'),
        ('Lan', '别急，你的中文挺好的，一定能考好。', 'Bié jí, nǐ de Zhōngwén tǐng hǎo de, yídìng néng kǎo hǎo.', 'Đừng vội, tiếng Trung của bạn khá tốt, chắc chắn thi tốt.', 'Relax, your Chinese is good. You will do well.'),
    ], [('Minh đang làm gì?', 'What is Minh doing?', [('Vừa nghe nhạc vừa ôn bài', 'Revising with music'), ('Ngủ', 'Sleeping')], 0),
        ('Lan khuyên gì?', 'What does Lan suggest?', [('Tắt nhạc', 'Turn off the music'), ('Đi chơi', 'Go out')], 0)]),
]

write(12, 'Cách nói thường dùng', 'Everyday expressions', zh_words, zh_grammar, zh_readings)
