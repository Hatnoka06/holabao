import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-03.json'
from lib import *

zh_words = [
    W('职业', 'chức nghiệp', 'nghề nghiệp', 'occupation', 'noun', S('你喜欢什么职业？', 'Nǐ xǐhuan shénme zhíyè?', 'Bạn thích nghề gì?', 'What occupation appeals to you?')),
    W('专业', 'chuyên nghiệp', 'chuyên ngành; chuyên nghiệp', 'major; professional', 'noun', S('你的专业是什么？', 'Nǐ de zhuānyè shì shénme?', 'Chuyên ngành của bạn là gì?', "What's your major?"), bridge=('专业 vừa là "chuyên ngành" vừa là "chuyên nghiệp".', 'Both "major" and "professional".')),
    W('招聘', 'chiêu sính', 'tuyển dụng', 'to recruit', 'verb', S('这家公司正在招聘。', 'Zhè jiā gōngsī zhèngzài zhāopìn.', 'Công ty này đang tuyển người.', 'This company is hiring.')),
    W('应聘', 'ứng sính', 'ứng tuyển', 'to apply for a job', 'verb', S('很多人来应聘。', 'Hěn duō rén lái yìngpìn.', 'Nhiều người đến ứng tuyển.', 'Many people came to apply.')),
    W('申请', 'thân thỉnh', 'xin, nộp đơn', 'to apply', 'verb', S('我想申请这个工作。', 'Wǒ xiǎng shēnqǐng zhège gōngzuò.', 'Tôi muốn xin công việc này.', 'I want to apply for this job.')),
    W('条件', 'điều kiện', 'điều kiện', 'condition; requirement', 'noun', S('他们的工作条件很好。', 'Tāmen de gōngzuò tiáojiàn hěn hǎo.', 'Điều kiện làm việc của họ rất tốt.', 'Their working conditions are good.')),
    W('经验', 'kinh nghiệm', 'kinh nghiệm', 'experience', 'noun', S('他有五年的工作经验。', 'Tā yǒu wǔ nián de gōngzuò jīngyàn.', 'Anh ấy có năm năm kinh nghiệm làm việc.', 'He has five years of work experience.')),
    W('经历', 'kinh lịch', 'trải nghiệm; trải qua', 'experience (event)', 'noun', S('那是一次难忘的经历。', 'Nà shì yí cì nánwàng de jīnglì.', 'Đó là một trải nghiệm khó quên.', 'It was an unforgettable experience.'), bridge=('经验 là kinh nghiệm tích lũy; 经历 là chuyện đã trải qua.', '经验 = know-how; 经历 = something you went through.')),
    W('难忘', 'nan vong', 'khó quên', 'unforgettable', 'adjective', S('这是一个难忘的夏天。', 'Zhè shì yí gè nánwàng de xiàtiān.', 'Đây là một mùa hè khó quên.', 'It was a summer to remember.')),
    W('能力', 'năng lực', 'năng lực', 'ability', 'noun', S('她的工作能力很强。', 'Tā de gōngzuò nénglì hěn qiáng.', 'Năng lực làm việc của cô ấy rất tốt.', 'She is very capable.')),
    W('强', 'cường', 'mạnh, giỏi', 'strong', 'adjective', S('他的能力比我强。', 'Tā de nénglì bǐ wǒ qiáng.', 'Năng lực anh ấy hơn tôi.', 'He is more capable than me.'), py='qiáng'),
    W('优秀', 'ưu tú', 'xuất sắc', 'outstanding', 'adjective', S('她是一个优秀的学生。', 'Tā shì yí gè yōuxiù de xuésheng.', 'Cô ấy là một học sinh xuất sắc.', 'She is an outstanding student.')),
    W('提供', 'đề cung', 'cung cấp', 'to provide', 'verb', S('公司给我们提供午饭。', 'Gōngsī gěi wǒmen tígōng wǔfàn.', 'Công ty cung cấp bữa trưa cho chúng tôi.', 'The company provides lunch.')),
    W('工资', 'công tư (lương)', 'tiền lương', 'wages; salary', 'noun', S('他的工资不太高。', 'Tā de gōngzī bú tài gāo.', 'Lương anh ấy không cao lắm.', 'His pay is not very high.')),
    W('收入', 'thu nhập', 'thu nhập', 'income', 'noun', S('今年家里的收入增加了。', 'Jīnnián jiālǐ de shōurù zēngjiā le.', 'Năm nay thu nhập gia đình tăng.', "Our household income rose this year.")),
    W('增加', 'tăng gia', 'tăng lên', 'to increase', 'verb', S('来旅游的人增加了很多。', 'Lái lǚyóu de rén zēngjiā le hěn duō.', 'Khách du lịch tăng lên nhiều.', 'Far more tourists are coming.')),
    W('加班', 'gia ban', 'làm thêm giờ', 'to work overtime', 'verb', S('今天晚上我又要加班。', 'Jīntiān wǎnshang wǒ yòu yào jiābān.', 'Tối nay tôi lại phải tăng ca.', "I'm working late again tonight.")),
    W('出差', 'xuất sai', 'đi công tác', 'to go on a business trip', 'verb', S('爸爸去上海出差了。', 'Bàba qù Shànghǎi chūchāi le.', 'Bố đi công tác ở Thượng Hải rồi.', 'Dad is away on business in Shanghai.')),
    W('打工', 'đả công', 'đi làm thêm', 'to work part-time', 'verb', S('暑假他在饭馆打工。', 'Shǔjià tā zài fànguǎn dǎgōng.', 'Nghỉ hè cậu ấy làm thêm ở quán ăn.', 'He works at a restaurant over summer.')),
    W('单位', 'đơn vị', 'cơ quan', 'workplace; unit', 'noun', S('你在哪个单位工作？', 'Nǐ zài nǎge dānwèi gōngzuò?', 'Bạn làm ở cơ quan nào?', 'Which organisation do you work for?')),
    W('部门', 'bộ môn', 'phòng ban', 'department', 'noun', S('我们部门有十个人。', 'Wǒmen bùmén yǒu shí gè rén.', 'Phòng chúng tôi có mười người.', 'There are ten people in our department.')),
    W('办公', 'bàn công', 'làm việc (văn phòng)', 'to work (in an office)', 'verb', S('现在很多人在家办公。', 'Xiànzài hěn duō rén zài jiā bàngōng.', 'Giờ nhiều người làm việc tại nhà.', 'Many people work from home now.')),
    W('办事', 'bàn sự', 'giải quyết công việc', 'to handle affairs', 'verb', S('他办事很认真。', 'Tā bànshì hěn rènzhēn.', 'Anh ấy làm việc rất cẩn thận.', 'He handles things conscientiously.')),
    W('办理', 'bàn lý', 'làm thủ tục', 'to process', 'verb', S('请到二层办理。', 'Qǐng dào èr céng bànlǐ.', 'Mời lên tầng hai làm thủ tục.', 'Please go to the second floor to process it.')),
    W('管理', 'quản lý', 'quản lý', 'to manage', 'verb', S('他管理这家商店。', 'Tā guǎnlǐ zhè jiā shāngdiàn.', 'Anh ấy quản lý cửa hàng này.', 'He manages this shop.')),
    W('负责', 'phụ trách', 'phụ trách; có trách nhiệm', 'to be responsible for', 'verb', S('这件事由我负责。', 'Zhè jiàn shì yóu wǒ fùzé.', 'Việc này tôi phụ trách.', "I'm in charge of this."), bridge=('由 ai 负责 = do ai phụ trách.', '由 + person + 负责.')),
    W('由', 'do', 'do, bởi; từ', 'by; from', 'other', S('晚饭由爸爸做。', 'Wǎnfàn yóu bàba zuò.', 'Bữa tối do bố nấu.', 'Dad is the one making dinner.'), py='yóu'),
    W('负责人', 'phụ trách nhân', 'người phụ trách', 'person in charge', 'noun', S('请问，这里的负责人是谁？', 'Qǐngwèn, zhèlǐ de fùzérén shì shéi?', 'Xin hỏi người phụ trách ở đây là ai?', 'Excuse me, who is in charge here?')),
    W('责任', 'trách nhiệm', 'trách nhiệm', 'responsibility', 'noun', S('照顾老人是我们的责任。', 'Zhàogù lǎorén shì wǒmen de zérèn.', 'Chăm sóc người già là trách nhiệm của chúng ta.', 'Looking after the elderly is our duty.')),
    W('任务', 'nhiệm vụ', 'nhiệm vụ', 'task', 'noun', S('今天的任务完成了。', 'Jīntiān de rènwu wánchéng le.', 'Nhiệm vụ hôm nay xong rồi.', "Today's task is done."), py='rènwu'),
    W('经济', 'kinh tế', 'kinh tế', 'economy', 'noun', S('这个城市的经济发展很快。', 'Zhège chéngshì de jīngjì fāzhǎn hěn kuài.', 'Kinh tế thành phố này phát triển nhanh.', "The city's economy is growing fast.")),
    W('工厂', 'công xưởng', 'nhà máy', 'factory', 'noun', S('这家工厂很大。', 'Zhè jiā gōngchǎng hěn dà.', 'Nhà máy này rất lớn.', 'This factory is large.')),
    W('工人', 'công nhân', 'công nhân', 'worker', 'noun', S('他父亲是一名工人。', 'Tā fùqīn shì yì míng gōngrén.', 'Bố anh ấy là công nhân.', 'His father is a factory worker.')),
    W('师傅', 'sư phó', 'bác tài; thợ cả', 'master worker (address)', 'noun', S('师傅，请在前面停车。', 'Shīfu, qǐng zài qiánmiàn tíngchē.', 'Bác tài, cho dừng phía trước.', 'Driver, please stop up ahead.'), py='shīfu', bridge=('师傅 dùng để gọi tài xế, thợ sửa chữa một cách lịch sự.', 'Polite address for drivers and tradespeople.')),
    W('停车', 'đình xa', 'dừng, đỗ xe', 'to stop or park', 'verb', S('这里不能停车。', 'Zhèlǐ bù néng tíngchē.', 'Chỗ này không được đỗ xe.', 'No parking here.')),
    W('律师', 'luật sư', 'luật sư', 'lawyer', 'noun', S('她想当律师。', 'Tā xiǎng dāng lǜshī.', 'Cô ấy muốn làm luật sư.', 'She wants to be a lawyer.')),
    W('当', 'đương', 'làm (nghề); khi', 'to work as; when', 'verb', S('我哥哥长大想当大夫。', 'Wǒ gēge zhǎngdà xiǎng dāng dàifu.', 'Anh tôi lớn lên muốn làm bác sĩ.', 'My brother wants to be a doctor.'), py='dāng'),
    W('大夫', 'đại phu', 'bác sĩ (khẩu ngữ)', 'doctor', 'noun', S('大夫让我多喝水。', 'Dàifu ràng wǒ duō hē shuǐ.', 'Bác sĩ bảo tôi uống nhiều nước.', 'The doctor told me to drink more water.'), py='dàifu', bridge=('Đọc dàifu, không đọc dàfū.', 'Read dàifu.')),
    W('护士', 'hộ sĩ', 'y tá', 'nurse', 'noun', S('护士对病人很有耐心。', 'Hùshi duì bìngrén hěn yǒu nàixīn.', 'Y tá rất kiên nhẫn với bệnh nhân.', 'The nurse is very patient with patients.'), py='hùshi'),
    W('耐心', 'nại tâm', 'kiên nhẫn', 'patient; patience', 'adjective', S('老师很耐心地回答我们的问题。', 'Lǎoshī hěn nàixīn de huídá wǒmen de wèntí.', 'Thầy kiên nhẫn trả lời câu hỏi của chúng tôi.', 'The teacher answers us patiently.')),
    W('导游', 'đạo du', 'hướng dẫn viên du lịch', 'tour guide', 'noun', S('导游正在介绍这个地方。', 'Dǎoyóu zhèngzài jièshào zhège dìfang.', 'Hướng dẫn viên đang giới thiệu nơi này.', 'The guide is introducing the place.')),
    W('记者', 'ký giả', 'phóng viên', 'journalist', 'noun', S('记者问了他很多问题。', 'Jìzhě wèn le tā hěn duō wèntí.', 'Phóng viên hỏi anh ấy nhiều câu.', 'The reporter asked him many questions.')),
    W('警察', 'cảnh sát', 'cảnh sát', 'police', 'noun', S('你可以问警察怎么走。', 'Nǐ kěyǐ wèn jǐngchá zěnme zǒu.', 'Bạn có thể hỏi đường cảnh sát.', 'You can ask a police officer for directions.')),
    W('按照', 'án chiếu', 'theo, dựa theo', 'according to', 'other', S('请按照老师的要求做。', 'Qǐng ànzhào lǎoshī de yāoqiú zuò.', 'Hãy làm theo yêu cầu của thầy.', "Do it as the teacher asks.")),
    W('对于', 'đối ư', 'đối với', 'regarding', 'other', S('对于这个问题，我还要想一想。', 'Duìyú zhège wèntí, wǒ hái yào xiǎng yi xiǎng.', 'Về vấn đề này, tôi còn phải nghĩ.', "I need to think more about this question.")),
    W('即使', 'tức sử', 'cho dù', 'even if', 'other', S('即使加班，我也要学中文。', 'Jíshǐ jiābān, wǒ yě yào xué Zhōngwén.', 'Dù phải tăng ca, tôi vẫn học tiếng Trung.', "Even if I work late, I'll study Chinese.")),
]

