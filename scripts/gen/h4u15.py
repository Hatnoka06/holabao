import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-15.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('按', 'án', 'ấn, bấm', 'to press', 'verb', '请按一下这儿。', 'Qǐng àn yíxià zhèr.', 'Bấm vào đây.', 'Press here, please.', py='àn'),
    w('按时', 'án thời', 'đúng giờ, đúng hạn', 'on time', 'adverb', '请按时吃药。', 'Qǐng ànshí chī yào.', 'Uống thuốc đúng giờ.', 'Take your medicine on time.'),
    w('背', 'bối', 'học thuộc', 'to recite from memory', 'verb', '我每天背十个词语。', 'Wǒ měi tiān bèi shí gè cíyǔ.', 'Mỗi ngày tôi học thuộc mười từ.', 'I memorise ten words a day.', py='bèi'),
    w('背包', 'bối bao', 'ba lô', 'backpack', 'noun', '他的背包很大。', 'Tā de bēibāo hěn dà.', 'Ba lô anh ấy to.', 'His backpack is big.'),
    w('猜', 'sai', 'đoán', 'to guess', 'verb', '你猜我今天看见谁了？', 'Nǐ cāi wǒ jīntiān kànjiàn shéi le?', 'Đoán xem hôm nay mình gặp ai?', 'Guess who I saw today?'),
    w('参观', 'tham quan', 'tham quan', 'to visit', 'verb', '我们去参观博物馆。', 'Wǒmen qù cānguān bówùguǎn.', 'Chúng tôi đi tham quan bảo tàng.', "We're visiting the museum."),
    w('博物馆', 'bác vật quán', 'bảo tàng', 'museum', 'noun', '博物馆星期一不开门。', 'Bówùguǎn xīngqīyī bù kāimén.', 'Bảo tàng thứ Hai đóng cửa.', 'The museum is shut on Mondays.', py='bówùguǎn'),
    w('查看', 'tra khán', 'kiểm tra xem', 'to check', 'verb', '请查看你的邮件。', 'Qǐng chákàn nǐ de yóujiàn.', 'Hãy kiểm tra thư.', 'Please check your mail.'),
    w('邮件', 'bưu kiện', 'thư, email', 'mail', 'noun', '我给他发了一封邮件。', 'Wǒ gěi tā fā le yì fēng yóujiàn.', 'Tôi gửi anh ấy một thư.', 'I sent him an email.', py='yóujiàn'),
    w('查找', 'tra trảo', 'tìm kiếm', 'to search', 'verb', '我在网上查找资料。', 'Wǒ zài wǎngshàng cházhǎo zīliào.', 'Tôi tìm tư liệu trên mạng.', "I'm searching for material online."),
    w('产生', 'sản sinh', 'nảy sinh', 'to produce; arise', 'verb', '他对中文产生了兴趣。', 'Tā duì Zhōngwén chǎnshēng le xìngqù.', 'Anh ấy nảy sinh hứng thú với tiếng Trung.', 'He developed an interest in Chinese.'),
    w('吹', 'xuy', 'thổi', 'to blow', 'verb', '风吹得很大。', 'Fēng chuī de hěn dà.', 'Gió thổi mạnh.', 'The wind is blowing hard.'),
    w('错过', 'thác quá', 'bỏ lỡ', 'to miss', 'verb', '别错过这个机会。', 'Bié cuòguò zhège jīhuì.', 'Đừng bỏ lỡ cơ hội này.', "Don't miss this chance."),
    w('达到', 'đạt đáo', 'đạt đến', 'to reach', 'verb', '他的中文达到了很高的水平。', 'Tā de Zhōngwén dádào le hěn gāo de shuǐpíng.', 'Tiếng Trung của anh ấy đạt trình độ cao.', 'His Chinese has reached a high level.'),
    w('答', 'đáp', 'trả lời', 'to answer', 'verb', '这个问题我答不出来。', 'Zhège wèntí wǒ dá bù chūlai.', 'Câu này tôi không trả lời được.', "I can't answer this one.", py='dá'),
    w('答应', 'đáp ứng', 'đồng ý, nhận lời', 'to promise; agree', 'verb', '他答应帮我。', 'Tā dāying bāng wǒ.', 'Anh ấy nhận lời giúp tôi.', 'He agreed to help me.', py='dāying'),
    w('打扰', 'đả nhiễu', 'làm phiền', 'to disturb', 'verb', '对不起，打扰一下。', 'Duìbuqǐ, dǎrǎo yíxià.', 'Xin lỗi làm phiền chút.', 'Sorry to bother you.'),
    w('打招呼', 'đả chiêu hô', 'chào hỏi', 'to greet', 'verb', '他笑着跟我打招呼。', 'Tā xiào zhe gēn wǒ dǎ zhāohu.', 'Anh ấy cười chào tôi.', 'He greeted me with a smile.', py='dǎ zhāohu'),
    w('待', 'đãi (ở lại)', 'ở lại', 'to stay', 'verb', '周末我待在家里。', 'Zhōumò wǒ dāi zài jiālǐ.', 'Cuối tuần tôi ở nhà.', 'I stay in at weekends.'),
    w('戴', 'đái', 'đeo, đội', 'to wear (accessories)', 'verb', '他戴着一副眼镜。', 'Tā dài zhe yí fù yǎnjìng.', 'Anh ấy đeo kính.', 'He wears glasses.', py='dài', bridge=('戴 dùng cho mũ, kính, đồng hồ; 穿 cho quần áo, giày.', '戴 for hats, glasses, watches; 穿 for clothes.')),
    w('副', 'phó (bộ)', 'cái, bộ (lượng từ)', 'pair; set', 'measure', '我买了一副新眼镜。', 'Wǒ mǎi le yí fù xīn yǎnjìng.', 'Tôi mua cặp kính mới.', 'I bought new glasses.', py='fù'),
    w('到来', 'đáo lai', 'đến, tới', 'to arrive', 'verb', '大家欢迎春天的到来。', 'Dàjiā huānyíng chūntiān de dàolái.', 'Mọi người đón mùa xuân đến.', 'Everyone welcomes the arrival of spring.'),
    w('倒', 'đảo (đổ)', 'ngã; rót', 'to fall; to pour', 'verb', '请给我倒一杯水。', 'Qǐng gěi wǒ dào yì bēi shuǐ.', 'Rót cho tôi cốc nước.', 'Pour me a glass of water.', py='dào'),
    w('道', 'đạo', 'đường; món (lượng từ)', 'road; measure for dishes', 'measure', '这道菜很有名。', 'Zhè dào cài hěn yǒumíng.', 'Món này nổi tiếng.', 'This dish is famous.', py='dào'),
    w('等到', 'đẳng đáo', 'đợi đến khi', 'by the time; wait until', 'other', '等到他来，我们就开始。', 'Děngdào tā lái, wǒmen jiù kāishǐ.', 'Đợi anh ấy đến ta bắt đầu.', "We'll start when he gets here."),
    w('点名', 'điểm danh', 'điểm danh', 'to call the roll', 'verb', '老师上课前点名。', 'Lǎoshī shàngkè qián diǎnmíng.', 'Thầy điểm danh trước giờ học.', 'The teacher takes the register first.'),
    w('点头', 'điểm đầu', 'gật đầu', 'to nod', 'verb', '他点头表示同意。', 'Tā diǎntóu biǎoshì tóngyì.', 'Anh ấy gật đầu đồng ý.', 'He nodded in agreement.'),
    w('订', 'đính', 'đặt (vé, phòng)', 'to book', 'verb', '我订了两张机票。', 'Wǒ dìng le liǎng zhāng jīpiào.', 'Tôi đặt hai vé máy bay.', "I've booked two plane tickets.", py='dìng'),
    w('定', 'định', 'định, ấn định', 'to fix; decide', 'verb', '时间定了吗？', 'Shíjiān dìng le ma?', 'Giờ đã định chưa?', 'Has a time been fixed?', py='dìng'),
    w('管', 'quản', 'quản, lo', 'to manage; mind', 'verb', '这件事我不想管。', 'Zhè jiàn shì wǒ bù xiǎng guǎn.', 'Chuyện này tôi không muốn xen vào.', "I don't want to get involved.", py='guǎn'),
    w('喊', 'hảm', 'hét, gọi to', 'to shout', 'verb', '妈妈喊我吃饭。', 'Māma hǎn wǒ chī fàn.', 'Mẹ gọi tôi ăn cơm.', 'Mum called me to eat.'),
    w('继续', 'kế tục', 'tiếp tục', 'to continue', 'verb', '请继续说。', 'Qǐng jìxù shuō.', 'Mời nói tiếp.', 'Please carry on.'),
    w('交', 'giao', 'nộp; kết (bạn)', 'to hand in; make friends', 'verb', '请明天交作业。', 'Qǐng míngtiān jiāo zuòyè.', 'Mai nộp bài.', 'Hand your homework in tomorrow.', py='jiāo'),
    w('交流', 'giao lưu', 'trao đổi', 'to exchange; communicate', 'verb', '我们用中文交流。', 'Wǒmen yòng Zhōngwén jiāoliú.', 'Chúng tôi trao đổi bằng tiếng Trung.', 'We communicate in Chinese.'),
    w('接受', 'tiếp thụ', 'tiếp nhận', 'to accept', 'verb', '他接受了我的道歉。', 'Tā jiēshòu le wǒ de dàoqiàn.', 'Anh ấy nhận lời xin lỗi của tôi.', 'He accepted my apology.'),
    w('接着', 'tiếp trước', 'tiếp theo', 'then; to carry on', 'adverb', '他看完书，接着看电视。', 'Tā kàn wán shū, jiēzhe kàn diànshì.', 'Đọc xong anh ấy xem tivi tiếp.', 'He finished reading, then watched TV.'),
    w('拒绝', 'cự tuyệt', 'từ chối', 'to refuse', 'verb', '她拒绝了我的邀请。', 'Tā jùjué le wǒ de yāoqǐng.', 'Cô ấy từ chối lời mời.', 'She turned down my invitation.'),
    w('解释', 'giải thích', 'giải thích', 'to explain', 'verb', '请听我解释。', 'Qǐng tīng wǒ jiěshì.', 'Nghe mình giải thích đã.', 'Let me explain.'),
    w('考虑', 'khảo lự', 'suy xét', 'to consider', 'verb', '让我考虑一下。', 'Ràng wǒ kǎolǜ yíxià.', 'Để tôi nghĩ đã.', 'Let me think it over.'),
    w('判断', 'phán đoán', 'phán đoán', 'to judge', 'verb', '你的判断很正确。', 'Nǐ de pànduàn hěn zhèngquè.', 'Phán đoán của bạn đúng.', 'You judged correctly.'),
    w('正确', 'chính xác', 'đúng', 'correct', 'adjective', '这个答案是正确的。', 'Zhège dá’àn shì zhèngquè de.', 'Đáp án này đúng.', 'This answer is correct.'),
    w('讨论', 'thảo luận', 'thảo luận', 'to discuss', 'verb', '我们讨论一下这个问题。', 'Wǒmen tǎolùn yíxià zhège wèntí.', 'Ta thảo luận vấn đề này.', "Let's discuss this."),
    w('谈', 'đàm', 'nói chuyện, bàn', 'to talk', 'verb', '我想跟你谈一谈。', 'Wǒ xiǎng gēn nǐ tán yi tán.', 'Mình muốn nói chuyện với bạn.', "I'd like a word with you.", py='tán'),
    w('提', 'đề', 'xách; nêu ra', 'to carry; raise', 'verb', '他提着一个大包。', 'Tā tí zhe yí gè dà bāo.', 'Anh ấy xách túi to.', 'He is carrying a big bag.', py='tí'),
    w('提出', 'đề xuất', 'đưa ra', 'to put forward', 'verb', '她提出了一个好办法。', 'Tā tíchū le yí gè hǎo bànfǎ.', 'Cô ấy đưa ra cách hay.', 'She suggested a good method.'),
    w('提到', 'đề đáo', 'nhắc đến', 'to mention', 'verb', '他刚才提到了你。', 'Tā gāngcái tídào le nǐ.', 'Anh ấy vừa nhắc đến bạn.', 'He mentioned you just now.'),
    w('提醒', 'đề tỉnh', 'nhắc nhở', 'to remind', 'verb', '请提醒我带护照。', 'Qǐng tíxǐng wǒ dài hùzhào.', 'Nhắc tôi mang hộ chiếu.', 'Remind me to take my passport.'),
    w('停', 'đình', 'dừng', 'to stop', 'verb', '雨停了。', 'Yǔ tíng le.', 'Mưa tạnh rồi.', 'The rain has stopped.', py='tíng'),
    w('响', 'hưởng', 'reo, vang', 'to ring', 'verb', '电话响了。', 'Diànhuà xiǎng le.', 'Điện thoại reo.', 'The phone is ringing.', py='xiǎng'),
    w('闻', 'văn (ngửi)', 'ngửi', 'to smell', 'verb', '你闻闻这花多香。', 'Nǐ wénwen zhè huā duō xiāng.', 'Ngửi xem hoa thơm chưa.', 'Smell how lovely this flower is.', py='wén'),
    w('装', 'trang', 'đựng, xếp vào; lắp', 'to pack; install', 'verb', '请把书装进包里。', 'Qǐng bǎ shū zhuāng jìn bāo lǐ.', 'Xếp sách vào túi.', 'Put the books in the bag.', py='zhuāng'),
    w('指', 'chỉ', 'chỉ (tay)', 'to point', 'verb', '他指着地图告诉我。', 'Tā zhǐ zhe dìtú gàosu wǒ.', 'Anh ấy chỉ bản đồ nói cho tôi.', 'He pointed at the map to show me.', py='zhǐ'),
    w('指出', 'chỉ xuất', 'chỉ ra', 'to point out', 'verb', '老师指出了我的错误。', 'Lǎoshī zhǐchū le wǒ de cuòwù.', 'Thầy chỉ ra lỗi của tôi.', 'The teacher pointed out my mistake.'),
    w('错误', 'thác ngộ', 'lỗi sai', 'mistake', 'noun', '每个人都会有错误。', 'Měi gè rén dōu huì yǒu cuòwù.', 'Ai cũng có lỗi.', 'Everyone makes mistakes.'),
    w('排队', 'bài đội', 'xếp hàng', 'to queue', 'verb', '请大家排队。', 'Qǐng dàjiā páiduì.', 'Mời mọi người xếp hàng.', 'Please queue.'),
    w('排', 'bài', 'hàng; xếp', 'row; to arrange', 'noun', '我坐在第三排。', 'Wǒ zuò zài dì sān pái.', 'Tôi ngồi hàng thứ ba.', "I'm sitting in row three.", py='pái'),
]

