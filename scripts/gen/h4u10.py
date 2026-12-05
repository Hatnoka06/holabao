import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-10.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('心', 'tâm', 'tim, lòng', 'heart; mind', 'noun', '她是一个好心的人。', 'Tā shì yí gè hǎoxīn de rén.', 'Cô ấy là người tốt bụng.', 'She is a kind-hearted person.', py='xīn', slug='xin-heart'),
    w('心情', 'tâm tình', 'tâm trạng', 'mood', 'noun', '我今天心情很好。', 'Wǒ jīntiān xīnqíng hěn hǎo.', 'Hôm nay tâm trạng tôi tốt.', "I'm in a good mood today."),
    w('内心', 'nội tâm', 'trong lòng', 'innermost being', 'noun', '他内心很高兴。', 'Tā nèixīn hěn gāoxìng.', 'Trong lòng anh ấy rất vui.', 'Deep down he is delighted.'),
    w('愉快', 'du khoái', 'vui vẻ', 'pleasant', 'adjective', '祝你周末愉快。', 'Zhù nǐ zhōumò yúkuài.', 'Chúc cuối tuần vui vẻ.', 'Have a pleasant weekend.'),
    w('兴奋', 'hưng phấn', 'phấn khích', 'excited', 'adjective', '孩子们兴奋得睡不着。', 'Háizimen xīngfèn de shuì bù zháo.', 'Bọn trẻ phấn khích không ngủ được.', 'The children are too excited to sleep.'),
    w('激动', 'kích động', 'xúc động, hồi hộp', 'stirred; excited', 'adjective', '听到这个消息，她很激动。', 'Tīng dào zhège xiāoxi, tā hěn jīdòng.', 'Nghe tin này cô ấy rất xúc động.', 'She was thrilled at the news.'),
    w('得意', 'đắc ý', 'đắc ý', 'pleased with yourself', 'adjective', '他考了第一，很得意。', 'Tā kǎo le dì yī, hěn déyì.', 'Cậu ấy đứng nhất, đắc ý lắm.', 'He came top and is very pleased with himself.'),
    w('吃惊', 'ngật kinh', 'ngạc nhiên', 'surprised', 'adjective', '这个结果让我很吃惊。', 'Zhège jiéguǒ ràng wǒ hěn chījīng.', 'Kết quả này làm tôi ngạc nhiên.', 'The result surprised me.'),
    w('结果', 'kết quả', 'kết quả', 'result', 'noun', '考试结果出来了。', 'Kǎoshì jiéguǒ chūlai le.', 'Có kết quả thi rồi.', 'The exam results are out.'),
    w('失望', 'thất vọng', 'thất vọng', 'disappointed', 'adjective', '别让父母失望。', 'Bié ràng fùmǔ shīwàng.', 'Đừng làm bố mẹ thất vọng.', "Don't let your parents down."),
    w('后悔', 'hậu hối', 'hối hận', 'to regret', 'verb', '我很后悔没有早一点儿来。', 'Wǒ hěn hòuhuǐ méiyǒu zǎo yìdiǎnr lái.', 'Tôi tiếc là không đến sớm hơn.', 'I regret not coming earlier.'),
    w('可惜', 'khả tích', 'đáng tiếc', 'a pity', 'adjective', '你不能来，太可惜了。', 'Nǐ bù néng lái, tài kěxī le.', 'Bạn không đến được, tiếc quá.', "What a pity you can't come."),
    w('烦', 'phiền', 'bực, phiền', 'annoyed', 'adjective', '我现在很烦，别问了。', 'Wǒ xiànzài hěn fán, bié wèn le.', 'Mình đang bực, đừng hỏi.', "I'm irritated; stop asking.", py='fán'),
    w('烦恼', 'phiền não', 'phiền não', 'worry', 'noun', '每个人都有自己的烦恼。', 'Měi gè rén dōu yǒu zìjǐ de fánnǎo.', 'Ai cũng có nỗi phiền riêng.', 'Everyone has their worries.'),
    w('无聊', 'vô liêu', 'chán; vô vị', 'bored; boring', 'adjective', '一个人在家很无聊。', 'Yí gè rén zài jiā hěn wúliáo.', 'Ở nhà một mình chán lắm.', "It's boring at home alone."),
    w('讨厌', 'thảo yếm', 'ghét', 'to dislike', 'verb', '我讨厌下雨天。', 'Wǒ tǎoyàn xiàyǔtiān.', 'Tôi ghét ngày mưa.', 'I hate rainy days.'),
    w('羡慕', 'tiện mộ', 'ngưỡng mộ, ghen tị', 'to envy', 'verb', '我很羡慕你的工作。', 'Wǒ hěn xiànmù nǐ de gōngzuò.', 'Mình thèm có công việc như bạn.', 'I envy you your job.'),
    w('害羞', 'hại tu', 'ngại ngùng', 'shy', 'adjective', '她第一次见面很害羞。', 'Tā dì yī cì jiànmiàn hěn hàixiū.', 'Lần đầu gặp cô ấy rất ngại.', 'She was shy at the first meeting.'),
    w('敢', 'cảm (dám)', 'dám', 'to dare', 'verb', '你敢一个人去吗？', 'Nǐ gǎn yí gè rén qù ma?', 'Bạn dám đi một mình không?', 'Do you dare go alone?', py='gǎn'),
    w('勇敢', 'dũng cảm', 'dũng cảm', 'brave', 'adjective', '你真勇敢！', 'Nǐ zhēn yǒnggǎn!', 'Bạn dũng cảm thật!', "You're really brave!"),
    w('诚实', 'thành thật', 'trung thực', 'honest', 'adjective', '他是一个诚实的人。', 'Tā shì yí gè chéngshí de rén.', 'Anh ấy là người trung thực.', 'He is an honest man.'),
    w('幽默', 'u mặc (hài hước)', 'hài hước', 'humorous', 'adjective', '我们老师很幽默。', 'Wǒmen lǎoshī hěn yōumò.', 'Thầy chúng tôi rất hài hước.', 'Our teacher is very funny.'),
    w('活泼', 'hoạt bát', 'hoạt bát', 'lively', 'adjective', '这个小女孩儿很活泼。', 'Zhège xiǎo nǚháir hěn huópo.', 'Bé gái này rất hoạt bát.', 'This little girl is very lively.', py='huópo'),
    w('懒', 'lãn', 'lười', 'lazy', 'adjective', '周末我很懒，不想出门。', 'Zhōumò wǒ hěn lǎn, bù xiǎng chūmén.', 'Cuối tuần tôi lười, không muốn ra ngoài.', "I'm lazy at weekends and stay in.", py='lǎn'),
    w('粗心', 'thô tâm', 'cẩu thả', 'careless', 'adjective', '他太粗心了，又忘带钥匙了。', 'Tā tài cūxīn le, yòu wàng dài yàoshi le.', 'Anh ấy đãng trí quá, lại quên chìa khóa.', 'He is so careless: forgot his keys again.'),
    w('细心', 'tế tâm', 'cẩn thận, chu đáo', 'attentive', 'adjective', '护士很细心。', 'Hùshi hěn xìxīn.', 'Y tá rất chu đáo.', 'The nurse is very attentive.'),
    w('粗', 'thô', 'to, thô', 'thick; coarse', 'adjective', '这棵树很粗。', 'Zhè kē shù hěn cū.', 'Cây này thân to.', 'This tree is very thick.', py='cū'),
    w('细', 'tế', 'mảnh, nhỏ', 'thin; fine', 'adjective', '这条路很细很长。', 'Zhè tiáo lù hěn xì hěn cháng.', 'Con đường này hẹp và dài.', 'This path is narrow and long.', py='xì'),
    w('仔细', 'tử tế (kỹ lưỡng)', 'kỹ lưỡng', 'careful', 'adjective', '请仔细看一看。', 'Qǐng zǐxì kàn yi kàn.', 'Hãy xem cho kỹ.', 'Please look carefully.'),
    w('冷静', 'lãnh tĩnh', 'bình tĩnh', 'calm', 'adjective', '别急，冷静一下。', 'Bié jí, lěngjìng yíxià.', 'Đừng vội, bình tĩnh lại.', "Don't rush, calm down."),
    w('自信', 'tự tín', 'tự tin', 'confident', 'adjective', '她说话很自信。', 'Tā shuōhuà hěn zìxìn.', 'Cô ấy nói rất tự tin.', 'She speaks with confidence.'),
    w('信心', 'tín tâm', 'lòng tin', 'confidence', 'noun', '我对考试很有信心。', 'Wǒ duì kǎoshì hěn yǒu xìnxīn.', 'Tôi tự tin về kỳ thi.', "I'm confident about the exam."),
    w('骄傲', 'kiêu ngạo', 'kiêu ngạo; tự hào', 'proud', 'adjective', '父母为他感到骄傲。', 'Fùmǔ wèi tā gǎndào jiāo’ào.', 'Bố mẹ tự hào về anh ấy.', 'His parents are proud of him.', py="jiāo'ào", bridge=('骄傲 vừa là "kiêu ngạo" vừa là "tự hào".', 'Both "arrogant" and "proud".')),
    w('厉害', 'lệ hại', 'giỏi, ghê gớm', 'formidable; awesome', 'adjective', '你的中文太厉害了！', 'Nǐ de Zhōngwén tài lìhai le!', 'Tiếng Trung của bạn đỉnh quá!', 'Your Chinese is amazing!', py='lìhai'),
    w('礼貌', 'lễ mạo', 'lịch sự', 'polite; manners', 'adjective', '这个孩子很有礼貌。', 'Zhège háizi hěn yǒu lǐmào.', 'Đứa bé này rất lễ phép.', 'This child has good manners.'),
    w('态度', 'thái độ', 'thái độ', 'attitude', 'noun', '服务员的态度很好。', 'Fúwùyuán de tàidu hěn hǎo.', 'Thái độ phục vụ rất tốt.', 'The staff are very pleasant.', py='tàidu'),
    w('表现', 'biểu hiện', 'thể hiện', 'performance; to show', 'noun', '他最近表现很好。', 'Tā zuìjìn biǎoxiàn hěn hǎo.', 'Dạo này cậu ấy thể hiện tốt.', 'He has been doing well lately.'),
    w('表示', 'biểu thị', 'bày tỏ', 'to express', 'verb', '他表示同意。', 'Tā biǎoshì tóngyì.', 'Anh ấy tỏ ý đồng ý.', 'He expressed agreement.'),
    w('表扬', 'biểu dương', 'khen ngợi', 'to praise', 'verb', '老师表扬了他。', 'Lǎoshī biǎoyáng le tā.', 'Thầy khen cậu ấy.', 'The teacher praised him.'),
    w('批评', 'phê bình', 'phê bình', 'to criticise', 'verb', '经理批评了我。', 'Jīnglǐ pīpíng le wǒ.', 'Quản lý phê bình tôi.', 'The manager told me off.'),
    w('鼓励', 'cổ lệ', 'động viên', 'to encourage', 'verb', '父母常常鼓励我。', 'Fùmǔ chángcháng gǔlì wǒ.', 'Bố mẹ hay động viên tôi.', 'My parents often encourage me.'),
    w('感谢', 'cảm tạ', 'cảm ơn (trang trọng)', 'to thank', 'verb', '感谢你的帮助。', 'Gǎnxiè nǐ de bāngzhù.', 'Cảm ơn sự giúp đỡ của bạn.', 'Thank you for your help.'),
    w('优点', 'ưu điểm', 'ưu điểm', 'strength; merit', 'noun', '每个人都有优点。', 'Měi gè rén dōu yǒu yōudiǎn.', 'Ai cũng có ưu điểm.', 'Everyone has strengths.'),
    w('缺点', 'khuyết điểm', 'khuyết điểm', 'shortcoming', 'noun', '我最大的缺点是粗心。', 'Wǒ zuì dà de quēdiǎn shì cūxīn.', 'Khuyết điểm lớn nhất của tôi là cẩu thả.', 'My biggest fault is carelessness.'),
    w('开玩笑', 'khai ngoạn tiếu', 'nói đùa', 'to joke', 'verb', '别生气，我是开玩笑的。', 'Bié shēngqì, wǒ shì kāi wánxiào de.', 'Đừng giận, mình đùa thôi.', "Don't be cross, I was joking.", py='kāi wánxiào'),
    w('笑话', 'tiếu thoại', 'chuyện cười', 'joke', 'noun', '他给我们讲了一个笑话。', 'Tā gěi wǒmen jiǎng le yí gè xiàohua.', 'Anh ấy kể một chuyện cười.', 'He told us a joke.', py='xiàohua'),
    w('好笑', 'hảo tiếu', 'buồn cười', 'funny', 'adjective', '这个笑话一点儿也不好笑。', 'Zhège xiàohua yìdiǎnr yě bù hǎoxiào.', 'Chuyện này chẳng buồn cười tí nào.', "That joke isn't funny at all."),
    w('竟然', 'cánh nhiên', 'không ngờ lại', 'unexpectedly', 'adverb', '他竟然忘了自己的生日。', 'Tā jìngrán wàng le zìjǐ de shēngrì.', 'Anh ấy quên cả sinh nhật mình.', 'He actually forgot his own birthday.'),
    w('难道', 'nan đạo', 'chẳng lẽ', "don't tell me", 'adverb', '难道你不知道吗？', 'Nándào nǐ bù zhīdào ma?', 'Chẳng lẽ bạn không biết?', "Don't you know?"),
]

