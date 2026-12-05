import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-16.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('目标', 'mục tiêu', 'mục tiêu', 'goal', 'noun', '我的目标是通过考试。', 'Wǒ de mùbiāo shì tōngguò kǎoshì.', 'Mục tiêu của tôi là thi đỗ.', 'My goal is to pass the exam.'),
    w('目的', 'mục đích', 'mục đích', 'purpose', 'noun', '你学中文的目的是什么？', 'Nǐ xué Zhōngwén de mùdì shì shénme?', 'Bạn học tiếng Trung để làm gì?', 'What is your purpose in learning Chinese?'),
    w('梦想', 'mộng tưởng', 'ước mơ', 'dream', 'noun', '我的梦想是当医生。', 'Wǒ de mèngxiǎng shì dāng yīshēng.', 'Ước mơ của tôi là làm bác sĩ.', 'My dream is to be a doctor.'),
    w('将来', 'tương lai', 'tương lai', 'future', 'noun', '将来你想做什么？', 'Jiānglái nǐ xiǎng zuò shénme?', 'Sau này bạn muốn làm gì?', 'What do you want to do in the future?'),
    w('将', 'tương', 'sẽ (văn viết)', 'will', 'adverb', '会议将在下午举行。', 'Huìyì jiāng zài xiàwǔ jǔxíng.', 'Họp sẽ tổ chức buổi chiều.', 'The meeting will be held in the afternoon.', py='jiāng'),
    w('将要', 'tương yếu', 'sắp', 'be about to', 'adverb', '他将要去国外工作。', 'Tā jiāngyào qù guówài gōngzuò.', 'Anh ấy sắp ra nước ngoài làm việc.', 'He is about to work abroad.'),
    w('举行', 'cử hành', 'tổ chức (trang trọng)', 'to hold', 'verb', '比赛在北京举行。', 'Bǐsài zài Běijīng jǔxíng.', 'Trận đấu tổ chức ở Bắc Kinh.', 'The match is held in Beijing.'),
    w('今后', 'kim hậu', 'từ nay về sau', 'from now on', 'noun', '今后我会更认真。', 'Jīnhòu wǒ huì gèng rènzhēn.', 'Từ nay tôi sẽ nghiêm túc hơn.', "I'll be more careful from now on."),
    w('美好', 'mỹ hảo', 'tốt đẹp', 'fine; happy', 'adjective', '祝你有一个美好的将来。', 'Zhù nǐ yǒu yí gè měihǎo de jiānglái.', 'Chúc bạn tương lai tươi đẹp.', 'I wish you a bright future.'),
    w('面对', 'diện đối', 'đối mặt', 'to face', 'verb', '我们要勇敢面对问题。', 'Wǒmen yào yǒnggǎn miànduì wèntí.', 'Cần dũng cảm đối mặt vấn đề.', 'Face problems bravely.'),
    w('困难', 'khốn nan', 'khó khăn', 'difficulty', 'noun', '学中文有一些困难。', 'Xué Zhōngwén yǒu yìxiē kùnnan.', 'Học tiếng Trung có vài khó khăn.', 'Learning Chinese has its difficulties.', py='kùnnan'),
    w('放弃', 'phóng khí', 'từ bỏ', 'to give up', 'verb', '别放弃，再试一次。', 'Bié fàngqì, zài shì yí cì.', 'Đừng bỏ, thử lần nữa.', "Don't give up; try once more."),
    w('最终', 'tối chung', 'cuối cùng', 'ultimately', 'adverb', '他最终成功了。', 'Tā zuìzhōng chénggōng le.', 'Cuối cùng anh ấy thành công.', 'He succeeded in the end.'),
    w('基础', 'cơ sở', 'nền tảng', 'foundation', 'noun', '语法是学语言的基础。', 'Yǔfǎ shì xué yǔyán de jīchǔ.', 'Ngữ pháp là nền tảng học ngoại ngữ.', 'Grammar is the foundation of language study.'),
    w('基本', 'cơ bản', 'cơ bản', 'basic', 'adjective', '这是最基本的要求。', 'Zhè shì zuì jīběn de yāoqiú.', 'Đây là yêu cầu cơ bản nhất.', 'This is the most basic requirement.'),
    w('基本上', 'cơ bản thượng', 'về cơ bản', 'basically', 'adverb', '工作基本上做完了。', 'Gōngzuò jīběnshang zuò wán le.', 'Công việc cơ bản đã xong.', 'The work is basically done.', py='jīběnshang'),
    w('及时', 'cập thời', 'kịp thời', 'in time', 'adverb', '有问题请及时告诉我。', 'Yǒu wèntí qǐng jíshí gàosu wǒ.', 'Có vấn đề báo tôi kịp thời.', 'Tell me promptly if there is a problem.'),
    w('加快', 'gia khoái', 'tăng tốc', 'to speed up', 'verb', '我们要加快速度。', 'Wǒmen yào jiākuài sùdù.', 'Ta phải tăng tốc.', 'We need to speed up.'),
    w('加强', 'gia cường', 'tăng cường', 'to strengthen', 'verb', '我要加强听力练习。', 'Wǒ yào jiāqiáng tīnglì liànxí.', 'Tôi cần tăng cường luyện nghe.', 'I must step up my listening practice.'),
    w('加入', 'gia nhập', 'gia nhập', 'to join', 'verb', '欢迎加入我们的球队。', 'Huānyíng jiārù wǒmen de qiúduì.', 'Chào mừng vào đội.', 'Welcome to our team.'),
    w('加上', 'gia thượng', 'cộng thêm', 'plus', 'verb', '天气不好，加上堵车，我迟到了。', 'Tiānqì bù hǎo, jiāshàng dǔchē, wǒ chídào le.', 'Trời xấu lại tắc đường nên tôi muộn.', 'Bad weather plus traffic made me late.'),
    w('进入', 'tiến nhập', 'đi vào', 'to enter', 'verb', '他们进入了会议室。', 'Tāmen jìnrù le huìyìshì.', 'Họ vào phòng họp.', 'They went into the meeting room.'),
    w('建议', 'kiến nghị', 'đề nghị, khuyên', 'to suggest; advice', 'verb', '我建议你早一点儿去。', 'Wǒ jiànyì nǐ zǎo yìdiǎnr qù.', 'Mình khuyên bạn đi sớm chút.', 'I suggest you go a bit early.'),
    w('意见', 'ý kiến', 'ý kiến', 'opinion', 'noun', '大家有什么意见？', 'Dàjiā yǒu shénme yìjiàn?', 'Mọi người có ý kiến gì?', 'Any views, everyone?'),
    w('主意', 'chủ ý', 'ý định, sáng kiến', 'idea', 'noun', '这是个好主意。', 'Zhè shì gè hǎo zhǔyi.', 'Ý này hay đấy.', "That's a good idea.", py='zhǔyi'),
    w('反对', 'phản đối', 'phản đối', 'to oppose', 'verb', '父母反对他的决定。', 'Fùmǔ fǎnduì tā de juédìng.', 'Bố mẹ phản đối quyết định của anh ấy.', 'His parents oppose his decision.'),
    w('能否', 'năng phủ', 'có thể … không', 'whether it is possible', 'other', '请问能否帮个忙？', 'Qǐngwèn néngfǒu bāng gè máng?', 'Xin hỏi có thể giúp một tay không?', 'Might you be able to help?'),
    w('能够', 'năng câu', 'có thể, đủ khả năng', 'to be able to', 'verb', '他能够用中文工作。', 'Tā nénggòu yòng Zhōngwén gōngzuò.', 'Anh ấy làm việc được bằng tiếng Trung.', 'He can work in Chinese.', py='nénggòu'),
    w('方式', 'phương thức', 'cách thức', 'way; manner', 'noun', '每个人的生活方式不同。', 'Měi gè rén de shēnghuó fāngshì bùtóng.', 'Lối sống mỗi người khác nhau.', 'Everyone lives differently.'),
    w('方面', 'phương diện', 'mặt, phương diện', 'aspect', 'noun', '他在音乐方面很强。', 'Tā zài yīnyuè fāngmiàn hěn qiáng.', 'Về âm nhạc anh ấy rất giỏi.', 'He is strong in music.'),
    w('做法', 'tố pháp', 'cách làm', 'method', 'noun', '我同意你的做法。', 'Wǒ tóngyì nǐ de zuòfǎ.', 'Tôi đồng ý cách làm của bạn.', 'I agree with your approach.'),
    w('作用', 'tác dụng', 'tác dụng', 'effect; role', 'noun', '运动对健康的作用很大。', 'Yùndòng duì jiànkāng de zuòyòng hěn dà.', 'Vận động tác động lớn đến sức khỏe.', 'Exercise does a great deal for health.'),
    w('效果', 'hiệu quả', 'hiệu quả', 'result; effect', 'noun', '这个办法效果很好。', 'Zhège bànfǎ xiàoguǒ hěn hǎo.', 'Cách này hiệu quả tốt.', 'This method works well.'),
    w('有效', 'hữu hiệu', 'có hiệu quả, còn hạn', 'effective; valid', 'adjective', '这张票三天内有效。', 'Zhè zhāng piào sān tiān nèi yǒuxiào.', 'Vé này có giá trị trong ba ngày.', 'This ticket is valid for three days.'),
    w('起到', 'khởi đáo', 'có được (tác dụng)', 'to have (an effect)', 'verb', '老师的鼓励起到了很大的作用。', 'Lǎoshī de gǔlì qǐdào le hěn dà de zuòyòng.', 'Lời động viên của thầy có tác dụng lớn.', "The teacher's encouragement made a big difference."),
    w('作为', 'tác vi', 'với tư cách là', 'as', 'other', '作为学生，应该认真学习。', 'Zuòwéi xuésheng, yīnggāi rènzhēn xuéxí.', 'Là học sinh thì nên học nghiêm túc.', 'As a student, you should study properly.'),
    w('用来', 'dụng lai', 'dùng để', 'used to', 'verb', '这个房间用来开会。', 'Zhège fángjiān yònglái kāihuì.', 'Phòng này dùng để họp.', 'This room is used for meetings.'),
    w('用于', 'dụng ư', 'dùng vào', 'used for', 'verb', '这些钱用于教育。', 'Zhèxiē qián yòngyú jiàoyù.', 'Số tiền này dùng cho giáo dục.', 'This money is for education.'),
    w('总结', 'tổng kết', 'tổng kết', 'to summarise', 'verb', '请总结一下今天的内容。', 'Qǐng zǒngjié yíxià jīntiān de nèiróng.', 'Hãy tóm tắt nội dung hôm nay.', "Please sum up today's content."),
    w('内容', 'nội dung', 'nội dung', 'content', 'noun', '这本书的内容很丰富。', 'Zhè běn shū de nèiróng hěn fēngfù.', 'Nội dung sách phong phú.', 'The book is rich in content.'),
    w('重点', 'trọng điểm', 'trọng tâm', 'key point', 'noun', '这是考试的重点。', 'Zhè shì kǎoshì de zhòngdiǎn.', 'Đây là trọng tâm thi.', 'This is the key point for the exam.'),
    w('专门', 'chuyên môn', 'riêng, chuyên', 'specially', 'adverb', '我专门来看你。', 'Wǒ zhuānmén lái kàn nǐ.', 'Mình cất công đến thăm bạn.', 'I came specially to see you.'),
    w('直接', 'trực tiếp', 'trực tiếp; thẳng', 'direct', 'adjective', '你可以直接问他。', 'Nǐ kěyǐ zhíjiē wèn tā.', 'Bạn hỏi thẳng anh ấy được.', 'You can ask him directly.'),
    w('正式', 'chính thức', 'chính thức', 'formal; official', 'adjective', '我下个月正式上班。', 'Wǒ xià gè yuè zhèngshì shàngbān.', 'Tháng sau tôi chính thức đi làm.', 'I officially start work next month.'),
    w('证明', 'chứng minh', 'chứng minh; giấy xác nhận', 'to prove; proof', 'verb', '事实证明他是对的。', 'Shìshí zhèngmíng tā shì duì de.', 'Thực tế chứng minh anh ấy đúng.', 'Events proved him right.'),
    w('事实', 'sự thực', 'sự thật', 'fact', 'noun', '这是一个事实。', 'Zhè shì yí gè shìshí.', 'Đây là sự thật.', 'This is a fact.'),
    w('符合', 'phù hợp', 'phù hợp với', 'to meet; accord with', 'verb', '他符合公司的要求。', 'Tā fúhé gōngsī de yāoqiú.', 'Anh ấy đáp ứng yêu cầu công ty.', "He meets the company's requirements."),
    w('复杂', 'phức tạp', 'phức tạp', 'complicated', 'adjective', '这个问题很复杂。', 'Zhège wèntí hěn fùzá.', 'Vấn đề này phức tạp.', 'This problem is complicated.'),
]