zh_grammar = [
    G('zh.hsk4.g.dengdao', 'Đợi đến khi … thì …: 等到 … 就', 'By the time: 等到 … 就',
      '等到 + thời điểm/sự việc，chủ ngữ + 就/才 + động từ',
      '就 khi nối tiếp thuận lợi; 才 khi muộn hơn mong đợi: 等到他来，电影都开始了.',
      'Sequence with a time condition.',
      [S('等到我到车站，火车已经走了。', 'Děngdào wǒ dào chēzhàn, huǒchē yǐjīng zǒu le.', 'Tôi đến ga thì tàu đã chạy.', 'By the time I reached the station, the train had gone.')],
      [('c', '', '等到', '天黑了，我们才回家。', ['等到', '按照', '对于'], 'Đợi trời tối chúng tôi mới về.', "We didn't go home until dark."),
       ('o', '等到下课我们就去吃饭。', 'Tan học là đi ăn.', "We'll eat as soon as class is over.")]),
    G('zh.hsk4.g.jiezhe', 'Rồi tiếp theo: 接着, 继续', 'Then and carry on',
      'A，接着 B · 继续 + động từ',
      '接着 nối hai việc liền nhau. 继续 là làm tiếp việc đang dở.',
      '接着 = next; 继续 = carry on.',
      [S('休息一下，然后继续工作。', 'Xiūxi yíxià, ránhòu jìxù gōngzuò.', 'Nghỉ chút rồi làm tiếp.', 'Have a break, then carry on working.')],
      [('c', '雨停了，比赛', '继续', '进行。', ['继续', '已经', '曾经'], 'Mưa tạnh, trận đấu tiếp tục.', 'The rain stopped and play resumed.'),
       ('o', '她洗完衣服接着做饭。', 'Giặt xong cô ấy nấu cơm luôn.', 'She did the washing and then cooked.')]),
    G('zh.hsk4.g.v-zhe-v', 'Làm trong trạng thái: động từ + 着 + động từ', 'Doing while: V着V',
      'Động từ 1 + 着 + động từ 2',
      'Động từ 1 là tư thế, cách thức khi làm động từ 2: 笑着说 (cười nói), 站着吃 (đứng ăn).',
      'First verb describes the manner.',
      [S('别躺着看书。', 'Bié tǎng zhe kàn shū.', 'Đừng nằm đọc sách.', "Don't read lying down.")],
      [('c', '他笑', '着', '跟我打招呼。', ['着', '了', '过'], 'Anh ấy cười chào tôi.', 'He greeted me smiling.'),
       ('o', '她喜欢听着音乐做作业。', 'Cô ấy thích vừa nghe nhạc vừa làm bài.', 'She likes doing homework with music on.')]),
]
zh_words.append(w('进行', 'tiến hành', 'tiến hành', 'to carry on', 'verb', '会议正在进行。', 'Huìyì zhèngzài jìnxíng.', 'Cuộc họp đang diễn ra.', 'The meeting is under way.'))