zh_grammar = [
    G('zh.hsk4.g.jingran', 'Không ngờ: 竟然', 'Surprisingly: 竟然',
      'Chủ ngữ + 竟然 + điều ngoài dự đoán',
      'Tỏ sự ngạc nhiên vì việc trái với mong đợi. Đứng sau chủ ngữ, trước động từ.',
      'Marks surprise.',
      [S('这么难的题，他竟然会做。', 'Zhème nán de tí, tā jìngrán huì zuò.', 'Bài khó thế mà cậu ấy làm được.', 'Such a hard question, and he could actually do it.')],
      [('c', '外面', '竟然', '下雪了！', ['竟然', '否则', '按照'], 'Không ngờ ngoài trời có tuyết!', "It's actually snowing outside!"),
       ('o', '他竟然一个人去了中国。', 'Không ngờ anh ấy một mình sang Trung Quốc.', 'He actually went to China alone.')]),
    G('zh.hsk4.g.nandao', 'Câu hỏi phản vấn: 难道 … 吗', 'Rhetorical: 难道 … 吗',
      '难道 + mệnh đề + 吗？',
      'Hỏi nhưng ý là khẳng định điều ngược lại: 难道你忘了吗 = bạn không thể quên chứ. Cuối câu có 吗.',
      'Expects the opposite answer.',
      [S('难道你一点儿也不后悔吗？', 'Nándào nǐ yìdiǎnr yě bú hòuhuǐ ma?', 'Chẳng lẽ bạn không hối hận chút nào?', "Don't you regret it at all?")],
      [('c', '', '难道', '你没有听说过这件事吗？', ['难道', '尽管', '即使'], 'Chẳng lẽ bạn chưa nghe chuyện này?', "Haven't you heard about this?"),
       ('o', '难道我说错了吗？', 'Chẳng lẽ mình nói sai?', 'Did I say something wrong?')]),
    G('zh.hsk4.g.yidian-ye-bu', 'Phủ định hoàn toàn: 一点儿也不', 'Not at all: 一点儿也不',
      '一点儿 + 也/都 + 不 + tính từ/động từ',
      'Nhấn mạnh "không hề": 一点儿也不累. Với việc đã không xảy ra dùng 没有: 一点儿也没有变.',
      'Emphatic negation.',
      [S('我一点儿也不害羞。', 'Wǒ yìdiǎnr yě bú hàixiū.', 'Mình không ngại tí nào.', "I'm not shy at all.")],
      [('c', '这个电影一点儿', '也', '不无聊。', ['也', '就', '才'], 'Phim này không chán chút nào.', "This film isn't boring at all."),
       ('o', '他一点儿都不懒。', 'Anh ấy không lười chút nào.', "He isn't lazy at all.")]),
]

