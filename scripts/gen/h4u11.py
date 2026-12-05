import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-11.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('大自然', 'đại tự nhiên', 'thiên nhiên', 'nature', 'noun', '我喜欢走进大自然。', 'Wǒ xǐhuan zǒu jìn dàzìrán.', 'Tôi thích hòa mình vào thiên nhiên.', 'I love getting out into nature.'),
    w('自然', 'tự nhiên', 'tự nhiên', 'natural; nature', 'adjective', '她笑得很自然。', 'Tā xiào de hěn zìrán.', 'Cô ấy cười rất tự nhiên.', 'Her smile is very natural.'),
    w('地球', 'địa cầu', 'Trái Đất', 'the Earth', 'noun', '地球是我们共同的家。', 'Dìqiú shì wǒmen gòngtóng de jiā.', 'Trái Đất là nhà chung của chúng ta.', 'The Earth is our common home.'),
    w('共同', 'cộng đồng (chung)', 'chung, cùng nhau', 'common; joint', 'adjective', '我们有共同的爱好。', 'Wǒmen yǒu gòngtóng de àihào.', 'Chúng tôi có sở thích chung.', 'We share an interest.'),
    w('全球', 'toàn cầu', 'toàn cầu', 'worldwide', 'noun', '这是一个全球问题。', 'Zhè shì yí gè quánqiú wèntí.', 'Đây là vấn đề toàn cầu.', 'This is a global problem.'),
    w('保护', 'bảo hộ', 'bảo vệ', 'to protect', 'verb', '我们要保护环境。', 'Wǒmen yào bǎohù huánjìng.', 'Chúng ta phải bảo vệ môi trường.', 'We must protect the environment.'),
    w('环保', 'hoàn bảo', 'bảo vệ môi trường', 'environmentally friendly', 'adjective', '骑车很环保。', 'Qí chē hěn huánbǎo.', 'Đi xe đạp thân thiện môi trường.', 'Cycling is eco-friendly.'),
    w('污染', 'ô nhiễm', 'ô nhiễm', 'pollution', 'noun', '这个城市的污染很严重。', 'Zhège chéngshì de wūrǎn hěn yánzhòng.', 'Ô nhiễm ở thành phố này nghiêm trọng.', 'Pollution is serious in this city.'),
    w('空气', 'không khí', 'không khí', 'air', 'noun', '山上的空气很好。', 'Shān shàng de kōngqì hěn hǎo.', 'Không khí trên núi rất trong lành.', 'The air up in the hills is lovely.'),
    w('吸', 'hấp', 'hít', 'to inhale', 'verb', '树能吸收空气里的脏东西。', 'Shù néng xīshōu kōngqì lǐ de zāng dōngxi.', 'Cây hút được chất bẩn trong không khí.', 'Trees take dirt out of the air.', py='xī'),
    w('气候', 'khí hậu', 'khí hậu', 'climate', 'noun', '这里的气候很好。', 'Zhèlǐ de qìhòu hěn hǎo.', 'Khí hậu ở đây dễ chịu.', 'The climate here is pleasant.'),
    w('温度', 'ôn độ', 'nhiệt độ', 'temperature', 'noun', '今天的温度很高。', 'Jīntiān de wēndù hěn gāo.', 'Nhiệt độ hôm nay cao.', "Today's temperature is high."),
    w('高温', 'cao ôn', 'nắng nóng', 'high temperature', 'noun', '夏天常常有高温天气。', 'Xiàtiān chángcháng yǒu gāowēn tiānqì.', 'Mùa hè hay nắng nóng.', 'Summer often brings heatwaves.'),
    w('低温', 'đê ôn', 'nhiệt độ thấp', 'low temperature', 'noun', '低温天气要多穿衣服。', 'Dīwēn tiānqì yào duō chuān yīfu.', 'Trời lạnh phải mặc thêm áo.', 'Wrap up in cold weather.'),
    w('降温', 'giáng ôn', 'hạ nhiệt', 'to cool down', 'verb', '明天要降温了。', 'Míngtiān yào jiàngwēn le.', 'Mai trời trở lạnh.', "It's turning colder tomorrow."),
    w('降低', 'giáng đê', 'giảm xuống', 'to lower', 'verb', '公司降低了价格。', 'Gōngsī jiàngdī le jiàgé.', 'Công ty đã hạ giá.', 'The company lowered its prices.'),
    w('降', 'giáng', 'giảm, rơi', 'to fall', 'verb', '气温降了五度。', 'Qìwēn jiàng le wǔ dù.', 'Nhiệt độ giảm năm độ.', 'The temperature dropped five degrees.', py='jiàng'),
    w('下降', 'hạ giáng', 'đi xuống, giảm', 'to decline', 'verb', '今年的收入下降了。', 'Jīnnián de shōurù xiàjiàng le.', 'Thu nhập năm nay giảm.', 'Income fell this year.'),
    w('零下', 'linh hạ', 'dưới không độ', 'below zero', 'noun', '北方冬天常常零下十度。', 'Běifāng dōngtiān chángcháng língxià shí dù.', 'Mùa đông miền Bắc hay âm mười độ.', 'Northern winters often hit minus ten.'),
    w('寒冷', 'hàn lãnh', 'lạnh giá', 'frigid', 'adjective', '那里的冬天很寒冷。', 'Nàlǐ de dōngtiān hěn hánlěng.', 'Mùa đông ở đó lạnh giá.', 'Winters there are bitter.'),
    w('暖和', 'noãn hòa', 'ấm áp', 'warm', 'adjective', '今天很暖和。', 'Jīntiān hěn nuǎnhuo.', 'Hôm nay ấm áp.', "It's lovely and warm today.", py='nuǎnhuo'),
    w('阳光', 'dương quang', 'ánh nắng', 'sunshine', 'noun', '早上的阳光很舒服。', 'Zǎoshang de yángguāng hěn shūfu.', 'Nắng sớm rất dễ chịu.', 'The morning sun feels nice.'),
    w('云', 'vân', 'mây', 'cloud', 'noun', '天上有很多白云。', 'Tiānshàng yǒu hěn duō báiyún.', 'Trên trời nhiều mây trắng.', 'There are lots of white clouds.', py='yún'),
    w('星星', 'tinh tinh', 'ngôi sao', 'star', 'noun', '今天晚上的星星很多。', 'Jīntiān wǎnshang de xīngxing hěn duō.', 'Tối nay nhiều sao.', 'There are lots of stars tonight.', py='xīngxing'),
    w('海洋', 'hải dương', 'đại dương', 'ocean', 'noun', '保护海洋很重要。', 'Bǎohù hǎiyáng hěn zhòngyào.', 'Bảo vệ đại dương rất quan trọng.', 'Protecting the oceans matters.'),
    w('森林', 'sâm lâm', 'rừng rậm', 'forest', 'noun', '森林里有很多动物。', 'Sēnlín lǐ yǒu hěn duō dòngwù.', 'Trong rừng nhiều động vật.', 'Many animals live in the forest.'),
    w('树林', 'thụ lâm', 'rừng cây', 'woods', 'noun', '我们在树林里散步。', 'Wǒmen zài shùlín lǐ sànbù.', 'Chúng tôi đi dạo trong rừng cây.', 'We walk in the woods.', py='shùlín'),
    w('老虎', 'lão hổ', 'con hổ', 'tiger', 'noun', '老虎是很危险的动物。', 'Lǎohǔ shì hěn wēixiǎn de dòngwù.', 'Hổ là con vật nguy hiểm.', 'Tigers are dangerous animals.'),
    w('熊', 'hùng', 'con gấu', 'bear', 'noun', '孩子们喜欢看小熊。', 'Háizimen xǐhuan kàn xiǎoxióng.', 'Trẻ con thích xem gấu con.', 'Children love watching bear cubs.', py='xióng'),
    w('江', 'giang', 'sông lớn', 'large river', 'noun', '长江很长。', 'Chángjiāng hěn cháng.', 'Trường Giang rất dài.', 'The Yangtze is very long.', py='jiāng'),
    w('农村', 'nông thôn', 'nông thôn', 'countryside', 'noun', '我爷爷住在农村。', 'Wǒ yéye zhù zài nóngcūn.', 'Ông tôi sống ở quê.', 'My grandfather lives in the country.'),
    w('村', 'thôn', 'làng', 'village', 'noun', '这个村不大。', 'Zhège cūn bú dà.', 'Làng này không lớn.', 'This village is small.', py='cūn'),
    w('城', 'thành', 'thành, phố', 'city; town', 'noun', '我们周末进城买东西。', 'Wǒmen zhōumò jìn chéng mǎi dōngxi.', 'Cuối tuần chúng tôi vào phố mua đồ.', 'We go into town to shop at weekends.', py='chéng'),
    w('郊区', 'giao khu', 'ngoại ô', 'suburbs', 'noun', '郊区的空气比较好。', 'Jiāoqū de kōngqì bǐjiào hǎo.', 'Không khí ngoại ô trong hơn.', 'The air is better in the suburbs.'),
    w('市区', 'thị khu', 'nội thành', 'city centre area', 'noun', '市区的房租很贵。', 'Shìqū de fángzū hěn guì.', 'Tiền nhà trong nội thành đắt.', 'Rents in the city are high.'),
    w('区', 'khu', 'khu, quận', 'district', 'noun', '这个区很安静。', 'Zhège qū hěn ānjìng.', 'Khu này yên tĩnh.', 'This district is quiet.', py='qū'),
    w('街道', 'nhai đạo', 'đường phố', 'street', 'noun', '街道很干净。', 'Jiēdào hěn gānjìng.', 'Đường phố sạch sẽ.', 'The streets are clean.'),
    w('社会', 'xã hội', 'xã hội', 'society', 'noun', '社会发展得很快。', 'Shèhuì fāzhǎn de hěn kuài.', 'Xã hội phát triển nhanh.', 'Society is changing fast.'),
    w('公共', 'công cộng', 'công cộng', 'public', 'adjective', '公共汽车上不能抽烟。', 'Gōnggòng qìchē shàng bù néng chōuyān.', 'Trên xe buýt cấm hút thuốc.', 'No smoking on the bus.'),
    w('场', 'trường', 'bãi, sân; trận', 'ground; measure for events', 'measure', '昨天有一场大雨。', 'Zuótiān yǒu yì chǎng dà yǔ.', 'Hôm qua có một trận mưa lớn.', 'There was a heavy downpour yesterday.', py='chǎng'),
    w('厕所', 'xí sở', 'nhà vệ sinh', 'toilet', 'noun', '请问厕所在哪儿？', 'Qǐngwèn cèsuǒ zài nǎr?', 'Xin hỏi nhà vệ sinh ở đâu?', 'Excuse me, where is the toilet?'),
    w('法律', 'pháp luật', 'pháp luật', 'law', 'noun', '每个人都要知道法律。', 'Měi gè rén dōu yào zhīdào fǎlǜ.', 'Ai cũng cần biết luật.', 'Everyone should know the law.'),
    w('规定', 'quy định', 'quy định', 'rule', 'noun', '学校规定上课不能用手机。', 'Xuéxiào guīdìng shàngkè bù néng yòng shǒujī.', 'Trường quy định trong giờ không dùng điện thoại.', 'The school bans phones in class.'),
    w('禁止', 'cấm chỉ', 'cấm', 'to prohibit', 'verb', '这里禁止停车。', 'Zhèlǐ jìnzhǐ tíngchē.', 'Cấm đỗ xe tại đây.', 'Parking is prohibited here.'),
    w('允许', 'doãn hứa', 'cho phép', 'to permit', 'verb', '医院里不允许大声说话。', 'Yīyuàn lǐ bù yǔnxǔ dàshēng shuōhuà.', 'Trong viện không được nói to.', 'Loud talking is not allowed in hospital.'),
    w('国际', 'quốc tế', 'quốc tế', 'international', 'adjective', '这是一个国际学校。', 'Zhè shì yí gè guójì xuéxiào.', 'Đây là trường quốc tế.', 'This is an international school.'),
    w('国籍', 'quốc tịch', 'quốc tịch', 'nationality', 'noun', '请填写你的国籍。', 'Qǐng tiánxiě nǐ de guójí.', 'Hãy điền quốc tịch.', 'Please fill in your nationality.'),
    w('填写', 'điền tả', 'điền', 'to fill in', 'verb', '请填写这张表。', 'Qǐng tiánxiě zhè zhāng biǎo.', 'Điền vào tờ khai này.', 'Please fill in this form.'),
    w('表', 'biểu', 'bảng, tờ khai; đồng hồ', 'form; watch', 'noun', '这张表很简单。', 'Zhè zhāng biǎo hěn jiǎndān.', 'Tờ khai này đơn giản.', 'This form is simple.', py='biǎo'),
    w('表格', 'biểu cách', 'biểu mẫu', 'form; table', 'noun', '表格在桌子上。', 'Biǎogé zài zhuōzi shàng.', 'Biểu mẫu ở trên bàn.', 'The forms are on the table.'),
    w('民族', 'dân tộc', 'dân tộc', 'ethnic group', 'noun', '中国有很多民族。', 'Zhōngguó yǒu hěn duō mínzú.', 'Trung Quốc có nhiều dân tộc.', 'China has many ethnic groups.'),
    w('亚洲', 'Á châu', 'châu Á', 'Asia', 'noun', '越南在亚洲。', 'Yuènán zài Yàzhōu.', 'Việt Nam ở châu Á.', 'Vietnam is in Asia.', py='Yàzhōu'),
    w('而', 'nhi', 'mà, còn', 'but rather; and', 'other', '他不是老师，而是学生。', 'Tā bú shì lǎoshī, ér shì xuésheng.', 'Anh ấy không phải thầy mà là trò.', 'He is not a teacher but a student.', py='ér'),
]

