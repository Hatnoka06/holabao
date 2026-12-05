import lib
lib.LEVEL = 3
lib.EXCLUDE = 'hsk3/unit-10.json'
from lib import *

zh_words = [
    W('阿姨', 'a di', 'cô, dì (gọi phụ nữ lớn tuổi)', 'auntie', 'noun', S('阿姨，您好！', 'Āyí, nín hǎo!', 'Cháu chào cô ạ!', 'Hello, auntie!'), py='āyí'),
    W('叔叔', 'thúc thúc', 'chú', 'uncle', 'noun', S('叔叔在银行工作。', 'Shūshu zài yínháng gōngzuò.', 'Chú tôi làm ở ngân hàng.', 'My uncle works at a bank.'), py='shūshu'),
    W('爱人', 'ái nhân', 'vợ / chồng', 'spouse', 'noun', S('这是我爱人。', 'Zhè shì wǒ àiren.', 'Đây là vợ (chồng) tôi.', 'This is my spouse.'), py='àiren', bridge=('Ở Trung Quốc đại lục, 爱人 = vợ hoặc chồng, không phải "người yêu".', 'Means spouse in mainland China.')),
    W('夫妻', 'phu thê', 'vợ chồng', 'husband and wife', 'noun', S('他们是一对夫妻。', 'Tāmen shì yí duì fūqī.', 'Họ là một cặp vợ chồng.', 'They are a married couple.')),
    W('姐妹', 'tỷ muội', 'chị em gái', 'sisters', 'noun', S('你有姐妹吗？', 'Nǐ yǒu jiěmèi ma?', 'Bạn có chị em gái không?', 'Do you have sisters?')),
    W('结婚', 'kết hôn', 'kết hôn', 'to marry', 'verb', S('他们去年结婚了。', 'Tāmen qùnián jiéhūn le.', 'Họ kết hôn năm ngoái.', 'They married last year.'), bridge=('Hán Việt y hệt "kết hôn". Lấy ai: 跟 + người + 结婚.', '跟 X 结婚.')),
    W('老', 'lão', 'già; cũ, lâu năm', 'old', 'adjective', S('我爷爷老了。', 'Wǒ yéye lǎo le.', 'Ông tôi già rồi.', 'My grandfather has grown old.'), py='lǎo', bridge=('老 cho người (già) và quan hệ lâu năm (老同学, 老朋友); đồ vật cũ dùng 旧.', '老 for people/long-standing; 旧 for things.')),
    W('老人', 'lão nhân', 'người già', 'the elderly', 'noun', S('坐公交车要给老人让座。', 'Zuò gōngjiāochē yào gěi lǎorén ràng zuò.', 'Đi xe buýt phải nhường chỗ cho người già.', 'Give up your seat to the elderly on the bus.')),
    W('大人', 'đại nhân', 'người lớn', 'adult', 'noun', S('大人和孩子都喜欢大熊猫。', 'Dàren hé háizi dōu xǐhuan dàxióngmāo.', 'Người lớn và trẻ con đều thích gấu trúc.', 'Adults and kids alike love pandas.'), py='dàren'),
    W('男人', 'nam nhân', 'đàn ông', 'man', 'noun', S('那个男人是谁？', 'Nàge nánrén shì shéi?', 'Người đàn ông kia là ai?', 'Who is that man?')),
    W('女人', 'nữ nhân', 'phụ nữ', 'woman', 'noun', S('那个女人是我们的老师。', 'Nàge nǚrén shì wǒmen de lǎoshī.', 'Người phụ nữ kia là cô giáo chúng tôi.', 'That woman is our teacher.')),
    W('男生', 'nam sinh', 'nam sinh, bạn nam', 'male student', 'noun', S('我们班男生多，女生少。', 'Wǒmen bān nánshēng duō, nǚshēng shǎo.', 'Lớp tôi nhiều nam, ít nữ.', 'Our class has more boys than girls.')),
    W('女生', 'nữ sinh', 'nữ sinh, bạn nữ', 'female student', 'noun', S('那个女生唱歌很好听。', 'Nàge nǚshēng chàng gē hěn hǎotīng.', 'Bạn nữ kia hát rất hay.', 'That girl sings beautifully.')),
    W('咱们', 'tá môn', 'chúng ta (gồm cả người nghe)', 'we (inclusive)', 'other', S('咱们一起去吧！', 'Zánmen yìqǐ qù ba!', 'Chúng mình cùng đi nhé!', "Let's go together!"), bridge=('咱们 luôn gồm người nghe; 我们 có thể không gồm.', '咱们 always includes the listener.')),
    W('别人', 'biệt nhân', 'người khác', 'other people', 'noun', S('别人说什么，你别太关心。', 'Biérén shuō shénme, nǐ bié tài guānxīn.', 'Người khác nói gì, bạn đừng bận tâm quá.', "Don't worry too much about what others say."), py='biérén'),
    W('别的', 'biệt đích', 'cái khác', 'other', 'other', S('你还要别的吗？', 'Nǐ hái yào bié de ma?', 'Bạn còn cần gì khác không?', 'Anything else?')),
    W('见面', 'kiến diện', 'gặp mặt', 'to meet', 'verb', S('我们明天在学校门口见面。', 'Wǒmen míngtiān zài xuéxiào ménkǒu jiànmiàn.', 'Mai chúng ta gặp ở cổng trường.', "Let's meet at the school gate tomorrow."), bridge=('见面 không mang tân ngữ: 跟他见面, không nói 见面他.', '跟 X 见面, never 见面 X.')),
    W('不见', 'bất kiến', 'không gặp; mất', 'not see; missing', 'verb', S('我的笔不见了。', 'Wǒ de bǐ bú jiàn le.', 'Bút của tôi biến đâu mất rồi.', 'My pen has gone missing.'), py='bújiàn'),
    W('遇到', 'ngộ đáo', 'gặp phải', 'to run into', 'verb', S('我在路上遇到了老同学。', 'Wǒ zài lùshang yùdào le lǎo tóngxué.', 'Tôi gặp bạn học cũ trên đường.', 'I ran into an old classmate on the way.')),
    W('遇见', 'ngộ kiến', 'tình cờ gặp', 'to meet by chance', 'verb', S('昨天我在商场遇见了张老师。', 'Zuótiān wǒ zài shāngchǎng yùjiàn le Zhāng lǎoshī.', 'Hôm qua tôi tình cờ gặp thầy Trương ở trung tâm thương mại.', 'I bumped into Mr Zhang at the mall yesterday.')),
    W('聊', 'liêu', 'tán gẫu', 'to chat', 'verb', S('我们聊一会儿吧。', 'Wǒmen liáo yíhuìr ba.', 'Mình nói chuyện một lát nhé.', "Let's chat for a bit.")),
    W('聊天儿', 'liêu thiên nhi', 'tán gẫu, nói chuyện phiếm', 'to chat', 'verb', S('她喜欢跟朋友聊天儿。', 'Tā xǐhuan gēn péngyou liáotiānr.', 'Cô ấy thích tán gẫu với bạn bè.', 'She likes chatting with friends.'), py='liáotiānr'),
    W('对话', 'đối thoại', 'đối thoại, hội thoại', 'dialogue', 'noun', S('请读一下这个对话。', 'Qǐng dú yíxià zhège duìhuà.', 'Hãy đọc đoạn hội thoại này.', 'Please read this dialogue.'), bridge=('Hán Việt y hệt "đối thoại".', 'Same as "đối thoại".')),
    W('关系', 'quan hệ', 'quan hệ', 'relationship', 'noun', S('我们俩的关系很好。', 'Wǒmen liǎ de guānxi hěn hǎo.', 'Quan hệ hai chúng tôi rất tốt.', 'We get on very well.'), py='guānxi', bridge=('Hán Việt "quan hệ". 没关系 = không sao.', '没关系 = no problem.')),
    W('关心', 'quan tâm', 'quan tâm', 'to care about', 'verb', S('妈妈很关心我的身体。', 'Māma hěn guānxīn wǒ de shēntǐ.', 'Mẹ rất quan tâm sức khỏe của tôi.', 'Mum cares about my health.'), bridge=('Hán Việt "quan tâm".', 'Same as "quan tâm".')),
    W('关注', 'quan chú', 'theo dõi, chú ý', 'to follow, to pay attention to', 'verb', S('我在网上关注了这个画家。', 'Wǒ zài wǎngshàng guānzhù le zhège huàjiā.', 'Tôi theo dõi họa sĩ này trên mạng.', 'I follow this painter online.')),
    W('热情', 'nhiệt tình', 'nhiệt tình', 'warm, enthusiastic', 'adjective', S('中国朋友对我很热情。', 'Zhōngguó péngyou duì wǒ hěn rèqíng.', 'Bạn Trung Quốc rất nhiệt tình với tôi.', 'My Chinese friends are very warm to me.'), bridge=('Hán Việt y hệt "nhiệt tình".', 'Same as "nhiệt tình".')),
    W('认得', 'nhận đắc', 'nhận ra, biết mặt', 'to recognise', 'verb', S('你还认得我吗？', 'Nǐ hái rènde wǒ ma?', 'Bạn còn nhận ra tôi không?', 'Do you still recognise me?'), py='rènde'),
    W('出生', 'xuất sinh', 'sinh ra', 'to be born', 'verb', S('我是在河内出生的。', 'Wǒ shì zài Hénèi chūshēng de.', 'Tôi sinh ra ở Hà Nội.', 'I was born in Hanoi.')),
    W('生活', 'sinh hoạt', 'cuộc sống; sống', 'life; to live', 'noun', S('我很喜欢在北京的生活。', 'Wǒ hěn xǐhuan zài Běijīng de shēnghuó.', 'Tôi rất thích cuộc sống ở Bắc Kinh.', 'I love life in Beijing.'), bridge=('Hán Việt "sinh hoạt" nhưng nghĩa là CUỘC SỐNG.', 'Means life.')),
    W('习惯', 'tập quán', 'thói quen; quen với', 'habit; to be used to', 'noun', S('我还不习惯这儿的天气。', 'Wǒ hái bù xíguàn zhèr de tiānqì.', 'Tôi vẫn chưa quen thời tiết ở đây.', "I'm not used to the weather here yet."), py='xíguàn'),
    W('心里', 'tâm lý', 'trong lòng', 'in one\'s heart', 'noun', S('他心里很高兴。', 'Tā xīnli hěn gāoxìng.', 'Trong lòng anh ấy rất vui.', "He's happy inside."), py='xīnli'),
    W('感到', 'cảm đáo', 'cảm thấy', 'to feel', 'verb', S('我感到很累。', 'Wǒ gǎndào hěn lèi.', 'Tôi cảm thấy rất mệt.', 'I feel very tired.')),
    W('愿意', 'nguyện ý', 'bằng lòng, muốn', 'to be willing', 'verb', S('你愿意跟我一起去吗？', 'Nǐ yuànyì gēn wǒ yìqǐ qù ma?', 'Bạn có muốn đi cùng tôi không?', 'Would you like to come with me?')),
    W('借', 'tá', 'mượn; cho mượn', 'to borrow; to lend', 'verb', S('我可以借你的笔吗？', 'Wǒ kěyǐ jiè nǐ de bǐ ma?', 'Tôi mượn bút bạn được không?', 'May I borrow your pen?')),
    W('接', 'tiếp', 'đón; nghe (điện thoại)', 'to pick up; to answer', 'verb', S('我去机场接朋友。', 'Wǒ qù jīchǎng jiē péngyou.', 'Tôi ra sân bay đón bạn.', "I'm picking up a friend at the airport.")),
    W('养', 'dưỡng', 'nuôi', 'to raise (animals, kids)', 'verb', S('我家养了一只猫。', 'Wǒ jiā yǎng le yì zhī māo.', 'Nhà tôi nuôi một con mèo.', 'We have a cat.')),
    W('节日', 'tiết nhật', 'ngày lễ', 'festival', 'noun', S('春节是中国最重要的节日。', 'Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.', 'Tết là ngày lễ quan trọng nhất của Trung Quốc.', 'Spring Festival is the most important holiday in China.')),
    W('节', 'tiết', 'ngày lễ; tiết học', 'festival; period', 'noun', S('今天下午有两节课。', 'Jīntiān xiàwǔ yǒu liǎng jié kè.', 'Chiều nay có hai tiết học.', 'There are two classes this afternoon.'), py='jié'),
    W('过节', 'quá tiết', 'đón lễ', 'to celebrate a festival', 'verb', S('过节的时候我们一家人吃饭。', 'Guòjié de shíhou wǒmen yì jiā rén chī fàn.', 'Ngày lễ cả nhà chúng tôi cùng ăn cơm.', 'On holidays the whole family eats together.')),
    W('新年', 'tân niên', 'năm mới', 'New Year', 'noun', S('新年快乐！', 'Xīnnián kuàilè!', 'Chúc mừng năm mới!', 'Happy New Year!')),
]
fix_examples(zh_words, {
    '坐公交车要给老人让座。': S('我们要关心老人。', 'Wǒmen yào guānxīn lǎorén.', 'Chúng ta phải quan tâm người già.', 'We should care for the elderly.'),
    '我们俩的关系很好。': S('我们的关系很好。', 'Wǒmen de guānxi hěn hǎo.', 'Quan hệ của chúng tôi rất tốt.', 'We get on very well.'),
    '我是在河内出生的。': S('我是在越南出生的。', 'Wǒ shì zài Yuènán chūshēng de.', 'Tôi sinh ra ở Việt Nam.', 'I was born in Vietnam.'),
    '我家养了一只猫。': S('奶奶养了很多鸡。', 'Nǎinai yǎng le hěn duō jī.', 'Bà nuôi rất nhiều gà.', 'Grandma keeps lots of chickens.'),
    '春节是中国最重要的节日。': S('新年是中国很重要的节日。', 'Xīnnián shì Zhōngguó hěn zhòngyào de jiérì.', 'Năm mới là ngày lễ rất quan trọng ở Trung Quốc.', 'New Year is a very important holiday in China.'),
})