zh_grammar = [
    G('zh.hsk4.g.zuowei', 'Với tư cách …: 作为', 'As: 作为',
      '作为 + vai trò，chủ ngữ + nhận xét',
      'Nêu thân phận rồi nói điều nên làm hay cảm nghĩ. Đặt đầu câu.',
      'States the role first.',
      [S('作为父母，他们很重视孩子的健康。', 'Zuòwéi fùmǔ, tāmen hěn zhòngshì háizi de jiànkāng.', 'Là bố mẹ, họ rất coi trọng sức khỏe con.', "As parents, they care a lot about the child's health.")],
      [('c', '', '作为', '经理，他负责整个部门。', ['作为', '按照', '由于'], 'Là quản lý, anh ấy phụ trách cả phòng.', 'As manager he is in charge of the whole department.'),
       ('o', '作为朋友我应该帮助你。', 'Là bạn, mình nên giúp bạn.', 'As your friend I should help you.')]),
    G('zh.hsk4.g.jiashang', 'Thêm vào đó: A，加上 B', 'On top of that: 加上',
      'Nguyên nhân A，加上 nguyên nhân B，(所以) kết quả',
      'Cộng dồn hai nguyên nhân dẫn đến một kết quả.',
      'Stacks reasons.',
      [S('房子很小，加上房租贵，他决定换一个地方。', 'Fángzi hěn xiǎo, jiāshàng fángzū guì, tā juédìng huàn yí gè dìfang.', 'Nhà nhỏ lại đắt, anh ấy quyết đổi chỗ.', 'The flat was small and dear, so he decided to move.')],
      [('c', '工作忙，', '加上', '身体不好，她很累。', ['加上', '除了', '为了'], 'Việc bận lại thêm sức yếu, cô ấy rất mệt.', 'Busy and unwell, she is exhausted.'),
       ('o', '天气不好加上没有车，我们就不去了。', 'Trời xấu lại không có xe nên không đi.', 'Bad weather and no car, so we did not go.')]),
    G('zh.hsk4.g.yonglai', 'Công dụng: 用来 và 用于', 'Used for: 用来 / 用于',
      'Vật + 用来 + động từ · Vật + 用于 + lĩnh vực',
      '用来 theo sau là việc làm; 用于 theo sau là lĩnh vực, mục đích, văn viết hơn.',
      '用来 + verb; 用于 + field.',
      [S('这笔钱用来买书。', 'Zhè bǐ qián yònglái mǎi shū.', 'Khoản này dùng để mua sách.', 'This money is for buying books.')],
      [('c', '这个机器', '用于', '医学研究。', ['用于', '对于', '由于'], 'Máy này dùng cho nghiên cứu y học.', 'This machine is used in medical research.'),
       ('o', '这台电脑是用来工作的。', 'Máy tính này dùng để làm việc.', 'This computer is for work.')]),
]
zh_grammar[2]['examples'] = [{'text': '这些钱用来买书。', 'pinyin': 'Zhèxiē qián yònglái mǎi shū.', 'vi': 'Tiền này dùng để mua sách.', 'en': 'This money is for buying books.'}]
zh_grammar[2]['exercises'][0] = {'type': 'cloze', 'before': '这个办法可以', 'after': '很多方面。', 'answer': '用于', 'options': ['用于', '对于', '由于'], 'vi': 'Cách này áp dụng được cho nhiều mặt.', 'en': 'This method can be applied in many areas.'}

