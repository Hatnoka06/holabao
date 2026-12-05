import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-20.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('俩', 'lưỡng', 'hai (người)', 'the two (people)', 'measure', '他们俩是好朋友。', 'Tāmen liǎ shì hǎo péngyou.', 'Hai người họ là bạn thân.', 'Those two are good friends.', py='liǎ', bridge=('俩 = 两个, không thêm 个.', '俩 = 两个; never add 个.')),
    w('凉', 'lương', 'mát, nguội', 'cool', 'adjective', '茶凉了。', 'Chá liáng le.', 'Trà nguội rồi.', 'The tea has gone cold.', py='liáng'),
    w('亮', 'lượng', 'sáng', 'bright', 'adjective', '这个房间很亮。', 'Zhège fángjiān hěn liàng.', 'Phòng này sáng.', 'This room is bright.', py='liàng'),
    w('流', 'lưu', 'chảy', 'to flow', 'verb', '他热得流了很多汗。', 'Tā rè de liú le hěn duō hàn.', 'Anh ấy nóng chảy nhiều mồ hôi.', "He's sweating heavily.", py='liú'),
    w('留', 'lưu (ở lại)', 'ở lại, để lại', 'to stay; to leave', 'verb', '毕业后他留在北京。', 'Bìyè hòu tā liú zài Běijīng.', 'Tốt nghiệp xong anh ấy ở lại Bắc Kinh.', 'He stayed in Beijing after graduating.', py='liú'),
    w('留下', 'lưu hạ', 'để lại', 'to leave behind', 'verb', '请留下你的电话号码。', 'Qǐng liúxià nǐ de diànhuà hàomǎ.', 'Xin để lại số điện thoại.', 'Please leave your number.'),
    w('落', 'lạc', 'rơi; lặn', 'to fall', 'verb', '太阳落山了。', 'Tàiyáng luò shān le.', 'Mặt trời lặn rồi.', 'The sun has set.', py='luò'),
    w('麻烦', 'ma phiền', 'phiền; làm phiền', 'troublesome; to bother', 'adjective', '麻烦你帮我一下。', 'Máfan nǐ bāng wǒ yíxià.', 'Phiền bạn giúp mình.', 'Could I trouble you for a hand?', py='máfan'),
    w('满', 'mãn', 'đầy', 'full', 'adjective', '车上坐满了人。', 'Chē shàng zuò mǎn le rén.', 'Xe chật kín người.', 'The bus is full.', py='mǎn'),
    w('美丽', 'mỹ lệ', 'mỹ lệ, xinh đẹp', 'beautiful', 'adjective', '这是一个美丽的城市。', 'Zhè shì yí gè měilì de chéngshì.', 'Đây là thành phố xinh đẹp.', 'This is a beautiful city.'),
    w('美景', 'mỹ cảnh', 'cảnh đẹp', 'beautiful scenery', 'noun', '山上的美景吸引了很多人。', 'Shān shàng de měijǐng xīyǐn le hěn duō rén.', 'Cảnh đẹp trên núi thu hút nhiều người.', 'The mountain views draw crowds.'),
    w('末', 'mạt', 'cuối', 'end', 'noun', '本世纪末会是什么样子？', 'Běn shìjì mò huì shì shénme yàngzi?', 'Cuối thế kỷ này sẽ thế nào?', 'What will the end of the century be like?', py='mò'),
    w('目的地', 'mục đích địa', 'điểm đến', 'destination', 'noun', '我们到目的地了。', 'Wǒmen dào mùdìdì le.', 'Chúng ta đến nơi rồi.', "We've reached our destination."),
    w('嗯', 'ân (ừ)', 'ừ', 'mm; yes', 'phrase', '嗯，我知道了。', 'Ēn, wǒ zhīdào le.', 'Ừ, mình biết rồi.', 'Mm, I see.', py='ēn'),
    w('偶尔', 'ngẫu nhĩ', 'thỉnh thoảng', 'occasionally', 'adverb', '我偶尔喝咖啡。', 'Wǒ ǒu’ěr hē kāfēi.', 'Thỉnh thoảng tôi uống cà phê.', 'I have coffee now and then.', py="ǒu'ěr"),
    w('拍', 'phách', 'vỗ; chụp, quay', 'to pat; to shoot (photo)', 'verb', '请帮我们拍一张照片。', 'Qǐng bāng wǒmen pāi yì zhāng zhàopiàn.', 'Chụp giúp chúng tôi một tấm.', 'Could you take a photo of us?', py='pāi'),
    w('牌', 'bài', 'biển; bài (lá)', 'sign; cards', 'noun', '我们晚上打牌吧。', 'Wǒmen wǎnshang dǎ pái ba.', 'Tối đánh bài đi.', "Let's play cards tonight.", py='pái'),
    w('牌子', 'bài tử', 'nhãn hiệu; tấm biển', 'brand; sign', 'noun', '这个牌子很有名。', 'Zhège páizi hěn yǒumíng.', 'Nhãn này nổi tiếng.', 'This brand is well known.', py='páizi'),
    w('片', 'phiến', 'viên, lát', 'slice; tablet', 'measure', '一次吃两片药。', 'Yí cì chī liǎng piàn yào.', 'Mỗi lần uống hai viên.', 'Take two tablets at a time.', py='piàn'),
    w('平常', 'bình thường', 'ngày thường; bình thường', 'usually; ordinary', 'noun', '我平常七点起床。', 'Wǒ píngcháng qī diǎn qǐchuáng.', 'Ngày thường tôi dậy lúc bảy giờ.', 'I normally get up at seven.'),
    w('破', 'phá', 'rách, vỡ', 'broken; torn', 'adjective', '我的衣服破了。', 'Wǒ de yīfu pò le.', 'Áo tôi rách rồi.', 'My top is torn.', py='pò'),
    w('期', 'kỳ', 'kỳ, đợt', 'period; issue', 'noun', '这是最新一期杂志。', 'Zhè shì zuì xīn yì qī zázhì.', 'Đây là số tạp chí mới nhất.', 'This is the latest issue.', py='qī'),
    w('气', 'khí', 'tức; khí', 'to make angry; air', 'verb', '他的话气得我睡不着。', 'Tā de huà qì de wǒ shuì bù zháo.', 'Lời anh ta làm tôi tức không ngủ được.', 'What he said made me too cross to sleep.', py='qì'),
    w('前方', 'tiền phương', 'phía trước', 'ahead', 'noun', '前方堵车。', 'Qiánfāng dǔchē.', 'Phía trước tắc đường.', 'Traffic jam ahead.'),
    w('巧', 'xảo', 'tình cờ; khéo', 'coincidental; skilful', 'adjective', '真巧，又见面了！', 'Zhēn qiǎo, yòu jiànmiàn le!', 'Khéo thật, lại gặp nhau!', 'What a coincidence!', py='qiǎo'),
    w('轻松', 'khinh tùng', 'nhẹ nhõm, thoải mái', 'relaxed', 'adjective', '考试以后我很轻松。', 'Kǎoshì yǐhòu wǒ hěn qīngsōng.', 'Thi xong tôi nhẹ cả người.', 'I feel relaxed after the exam.'),
    w('情况', 'tình huống', 'tình hình', 'situation', 'noun', '现在情况怎么样？', 'Xiànzài qíngkuàng zěnmeyàng?', 'Tình hình giờ sao?', 'How are things now?'),
    w('缺', 'khuyết', 'thiếu', 'to lack', 'verb', '我们队还缺一个人。', 'Wǒmen duì hái quē yí gè rén.', 'Đội còn thiếu một người.', "We're one short.", py='quē'),
    w('缺少', 'khuyết thiểu', 'thiếu', 'to be short of', 'verb', '他缺少工作经验。', 'Tā quēshǎo gōngzuò jīngyàn.', 'Anh ấy thiếu kinh nghiệm.', 'He lacks work experience.'),
    w('商量', 'thương lượng', 'bàn bạc', 'to talk over', 'verb', '我要和父母商量一下。', 'Wǒ yào hé fùmǔ shāngliang yíxià.', 'Tôi phải bàn với bố mẹ.', 'I need to talk it over with my parents.', py='shāngliang', bridge=('商量 là bàn bạc nói chung, không phải mặc cả.', 'Discuss, not necessarily bargain.')),
    w('上门', 'thượng môn', 'đến tận nhà', 'to come to your door', 'verb', '快递可以上门取。', 'Kuàidì kěyǐ shàngmén qǔ.', 'Chuyển phát đến tận nhà lấy.', 'The courier will collect from your door.'),
    w('稍', 'sảo', 'hơi, một lát', 'slightly', 'adverb', '请稍等。', 'Qǐng shāo děng.', 'Xin chờ một lát.', 'One moment, please.', py='shāo'),
    w('失去', 'thất khứ', 'mất', 'to lose', 'verb', '他失去了工作。', 'Tā shīqù le gōngzuò.', 'Anh ấy mất việc.', 'He lost his job.'),
    w('十字路口', 'thập tự lộ khẩu', 'ngã tư', 'crossroads', 'noun', '到十字路口往左走。', 'Dào shízì lùkǒu wǎng zuǒ zǒu.', 'Đến ngã tư rẽ trái.', 'Turn left at the crossroads.'),
    w('时间表', 'thời gian biểu', 'lịch trình', 'timetable', 'noun', '请看一下时间表。', 'Qǐng kàn yíxià shíjiānbiǎo.', 'Xem lịch giúp.', 'Please check the timetable.'),
    w('熟', 'thục', 'chín; quen', 'ripe; familiar', 'adjective', '米饭熟了。', 'Mǐfàn shú le.', 'Cơm chín rồi.', 'The rice is ready.', py='shú'),
    w('熟悉', 'thục tất', 'quen thuộc', 'familiar with', 'adjective', '我对这里很熟悉。', 'Wǒ duì zhèlǐ hěn shúxī.', 'Tôi rành chỗ này.', 'I know this place well.'),
    w('趟', 'tranh (chuyến)', 'chuyến, lượt', 'measure for trips', 'measure', '我去了一趟银行。', 'Wǒ qù le yí tàng yínháng.', 'Tôi ra ngân hàng một chuyến.', 'I made a trip to the bank.', py='tàng'),
    w('鲜', 'tiên', 'tươi; ngon ngọt', 'fresh', 'adjective', '这个鱼汤很鲜。', 'Zhège yútāng hěn xiān.', 'Canh cá này ngọt nước.', 'This fish soup tastes wonderfully fresh.', py='xiān'),
    w('压', 'áp', 'đè, ép', 'to press down', 'verb', '别把盒子压坏了。', 'Bié bǎ hézi yā huài le.', 'Đừng đè hỏng hộp.', "Don't crush the box.", py='yā'),
    w('严格', 'nghiêm cách', 'nghiêm khắc', 'strict', 'adjective', '我们老师很严格。', 'Wǒmen lǎoshī hěn yángé.', 'Thầy chúng tôi nghiêm lắm.', 'Our teacher is strict.'),
    w('远离', 'viễn ly', 'tránh xa', 'to keep away from', 'verb', '请远离火。', 'Qǐng yuǎnlí huǒ.', 'Xin tránh xa lửa.', 'Keep away from fire.'),
    w('重', 'trọng', 'nặng', 'heavy', 'adjective', '这个箱子很重。', 'Zhège xiāngzi hěn zhòng.', 'Vali này nặng.', 'This case is heavy.', py='zhòng', slug='zhong-heavy'),
    w('转', 'chuyển', 'rẽ; chuyển', 'to turn; transfer', 'verb', '到前面向右转。', 'Dào qiánmiàn xiàng yòu zhuǎn.', 'Đến phía trước rẽ phải.', 'Turn right up ahead.', py='zhuǎn'),
    w('准', 'chuẩn', 'chính xác; chắc', 'accurate', 'adjective', '我的表不太准。', 'Wǒ de biǎo bú tài zhǔn.', 'Đồng hồ tôi không chuẩn.', "My watch isn't accurate.", py='zhǔn'),
    w('准确', 'chuẩn xác', 'chính xác', 'precise', 'adjective', '请给我准确的时间。', 'Qǐng gěi wǒ zhǔnquè de shíjiān.', 'Cho tôi giờ chính xác.', 'Give me the exact time.'),
    w('自', 'tự', 'từ; tự mình', 'from; self', 'other', '他来自中国。', 'Tā láizì Zhōngguó.', 'Anh ấy đến từ Trung Quốc.', 'He is from China.', py='zì'),
    w('自学', 'tự học', 'tự học', 'to teach yourself', 'verb', '他自学中文两年了。', 'Tā zìxué Zhōngwén liǎng nián le.', 'Anh ấy tự học tiếng Trung hai năm.', "He's been teaching himself Chinese for two years."),
    w('座位', 'tọa vị', 'chỗ ngồi', 'seat', 'noun', '这个座位有人吗？', 'Zhège zuòwèi yǒu rén ma?', 'Chỗ này có người chưa?', 'Is this seat taken?'),
]

