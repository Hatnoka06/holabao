import lib
lib.LEVEL = 4
lib.EXCLUDE = 'hsk4/unit-13.json'
from lib import *

def w(hz, hv, vi, en, pos, t, p, v, e, **kw):
    return W(hz, hv, vi, en, pos, S(t, p, v, e), **kw)

zh_words = [
    w('首先', 'thủ tiên', 'trước hết', 'first of all', 'adverb', '首先，请大家坐好。', 'Shǒuxiān, qǐng dàjiā zuò hǎo.', 'Trước hết mời mọi người ngồi.', 'First of all, please sit down.'),
    w('其次', 'kỳ thứ', 'thứ đến', 'secondly', 'adverb', '首先要健康，其次是快乐。', 'Shǒuxiān yào jiànkāng, qícì shì kuàilè.', 'Trước hết là khỏe, sau đó là vui.', 'Health first, then happiness.'),
    w('另外', 'lánh ngoại', 'ngoài ra; khác', 'in addition; another', 'adverb', '另外，别忘了带证件。', 'Lìngwài, bié wàng le dài zhèngjiàn.', 'Ngoài ra đừng quên giấy tờ.', "Also, don't forget your ID."),
    w('此外', 'thử ngoại', 'ngoài ra (trang trọng)', 'furthermore', 'adverb', '他会中文，此外还会法语。', 'Tā huì Zhōngwén, cǐwài hái huì Fǎyǔ.', 'Anh ấy biết tiếng Trung, ngoài ra còn tiếng Pháp.', 'He speaks Chinese and also French.'),
    w('法语', 'Pháp ngữ', 'tiếng Pháp', 'French', 'noun', '她在学法语。', 'Tā zài xué Fǎyǔ.', 'Cô ấy đang học tiếng Pháp.', 'She is learning French.', py='Fǎyǔ'),
    w('并且', 'tịnh thả', 'đồng thời, hơn nữa', 'and moreover', 'other', '他同意了，并且很高兴。', 'Tā tóngyì le, bìngqiě hěn gāoxìng.', 'Anh ấy đồng ý, lại còn rất vui.', 'He agreed, and gladly.'),
    w('并', 'tịnh', 'đồng thời; (không) hề', 'and; (not) at all', 'adverb', '我并不知道这件事。', 'Wǒ bìng bù zhīdào zhè jiàn shì.', 'Tôi hoàn toàn không biết chuyện này.', "I really didn't know about this.", py='bìng'),
    w('不过', 'bất quá', 'nhưng, có điều', 'but; however', 'other', '这儿很好，不过有点儿远。', 'Zhèr hěn hǎo, búguò yǒudiǎnr yuǎn.', 'Chỗ này tốt, có điều hơi xa.', "It's nice here, only a bit far.", py='búguò'),
    w('然而', 'nhiên nhi', 'tuy nhiên', 'nevertheless', 'other', '计划很好，然而时间不够。', 'Jìhuà hěn hǎo, rán’ér shíjiān bú gòu.', 'Kế hoạch hay, tuy nhiên thiếu thời gian.', 'A fine plan; however, there is no time.', py="rán'ér"),
    w('于是', 'ư thị', 'thế là', 'so; thereupon', 'other', '天黑了，于是我们回家了。', 'Tiān hēi le, yúshì wǒmen huí jiā le.', 'Trời tối, thế là chúng tôi về.', 'It got dark, so we went home.'),
    w('不管', 'bất quản', 'dù … đi nữa', 'no matter', 'other', '不管多远，我都要去。', 'Bùguǎn duō yuǎn, wǒ dōu yào qù.', 'Xa mấy tôi cũng đi.', "I'll go however far it is."),
    w('不光', 'bất quang', 'không chỉ (khẩu ngữ)', 'not only', 'other', '他不光会唱歌，还会跳舞。', 'Tā bùguāng huì chànggē, hái huì tiàowǔ.', 'Anh ấy không chỉ hát mà còn nhảy.', 'He can sing and dance too.'),
    w('不如', 'bất như', 'không bằng; chi bằng', 'not as good as; might as well', 'verb', '坐公共汽车不如走路快。', 'Zuò gōnggòng qìchē bùrú zǒulù kuài.', 'Đi xe buýt không nhanh bằng đi bộ.', 'The bus is slower than walking.'),
    w('只好', 'chỉ hảo', 'đành phải', 'have to', 'adverb', '没有车了，我们只好走回去。', 'Méiyǒu chē le, wǒmen zhǐhǎo zǒu huíqu.', 'Hết xe, đành đi bộ về.', 'No buses, so we had to walk back.'),
    w('不得不', 'bất đắc bất', 'buộc phải', 'cannot but', 'adverb', '他病了，不得不请假。', 'Tā bìng le, bùdébù qǐngjià.', 'Anh ấy ốm, buộc phải xin nghỉ.', 'He was ill and had to ask for leave.', py='bùdébù'),
    w('不必', 'bất tất', 'không cần phải', 'need not', 'adverb', '你不必担心。', 'Nǐ búbì dānxīn.', 'Bạn không phải lo.', 'You need not worry.', py='búbì'),
    w('不便', 'bất tiện', 'bất tiện', 'inconvenient', 'adjective', '没有车很不便。', 'Méiyǒu chē hěn búbiàn.', 'Không có xe rất bất tiện.', "It's awkward without a car.", py='búbiàn'),
    w('不断', 'bất đoạn', 'không ngừng', 'continuously', 'adverb', '他不断练习，中文越来越好。', 'Tā búduàn liànxí, Zhōngwén yuè lái yuè hǎo.', 'Anh ấy luyện không ngừng, tiếng Trung ngày càng tốt.', 'He keeps practising and gets better.', py='búduàn'),
    w('不满', 'bất mãn', 'không hài lòng', 'dissatisfied', 'adjective', '顾客对服务很不满。', 'Gùkè duì fúwù hěn bùmǎn.', 'Khách không hài lòng về phục vụ.', 'The customer is unhappy with the service.'),
    w('服务', 'phục vụ', 'phục vụ', 'service', 'noun', '这家店的服务很好。', 'Zhè jiā diàn de fúwù hěn hǎo.', 'Tiệm này phục vụ tốt.', 'Service here is good.'),
    w('从来', 'tòng lai', 'từ trước đến nay', 'ever; always', 'adverb', '我从来没有去过北京。', 'Wǒ cónglái méiyǒu qù guo Běijīng.', 'Tôi chưa bao giờ đến Bắc Kinh.', "I've never been to Beijing."),
    w('从此', 'tòng thử', 'từ đó', 'from then on', 'adverb', '从此他们是好朋友了。', 'Cóngcǐ tāmen shì hǎo péngyou le.', 'Từ đó họ là bạn thân.', 'From then on they were good friends.'),
    w('从中', 'tòng trung', 'từ trong đó', 'from it', 'adverb', '我们能从中学到很多。', 'Wǒmen néng cóngzhōng xué dào hěn duō.', 'Ta học được nhiều từ đó.', 'We can learn a lot from it.'),
    w('此', 'thử', 'này (văn viết)', 'this', 'other', '此路不通。', 'Cǐ lù bù tōng.', 'Đường này không thông.', 'No through road.', py='cǐ'),
    w('通', 'thông', 'thông suốt', 'to go through', 'verb', '电话打通了。', 'Diànhuà dǎ tōng le.', 'Gọi được rồi.', 'The call went through.', py='tōng'),
    w('此次', 'thử thứ', 'lần này', 'this time', 'noun', '此次活动非常成功。', 'Cǐcì huódòng fēicháng chénggōng.', 'Hoạt động lần này rất thành công.', 'The event was a great success.'),
    w('另', 'lánh', 'khác', 'another; separately', 'other', '我们另找时间吧。', 'Wǒmen lìng zhǎo shíjiān ba.', 'Mình hẹn lúc khác nhé.', "Let's find another time.", py='lìng'),
    w('其中', 'kỳ trung', 'trong đó', 'among them', 'noun', '我有三个朋友，其中一个是中国人。', 'Wǒ yǒu sān gè péngyou, qízhōng yí gè shì Zhōngguórén.', 'Tôi có ba bạn, trong đó một người Trung Quốc.', 'I have three friends, one of them Chinese.'),
    w('既', 'ký', 'đã; vừa', 'both; since', 'adverb', '这里既安静又干净。', 'Zhèlǐ jì ānjìng yòu gānjìng.', 'Ở đây vừa yên tĩnh vừa sạch.', "It's both quiet and clean.", py='jì'),
    w('就是', 'tựu thị', 'chính là; chỉ có điều', 'precisely', 'adverb', '这件衣服很好，就是太贵了。', 'Zhè jiàn yīfu hěn hǎo, jiù shì tài guì le.', 'Áo đẹp, chỉ có điều đắt quá.', "It's nice, just too expensive."),
    w('到底', 'đáo để', 'rốt cuộc', 'after all; on earth', 'adverb', '你到底想要什么？', 'Nǐ dàodǐ xiǎng yào shénme?', 'Rốt cuộc bạn muốn gì?', 'What on earth do you want?'),
    w('究竟', 'cứu cánh', 'rốt cuộc (hỏi)', 'exactly', 'adverb', '这究竟是怎么回事？', 'Zhè jiūjìng shì zěnme huí shì?', 'Rốt cuộc chuyện này là sao?', 'What exactly is going on?'),
    w('当时', 'đương thời', 'lúc đó', 'at that time', 'noun', '当时我不在家。', 'Dāngshí wǒ bú zài jiā.', 'Lúc đó tôi không ở nhà.', "I wasn't home at the time."),
    w('仍然', 'nhưng nhiên', 'vẫn', 'still', 'adverb', '十年了，他仍然住在那儿。', 'Shí nián le, tā réngrán zhù zài nàr.', 'Mười năm rồi anh ấy vẫn ở đó.', 'Ten years on, he still lives there.'),
    w('仍', 'nhưng', 'vẫn (văn viết)', 'still', 'adverb', '天气仍很冷。', 'Tiānqì réng hěn lěng.', 'Trời vẫn lạnh.', "It's still cold.", py='réng'),
    w('实在', 'thực tại', 'thật sự', 'really; honestly', 'adverb', '我实在太累了。', 'Wǒ shízài tài lèi le.', 'Tôi thật sự mệt quá.', "I'm really too tired."),
    w('实际', 'thực tế', 'thực tế', 'reality; actual', 'noun', '这个想法不太实际。', 'Zhège xiǎngfǎ bú tài shíjì.', 'Ý này không thực tế lắm.', "The idea isn't very practical."),
    w('实际上', 'thực tế thượng', 'trên thực tế', 'in fact', 'adverb', '他看起来很年轻，实际上五十岁了。', 'Tā kàn qǐlai hěn niánqīng, shíjì shang wǔshí suì le.', 'Trông trẻ mà thực ra năm mươi rồi.', 'He looks young but is actually fifty.', py='shíjìshang'),
    w('至少', 'chí thiểu', 'ít nhất', 'at least', 'adverb', '每天至少喝八杯水。', 'Měi tiān zhìshǎo hē bā bēi shuǐ.', 'Mỗi ngày uống ít nhất tám cốc nước.', 'Drink at least eight glasses a day.'),
    w('往往', 'vãng vãng', 'thường hay', 'often (tendency)', 'adverb', '周末往往堵车。', 'Zhōumò wǎngwǎng dǔchē.', 'Cuối tuần thường tắc đường.', 'Weekends tend to be jammed.'),
    w('确实', 'xác thực', 'quả thực', 'indeed', 'adverb', '他确实很优秀。', 'Tā quèshí hěn yōuxiù.', 'Anh ấy quả thật xuất sắc.', 'He is indeed excellent.'),
    w('肯定', 'khẳng định', 'chắc chắn', 'definitely', 'adverb', '他肯定会来。', 'Tā kěndìng huì lái.', 'Anh ấy chắc chắn đến.', "He's sure to come."),
    w('也许', 'dã hứa', 'có lẽ', 'perhaps', 'adverb', '也许明天会下雨。', 'Yěxǔ míngtiān huì xià yǔ.', 'Có lẽ mai mưa.', 'Perhaps it will rain tomorrow.'),
    w('差点儿', 'sai điểm nhi', 'suýt nữa', 'nearly', 'adverb', '我差点儿迟到了。', 'Wǒ chàdiǎnr chídào le.', 'Tôi suýt đến muộn.', 'I was nearly late.', py='chàdiǎnr'),
    w('赶紧', 'cản khẩn', 'mau chóng', 'hurriedly', 'adverb', '快下雨了，赶紧回家吧。', 'Kuài xià yǔ le, gǎnjǐn huí jiā ba.', 'Sắp mưa, mau về thôi.', "It's about to rain; hurry home."),
    w('赶快', 'cản khoái', 'nhanh lên', 'at once', 'adverb', '赶快走吧！', 'Gǎnkuài zǒu ba!', 'Đi mau thôi!', "Let's get going!"),
    w('忽然', 'hốt nhiên', 'bỗng nhiên', 'suddenly', 'adverb', '天忽然黑了。', 'Tiān hūrán hēi le.', 'Trời bỗng tối sầm.', 'It suddenly went dark.'),
    w('完全', 'hoàn toàn', 'hoàn toàn', 'completely', 'adverb', '我完全同意。', 'Wǒ wánquán tóngyì.', 'Tôi hoàn toàn đồng ý.', 'I completely agree.'),
    w('随便', 'tùy tiện', 'tùy ý; qua loa', 'as you like; casual', 'adjective', '吃什么都行，随便。', 'Chī shénme dōu xíng, suíbiàn.', 'Ăn gì cũng được, tùy.', "Anything's fine, you choose."),
    w('原来', 'nguyên lai', 'hóa ra; trước đây', 'it turns out; original', 'adverb', '原来是你！', 'Yuánlái shì nǐ!', 'Hóa ra là bạn!', "So it's you!"),
    w('正好', 'chính hảo', 'vừa đúng lúc', 'just right', 'adjective', '你来得正好。', 'Nǐ lái de zhènghǎo.', 'Bạn đến đúng lúc.', "You've come at just the right moment."),
    w('重新', 'trùng tân', 'làm lại', 'again; anew', 'adverb', '请重新写一遍。', 'Qǐng chóngxīn xiě yí biàn.', 'Viết lại một lần.', 'Please write it again.'),
    w('尤其', 'vưu kỳ', 'nhất là', 'especially', 'adverb', '我喜欢水果，尤其是葡萄。', 'Wǒ xǐhuan shuǐguǒ, yóuqí shì pútao.', 'Tôi thích hoa quả, nhất là nho.', 'I love fruit, especially grapes.'),
]

