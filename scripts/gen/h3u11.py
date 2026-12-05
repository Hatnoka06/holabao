import lib
lib.LEVEL = 3
lib.EXCLUDE = 'hsk3/unit-11.json'
from lib import *

zh_words = [
    W('变', 'biến', 'thay đổi, trở nên', 'to change', 'verb', S('天气变冷了。', 'Tiānqì biàn lěng le.', 'Trời trở lạnh rồi.', "It's turned cold.")),
    W('变成', 'biến thành', 'biến thành', 'to turn into', 'verb', S('小孩儿变成了大人。', 'Xiǎoháir biànchéng le dàren.', 'Đứa trẻ đã thành người lớn.', 'The child has become an adult.')),
    W('变化', 'biến hóa', 'sự thay đổi; thay đổi', 'change', 'noun', S('这几年北京的变化很大。', 'Zhè jǐ nián Běijīng de biànhuà hěn dà.', 'Mấy năm nay Bắc Kinh thay đổi rất nhiều.', 'Beijing has changed a lot in recent years.')),
    W('发生', 'phát sinh', 'xảy ra', 'to happen', 'verb', S('发生什么事了？', 'Fāshēng shénme shì le?', 'Có chuyện gì xảy ra vậy?', 'What happened?')),
    W('发现', 'phát hiện', 'phát hiện, nhận ra', 'to discover, to notice', 'verb', S('我发现手机不见了。', 'Wǒ fāxiàn shǒujī bú jiàn le.', 'Tôi phát hiện điện thoại biến mất.', 'I noticed my phone was gone.'), bridge=('Hán Việt y hệt "phát hiện".', 'Same as "phát hiện".')),
    W('发展', 'phát triển', 'phát triển', 'to develop', 'verb', S('这个城市发展得很快。', 'Zhège chéngshì fāzhǎn de hěn kuài.', 'Thành phố này phát triển rất nhanh.', 'This city is developing fast.'), bridge=('Hán Việt y hệt "phát triển".', 'Same as "phát triển".')),
    W('影响', 'ảnh hưởng', 'ảnh hưởng', 'to affect; influence', 'verb', S('别影响别人休息。', 'Bié yǐngxiǎng biérén xiūxi.', 'Đừng làm ảnh hưởng người khác nghỉ ngơi.', "Don't disturb others' rest."), bridge=('Hán Việt y hệt "ảnh hưởng".', 'Same as "ảnh hưởng".')),
    W('被', 'bị', 'bị (câu bị động)', 'passive marker', 'other', S('我的自行车被人骑走了。', 'Wǒ de zìxíngchē bèi rén qí zǒu le.', 'Xe đạp của tôi bị người ta đạp đi mất.', 'Someone rode off with my bike.'), bridge=('Hán Việt "bị". Thường cho việc không mong muốn.', 'Usually for unwelcome events.')),
    W('受', 'thụ', 'chịu, nhận', 'to receive; to suffer', 'verb', S('他受了很多苦。', 'Tā shòu le hěn duō kǔ.', 'Anh ấy chịu nhiều vất vả.', 'He went through a lot.')),
    W('受到', 'thụ đáo', 'nhận được, bị', 'to receive', 'verb', S('他的画受到了大家的喜爱。', 'Tā de huà shòudào le dàjiā de xǐ\'ài.', 'Tranh của anh ấy được mọi người yêu thích.', 'His paintings are loved by everyone.')),
    W('得到', 'đắc đáo', 'được, nhận được', 'to get, to obtain', 'verb', S('他得到了一个好机会。', 'Tā dédào le yí gè hǎo jīhuì.', 'Anh ấy có được một cơ hội tốt.', 'He got a good opportunity.')),
    W('机会', 'cơ hội', 'cơ hội', 'opportunity', 'noun', S('我希望有机会去中国。', 'Wǒ xīwàng yǒu jīhuì qù Zhōngguó.', 'Tôi mong có cơ hội đi Trung Quốc.', 'I hope to get a chance to go to China.'), bridge=('Hán Việt y hệt "cơ hội".', 'Same as "cơ hội".')),
    W('坚持', 'kiên trì', 'kiên trì', 'to persist', 'verb', S('学外语要坚持每天练习。', 'Xué wàiyǔ yào jiānchí měi tiān liànxí.', 'Học ngoại ngữ phải kiên trì luyện mỗi ngày.', 'Learning a language means practising every day.'), bridge=('Hán Việt y hệt "kiên trì".', 'Same as "kiên trì".')),
    W('方法', 'phương pháp', 'phương pháp, cách', 'method', 'noun', S('你学汉字的方法很好。', 'Nǐ xué Hànzì de fāngfǎ hěn hǎo.', 'Cách học chữ Hán của bạn rất hay.', 'Your method for learning characters is good.'), bridge=('Hán Việt y hệt "phương pháp".', 'Same as "phương pháp".')),
    W('安全', 'an toàn', 'an toàn', 'safe; safety', 'adjective', S('晚上一个人出门不太安全。', 'Wǎnshang yí gè rén chūmén bú tài ānquán.', 'Buổi tối ra ngoài một mình không an toàn lắm.', "Going out alone at night isn't very safe."), bridge=('Hán Việt y hệt "an toàn".', 'Same as "an toàn".')),
    W('急', 'cấp', 'gấp, vội', 'urgent', 'adjective', S('你别急，慢慢来。', 'Nǐ bié jí, mànmàn lái.', 'Bạn đừng vội, từ từ thôi.', 'Take your time.')),
    W('几乎', 'kỷ hồ', 'hầu như, gần như', 'almost', 'adverb', S('我几乎每天都跑步。', 'Wǒ jīhū měi tiān dōu pǎobù.', 'Gần như ngày nào tôi cũng chạy bộ.', 'I run almost every day.')),
    W('差不多', 'sai bất đa', 'gần như, xấp xỉ', 'about the same; almost', 'adverb', S('我们俩的个子差不多。', 'Wǒmen liǎ de gèzi chàbuduō.', 'Hai chúng tôi cao xấp xỉ nhau.', "We're about the same height."), py='chàbuduō'),
    W('奇怪', 'kỳ quái', 'lạ, kỳ lạ', 'strange', 'adjective', S('真奇怪，他怎么还没来？', 'Zhēn qíguài, tā zěnme hái méi lái?', 'Lạ thật, sao anh ấy chưa đến?', "Strange, why isn't he here yet?")),
    W('难看', 'nan khán', 'xấu', 'ugly', 'adjective', S('这件衣服有点儿难看。', 'Zhè jiàn yīfu yǒudiǎnr nánkàn.', 'Bộ quần áo này hơi xấu.', 'This outfit is a bit ugly.')),
    W('难听', 'nan thính', 'khó nghe', 'unpleasant to hear', 'adjective', S('这个歌太难听了。', 'Zhège gē tài nántīng le.', 'Bài hát này khó nghe quá.', 'This song sounds awful.')),
    W('难题', 'nan đề', 'bài toán khó, vấn đề khó', 'difficult problem', 'noun', S('这是一个难题。', 'Zhè shì yí gè nántí.', 'Đây là một vấn đề khó.', 'This is a tough problem.')),
    W('有用', 'hữu dụng', 'có ích', 'useful', 'adjective', S('这本词典很有用。', 'Zhè běn cídiǎn hěn yǒuyòng.', 'Quyển từ điển này rất có ích.', 'This dictionary is very useful.')),
    W('有关', 'hữu quan', 'có liên quan', 'to be related to', 'verb', S('这件事跟他有关。', 'Zhè jiàn shì gēn tā yǒuguān.', 'Việc này có liên quan đến anh ấy.', 'This has to do with him.')),
    W('听说', 'thính thuyết', 'nghe nói', 'to hear (that)', 'verb', S('听说你要搬家了？', 'Tīngshuō nǐ yào bānjiā le?', 'Nghe nói bạn sắp chuyển nhà à?', 'I hear you are moving?')),
    W('忘记', 'vong ký', 'quên', 'to forget', 'verb', S('我忘记带钱了。', 'Wǒ wàngjì dài qián le.', 'Tôi quên mang tiền rồi.', 'I forgot to bring money.')),
    W('常见', 'thường kiến', 'thường gặp', 'common', 'adjective', S('这是一个很常见的问题。', 'Zhè shì yí gè hěn chángjiàn de wèntí.', 'Đây là một vấn đề rất thường gặp.', 'This is a very common problem.')),
    W('常用', 'thường dụng', 'thường dùng', 'commonly used', 'adjective', S('这些都是常用的汉字。', 'Zhèxiē dōu shì chángyòng de Hànzì.', 'Đây đều là chữ Hán thường dùng.', 'These are all common characters.')),
    W('其他', 'kỳ tha', 'khác, còn lại', 'other', 'other', S('其他人都走了。', 'Qítā rén dōu zǒu le.', 'Những người khác đều đi rồi.', 'Everyone else has left.')),
    W('带', 'đới', 'mang, đem theo', 'to bring, to take', 'verb', S('出门别忘了带伞。', 'Chūmén bié wàng le dài sǎn.', 'Ra ngoài đừng quên mang ô.', "Don't forget your umbrella."), py='dài'),
]
fix_examples(zh_words, {
    '他受了很多苦。': S('他受到了老师的关心。', 'Tā shòudào le lǎoshī de guānxīn.', 'Anh ấy được thầy quan tâm.', "He's had his teacher's care."),
    '我们俩的个子差不多。': S('我们的个子差不多。', 'Wǒmen de gèzi chàbuduō.', 'Chúng tôi cao xấp xỉ nhau.', "We're about the same height."),
    '真奇怪，他怎么还没来？': S('真奇怪，他怎么还没有来？', 'Zhēn qíguài, tā zěnme hái méiyǒu lái?', 'Lạ thật, sao anh ấy chưa đến?', "Strange, why isn't he here yet?"),
})
for w in zh_words:
    if w['hanzi'] == '受':
        w['examples'] = [{'text': '他受老师喜爱。', 'pinyin': 'Tā shòu lǎoshī xǐ\'ài.', 'vi': 'Anh ấy được thầy quý.', 'en': 'He is liked by his teachers.'}]