zh_grammar = [
    G('zh.hsk4.g.man', 'Bổ ngữ 满: động từ + 满', 'Full of: V + 满',
      'Nơi chốn + động từ + 满了 + sự vật',
      'Hành động làm cho chỗ đó đầy: 坐满了人, 放满了书.',
      'The action fills the space.',
      [S('桌子上放满了书。', 'Zhuōzi shàng fàng mǎn le shū.', 'Trên bàn đầy sách.', 'The table is covered in books.')],
      [('c', '房间里站', '满', '了人。', ['满', '完', '到'], 'Phòng đứng chật người.', 'The room is packed.'),
       ('o', '停车场停满了车。', 'Bãi xe đỗ kín.', 'The car park is full of cars.')]),
    G('zh.hsk4.g.ou-er', 'Tần suất: 偶尔, 平常, 老是', 'Frequency words',
      '偶尔 (thỉnh thoảng) · 平常 (ngày thường) · 老是 (cứ hoài, hàm ý chê)',
      'Đứng trước động từ. 老是 thường tỏ ý không hài lòng.',
      '老是 often carries a complaint.',
      [S('他平常很忙，偶尔才回家。', 'Tā píngcháng hěn máng, ǒu’ěr cái huí jiā.', 'Ngày thường anh ấy bận, thỉnh thoảng mới về.', 'He is usually busy and only occasionally comes home.')],
      [('c', '你怎么', '老是', '忘带钥匙？', ['老是', '偶尔', '也许'], 'Sao bạn cứ quên chìa khóa thế?', 'Why do you keep forgetting your keys?'),
       ('o', '我偶尔也看电视剧。', 'Thỉnh thoảng tôi cũng xem phim bộ.', 'I watch the odd drama too.')]),
    G('zh.hsk4.g.tang', 'Lượng từ chuyến đi: 趟', 'Measure for trips: 趟',
      'động từ + 了 + số + 趟 + nơi chốn',
      '趟 đếm một chuyến đi và về: 去一趟超市.',
      'A round trip.',
      [S('我得回一趟老家。', 'Wǒ děi huí yí tàng lǎojiā.', 'Tôi phải về quê một chuyến.', 'I have to make a trip back home.')],
      [('c', '麻烦你去一', '趟', '办公室。', ['趟', '场', '顿'], 'Phiền bạn qua văn phòng một chuyến.', 'Could you pop over to the office?'),
       ('o', '他昨天去了一趟医院。', 'Hôm qua anh ấy đi viện một chuyến.', 'He went to the hospital yesterday.')]),
]