zh_readings = [
    R('zh.hsk4.r.mubiao', 'Bài đọc: Mục tiêu của tôi', 'Reading: My goal', [
        (None, '我的目标是明年通过考试。', 'Wǒ de mùbiāo shì míngnián tōngguò kǎoshì.', 'Mục tiêu của tôi là năm sau thi đỗ.', 'My goal is to pass the exam next year.'),
        (None, '我的基础不太好，加上工作忙，有很多困难。', 'Wǒ de jīchǔ bú tài hǎo, jiāshàng gōngzuò máng, yǒu hěn duō kùnnan.', 'Nền tảng chưa tốt, lại bận việc nên nhiều khó khăn.', 'My foundation is weak and I am busy, so it is hard.'),
        (None, '老师建议我每天按时学习，加强听力。', 'Lǎoshī jiànyì wǒ měi tiān ànshí xuéxí, jiāqiáng tīnglì.', 'Thầy khuyên học đúng giờ mỗi ngày, tăng cường nghe.', 'My teacher advises studying on schedule daily and working on listening.'),
        (None, '这个办法很有效，我不会放弃。', 'Zhège bànfǎ hěn yǒuxiào, wǒ bú huì fàngqì.', 'Cách này hiệu quả, tôi sẽ không bỏ cuộc.', "It works, and I won't give up."),
    ], [('Mục tiêu là gì?', 'What is the goal?', [('Thi đỗ vào năm sau', 'Pass the exam next year'), ('Đổi việc', 'Change jobs')], 0),
        ('Thầy khuyên tăng cường gì?', 'What should be strengthened?', [('Nghe', 'Listening'), ('Viết', 'Writing')], 0)]),
]

write(16, 'Mục tiêu và kế hoạch', 'Goals and plans', zh_words, zh_grammar, zh_readings)