zh_grammar = [
    G('zh.hsk4.g.jishi', 'Cho dù … cũng …: 即使 … 也', 'Even if … still',
      '即使 + giả thiết，(chủ ngữ) + 也 + kết quả',
      '即使 nói một giả thiết (chưa chắc xảy ra) và khẳng định kết quả không đổi. Khác 尽管: 尽管 nói việc đã có thật.',
      'A hypothetical concession; 尽管 concedes a real fact.',
      [S('即使明天下雨，我们也要去。', 'Jíshǐ míngtiān xià yǔ, wǒmen yě yào qù.', 'Dù mai mưa chúng tôi vẫn đi.', "We'll go even if it rains tomorrow.")],
      [('c', '', '即使', '工资不高，我也想做这个工作。', ['即使', '因为', '既然'], 'Dù lương không cao, tôi vẫn muốn làm việc này.', "I want this job even if the pay isn't high."),
       ('o', '即使很忙，他也每天锻炼。', 'Dù bận, ngày nào anh ấy cũng tập.', 'Busy or not, he exercises daily.')]),
    G('zh.hsk4.g.anzhao', 'Dựa theo: 按照 / 按', 'According to: 按照 / 按',
      '按照 + quy định/yêu cầu + động từ',
      'Làm theo một chuẩn có sẵn. 按 là dạng ngắn, đi với danh từ ngắn: 按时 (đúng giờ). 按照 đi với cụm dài hơn.',
      'Follow a given standard.',
      [S('我们按照计划出发了。', 'Wǒmen ànzhào jìhuà chūfā le.', 'Chúng tôi xuất phát theo kế hoạch.', 'We set off according to plan.')],
      [('c', '请', '按照', '这个要求写作文。', ['按照', '对于', '由于'], 'Hãy viết bài theo yêu cầu này.', 'Write the essay following this requirement.'),
       ('o', '请按照老师说的做。', 'Hãy làm theo lời thầy.', 'Do as the teacher says.')]),
    G('zh.hsk4.g.duiyu', 'Đối với, về: 对于', 'Regarding: 对于',
      '对于 + đối tượng，chủ ngữ + nhận xét',
      'Nêu đối tượng đang bàn tới. Thường đặt đầu câu. Không dùng 对于 để chỉ người nhận hành động: nói 对我很好, không nói 对于我很好.',
      'Introduces the topic; not for treatment of people.',
      [S('对于学生来说，时间很重要。', 'Duìyú xuésheng lái shuō, shíjiān hěn zhòngyào.', 'Đối với học sinh, thời gian rất quan trọng.', 'For students, time matters a lot.')],
      [('c', '', '对于', '这件事，大家有不同的看法。', ['对于', '按照', '为了'], 'Về chuyện này, mọi người có ý kiến khác nhau.', 'People see this differently.'),
       ('o', '对于我来说，家人最重要。', 'Với tôi, gia đình quan trọng nhất.', 'For me, family matters most.')]),
]