zh_readings = [
    R('zh.hsk4.r.zhaopian', 'Hội thoại: Chụp ảnh ở điểm du lịch', 'Dialogue: A photo at the sights', [
        ('Lan', '麻烦你帮我们俩拍一张照片，好吗？', 'Máfan nǐ bāng wǒmen liǎ pāi yì zhāng zhàopiàn, hǎo ma?', 'Phiền bạn chụp giúp hai đứa mình một tấm nhé?', 'Could you take a photo of the two of us?'),
        ('游客', '好的，请稍等。往左一点儿。', 'Hǎo de, qǐng shāo děng. Wǎng zuǒ yìdiǎnr.', 'Được, chờ chút. Sang trái một chút.', 'Sure, one moment. A little to the left.'),
        ('Lan', '这里的美景太吸引人了。', 'Zhèlǐ de měijǐng tài xīyǐn rén le.', 'Cảnh ở đây hút hồn quá.', 'The views here are irresistible.'),
        ('游客', '是啊，我偶尔也来这儿放松一下。', 'Shì a, wǒ ǒu’ěr yě lái zhèr fàngsōng yíxià.', 'Đúng vậy, thỉnh thoảng mình cũng đến thư giãn.', 'Yes, I come here now and then to unwind.'),
    ], [('Lan nhờ gì?', 'What does Lan ask?', [('Chụp ảnh giúp', 'To take a photo'), ('Chỉ đường', 'For directions')], 0),
        ('Người kia thỉnh thoảng đến làm gì?', 'Why does the other person come?', [('Thư giãn', 'To relax'), ('Làm việc', 'To work')], 0)]),
]

write(20, 'Diễn đạt thường dùng (2)', 'Useful words (2)', zh_words, zh_grammar, zh_readings)
