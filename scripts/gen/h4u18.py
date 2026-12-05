import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-18.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('人生', 'nhân sinh', 'đời người', 'life', 'noun', '读书是人生中重要的事。', 'Dúshū shì rénshēng zhōng zhòngyào de shì.', 'Đọc sách là việc quan trọng trong đời.', 'Reading is an important thing in life.'),
    w('一生', 'nhất sinh', 'cả đời', 'all your life', 'noun', '他一生都在教书。', 'Tā yìshēng dōu zài jiāoshū.', 'Cả đời ông dạy học.', 'He taught all his life.', py='yìshēng'),
    w('童年', 'đồng niên', 'tuổi thơ', 'childhood', 'noun', '我的童年很快乐。', 'Wǒ de tóngnián hěn kuàilè.', 'Tuổi thơ tôi rất vui.', 'I had a happy childhood.'),
    w('少年', 'thiếu niên', 'thiếu niên', 'youth; teenager', 'noun', '那个少年很勇敢。', 'Nàge shàonián hěn yǒnggǎn.', 'Cậu thiếu niên đó rất dũng cảm.', 'That lad is very brave.'),
    w('青年', 'thanh niên', 'thanh niên', 'young person', 'noun', '很多青年喜欢这个节目。', 'Hěn duō qīngnián xǐhuan zhège jiémù.', 'Nhiều thanh niên thích tiết mục này.', 'Many young people like this show.'),
    w('中年', 'trung niên', 'trung niên', 'middle age', 'noun', '他是一位中年人。', 'Tā shì yí wèi zhōngniánrén.', 'Ông ấy là người trung niên.', 'He is middle-aged.'),
    w('男士', 'nam sĩ', 'quý ông', 'gentleman', 'noun', '这位男士是谁？', 'Zhè wèi nánshì shì shéi?', 'Quý ông này là ai?', 'Who is this gentleman?'),
    w('男性', 'nam tính (phái nam)', 'nam giới', 'male', 'noun', '来的人多数是男性。', 'Lái de rén duōshù shì nánxìng.', 'Người đến đa số là nam.', 'Most of those who came were men.'),
    w('女性', 'nữ tính (phái nữ)', 'nữ giới', 'female', 'noun', '这本杂志的读者多数是女性。', 'Zhè běn zázhì de dúzhě duōshù shì nǚxìng.', 'Độc giả tạp chí này đa số là nữ.', 'Most readers of this magazine are women.'),
    w('性别', 'tính biệt', 'giới tính', 'gender', 'noun', '请填写你的性别。', 'Qǐng tiánxiě nǐ de xìngbié.', 'Xin điền giới tính.', 'Please state your gender.'),
    w('性', 'tính', 'tính chất; giới', 'nature; sex', 'noun', '安全性很重要。', 'Ānquánxìng hěn zhòngyào.', 'Tính an toàn rất quan trọng.', 'Safety matters a lot.', py='xìng'),
    w('姑娘', 'cô nương', 'cô gái', 'young woman', 'noun', '那个姑娘唱歌很好听。', 'Nàge gūniang chànggē hěn hǎotīng.', 'Cô gái đó hát hay.', 'That girl sings beautifully.', py='gūniang'),
    w('小伙子', 'tiểu hỏa tử', 'chàng trai', 'young man', 'noun', '这个小伙子很能干。', 'Zhège xiǎohuǒzi hěn nénggàn.', 'Chàng trai này rất tháo vát.', 'This young chap is very capable.', py='xiǎohuǒzi'),
    w('能干', 'năng cán', 'tháo vát', 'capable', 'adjective', '她又聪明又能干。', 'Tā yòu cōngming yòu nénggàn.', 'Cô ấy vừa thông minh vừa tháo vát.', 'She is clever and capable.', py='nénggàn'),
    w('毕业生', 'tất nghiệp sinh', 'sinh viên tốt nghiệp', 'graduate', 'noun', '今年的毕业生很多。', 'Jīnnián de bìyèshēng hěn duō.', 'Năm nay nhiều người tốt nghiệp.', 'There are many graduates this year.'),
    w('师生', 'sư sinh', 'thầy trò', 'teachers and students', 'noun', '学校师生都参加了。', 'Xuéxiào shīshēng dōu cānjiā le.', 'Thầy trò nhà trường đều tham gia.', 'All staff and students took part.'),
    w('院长', 'viện trưởng', 'viện trưởng, trưởng khoa', 'dean; director', 'noun', '院长正在开会。', 'Yuànzhǎng zhèngzài kāihuì.', 'Viện trưởng đang họp.', 'The director is in a meeting.'),
    w('会员', 'hội viên', 'hội viên', 'member', 'noun', '会员可以打折。', 'Huìyuán kěyǐ dǎzhé.', 'Hội viên được giảm giá.', 'Members get a discount.'),
    w('组', 'tổ', 'tổ, nhóm', 'group', 'noun', '我们分为三个组。', 'Wǒmen fēnwéi sān gè zǔ.', 'Chúng ta chia ba nhóm.', "We'll split into three groups.", py='zǔ'),
    w('小组', 'tiểu tổ', 'nhóm nhỏ', 'small group', 'noun', '请小组讨论一下。', 'Qǐng xiǎozǔ tǎolùn yíxià.', 'Các nhóm thảo luận.', 'Discuss in your groups.'),
    w('人数', 'nhân số', 'số người', 'number of people', 'noun', '参加的人数超过了一百。', 'Cānjiā de rénshù chāoguò le yìbǎi.', 'Số người tham gia hơn một trăm.', 'Over a hundred took part.'),
    w('人员', 'nhân viên', 'nhân sự', 'personnel', 'noun', '工作人员很热情。', 'Gōngzuò rényuán hěn rèqíng.', 'Nhân viên rất nhiệt tình.', 'The staff are very warm.'),
    w('生', 'sinh', 'sinh; sống', 'to be born; raw', 'verb', '她生了一个女儿。', 'Tā shēng le yí gè nǚ’ér.', 'Cô ấy sinh con gái.', 'She had a daughter.', py='shēng', slug='sheng-born'),
    w('活', 'hoạt', 'sống', 'to live; alive', 'verb', '这条鱼还活着。', 'Zhè tiáo yú hái huó zhe.', 'Con cá này còn sống.', 'This fish is still alive.', py='huó'),
    w('死', 'tử', 'chết', 'to die', 'verb', '花死了。', 'Huā sǐ le.', 'Hoa chết rồi.', 'The flowers have died.', py='sǐ'),
    w('家乡', 'gia hương', 'quê hương', 'hometown', 'noun', '我很想念我的家乡。', 'Wǒ hěn xiǎngniàn wǒ de jiāxiāng.', 'Tôi rất nhớ quê.', 'I miss my hometown.'),
    w('老家', 'lão gia', 'quê nhà', 'old home', 'noun', '过年我回老家。', 'Guònián wǒ huí lǎojiā.', 'Tết tôi về quê.', "I'm going back home for New Year."),
    w('想念', 'tưởng niệm (nhớ)', 'nhớ', 'to miss', 'verb', '我想念我的朋友。', 'Wǒ xiǎngniàn wǒ de péngyou.', 'Tôi nhớ bạn bè.', 'I miss my friends.'),
    w('省', 'tỉnh; tiết', 'tỉnh; tiết kiệm', 'province; to save', 'noun', '你是哪个省的人？', 'Nǐ shì nǎge shěng de rén?', 'Bạn người tỉnh nào?', 'Which province are you from?', py='shěng'),
    w('首都', 'thủ đô', 'thủ đô', 'capital city', 'noun', '北京是中国的首都。', 'Běijīng shì Zhōngguó de shǒudū.', 'Bắc Kinh là thủ đô Trung Quốc.', 'Beijing is the capital of China.'),
    w('土', 'thổ', 'đất', 'soil', 'noun', '这里的土太干了。', 'Zhèlǐ de tǔ tài gān le.', 'Đất ở đây khô quá.', 'The soil here is too dry.', py='tǔ'),
    w('市场', 'thị trường (chợ)', 'chợ; thị trường', 'market', 'noun', '我早上去市场买菜。', 'Wǒ zǎoshang qù shìchǎng mǎi cài.', 'Sáng tôi ra chợ mua rau.', 'I go to the market in the morning.'),
    w('生意', 'sinh ý', 'việc buôn bán', 'business', 'noun', '最近生意很好。', 'Zuìjìn shēngyi hěn hǎo.', 'Dạo này buôn bán tốt.', 'Business is good lately.', py='shēngyi'),
    w('假', 'giả', 'nghỉ phép', 'holiday; leave', 'noun', '我想请三天假。', 'Wǒ xiǎng qǐng sān tiān jià.', 'Tôi muốn xin nghỉ ba ngày.', "I'd like three days' leave.", py='jià', slug='jia-leave'),
    w('假日', 'giả nhật', 'ngày nghỉ', 'holiday', 'noun', '假日里公园人很多。', 'Jiàrì lǐ gōngyuán rén hěn duō.', 'Ngày nghỉ công viên đông.', 'Parks are crowded on holidays.'),
    w('节假日', 'tiết giả nhật', 'ngày lễ, ngày nghỉ', 'public holidays', 'noun', '节假日商店不关门。', 'Jiéjiàrì shāngdiàn bù guānmén.', 'Ngày lễ cửa hàng vẫn mở.', "Shops don't close on holidays."),
    w('度假', 'độ giả', 'đi nghỉ', 'to holiday', 'verb', '他们去海边度假了。', 'Tāmen qù hǎibiān dùjià le.', 'Họ đi nghỉ ở biển.', 'They have gone to the seaside on holiday.'),
    w('外出', 'ngoại xuất', 'đi ra ngoài', 'to go out', 'verb', '经理外出办事了。', 'Jīnglǐ wàichū bànshì le.', 'Quản lý ra ngoài làm việc rồi.', 'The manager is out on business.'),
    w('红包', 'hồng bao', 'phong bao lì xì', 'red envelope', 'noun', '过年的时候孩子们能拿到红包。', 'Guònián de shíhou háizimen néng ná dào hóngbāo.', 'Tết trẻ con được lì xì.', 'Children get red envelopes at New Year.'),
    w('庆祝', 'khánh chúc', 'ăn mừng', 'to celebrate', 'verb', '我们一起庆祝他的生日。', 'Wǒmen yìqǐ qìngzhù tā de shēngrì.', 'Cùng mừng sinh nhật anh ấy.', "Let's celebrate his birthday together."),
    w('祝贺', 'chúc hạ', 'chúc mừng', 'to congratulate', 'verb', '祝贺你毕业了！', 'Zhùhè nǐ bìyè le!', 'Chúc mừng bạn tốt nghiệp!', 'Congratulations on graduating!'),
    w('普通', 'phổ thông', 'bình thường', 'ordinary', 'adjective', '他是一个普通的工人。', 'Tā shì yí gè pǔtōng de gōngrén.', 'Anh ấy là công nhân bình thường.', 'He is an ordinary worker.'),
    w('普通话', 'phổ thông thoại', 'tiếng phổ thông', 'Mandarin', 'noun', '请说普通话。', 'Qǐng shuō pǔtōnghuà.', 'Xin nói tiếng phổ thông.', 'Please speak Mandarin.'),
    w('翻译', 'phiên dịch', 'dịch; người dịch', 'to translate', 'verb', '请把这个句子翻译一下。', 'Qǐng bǎ zhège jùzi fānyì yíxià.', 'Dịch câu này giúp tôi.', 'Please translate this sentence.'),
    w('叫作', 'khiếu tác', 'gọi là', 'to be called', 'verb', '这种水果叫作什么？', 'Zhè zhǒng shuǐguǒ jiàozuò shénme?', 'Loại quả này gọi là gì?', 'What is this fruit called?'),
    w('少见', 'thiểu kiến', 'hiếm gặp', 'rare', 'adjective', '这么大的雪很少见。', 'Zhème dà de xuě hěn shǎojiàn.', 'Tuyết to thế hiếm gặp.', 'Snow this heavy is unusual.'),
    w('入', 'nhập', 'vào', 'to enter', 'verb', '请从东门入。', 'Qǐng cóng dōng mén rù.', 'Mời vào từ cửa đông.', 'Please enter by the east gate.', py='rù'),
    w('入学', 'nhập học', 'nhập học', 'to enrol', 'verb', '九月新生入学。', 'Jiǔyuè xīnshēng rùxué.', 'Tháng chín tân sinh viên nhập học.', 'New students enrol in September.'),
    w('报考', 'báo khảo', 'đăng ký thi', 'to apply to sit an exam', 'verb', '他打算报考研究生。', 'Tā dǎsuàn bàokǎo yánjiūshēng.', 'Anh ấy định thi cao học.', 'He plans to sit the postgraduate exam.'),
    w('考生', 'khảo sinh', 'thí sinh', 'candidate', 'noun', '考生请提前进入考场。', 'Kǎoshēng qǐng tíqián jìnrù kǎochǎng.', 'Thí sinh vào phòng thi sớm.', 'Candidates should enter the hall early.'),
]