zh_grammar = [
    G('zh.hsk3.g.shi-de', 'Nhấn mạnh khi nào, ở đâu, thế nào: 是 … 的', 'Emphasis: 是 … 的',
      'Chủ ngữ + 是 + thời gian / nơi / cách thức / người + động từ + 的',
      'Dùng cho việc ĐÃ xảy ra, khi muốn nhấn mạnh chi tiết: 我是去年来的 (tôi đến vào NĂM NGOÁI), 他是坐飞机来的 (anh ấy đến BẰNG MÁY BAY). Phủ định: 不是 … 的.',
      '是…的 highlights when/where/how a past event happened.',
      [S('你是什么时候出生的？', 'Nǐ shì shénme shíhou chūshēng de?', 'Bạn sinh năm nào?', 'When were you born?'),
       S('我们是在图书馆认识的。', 'Wǒmen shì zài túshūguǎn rènshi de.', 'Chúng tôi quen nhau ở thư viện.', 'We met at the library.'),
       S('我不是一个人来的。', 'Wǒ bú shì yí gè rén lái de.', 'Tôi không đến một mình.', "I didn't come alone.")],
      [('c', '他', '是', '坐高铁来的。', ['是', '在', '把'], 'Anh ấy đến bằng tàu cao tốc.', 'He came by high-speed train.'),
       ('o', '这个蛋糕是妈妈做的。', 'Cái bánh này do mẹ làm.', 'Mum made this cake.')]),
    G('zh.hsk3.g.gen-jianmian', 'Làm gì cùng ai: 跟 + người + 见面 / 结婚 / 聊天儿', 'With someone: 跟 + person + verb',
      '跟 + người + 见面 / 结婚 / 聊天儿 / 一起 + động từ',
      'Một số động từ không mang tân ngữ chỉ người, phải dùng 跟 đứng trước: 跟她结婚 (không nói 结婚她), 跟朋友见面, 跟妈妈聊天儿.',
      'These verbs take the person via 跟.',
      [S('我明天跟老同学见面。', 'Wǒ míngtiān gēn lǎo tóngxué jiànmiàn.', 'Mai tôi gặp bạn học cũ.', "I'm meeting an old classmate tomorrow."),
       S('他跟一个中国女孩儿结婚了。', 'Tā gēn yí gè Zhōngguó nǚháir jiéhūn le.', 'Anh ấy cưới một cô gái Trung Quốc.', 'He married a Chinese girl.')],
      [('c', '我想', '跟', '你聊天儿。', ['跟', '给', '对'], 'Tôi muốn nói chuyện với bạn.', 'I want to chat with you.'),
       ('o', '我们在门口见面吧。', 'Mình gặp nhau ở cửa nhé.', "Let's meet at the door.")]),
    G('zh.hsk3.g.dui', 'Đối với ai: 对 + người + tính từ', 'Towards someone: 对 + person',
      '对 + người / việc + 很 + 热情 / 好 / 关心 …',
      '对 chỉ thái độ hướng về ai: 他对我很好 (anh ấy tốt với tôi), 老师对学生很热情. Cũng dùng với 感兴趣 đã học.',
      '对 marks who an attitude is directed at.',
      [S('邻居对我们很热情。', 'Línjū duì wǒmen hěn rèqíng.', 'Hàng xóm rất nhiệt tình với chúng tôi.', 'Our neighbours are very welcoming.')],
      [('c', '奶奶', '对', '我特别好。', ['对', '跟', '离'], 'Bà đặc biệt tốt với tôi.', 'Grandma is especially kind to me.'),
       ('o', '老师对我们很关心。', 'Thầy rất quan tâm chúng tôi.', 'The teacher really cares about us.')]),
]