zh_grammar = [
    G('zh.hsk4.g.shouxian-qici', 'Trình bày theo thứ tự: 首先 … 其次 …', 'Ordering points',
      '首先，… 其次，… 另外/最后，…',
      'Khung để nói hoặc viết đoạn văn có nhiều ý, rất hay dùng trong phần viết HSK.',
      'A frame for listing points.',
      [S('首先要多听，其次要多说。', 'Shǒuxiān yào duō tīng, qícì yào duō shuō.', 'Trước hết nghe nhiều, sau đó nói nhiều.', 'First listen a lot, then speak a lot.')],
      [('c', '首先要有时间，', '其次', '要有钱。', ['其次', '然而', '于是'], 'Trước hết cần thời gian, sau là tiền.', 'First you need time, then money.'),
       ('o', '另外请带好你的证件。', 'Ngoài ra nhớ mang giấy tờ.', 'Also, bring your documents.')]),
    G('zh.hsk4.g.zhihao', 'Đành phải: 只好, 不得不', 'Having no choice',
      'Hoàn cảnh，chủ ngữ + 只好/不得不 + động từ',
      '只好 đứng sau hoàn cảnh, tỏ ý không còn cách khác. 不得不 mạnh và trang trọng hơn.',
      'Forced by circumstance.',
      [S('下大雨了，比赛不得不停止。', 'Xià dà yǔ le, bǐsài bùdébù tíngzhǐ.', 'Mưa to, trận đấu buộc phải dừng.', 'Heavy rain forced the match to stop.')],
      [('c', '饭馆都关门了，我们', '只好', '回家做饭。', ['只好', '最好', '正好'], 'Quán đóng cả, đành về nấu.', 'Everything was shut, so we had to cook at home.'),
       ('o', '没有票了他只好不去了。', 'Hết vé nên anh ấy đành không đi.', 'With no tickets left, he had to give up going.')]),
    G('zh.hsk4.g.buru', 'So sánh kém và gợi ý: 不如', '不如: worse than / might as well',
      'A 不如 B (+ tính từ) · …，不如 + đề nghị',
      'A không bằng B: 我不如他高. Đầu vế sau dùng để gợi ý: 天气这么好，不如出去走走.',
      'Comparison or suggestion.',
      [S('天气这么好，不如出去走走。', 'Tiānqì zhème hǎo, bùrú chūqu zǒuzou.', 'Trời đẹp thế, chi bằng ra ngoài đi dạo.', 'It is so nice; we might as well go for a walk.')],
      [('c', '我的口语', '不如', '他好。', ['不如', '不必', '不过'], 'Khả năng nói của tôi không bằng anh ấy.', "My speaking isn't as good as his."),
       ('o', '在家看不如去电影院看。', 'Xem ở nhà không bằng ra rạp.', 'The cinema beats watching at home.')]),
]
zh_words.append(w('停止', 'đình chỉ', 'dừng lại', 'to stop', 'verb', '雨停止了。', 'Yǔ tíngzhǐ le.', 'Mưa tạnh rồi.', 'The rain has stopped.'))