zh_grammar = [
    G('zh.hsk3.g.bei', 'Câu bị động: 被', 'The passive with 被',
      'Vật / người chịu tác động + 被 + (người làm) + động từ + kết quả (了 / 走 / 坏 …)',
      'Câu 被 đưa thứ BỊ tác động lên đầu: 我的手机被弟弟弄坏了. Thường dùng cho chuyện không mong muốn. Động từ phải có phần kết quả phía sau, không đứng trơ. Phủ định: 没 (有) + 被.',
      '被 puts the affected thing first; the verb needs a result.',
      [S('我的自行车被人骑走了。', 'Wǒ de zìxíngchē bèi rén qí zǒu le.', 'Xe đạp của tôi bị người ta lấy đi.', 'My bike was ridden off.'),
       S('蛋糕被孩子们吃完了。', 'Dàngāo bèi háizimen chī wán le.', 'Bánh bị bọn trẻ ăn hết rồi.', 'The cake was eaten up by the kids.'),
       S('我的书没有被借走。', 'Wǒ de shū méiyǒu bèi jiè zǒu.', 'Sách của tôi không bị mượn đi.', "My book wasn't borrowed.")],
      [('c', '我的手机', '被', '妹妹拿走了。', ['被', '把', '给'], 'Điện thoại của tôi bị em gái cầm đi.', 'My sister took my phone.'),
       ('o', '那个蛋糕被我吃完了。', 'Cái bánh đó bị tôi ăn hết rồi.', 'I ate that whole cake.')]),
    G('zh.hsk3.g.biancheng', 'Trở nên: 变 + tính từ / 变成 + danh từ', 'Change: 变 / 变成',
      '变 + tính từ + 了 · 变成 + danh từ · …的变化很大',
      '变 + tính từ nói trạng thái đổi: 天气变冷了. 变成 + danh từ nói biến thành cái gì: 冰变成了水. Danh từ 变化 dùng để nói mức thay đổi.',
      'Describing change.',
      [S('他变瘦了。', 'Tā biàn shòu le.', 'Anh ấy gầy đi.', 'He has got thinner.'),
       S('冰变成了水。', 'Bīng biànchéng le shuǐ.', 'Đá biến thành nước.', 'The ice turned into water.')],
      [('c', '天气', '变', '热了。', ['变', '变成', '变化'], 'Trời trở nóng rồi.', "It's got hot."),
       ('o', '这个城市的变化很大。', 'Thành phố này thay đổi rất nhiều.', 'This city has changed a lot.')]),
    G('zh.hsk3.g.tingshuo', 'Nghe nói / phát hiện: 听说, 发现 + cả câu', 'Reporting: 听说 / 发现 + clause',
      '听说 + câu · Chủ ngữ + 发现 + câu',
      '听说 đứng đầu câu, nghĩa "nghe nói": 听说他结婚了. 发现 theo sau là cả một câu: 我发现他不在家.',
      'Both introduce a full clause.',
      [S('听说明天要下雪。', 'Tīngshuō míngtiān yào xià xuě.', 'Nghe nói mai có tuyết.', 'I hear it will snow tomorrow.')],
      [('c', '', '听说', '你考得很好！', ['听说', '说话', '听见'], 'Nghe nói bạn thi tốt lắm!', 'I hear you did great!'),
       ('o', '我发现他很聪明。', 'Tôi nhận ra anh ấy rất thông minh.', 'I realised he is very smart.')]),
]

