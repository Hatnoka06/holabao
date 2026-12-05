import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-17.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('举', 'cử', 'giơ lên; nêu', 'to raise; cite', 'verb', '请举手回答。', 'Qǐng jǔ shǒu huídá.', 'Giơ tay trả lời.', 'Raise your hand to answer.', py='jǔ'),
    w('举办', 'cử biện', 'tổ chức (sự kiện)', 'to host', 'verb', '学校每年举办运动会。', 'Xuéxiào měi nián jǔbàn yùndònghuì.', 'Trường tổ chức hội thao hằng năm.', 'The school holds a sports day yearly.'),
    w('运动会', 'vận động hội', 'đại hội thể thao', 'sports meet', 'noun', '明天开运动会。', 'Míngtiān kāi yùndònghuì.', 'Mai khai mạc hội thao.', 'The sports meet is tomorrow.', py='yùndònghuì'),
    w('举例', 'cử lệ', 'nêu ví dụ', 'to give an example', 'verb', '请举例说明。', 'Qǐng jǔlì shuōmíng.', 'Hãy nêu ví dụ giải thích.', 'Please explain with examples.'),
    w('例子', 'lệ tử', 'ví dụ', 'example', 'noun', '老师举了一个例子。', 'Lǎoshī jǔ le yí gè lìzi.', 'Thầy nêu một ví dụ.', 'The teacher gave an example.', py='lìzi'),
    w('例如', 'lệ như', 'ví dụ như', 'for example', 'other', '我喜欢运动，例如跑步和游泳。', 'Wǒ xǐhuan yùndòng, lìrú pǎobù hé yóuyǒng.', 'Tôi thích thể thao, ví dụ chạy và bơi.', 'I like sport, for example running and swimming.'),
    w('列', 'liệt', 'đoàn, dãy; liệt kê', 'row; to list', 'measure', '这列火车去上海。', 'Zhè liè huǒchē qù Shànghǎi.', 'Chuyến tàu này đi Thượng Hải.', 'This train goes to Shanghai.', py='liè'),
    w('顺序', 'thuận tự', 'thứ tự', 'order; sequence', 'noun', '请按顺序进入。', 'Qǐng àn shùnxù jìnrù.', 'Xin vào theo thứ tự.', 'Please enter in order.'),
    w('说法', 'thuyết pháp', 'cách nói', 'wording; claim', 'noun', '这个说法不对。', 'Zhège shuōfǎ bú duì.', 'Cách nói này sai.', "That isn't right."),
    w('特点', 'đặc điểm', 'đặc điểm', 'feature', 'noun', '这个城市有什么特点？', 'Zhège chéngshì yǒu shénme tèdiǎn?', 'Thành phố này có gì đặc biệt?', 'What is distinctive about this city?'),
    w('区别', 'khu biệt', 'sự khác nhau', 'difference', 'noun', '这两个词有什么区别？', 'Zhè liǎng gè cí yǒu shénme qūbié?', 'Hai từ này khác gì?', 'What is the difference between these words?'),
    w('相同', 'tương đồng', 'giống nhau', 'identical', 'adjective', '我们的看法相同。', 'Wǒmen de kànfǎ xiāngtóng.', 'Cách nhìn của chúng tôi giống nhau.', 'We see it the same way.'),
    w('相反', 'tương phản', 'ngược lại', 'opposite', 'adjective', '他的意见和我相反。', 'Tā de yìjiàn hé wǒ xiāngfǎn.', 'Ý anh ấy ngược với tôi.', 'His view is the opposite of mine.'),
    w('相比', 'tương tỉ', 'so với', 'compared with', 'verb', '和去年相比，今年更热。', 'Hé qùnián xiāngbǐ, jīnnián gèng rè.', 'So với năm ngoái năm nay nóng hơn.', "It's hotter than last year."),
    w('详细', 'tường tế', 'chi tiết', 'detailed', 'adjective', '请详细说一说。', 'Qǐng xiángxì shuō yi shuō.', 'Hãy nói chi tiết.', 'Please give the details.'),
    w('项', 'hạng', 'hạng mục (lượng từ)', 'item; measure for tasks', 'measure', '这是一项重要的工作。', 'Zhè shì yí xiàng zhòngyào de gōngzuò.', 'Đây là một công việc quan trọng.', 'This is an important task.', py='xiàng'),
    w('样子', 'dạng tử', 'dáng vẻ', 'appearance', 'noun', '他的样子没有变。', 'Tā de yàngzi méiyǒu biàn.', 'Dáng vẻ anh ấy không đổi.', "He hasn't changed in looks.", py='yàngzi'),
    w('周围', 'chu vi', 'xung quanh', 'surroundings', 'noun', '学校周围有很多商店。', 'Xuéxiào zhōuwéi yǒu hěn duō shāngdiàn.', 'Quanh trường nhiều cửa hàng.', 'There are many shops around the school.'),
    w('一切', 'nhất thiết', 'tất cả', 'everything', 'other', '祝你一切顺利。', 'Zhù nǐ yíqiè shùnlì.', 'Chúc mọi việc thuận lợi.', 'I hope everything goes well.', py='yíqiè'),
    w('已', 'dĩ', 'đã (văn viết)', 'already', 'adverb', '会议已结束。', 'Huìyì yǐ jiéshù.', 'Cuộc họp đã kết thúc.', 'The meeting has ended.', py='yǐ'),
    w('者', 'giả', 'người (hậu tố)', 'one who', 'other', '请参加者提前报名。', 'Qǐng cānjiāzhě tíqián bàomíng.', 'Người tham gia xin đăng ký trước.', 'Participants, please sign up in advance.', py='zhě'),
    w('真正', 'chân chính', 'thật sự', 'real', 'adjective', '他是我真正的朋友。', 'Tā shì wǒ zhēnzhèng de péngyou.', 'Anh ấy là bạn thật sự.', 'He is a true friend.'),
    w('著名', 'trứ danh', 'nổi tiếng', 'famous', 'adjective', '他是一位著名的作家。', 'Tā shì yí wèi zhùmíng de zuòjiā.', 'Ông là nhà văn nổi tiếng.', 'He is a celebrated writer.'),
    w('增长', 'tăng trưởng', 'tăng trưởng', 'to grow', 'verb', '经济不断增长。', 'Jīngjì búduàn zēngzhǎng.', 'Kinh tế tăng trưởng liên tục.', 'The economy keeps growing.'),
    w('暂停', 'tạm đình', 'tạm dừng', 'to suspend', 'verb', '比赛暂停了。', 'Bǐsài zàntíng le.', 'Trận đấu tạm dừng.', 'Play has been suspended.'),
    w('再次', 'tái thứ', 'một lần nữa', 'once again', 'adverb', '再次感谢你的帮助。', 'Zàicì gǎnxiè nǐ de bāngzhù.', 'Một lần nữa cảm ơn bạn.', 'Thank you again for your help.'),
    w('再说', 'tái thuyết', 'vả lại; để sau', 'besides', 'other', '太晚了，再说我也很累。', 'Tài wǎn le, zàishuō wǒ yě hěn lèi.', 'Muộn rồi, vả lại mình cũng mệt.', "It's late, and besides I'm tired."),
    w('同时', 'đồng thời', 'đồng thời', 'at the same time', 'adverb', '他们同时到了。', 'Tāmen tóngshí dào le.', 'Họ đến cùng lúc.', 'They arrived together.'),
    w('同样', 'đồng dạng', 'như nhau', 'same; likewise', 'adjective', '我们遇到了同样的问题。', 'Wǒmen yùdào le tóngyàng de wèntí.', 'Chúng tôi gặp cùng một vấn đề.', 'We hit the same problem.'),
    w('推出', 'thôi xuất', 'tung ra', 'to launch', 'verb', '公司推出了新手机。', 'Gōngsī tuīchū le xīn shǒujī.', 'Công ty ra điện thoại mới.', 'The company launched a new phone.'),
    w('现有', 'hiện hữu', 'hiện có', 'existing', 'adjective', '现有的房间不够。', 'Xiànyǒu de fángjiān búgòu.', 'Phòng hiện có không đủ.', "There aren't enough rooms as things stand."),
    w('无', 'vô', 'không (văn viết)', 'no; without', 'other', '这件事与你无关。', 'Zhè jiàn shì yǔ nǐ wúguān.', 'Chuyện này không liên quan đến bạn.', 'This has nothing to do with you.', py='wú'),
    w('与', 'dữ', 'với, và (văn viết)', 'and; with', 'other', '工作与生活都很重要。', 'Gōngzuò yǔ shēnghuó dōu hěn zhòngyào.', 'Công việc và cuộc sống đều quan trọng.', 'Work and life both matter.', py='yǔ'),
    w('无法', 'vô pháp', 'không cách nào', 'unable to', 'verb', '我无法回答这个问题。', 'Wǒ wúfǎ huídá zhège wèntí.', 'Tôi không thể trả lời câu này.', "I can't answer this."),
    w('适合', 'thích hợp', 'hợp với', 'to suit', 'verb', '这个工作很适合你。', 'Zhège gōngzuò hěn shìhé nǐ.', 'Việc này rất hợp bạn.', 'This job suits you.', bridge=('适合 + người; 合适 là tính từ, không kèm tân ngữ.', '适合 takes an object; 合适 does not.')),
    w('适应', 'thích ứng', 'thích nghi', 'to adapt', 'verb', '我已经适应了这里的生活。', 'Wǒ yǐjīng shìyìng le zhèlǐ de shēnghuó.', 'Tôi đã quen cuộc sống ở đây.', "I've adapted to life here."),
    w('十分', 'thập phần', 'rất, vô cùng', 'very', 'adverb', '大家十分高兴。', 'Dàjiā shífēn gāoxìng.', 'Mọi người vô cùng vui.', 'Everyone is delighted.'),
    w('使', 'sử', 'khiến', 'to make; cause', 'verb', '运动使人健康。', 'Yùndòng shǐ rén jiànkāng.', 'Vận động khiến người khỏe.', 'Exercise makes people healthy.', py='shǐ'),
    w('是否', 'thị phủ', 'có … hay không', 'whether', 'other', '请告诉我你是否参加。', 'Qǐng gàosu wǒ nǐ shìfǒu cānjiā.', 'Cho tôi biết bạn có tham gia không.', "Let me know whether you're coming."),
    w('算', 'toán', 'tính; coi là', 'to count (as)', 'verb', '这不算什么。', 'Zhè bú suàn shénme.', 'Chuyện này có đáng gì.', "It's nothing.", py='suàn'),
    w('引起', 'dẫn khởi', 'gây ra', 'to give rise to', 'verb', '这件事引起了大家的注意。', 'Zhè jiàn shì yǐnqǐ le dàjiā de zhùyì.', 'Việc này gây chú ý.', 'It caught everyone’s attention.'),
    w('印象', 'ấn tượng', 'ấn tượng', 'impression', 'noun', '他给我的印象很好。', 'Tā gěi wǒ de yìnxiàng hěn hǎo.', 'Anh ấy để lại ấn tượng tốt.', 'He made a good impression on me.'),
    w('赢得', 'doanh đắc', 'giành được', 'to win (praise, trust)', 'verb', '她赢得了大家的尊重。', 'Tā yíngdé le dàjiā de zūnzhòng.', 'Cô ấy được mọi người tôn trọng.', "She won everyone's respect."),
    w('永远', 'vĩnh viễn', 'mãi mãi', 'forever', 'adverb', '我们永远是朋友。', 'Wǒmen yǒngyuǎn shì péngyou.', 'Chúng ta mãi là bạn.', "We'll always be friends."),
    w('有着', 'hữu trước', 'có (văn viết)', 'to possess', 'verb', '这座城市有着很长的历史。', 'Zhè zuò chéngshì yǒuzhe hěn cháng de lìshǐ.', 'Thành phố này có lịch sử lâu đời.', 'The city has a long history.'),
    w('联系', 'liên hệ', 'liên lạc', 'to contact', 'verb', '毕业后我们常常联系。', 'Bìyè hòu wǒmen chángcháng liánxì.', 'Tốt nghiệp rồi chúng tôi vẫn hay liên lạc.', 'We keep in touch since graduating.'),
]