zh_readings = [
    R('zh.hsk4.r.xingge', 'Hội thoại: Tính cách của bạn', 'Dialogue: What are you like?', [
        ('Lan', '你觉得自己最大的优点是什么？', 'Nǐ juéde zìjǐ zuì dà de yōudiǎn shì shénme?', 'Bạn thấy ưu điểm lớn nhất của mình là gì?', 'What would you say is your greatest strength?'),
        ('Minh', '我很诚实，也比较幽默。缺点是有时很粗心。', 'Wǒ hěn chéngshí, yě bǐjiào yōumò. Quēdiǎn shì yǒushí hěn cūxīn.', 'Mình trung thực, cũng hài hước. Khuyết điểm là đôi khi cẩu thả.', "I'm honest and fairly funny. My fault is being careless at times."),
        ('Lan', '难道你一点儿也不害羞吗？', 'Nándào nǐ yìdiǎnr yě bú hàixiū ma?', 'Chẳng lẽ bạn không ngại chút nào?', "Aren't you shy at all?"),
        ('Minh', '小时候很害羞，后来老师常常鼓励我。', 'Xiǎo shíhou hěn hàixiū, hòulái lǎoshī chángcháng gǔlì wǒ.', 'Hồi nhỏ nhát lắm, sau được thầy động viên.', 'I was as a child, but a teacher kept encouraging me.'),
        ('Lan', '现在你竟然这么自信，真让人羡慕。', 'Xiànzài nǐ jìngrán zhème zìxìn, zhēn ràng rén xiànmù.', 'Giờ bạn tự tin thế này, đáng ngưỡng mộ thật.', "And look how confident you are now. I'm envious."),
    ], [('Khuyết điểm của Minh là gì?', "What is Minh's fault?", [('Cẩu thả', 'Carelessness'), ('Lười', 'Laziness')], 0),
        ('Ai giúp Minh bớt ngại?', 'Who helped Minh?', [('Thầy giáo', 'A teacher'), ('Anh trai', 'A brother')], 0)]),
]

write(10, 'Cảm xúc và tính cách', 'Feelings and personality', zh_words, zh_grammar, zh_readings)