zh_grammar = [
    G('zh.hsk4.g.xing', 'Hậu tố 性, 者, 员', 'Suffixes 性 / 者 / 员',
      'tính từ/động từ + 性 (tính chất) · động từ + 者 (người làm) · danh từ + 员 (thành viên)',
      'Biết hậu tố giúp đoán nghĩa từ mới: 安全性 (tính an toàn), 读者 (người đọc), 会员 (hội viên).',
      'Suffixes help you guess new words.',
      [S('学校的老师和管理人员都来了。', 'Xuéxiào de lǎoshī hé guǎnlǐ rényuán dōu lái le.', 'Giáo viên và cán bộ quản lý đều đến.', 'Teachers and administrators all came.')],
      [('c', '这本书的作', '者', '很有名。', ['者', '员', '性'], 'Tác giả cuốn này rất nổi tiếng.', 'The author of this book is famous.'),
       ('o', '他是这家健身房的会员。', 'Anh ấy là hội viên phòng tập này.', 'He is a member of this gym.')]),
    G('zh.hsk4.g.jiaozuo', 'Giải thích tên gọi: … 叫作 …', 'Naming: 叫作',
      'A + 叫作 + B · 把 A 叫作 B',
      'Dùng để định nghĩa hoặc giới thiệu tên gọi của một sự vật.',
      'Define or name something.',
      [S('中国人把父亲的母亲叫作奶奶。', 'Zhōngguórén bǎ fùqīn de mǔqīn jiàozuò nǎinai.', 'Người Trung Quốc gọi mẹ của bố là nãinai.', 'The Chinese call a father’s mother nǎinai.')],
      [('c', '大家把他', '叫作', '“小老师”。', ['叫作', '变成', '当作'], 'Mọi người gọi cậu ấy là "thầy nhỏ".', 'Everyone calls him "little teacher".'),
       ('o', '这种菜叫作什么？', 'Món này gọi là gì?', 'What is this dish called?')]),
    G('zh.hsk4.g.zhuhe', 'Chúc tụng: 祝 và 祝贺', 'Wishing and congratulating',
      '祝 + người + điều mong · 祝贺 + người + việc đã đạt',
      '祝 dùng cho điều sắp tới (祝你顺利); 祝贺 dùng cho điều đã đạt (祝贺你毕业).',
      '祝 looks forward; 祝贺 marks an achievement.',
      [S('祝贺你获得了奖学金！', 'Zhùhè nǐ huòdé le jiǎngxuéjīn!', 'Chúc mừng bạn được học bổng!', 'Congratulations on your scholarship!')],
      [('c', '', '祝', '你旅行愉快！', ['祝', '祝贺', '庆祝'], 'Chúc bạn đi chơi vui!', 'Have a lovely trip!'),
       ('o', '祝贺你们队赢了比赛！', 'Chúc mừng đội bạn thắng trận!', "Congratulations on your team's win!")]),
]