zh_readings = [
    R('zh.hsk3.r.laotongxue', 'Gặp lại bạn cũ', 'Meeting an old friend', [
        (None, '上个星期我在商场遇见了一个女生，我觉得我认得她。', 'Shàng gè xīngqī wǒ zài shāngchǎng yùjiàn le yí gè nǚshēng, wǒ juéde wǒ rènde tā.', 'Tuần trước tôi gặp một bạn nữ ở trung tâm thương mại, thấy như quen.', 'Last week I saw a girl at the mall I thought I knew.'),
        (None, '她是我的初中同学，我们是在越南认识的。', 'Tā shì wǒ de chūzhōng tóngxué, wǒmen shì zài Yuènán rènshi de.', 'Cô ấy là bạn cấp hai của tôi, chúng tôi quen nhau ở Việt Nam.', 'She was my junior-high classmate; we met in Vietnam.'),
        (None, '她现在跟一个中国人结婚了，在北京生活。', 'Tā xiànzài gēn yí gè Zhōngguó rén jiéhūn le, zài Běijīng shēnghuó.', 'Giờ cô ấy đã cưới một người Trung Quốc và sống ở Bắc Kinh.', "She's now married to a Chinese man and lives in Beijing."),
        (None, '我们聊天儿聊了两个小时，心里特别高兴。', 'Wǒmen liáotiānr liáo le liǎng gè xiǎoshí, xīnli tèbié gāoxìng.', 'Chúng tôi trò chuyện hai tiếng, trong lòng vui lắm.', 'We chatted for two hours and I was thrilled.'),
    ], [('Hai người quen nhau ở đâu?', 'Where did they first meet?', [('Việt Nam', 'Vietnam'), ('Bắc Kinh', 'Beijing')], 0),
        ('Họ nói chuyện bao lâu?', 'How long did they chat?', [('Hai tiếng', 'Two hours'), ('Mười phút', 'Ten minutes')], 0)]),
]

write(10, 'Gia đình và quan hệ', 'Family and relationships', zh_words, zh_grammar, zh_readings)