zh_grammar = [
    G('zh.hsk4.g.xiangbi', 'So với …: 和 … 相比', 'Compared with: 和…相比',
      '和/跟 + B + 相比，A + (更) + tính từ',
      'Đặt đối tượng so sánh lên trước rồi nhận xét về A.',
      'Set the comparison first.',
      [S('和城市相比，农村更安静。', 'Hé chéngshì xiāngbǐ, nóngcūn gèng ānjìng.', 'So với thành phố, nông thôn yên tĩnh hơn.', 'The country is quieter than the city.')],
      [('c', '和哥哥', '相比', '，他更喜欢运动。', ['相比', '相同', '相反'], 'So với anh trai, cậu ấy mê thể thao hơn.', 'He likes sport more than his brother does.'),
       ('o', '和以前相比现在方便多了。', 'So với trước giờ tiện hơn nhiều.', "It's far more convenient than before.")]),
    G('zh.hsk4.g.zaishuo', 'Bổ sung lý do: 再说', 'Besides: 再说',
      'Lý do 1，再说 + lý do 2',
      'Thêm một lý do nữa khi giải thích, giọng nói chuyện. 再说 cũng có nghĩa "để sau hãy tính".',
      'Adds a further reason.',
      [S('别买了，太贵了，再说你也不需要。', 'Bié mǎi le, tài guì le, zàishuō nǐ yě bù xūyào.', 'Đừng mua, đắt quá, vả lại bạn đâu cần.', "Don't buy it: too dear, and you don't need it anyway.")],
      [('c', '天气不好，', '再说', '我还有工作。', ['再说', '再次', '于是'], 'Trời xấu, vả lại mình còn việc.', "The weather's bad, and I have work too."),
       ('o', '这件事以后再说吧。', 'Chuyện này để sau hãy tính.', "Let's leave that for later.")]),
    G('zh.hsk4.g.shi-rang', 'Khiến ai: 使 / 让 / 叫', 'Causing: 使',
      'Nguyên nhân + 使 + người + trạng thái',
      '使 giống 让 nhưng văn viết, thường dẫn đến cảm xúc hay thay đổi, không dùng để sai bảo.',
      'Formal causative, not for orders.',
      [S('这个消息使他很激动。', 'Zhège xiāoxi shǐ tā hěn jīdòng.', 'Tin này khiến anh ấy xúc động.', 'The news moved him.')],
      [('c', '读书', '使', '人快乐。', ['使', '被', '把'], 'Đọc sách khiến người ta vui.', 'Reading makes people happy.'),
       ('o', '他的话使我很感动。', 'Lời anh ấy khiến tôi cảm động.', 'His words moved me.')]),
]

