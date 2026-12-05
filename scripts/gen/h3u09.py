import lib
lib.LEVEL = 3
lib.EXCLUDE = 'hsk3/unit-09.json'
from lib import *

zh_words = [
    W('认为', 'nhận vi', 'cho rằng', 'to think, to believe', 'verb', S('我认为这个办法很好。', 'Wǒ rènwéi zhège bànfǎ hěn hǎo.', 'Tôi cho rằng cách này rất hay.', 'I think this is a good way.'), bridge=('认为 nêu ý kiến; 以为 là tưởng (thường sai).', '认为 = opinion; 以为 = wrongly thought.')),
    W('相信', 'tương tín', 'tin, tin tưởng', 'to believe', 'verb', S('我相信你能考好。', 'Wǒ xiāngxìn nǐ néng kǎo hǎo.', 'Tôi tin bạn sẽ thi tốt.', "I believe you'll do well.")),
    W('决定', 'quyết định', 'quyết định', 'to decide', 'verb', S('我决定明年去中国留学。', 'Wǒ juédìng míngnián qù Zhōngguó liúxué.', 'Tôi quyết định năm sau đi du học Trung Quốc.', "I've decided to study in China next year."), bridge=('Hán Việt y hệt "quyết định".', 'Same as "quyết định".')),
    W('选择', 'tuyển trạch', 'lựa chọn', 'to choose; choice', 'verb', S('这两个大学，你选择哪个？', 'Zhè liǎng gè dàxué, nǐ xuǎnzé nǎge?', 'Hai trường đại học này, bạn chọn trường nào?', 'Which of these two universities will you choose?')),
    W('选', 'tuyển', 'chọn', 'to pick', 'verb', S('你选一个吧。', 'Nǐ xuǎn yí gè ba.', 'Bạn chọn một cái đi.', 'Pick one.')),
    W('同意', 'đồng ý', 'đồng ý', 'to agree', 'verb', S('我同意你的意见。', 'Wǒ tóngyì nǐ de yìjiàn.', 'Tôi đồng ý với ý kiến của bạn.', 'I agree with you.'), bridge=('Hán Việt y hệt "đồng ý".', 'Same as "đồng ý".')),
    W('应该', 'ưng cai', 'nên, phải', 'should', 'verb', S('你应该早一点儿睡觉。', 'Nǐ yīnggāi zǎo yìdiǎnr shuìjiào.', 'Bạn nên ngủ sớm hơn.', 'You should go to bed earlier.')),
    W('该', 'cai', 'nên, đến lượt', 'should; to be one\'s turn', 'verb', S('十点了，该睡觉了。', 'Shí diǎn le, gāi shuìjiào le.', 'Mười giờ rồi, đến giờ ngủ rồi.', "It's ten, time for bed.")),
    W('必须', 'tất tu', 'bắt buộc phải', 'must', 'adverb', S('明天你必须来。', 'Míngtiān nǐ bìxū lái.', 'Mai bạn bắt buộc phải đến.', 'You must come tomorrow.')),
    W('一定', 'nhất định', 'nhất định, chắc chắn', 'certainly, must', 'adverb', S('我一定会来的。', 'Wǒ yídìng huì lái de.', 'Tôi nhất định sẽ đến.', "I'll definitely come."), py='yídìng'),
    W('大概', 'đại khái', 'khoảng, có lẽ', 'probably; about', 'adverb', S('他大概八点到。', 'Tā dàgài bā diǎn dào.', 'Khoảng tám giờ anh ấy đến.', "He'll probably arrive around eight."), bridge=('Hán Việt "đại khái".', 'Same as "đại khái".')),
    W('好像', 'hảo tượng', 'hình như', 'to seem', 'adverb', S('他好像不太高兴。', 'Tā hǎoxiàng bú tài gāoxìng.', 'Hình như anh ấy không vui lắm.', "He doesn't seem very happy.")),
    W('像', 'tượng', 'giống', 'to resemble', 'verb', S('你很像你妈妈。', 'Nǐ hěn xiàng nǐ māma.', 'Bạn rất giống mẹ bạn.', 'You look like your mother.')),
    W('看来', 'khán lai', 'xem ra', 'it seems', 'adverb', S('看来今天要下雨。', 'Kànlái jīntiān yào xià yǔ.', 'Xem ra hôm nay sắp mưa.', 'It looks like rain today.'), py='kànlái'),
    W('其实', 'kỳ thực', 'thật ra', 'actually', 'adverb', S('其实我不喜欢喝咖啡。', 'Qíshí wǒ bù xǐhuan hē kāfēi.', 'Thật ra tôi không thích cà phê.', "Actually, I don't like coffee.")),
    W('当然', 'đương nhiên', 'đương nhiên', 'of course', 'adverb', S('你能来吗？当然能！', 'Nǐ néng lái ma? Dāngrán néng!', 'Bạn đến được không? Tất nhiên rồi!', 'Can you come? Of course!'), bridge=('Hán Việt y hệt "đương nhiên".', 'Same as "đương nhiên".')),
    W('如果', 'như quả', 'nếu', 'if', 'other', S('如果明天下雨，我们就不去了。', 'Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.', 'Nếu mai mưa thì chúng ta không đi nữa.', "If it rains tomorrow, we won't go.")),
    W('的话', 'đích thoại', '… thì (cuối mệnh đề điều kiện)', 'if (clause-final)', 'other', S('你忙的话，就别来了。', 'Nǐ máng dehuà, jiù bié lái le.', 'Bạn bận thì đừng đến nữa.', "If you're busy, don't come."), py='dehuà'),
    W('只要', 'chỉ yếu', 'chỉ cần', 'as long as', 'other', S('只要你努力，就能学好。', 'Zhǐyào nǐ nǔlì, jiù néng xué hǎo.', 'Chỉ cần bạn cố gắng là học tốt được.', 'As long as you work hard, you can learn it well.')),
    W('只有', 'chỉ hữu', 'chỉ có (… mới)', 'only (if)', 'other', S('只有多练习，才能说得好。', 'Zhǐyǒu duō liànxí, cái néng shuō de hǎo.', 'Chỉ có luyện nhiều mới nói giỏi được.', 'Only with lots of practice can you speak well.')),
    W('只能', 'chỉ năng', 'chỉ có thể', 'can only', 'verb', S('没有车了，我们只能走路回去。', 'Méiyǒu chē le, wǒmen zhǐ néng zǒulù huíqu.', 'Hết xe rồi, chúng ta chỉ có thể đi bộ về.', 'No more buses; we can only walk back.')),
    W('只是', 'chỉ thị', 'chỉ là', 'merely', 'adverb', S('我只是想看看。', 'Wǒ zhǐshì xiǎng kànkan.', 'Tôi chỉ muốn xem thôi.', "I'm just looking.")),
    W('除了', 'trừ liễu', 'ngoài … ra', 'besides, except', 'other', S('除了中文，他还会说英语。', 'Chúle Zhōngwén, tā hái huì shuō Yīngyǔ.', 'Ngoài tiếng Trung, anh ấy còn biết tiếng Anh.', 'Besides Chinese, he also speaks English.')),
    W('不但', 'bất đãn', 'không những', 'not only', 'other', S('她不但聪明，而且很努力。', 'Tā búdàn cōngming, érqiě hěn nǔlì.', 'Cô ấy không những thông minh mà còn chăm chỉ.', 'She is not only clever but also hard-working.'), py='búdàn'),
    W('聪明', 'thông minh', 'thông minh', 'clever', 'adjective', S('这个孩子很聪明。', 'Zhège háizi hěn cōngming.', 'Đứa trẻ này rất thông minh.', 'This child is clever.'), py='cōngming', bridge=('Hán Việt y hệt "thông minh".', 'Same as "thông minh".')),
    W('而且', 'nhi thả', 'mà còn', 'but also', 'other', S('这儿的菜很好吃，而且不贵。', 'Zhèr de cài hěn hǎochī, érqiě bú guì.', 'Món ở đây ngon mà còn không đắt.', 'The food here is good and cheap too.')),
    W('或者', 'hoặc giả', 'hoặc (câu kể)', 'or', 'other', S('你可以坐地铁或者打车。', 'Nǐ kěyǐ zuò dìtiě huòzhě dǎchē.', 'Bạn có thể đi tàu điện hoặc taxi.', 'You can take the subway or a taxi.'), bridge=('或者 dùng trong câu kể; câu hỏi lựa chọn dùng 还是.', '或者 statements, 还是 questions.')),
    W('或', 'hoặc', 'hoặc', 'or', 'other', S('星期六或星期天都可以。', 'Xīngqīliù huò xīngqītiān dōu kěyǐ.', 'Thứ bảy hoặc Chủ nhật đều được.', 'Saturday or Sunday are both fine.')),
    W('为了', 'vị liễu', 'để, vì (mục đích)', 'in order to', 'other', S('为了学好中文，我每天听课文。', 'Wèile xué hǎo Zhōngwén, wǒ měi tiān tīng kèwén.', 'Để học giỏi tiếng Trung, ngày nào tôi cũng nghe bài khóa.', 'To learn Chinese well, I listen to the texts every day.')),
    W('关于', 'quan vu', 'về (chủ đề)', 'about, concerning', 'other', S('这是一本关于中国历史的书。', 'Zhè shì yì běn guānyú Zhōngguó lìshǐ de shū.', 'Đây là quyển sách về lịch sử Trung Quốc.', 'This is a book about Chinese history.')),
    W('根据', 'căn cứ', 'căn cứ vào, theo', 'according to', 'other', S('根据天气，我们决定明天出发。', 'Gēnjù tiānqì, wǒmen juédìng míngtiān chūfā.', 'Căn cứ vào thời tiết, chúng tôi quyết định mai xuất phát.', 'Based on the weather, we decided to leave tomorrow.')),
    W('比如', 'tỉ như', 'ví dụ như', 'for example', 'other', S('我喜欢运动，比如跑步、游泳。', 'Wǒ xǐhuan yùndòng, bǐrú pǎobù, yóuyǒng.', 'Tôi thích thể thao, ví dụ chạy bộ, bơi.', 'I like sport, for example running and swimming.')),
    W('比较', 'tỉ giảo', 'tương đối, khá; so sánh', 'relatively; to compare', 'adverb', S('今天比较冷。', 'Jīntiān bǐjiào lěng.', 'Hôm nay khá lạnh.', "It's fairly cold today.")),
    W('特别', 'đặc biệt', 'đặc biệt', 'especially; special', 'adverb', S('我特别喜欢吃鱼。', 'Wǒ tèbié xǐhuan chī yú.', 'Tôi đặc biệt thích ăn cá.', 'I especially like fish.'), bridge=('Hán Việt y hệt "đặc biệt".', 'Same as "đặc biệt".')),
    W('一样', 'nhất dạng', 'giống nhau', 'the same', 'adjective', S('我和你的手机一样。', 'Wǒ hé nǐ de shǒujī yíyàng.', 'Điện thoại tôi giống của bạn.', 'My phone is the same as yours.'), py='yíyàng'),
    W('不同', 'bất đồng', 'khác nhau', 'different', 'adjective', S('南方和北方的天气很不同。', 'Nánfāng hé běifāng de tiānqì hěn bù tóng.', 'Thời tiết miền Nam và miền Bắc rất khác nhau.', 'The weather in the south and north is very different.')),
    W('重要', 'trọng yếu', 'quan trọng', 'important', 'adjective', S('身体健康最重要。', 'Shēntǐ jiànkāng zuì zhòngyào.', 'Sức khỏe là quan trọng nhất.', 'Health matters most.')),
    W('主要', 'chủ yếu', 'chủ yếu', 'main, mainly', 'adjective', S('我主要在网上学中文。', 'Wǒ zhǔyào zài wǎngshàng xué Zhōngwén.', 'Tôi chủ yếu học tiếng Trung trên mạng.', 'I mainly study Chinese online.'), bridge=('Hán Việt y hệt "chủ yếu".', 'Same as "chủ yếu".')),
    W('容易', 'dung dị', 'dễ', 'easy', 'adjective', S('这个题很容易。', 'Zhège tí hěn róngyì.', 'Câu này rất dễ.', 'This question is easy.')),
    W('简单', 'giản đơn', 'đơn giản', 'simple', 'adjective', S('这个办法很简单。', 'Zhège bànfǎ hěn jiǎndān.', 'Cách này rất đơn giản.', 'This method is simple.')),
    W('难', 'nan', 'khó', 'difficult', 'adjective', S('汉字难不难？', 'Hànzì nán bu nán?', 'Chữ Hán có khó không?', 'Are Chinese characters hard?')),
    W('怎么办', 'chẩm ma biện', 'làm sao bây giờ', 'what to do', 'phrase', S('手机丢了，怎么办？', 'Shǒujī diū le, zěnme bàn?', 'Mất điện thoại rồi, làm sao bây giờ?', "I've lost my phone, what now?")),
]
fix_examples(zh_words, {
    '我同意你的意见。': S('我同意你的办法。', 'Wǒ tóngyì nǐ de bànfǎ.', 'Tôi đồng ý với cách của bạn.', 'I agree with your idea.'),
    '除了中文，他还会说英语。': S('除了中文，他还会说两种外语。', 'Chúle Zhōngwén, tā hái huì shuō liǎng zhǒng wàiyǔ.', 'Ngoài tiếng Trung, anh ấy còn biết hai ngoại ngữ khác.', 'Besides Chinese, he speaks two other languages.'),
})