zh_readings = [
    R('zh.hsk4.r.canguan', 'Hội thoại: Hẹn đi bảo tàng', 'Dialogue: A museum visit', [
        ('Lan', '星期六我们去参观博物馆，你考虑一下？', 'Xīngqīliù wǒmen qù cānguān bówùguǎn, nǐ kǎolǜ yíxià?', 'Thứ Bảy đi tham quan bảo tàng, bạn nghĩ xem?', "We're visiting the museum on Saturday. Interested?"),
        ('Minh', '不用考虑，我答应了。要订票吗？', 'Búyòng kǎolǜ, wǒ dāying le. Yào dìng piào ma?', 'Khỏi nghĩ, mình đi. Có cần đặt vé không?', "No need to think, I'm in. Do we book?"),
        ('Lan', '我已经订好了。请按时到。', 'Wǒ yǐjīng dìng hǎo le. Qǐng ànshí dào.', 'Mình đặt rồi. Đến đúng giờ nhé.', "I've booked. Do be on time."),
        ('Minh', '好。你到时候提醒我一下。', 'Hǎo. Nǐ dào shíhou tíxǐng wǒ yíxià.', 'Được. Đến lúc đó nhắc mình nhé.', 'Sure. Remind me nearer the time.'),
        ('Lan', '好的，别又错过了。', 'Hǎo de, bié yòu cuòguò le.', 'Được, đừng lại lỡ đấy.', "Sure. Don't miss it again."),
    ], [('Họ định đi đâu?', 'Where are they going?', [('Bảo tàng', 'The museum'), ('Rạp phim', 'The cinema')], 0),
        ('Vé thế nào?', 'What about tickets?', [('Lan đã đặt', 'Lan has booked'), ('Chưa có', 'None yet')], 0)]),
]

write(15, 'Hành động hằng ngày', 'Everyday actions', zh_words, zh_grammar, zh_readings)