zh_readings = [
    R('zh.hsk4.r.chidao', 'Bài đọc: Một ngày không may', 'Reading: An unlucky day', [
        (None, '今天早上我起晚了，差点儿迟到。', 'Jīntiān zǎoshang wǒ qǐ wǎn le, chàdiǎnr chídào.', 'Sáng nay tôi dậy muộn, suýt trễ.', 'I got up late this morning and was nearly late.'),
        (None, '首先公共汽车很久没有来，其次路上堵车。', 'Shǒuxiān gōnggòng qìchē hěn jiǔ méiyǒu lái, qícì lùshang dǔchē.', 'Đầu tiên xe buýt mãi không đến, sau đó lại tắc đường.', 'First the bus did not come, then there was a jam.'),
        (None, '我只好下车跑步去公司。', 'Wǒ zhǐhǎo xià chē pǎobù qù gōngsī.', 'Tôi đành xuống xe chạy đến công ty.', 'I had to get off and run to the office.'),
        (None, '到了公司我才发现，原来今天是星期六！', 'Dào le gōngsī wǒ cái fāxiàn, yuánlái jīntiān shì xīngqīliù!', 'Đến nơi mới phát hiện hóa ra hôm nay thứ Bảy!', 'Only when I got there did I realise it was Saturday!'),
    ], [('Người kể đến công ty bằng cách nào?', 'How did the writer reach the office?', [('Xuống xe chạy bộ', 'Got off and ran'), ('Đi taxi', 'By taxi')], 0),
        ('Cuối cùng phát hiện điều gì?', 'What did they discover?', [('Hôm nay là thứ Bảy', 'It was Saturday'), ('Công ty chuyển đi', 'The office had moved')], 0)]),
]

write(13, 'Từ nối và trạng từ', 'Connectors and adverbs', zh_words, zh_grammar, zh_readings)