zh_grammar = [
    G('zh.hsk3.g.ruguo', 'Nếu … thì: 如果 … (的话)，就 …', 'If … then: 如果 … 就',
      '如果 + điều kiện (+ 的话)，(chủ ngữ) + 就 + kết quả',
      'Mệnh đề "nếu" đứng trước, "thì" dùng 就 đặt SAU chủ ngữ vế sau: 如果你累，你就休息. Có thể bỏ 如果 và chỉ giữ 的话 ở cuối vế đầu: 你累的话就休息.',
      'Condition first; 就 after the subject of the result clause.',
      [S('如果你有时间，就来我家玩吧。', 'Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā wán ba.', 'Nếu có thời gian thì đến nhà tôi chơi nhé.', "If you're free, come over."),
       S('明天下雨的话，比赛就不开始了。', 'Míngtiān xià yǔ dehuà, bǐsài jiù bù kāishǐ le.', 'Mai mưa thì trận đấu sẽ không bắt đầu.', "If it rains tomorrow, the match won't start.")],
      [('c', '', '如果', '你不舒服，就别去了。', ['如果', '因为', '虽然'], 'Nếu bạn khó chịu thì đừng đi nữa.', "If you feel unwell, don't go."),
       ('o', '你忙的话就别来了。', 'Bạn bận thì đừng đến.', "If you're busy, don't come.")]),
    G('zh.hsk3.g.zhiyao-zhiyou', 'Chỉ cần … là / Chỉ có … mới: 只要 … 就, 只有 … 才', '只要…就 vs 只有…才',
      '只要 + điều kiện đủ，就 + kết quả · 只有 + điều kiện bắt buộc，才 + kết quả',
      '只要…就: điều kiện đủ, dễ đạt (chỉ cần … là được). 只有…才: điều kiện duy nhất, bắt buộc (phải … mới được). Đừng trộn 只要 với 才.',
      '只要…就 = sufficient; 只有…才 = the only way.',
      [S('只要每天练习，就能说得很好。', 'Zhǐyào měi tiān liànxí, jiù néng shuō de hěn hǎo.', 'Chỉ cần luyện mỗi ngày là nói giỏi được.', 'Practise daily and you will speak well.'),
       S('只有考试考得好，才能去留学。', 'Zhǐyǒu kǎoshì kǎo de hǎo, cái néng qù liúxué.', 'Chỉ có thi tốt mới được đi du học.', 'Only with good results can you study abroad.')],
      [('c', '只要你来，我', '就', '很高兴。', ['就', '才', '也'], 'Chỉ cần bạn đến là tôi vui rồi.', "As long as you come, I'm happy."),
       ('c', '只有多听，', '才', '能听懂。', ['才', '就', '都'], 'Chỉ có nghe nhiều mới nghe hiểu được.', 'Only by listening a lot can you understand.')]),
    G('zh.hsk3.g.budan-chule', 'Không những … mà còn: 不但 … 而且 · Ngoài … ra: 除了 … 还 / 都', '不但…而且; 除了…还/都',
      '不但 A，而且 B · 除了 A，(chủ ngữ) 还 B (thêm vào) · 除了 A，都 B (loại trừ)',
      '不但…而且 nối hai điểm cùng chiều. 除了…还 = ngoài A còn có B; 除了…都 = trừ A ra thì tất cả đều B. 或者 = hoặc trong câu kể; câu hỏi dùng 还是.',
      'Adding and excluding.',
      [S('他不但会说中文，而且会写汉字。', 'Tā búdàn huì shuō Zhōngwén, érqiě huì xiě Hànzì.', 'Anh ấy không những nói được tiếng Trung mà còn viết được chữ Hán.', 'He not only speaks Chinese but also writes characters.'),
       S('除了我，大家都去了。', 'Chúle wǒ, dàjiā dōu qù le.', 'Trừ tôi ra, mọi người đều đi rồi.', 'Everyone went except me.')],
      [('c', '这个饭馆不但便宜，', '而且', '很好吃。', ['而且', '但是', '所以'], 'Quán này không những rẻ mà còn ngon.', 'This place is cheap and tasty.'),
       ('o', '除了足球，他还喜欢打篮球。', 'Ngoài bóng đá, anh ấy còn thích bóng rổ.', 'Besides football he also likes basketball.')]),
]