zh_readings = [
    R('zh.hsk4.r.chengshi', 'Bài đọc: Thành phố của tôi', 'Reading: My city', [
        (None, '我的城市有着很长的历史。', 'Wǒ de chéngshì yǒuzhe hěn cháng de lìshǐ.', 'Thành phố tôi có lịch sử lâu đời.', 'My city has a long history.'),
        (None, '和十年前相比，现在的变化十分大。', 'Hé shí nián qián xiāngbǐ, xiànzài de biànhuà shífēn dà.', 'So với mười năm trước thay đổi rất lớn.', 'Compared with ten years ago the changes are huge.'),
        (None, '周围有了很多商店，例如超市和饭馆。', 'Zhōuwéi yǒu le hěn duō shāngdiàn, lìrú chāoshì hé fànguǎn.', 'Xung quanh mọc nhiều cửa hàng, như siêu thị, quán ăn.', 'Many businesses have appeared, such as supermarkets and restaurants.'),
        (None, '每个来这里的人，都对它印象很好。', 'Měi gè lái zhèlǐ de rén, dōu duì tā yìnxiàng hěn hǎo.', 'Ai đến đây cũng có ấn tượng tốt.', 'Everyone who comes is favourably impressed.'),
    ], [('Thành phố có gì?', 'What does the city have?', [('Lịch sử lâu đời', 'A long history'), ('Biển', 'The sea')], 0),
        ('So với mười năm trước thế nào?', 'How does it compare with ten years ago?', [('Thay đổi rất lớn', 'Hugely changed'), ('Không đổi', 'Unchanged')], 0)]),
]

write(17, 'So sánh và diễn đạt', 'Comparing and describing', zh_words, zh_grammar, zh_readings)