zh_readings = [
    R('zh.hsk4.r.guonian', 'Bài đọc: Về quê ăn Tết', 'Reading: Home for New Year', [
        (None, '过年是中国人最重要的节日。', 'Guònián shì Zhōngguórén zuì zhòngyào de jiérì.', 'Tết là ngày lễ quan trọng nhất của người Trung Quốc.', 'New Year is the most important festival for the Chinese.'),
        (None, '很多在外面工作的青年都要回老家。', 'Hěn duō zài wàimiàn gōngzuò de qīngnián dōu yào huí lǎojiā.', 'Nhiều thanh niên đi làm xa đều về quê.', 'Many young people working away go home.'),
        (None, '一家人在一起庆祝，孩子们还能拿到红包。', 'Yìjiārén zài yìqǐ qìngzhù, háizimen hái néng ná dào hóngbāo.', 'Cả nhà quây quần ăn mừng, trẻ con được lì xì.', 'Families celebrate together and children get red envelopes.'),
        (None, '对很多人来说，这是童年最美好的回忆。', 'Duì hěn duō rén lái shuō, zhè shì tóngnián zuì měihǎo de huíyì.', 'Với nhiều người, đó là kỷ niệm đẹp nhất tuổi thơ.', 'For many it is the best memory of childhood.'),
    ], [('Thanh niên đi làm xa làm gì dịp Tết?', 'What do young workers do at New Year?', [('Về quê', 'Go home'), ('Đi làm thêm', 'Work extra')], 0),
        ('Trẻ con nhận được gì?', 'What do children receive?', [('Lì xì', 'Red envelopes'), ('Vé xem phim', 'Cinema tickets')], 0)]),
]
zh_words.append(w('回忆', 'hồi ức', 'kỷ niệm, nhớ lại', 'memory', 'noun', '照片让我回忆起很多事。', 'Zhàopiàn ràng wǒ huíyì qǐ hěn duō shì.', 'Ảnh làm tôi nhớ lại nhiều chuyện.', 'The photos bring back many things.'))

write(18, 'Con người, quê hương, lễ tết', 'People, home and festivals', zh_words, zh_grammar, zh_readings)