zh_readings = [
    R('zh.hsk3.r.xuanze', 'Hội thoại: Chọn trường', 'Dialogue: Choosing a university', [
        ('Lan', '我想去中国留学，可是还没有决定选择哪个城市。', 'Wǒ xiǎng qù Zhōngguó liúxué, kěshì hái méiyǒu juédìng xuǎnzé nǎge chéngshì.', 'Mình muốn sang Trung Quốc du học, nhưng chưa quyết định chọn thành phố nào.', "I want to study in China but haven't chosen a city."),
        ('Minh', '我认为北京比较好。那儿的大学很有名，而且历史文化特别多。', 'Wǒ rènwéi Běijīng bǐjiào hǎo. Nàr de dàxué hěn yǒumíng, érqiě lìshǐ wénhuà tèbié duō.', 'Mình cho rằng Bắc Kinh khá tốt. Đại học ở đó nổi tiếng, mà còn có rất nhiều lịch sử văn hóa.', 'I think Beijing is better: famous universities and so much history and culture.'),
        ('Lan', '可是北方的冬天很冷，我怕冷。', 'Kěshì běifāng de dōngtiān hěn lěng, wǒ pà lěng.', 'Nhưng mùa đông miền Bắc rất lạnh, mình sợ lạnh.', "But northern winters are cold, and I hate the cold."),
        ('Minh', '如果你怕冷的话，就去南方吧。其实南北的大学都不错。', 'Rúguǒ nǐ pà lěng dehuà, jiù qù nánfāng ba. Qíshí nán běi de dàxué dōu búcuò.', 'Nếu bạn sợ lạnh thì đi miền Nam đi. Thật ra đại học cả Nam lẫn Bắc đều tốt.', 'If you hate the cold, go south. Actually, universities in both are good.'),
        ('Lan', '好，只要能学好中文，哪儿都可以。', 'Hǎo, zhǐyào néng xué hǎo Zhōngwén, nǎr dōu kěyǐ.', 'Được, chỉ cần học giỏi tiếng Trung thì ở đâu cũng được.', "Okay, as long as I learn Chinese well, anywhere is fine."),
    ], [('Minh nghĩ thành phố nào tốt?', 'Which city does Minh suggest?', [('Bắc Kinh', 'Beijing'), ('Thượng Hải', 'Shanghai')], 0),
        ('Vì sao Lan ngại miền Bắc?', 'Why is Lan hesitant about the north?', [('Sợ lạnh', 'She hates the cold'), ('Đắt', 'It is expensive')], 0)]),
]

write(9, 'Ý kiến, lựa chọn, điều kiện', 'Opinions, choices, conditions', zh_words, zh_grammar, zh_readings)