zh_words[-1]['examples'] = [{'text': '他不是老师，而是学生。', 'pinyin': 'Tā bú shì lǎoshī, ér shì xuésheng.', 'vi': 'Anh ấy không phải thầy mà là trò.', 'en': 'He is not a teacher but a student.'}]
zh_words.append(w('吸收', 'hấp thu', 'hấp thụ', 'to absorb', 'verb', '孩子吸收知识很快。', 'Háizi xīshōu zhīshi hěn kuài.', 'Trẻ tiếp thu kiến thức nhanh.', 'Children absorb knowledge quickly.'))

zh_grammar = [
    G('zh.hsk4.g.bushi-ershi', 'Không phải … mà là …: 不是 … 而是', 'Not … but: 不是 … 而是',
      '不是 A，而是 B',
      'Bác bỏ A, khẳng định B. Khác 不是…就是 (không A thì B).',
      'Correct A with B.',
      [S('问题不是没有钱，而是没有时间。', 'Wèntí bú shì méiyǒu qián, ér shì méiyǒu shíjiān.', 'Vấn đề không phải thiếu tiền mà là thiếu thời gian.', "The problem isn't money but time.")],
      [('c', '这不是他的错，', '而是', '我的错。', ['而是', '就是', '还是'], 'Không phải lỗi của anh ấy mà là của tôi.', "It isn't his fault but mine."),
       ('o', '她不是不想去而是没有时间。', 'Cô ấy không phải không muốn đi mà là không rảnh.', "It's not that she doesn't want to go; she hasn't time.")]),
    G('zh.hsk4.g.weile-er', 'Vì … mà …: 为了 … 而', 'For the sake of: 为 … 而',
      '为(了) + mục đích + 而 + động từ',
      'Văn viết: nêu mục đích rồi hành động: 为了孩子而努力. 而 nối mục đích với việc làm.',
      'Formal purpose pattern.',
      [S('很多人为了工作而离开农村。', 'Hěn duō rén wèile gōngzuò ér líkāi nóngcūn.', 'Nhiều người rời quê vì công việc.', 'Many leave the countryside for work.')],
      [('c', '他为了家人', '而', '努力工作。', ['而', '却', '但'], 'Anh ấy làm việc chăm chỉ vì gia đình.', 'He works hard for his family.'),
       ('o', '不要为了小事而生气。', 'Đừng giận vì chuyện nhỏ.', "Don't get angry over trifles.")]),
    G('zh.hsk4.g.jinzhi', 'Biển báo: 禁止, 请勿, 不允许', 'Prohibitions',
      '禁止 + động từ · 不允许 + người + động từ · 请不要 + động từ',
      '禁止 trang trọng, hay thấy trên biển: 禁止抽烟. 不允许 là không cho phép. Nói lịch sự dùng 请不要.',
      'Ways to forbid.',
      [S('公园里禁止骑车。', 'Gōngyuán lǐ jìnzhǐ qí chē.', 'Cấm đạp xe trong công viên.', 'No cycling in the park.')],
      [('c', '图书馆里', '禁止', '吃东西。', ['禁止', '拒绝', '注意'], 'Cấm ăn uống trong thư viện.', 'No eating in the library.'),
       ('o', '请不要在这里扔垃圾。', 'Xin đừng vứt rác ở đây.', 'Please do not litter here.')]),
]