zh_readings = [
    R('zh.hsk3.r.bianhua', 'Thay đổi của tôi', 'How I have changed', [
        (None, '来中国一年了，我发现自己的变化很大。', 'Lái Zhōngguó yì nián le, wǒ fāxiàn zìjǐ de biànhuà hěn dà.', 'Đến Trung Quốc được một năm, tôi nhận ra mình thay đổi rất nhiều.', "After a year in China, I've noticed I've changed a lot."),
        (None, '以前我几乎不会说中文，现在能跟别人聊天儿了。', 'Yǐqián wǒ jīhū bú huì shuō Zhōngwén, xiànzài néng gēn biérén liáotiānr le.', 'Trước đây tôi gần như không nói được tiếng Trung, giờ đã trò chuyện được với người khác.', "I barely spoke Chinese before; now I can chat with people."),
        (None, '我的方法很简单，坚持每天听、每天说。', 'Wǒ de fāngfǎ hěn jiǎndān, jiānchí měi tiān tīng, měi tiān shuō.', 'Cách của tôi rất đơn giản: kiên trì nghe và nói mỗi ngày.', 'My method is simple: listen and speak every single day.'),
        (None, '有一次我的手机被人拿走了，我很着急，可是邻居帮了我。', 'Yǒu yí cì wǒ de shǒujī bèi rén ná zǒu le, wǒ hěn zháojí, kěshì línjū bāng le wǒ.', 'Có lần điện thoại tôi bị người ta lấy mất, tôi rất cuống, nhưng hàng xóm đã giúp tôi.', 'Once my phone was taken and I panicked, but my neighbour helped me.'),
    ], [('Phương pháp của người viết là gì?', "What is the writer's method?", [('Nghe và nói mỗi ngày', 'Listen and speak daily'), ('Chỉ đọc sách', 'Only reading')], 0),
        ('Điều gì đã xảy ra với điện thoại?', 'What happened to the phone?', [('Bị lấy mất', 'It was taken'), ('Bị hỏng', 'It broke')], 0)]),
]

write(11, 'Thay đổi và sự việc', 'Changes and events', zh_words, zh_grammar, zh_readings)