zh_grammar[1]['examples'] = [{'text': '我们按照计划出发了。', 'pinyin': 'Wǒmen ànzhào jìhuà chūfā le.', 'vi': 'Chúng tôi xuất phát theo kế hoạch.', 'en': 'We set off according to plan.'}]
zh_words.append(W('计划', 'kế hoạch', 'kế hoạch', 'plan', 'noun', S('你暑假有什么计划？', 'Nǐ shǔjià yǒu shénme jìhuà?', 'Nghỉ hè bạn có kế hoạch gì?', 'What are your summer plans?')))
zh_words.append(W('看法', 'khán pháp', 'cách nhìn, ý kiến', 'view; opinion', 'noun', S('你对这件事有什么看法？', 'Nǐ duì zhè jiàn shì yǒu shénme kànfǎ?', 'Bạn nghĩ gì về chuyện này?', 'What is your view on this?')))

zh_readings = [
    R('zh.hsk4.r.yingpin', 'Hội thoại: Đi phỏng vấn', 'Dialogue: A job interview', [
        ('经理', '请介绍一下你的专业和工作经验。', 'Qǐng jièshào yíxià nǐ de zhuānyè hé gōngzuò jīngyàn.', 'Mời bạn giới thiệu chuyên ngành và kinh nghiệm.', 'Tell us about your major and experience.'),
        ('Lan', '我的专业是中文，在旅游公司工作过。', 'Wǒ de zhuānyè shì Zhōngwén, zài lǚyóu gōngsī gōngzuò guo.', 'Em học tiếng Trung, từng làm ở công ty du lịch.', 'I majored in Chinese and have worked at a travel company.'),
        ('经理', '这个工作有时要加班和出差，你可以吗？', 'Zhège gōngzuò yǒushí yào jiābān hé chūchāi, nǐ kěyǐ ma?', 'Việc này đôi khi phải tăng ca và đi công tác, được không?', 'The job sometimes means overtime and travel. Is that all right?'),
        ('Lan', '可以。即使很忙，我也会认真完成任务。', 'Kěyǐ. Jíshǐ hěn máng, wǒ yě huì rènzhēn wánchéng rènwu.', 'Được ạ. Dù bận em vẫn làm tốt nhiệm vụ.', "Yes. However busy it gets, I'll do my tasks properly."),
        ('经理', '好，下个星期给你回电话。', 'Hǎo, xià gè xīngqī gěi nǐ huí diànhuà.', 'Tốt, tuần sau chúng tôi gọi lại.', "Good. We'll call you next week."),
    ], [('Lan học chuyên ngành gì?', "What was Lan's major?", [('Tiếng Trung', 'Chinese'), ('Kinh tế', 'Economics')], 0),
        ('Công việc này đôi khi cần gì?', 'What does the job sometimes require?', [('Tăng ca và đi công tác', 'Overtime and travel'), ('Nghỉ thứ Hai', 'Mondays off')], 0)]),
]

write(3, 'Công việc và nghề nghiệp', 'Work and careers', zh_words, zh_grammar, zh_readings)