zh_readings = [
    R('zh.hsk4.r.huanbao', 'Bài đọc: Bảo vệ môi trường', 'Reading: Going green', [
        (None, '随着城市的发展，污染问题越来越严重。', 'Suízhe chéngshì de fāzhǎn, wūrǎn wèntí yuè lái yuè yánzhòng.', 'Đô thị phát triển, ô nhiễm ngày càng nặng.', 'As cities grow, pollution gets worse.'),
        (None, '地球是我们共同的家，每个人都应该保护它。', 'Dìqiú shì wǒmen gòngtóng de jiā, měi gè rén dōu yīnggāi bǎohù tā.', 'Trái Đất là nhà chung, ai cũng nên bảo vệ.', 'The Earth is our shared home and everyone should protect it.'),
        (None, '环保不是别人的事，而是我们自己的事。', 'Huánbǎo bú shì biérén de shì, ér shì wǒmen zìjǐ de shì.', 'Bảo vệ môi trường không phải việc của người khác mà của chính ta.', "Going green isn't someone else's job; it's ours."),
        (None, '比如少开车、多种树、不乱扔垃圾。', 'Bǐrú shǎo kāichē, duō zhòng shù, bú luàn rēng lājī.', 'Ví dụ ít lái ô tô, trồng cây, không xả rác.', 'Drive less, plant trees and do not litter.'),
    ], [('Theo bài, môi trường là việc của ai?', 'Whose job is the environment?', [('Của chính chúng ta', 'Our own'), ('Của người khác', "Other people's")], 0),
        ('Bài gợi ý làm gì?', 'What does the text suggest?', [('Ít lái ô tô', 'Driving less'), ('Lái xe nhiều hơn', 'Driving more')], 0)]),
]

write(11, 'Môi trường và xã hội', 'Environment and society', zh_words, zh_grammar, zh_readings)
