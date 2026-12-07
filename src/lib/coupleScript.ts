/**
 * Kịch bản đôi Bao và Churro.
 * Bao: dễ thương, hay nũng nịu, giận dỗi 5 phút. Churro: nóng tính, nói thẳng, ngoài cứng trong mềm, rất thương Bao.
 * Lời thoại tự viết. Vị trí x tính từ 0 (trái) đến 1 (phải) của sân khấu.
 */
import type { Mood } from '../components/Art'

export type Who = 'bao' | 'churro'
export type Act = 'hop' | 'spin' | 'stomp' | 'kiss' | 'shiver' | 'gift' | 'hug' | 'steam' | 'eat' | 'sing' | 'bow' | 'sweat' | 'rain' | 'snow' | 'sun' | 'swim' | 'bloom' | 'coin' | 'fly' | 'point' | 'ring'
export type Beat =
  | { walk: Who; to: number; mood?: Mood; fast?: boolean }
  | { say: Who; line: Line; mood?: Mood; ms?: number }
  | { mood: Who; is: Mood }
  | { act: Who; do: Act }
  | { face: Who; to: Who | 'left' | 'right' }
  | { wait: number }
  | { both: Beat[] }

export type Line = { vi: string; en: string }
const l = (vi: string, en: string): Line => ({ vi, en })

export const SCENES: Beat[][] = [
  // Giận dỗi rồi làm lành
  [
    { both: [{ face: 'bao', to: 'churro' }, { face: 'churro', to: 'bao' }] },
    { say: 'bao', mood: 'shy', line: l('Hứ! Anh chẳng thèm để ý em gì hết.', 'Hmph! You never pay attention to me.') },
    { walk: 'bao', to: 0.06, mood: 'shy' },
    { say: 'churro', mood: 'surprised', line: l('¿Qué? Anh có làm gì đâu!', '¿Qué? I didn’t do anything!') },
    { walk: 'churro', to: 0.34, mood: 'determined' },
    { face: 'bao', to: 'churro' },
    { say: 'churro', mood: 'worried', line: l('…Thôi được rồi. Anh xin lỗi.', '…Fine. I’m sorry.') },
    { say: 'bao', mood: 'happy', line: l('Hì, tha cho anh lần này đó~', 'Hehe, you’re forgiven this time~') },
    { act: 'bao', do: 'hop' },
  ],
  // Churro tặng tim, chối là không nhớ
  [
    { walk: 'churro', to: 0.42, mood: 'determined' },
    { face: 'churro', to: 'bao' },
    { say: 'churro', line: l('Cầm lấy. Không phải vì anh nhớ em đâu nha.', 'Here. It’s not because I missed you.') },
    { act: 'churro', do: 'gift' },
    { say: 'bao', mood: 'love', line: l('Anh Churro dễ thương ghê á~', 'Churro, you’re so cute~') },
    { say: 'churro', mood: 'shy', line: l('Anh ngầu. Không có dễ thương!', 'I’m cool. Not cute!') },
    { act: 'churro', do: 'stomp' },
  ],
  // Nhảy cùng nhau
  [
    { say: 'bao', mood: 'celebrate', line: l('Nhảy với em đi mà~', 'Dance with me~') },
    { both: [{ act: 'bao', do: 'spin' }, { say: 'churro', mood: 'worried', line: l('…Một chút thôi đó.', '…Just a little.') }] },
    { both: [{ act: 'bao', do: 'hop' }, { act: 'churro', do: 'hop' }, { mood: 'churro', is: 'celebrate' }] },
    { both: [{ act: 'bao', do: 'spin' }, { act: 'churro', do: 'spin' }] },
    { say: 'churro', mood: 'proud', line: l('¡Olé! Thấy chưa, anh nhảy đỉnh.', '¡Olé! Told you I can dance.') },
  ],
  // Churro nhắc học, Bao thả hôn
  [
    { face: 'churro', to: 'bao' },
    { say: 'churro', mood: 'determined', line: l('Học đi! Học xong anh dẫn em đi chơi.', 'Study first! Then I’ll take you out.') },
    { say: 'bao', mood: 'wink', line: l('Anh hứa rồi đó nha~', 'You promised~') },
    { act: 'bao', do: 'kiss' },
    { both: [{ act: 'churro', do: 'shiver' }, { say: 'churro', mood: 'surprised', line: l('¡¿Q-qué?! Ở đây đông người mà!', '¡¿Q-qué?! People are watching!') }] },
  ],
  // Ôm nhau
  [
    { both: [{ walk: 'bao', to: 0.4, mood: 'love' }, { walk: 'churro', to: 0.6, mood: 'happy' }] },
    { both: [{ face: 'bao', to: 'churro' }, { face: 'churro', to: 'bao' }] },
    { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }] },
    { say: 'bao', mood: 'love', line: l('Em thương anh nhất~', 'I love you the most~') },
    { say: 'churro', mood: 'shy', line: l('…Anh cũng vậy. Đừng nói ai nghe.', '…Me too. Don’t tell anyone.') },
  ],
  // Đùa chuyện ăn churros
  [
    { say: 'bao', mood: 'thinking', line: l('Em đói… hay mình đi ăn churros đi?', 'I’m hungry… churros, anyone?') },
    { both: [{ act: 'churro', do: 'steam' }, { say: 'churro', mood: 'determined', line: l('¡Oye! Không vui đâu nha!', '¡Oye! That’s not funny!') }] },
    { act: 'churro', do: 'stomp' },
    { say: 'bao', mood: 'happy', line: l('Đùa thôi mà, anh giận dễ thương ghê~', 'Just kidding, you’re cute when you’re mad~') },
    { act: 'bao', do: 'hop' },
  ],
  // Đi dạo
  [
    { both: [{ walk: 'bao', to: 0.78, mood: 'hello' }, { walk: 'churro', to: 0.58, mood: 'hello' }] },
    { say: 'bao', line: l('你好呀~ Hôm nay học cùng tụi mình nha!', '你好呀~ Study with us today!') },
    { say: 'churro', mood: 'proud', line: l('¡Hola! Nhanh lên, đừng để Bao chờ.', '¡Hola! Hurry, don’t keep Bao waiting.') },
    { both: [{ walk: 'bao', to: 0.2 }, { walk: 'churro', to: 0.04 }] },
  ],
]

/** Chạm vào từng bạn: Bao nũng nịu, Churro cáu nhưng vẫn mềm lòng */
export const TAPS: Record<Who, { line: Line; mood: Mood; act: Act }[]> = {
  bao: [
    { line: l('Nhột quá à~', 'That tickles~'), mood: 'happy', act: 'hop' },
    { line: l('Bế em điii~', 'Carry meee~'), mood: 'love', act: 'spin' },
    { line: l('Em học giỏi không? Khen em đi~', 'Am I smart? Praise me~'), mood: 'wink', act: 'kiss' },
    { line: l('Đừng chọc em, em mách anh Churro đó!', 'Stop it or I’ll tell Churro!'), mood: 'shy', act: 'hop' },
  ],
  churro: [
    { line: l('¡Oye! Đừng chọc anh!', '¡Oye! Don’t poke me!'), mood: 'determined', act: 'stomp' },
    { line: l('Gì đấy? …Thôi, chạm thêm cái nữa cũng được.', 'What? …Fine, one more.'), mood: 'shy', act: 'shiver' },
    { line: l('Học chưa mà nghịch? Học đi!', 'Studied yet? Go study!'), mood: 'determined', act: 'steam' },
    { line: l('Đừng nói Bao là anh thích được chạm nha.', 'Don’t tell Bao I like this.'), mood: 'shy', act: 'hop' },
  ],
}

export const SLEEP: Record<Who, Line> = {
  bao: l('Khò… anh Churro… ấm quá…', 'Zzz… Churro… so warm…'),
  churro: l('Suỵt. Để Bao ngủ.', 'Shh. Let Bao sleep.'),
}

/* ===== Phản ứng theo bài học ===== */

export type Word = { vi: string; display: string; pos?: string }
type Make = (w: Word) => Beat[]
const face: Beat = { both: [{ face: 'bao', to: 'churro' }, { face: 'churro', to: 'bao' }] }

/** Khớp nguyên từ, kể cả chữ có dấu (\\b của JavaScript không hiểu chữ ă, ư…) */
const kw = (words: string) => new RegExp(`(^|[^\\p{L}])(${words})(?=$|[^\\p{L}])`, 'u')

/** Hành động theo nghĩa tiếng Việt của từ. Thứ tự quan trọng: khớp mẫu đầu tiên */
const WORD_ACTS: [RegExp, Make][] = [
  [kw('ăn|đói|bữa|cơm|bánh|ngon'), (w) => [
    { both: [{ act: 'bao', do: 'eat' }, { say: 'bao', mood: 'happy', line: l(`${w.display}! Măm măm, ngon quá~`, `${w.display}! Nom nom, yummy~`) }] },
    { both: [{ act: 'churro', do: 'sweat' }, { say: 'churro', mood: 'worried', line: l('Ăn gì thì ăn, đừng ăn anh nha!', 'Eat anything, just not me!') }] },
  ]],
  [kw('uống|nước|trà|cà phê|sữa|bia|rượu'), (w) => [
    { act: 'churro', do: 'eat' },
    { say: 'churro', mood: 'proud', line: l(`${w.display}. Ực ực. Sảng khoái!`, `${w.display}. Gulp. Refreshing!`) },
    { say: 'bao', mood: 'love', line: l('Cho em một ngụm với~', 'Give me a sip~') },
  ]],
  [kw('ngủ|giường|mệt|đêm|tối'), (w) => [
    { both: [{ mood: 'bao', is: 'sleep' }, { say: 'bao', mood: 'sleep', line: l(`${w.display}… khò khò~`, `${w.display}… zzz~`) }] },
    { say: 'churro', mood: 'shy', line: l('Suỵt… để Bao ngủ chút.', 'Shh… let Bao nap.') },
    { mood: 'bao', is: 'happy' },
  ]],
  [kw('chạy|nhanh|vội|thể thao|bóng'), (w) => [
    { say: 'churro', mood: 'determined', line: l(`${w.display}! Đuổi theo anh nè!`, `${w.display}! Catch me!`) },
    { both: [{ walk: 'churro', to: 0.92, fast: true }, { walk: 'bao', to: 0.66, fast: true, mood: 'happy' }] },
    { both: [{ walk: 'churro', to: 0.6, fast: true }, { walk: 'bao', to: 0.2, fast: true }] },
    { say: 'bao', mood: 'worried', line: l('Hộc hộc… anh chạy nhanh quá à!', 'Huff… you\u2019re too fast!') },
  ]],
  [kw('nhảy|múa|khiêu vũ|tiệc|lễ'), (w) => [
    { say: 'bao', mood: 'celebrate', line: l(`${w.display}! Nhảy nào~`, `${w.display}! Let\u2019s dance~`) },
    { both: [{ act: 'bao', do: 'spin' }, { act: 'churro', do: 'hop' }, { mood: 'churro', is: 'celebrate' }] },
    { both: [{ act: 'bao', do: 'hop' }, { act: 'churro', do: 'spin' }] },
  ]],
  [kw('hát|nhạc|bài hát|nghe|âm nhạc|đàn'), (w) => [
    { both: [{ act: 'bao', do: 'sing' }, { say: 'bao', mood: 'happy', line: l(`La la ${w.display}~`, `La la ${w.display}~`) }] },
    { both: [{ act: 'churro', do: 'sing' }, { say: 'churro', mood: 'shy', line: l('…Anh hát hay hơn đó.', '…I sing better.') }] },
  ]],
  [kw('yêu|thích|thương|người yêu|hôn|tim|đẹp'), (w) => [
    face,
    { say: 'bao', mood: 'love', line: l(`${w.display}… giống em với anh đó~`, `${w.display}… like you and me~`) },
    { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }, { mood: 'churro', is: 'love' }] },
    { say: 'churro', mood: 'shy', line: l('Đ-đang học mà! …Nhưng đúng vậy.', 'W-we\u2019re studying! …But yes.') },
  ]],
  [kw('vui|cười|hạnh phúc|tốt|hay'), (w) => [
    { both: [{ act: 'bao', do: 'hop' }, { act: 'churro', do: 'hop' }, { mood: 'bao', is: 'happy' }, { mood: 'churro', is: 'happy' }] },
    { say: 'bao', line: l(`${w.display}! Hihi~`, `${w.display}! Hehe~`) },
  ]],
  [kw('buồn|khóc|đau|ốm|bệnh'), (w) => [
    { say: 'bao', mood: 'sad', line: l(`${w.display}… em buồn quá…`, `${w.display}… I\u2019m sad…`) },
    { walk: 'churro', to: 0.42, mood: 'worried' },
    face,
    { both: [{ act: 'churro', do: 'hug' }, { say: 'churro', line: l('Có anh đây. Không sao hết.', 'I\u2019m here. It\u2019s okay.') }] },
    { mood: 'bao', is: 'love' },
  ]],
  [kw('nóng|lửa|giận|tức'), (w) => [
    { both: [{ act: 'churro', do: 'steam' }, { say: 'churro', mood: 'determined', line: l(`${w.display}! Nóng muốn xì khói!`, `${w.display}! I\u2019m steaming!`) }] },
    { say: 'bao', mood: 'wink', line: l('Để em quạt cho anh nè~', 'Let me fan you~') },
    { act: 'bao', do: 'hop' },
  ]],
  [kw('lạnh|gió|rét'), (w) => [
    { both: [{ act: 'bao', do: 'shiver' }, { say: 'bao', mood: 'worried', line: l(`${w.display}… lạnh quá anh ơi…`, `${w.display}… so cold…`) }] },
    { walk: 'churro', to: 0.4 },
    face,
    { both: [{ act: 'churro', do: 'hug' }, { act: 'bao', do: 'hug' }, { mood: 'bao', is: 'love' }] },
  ]],
  [kw('chào|xin chào|tạm biệt|hẹn gặp'), (w) => [
    { both: [{ mood: 'bao', is: 'hello' }, { mood: 'churro', is: 'hello' }] },
    { say: 'bao', line: l(`${w.display}~`, `${w.display}~`) },
    { say: 'churro', line: l(`¡${w.display}! Nói to lên nào.`, `¡${w.display}! Say it louder.`) },
  ]],
  [kw('cảm ơn|xin lỗi|làm ơn|mời'), (w) => [
    { both: [{ act: 'bao', do: 'bow' }, { act: 'churro', do: 'bow' }] },
    { say: 'bao', mood: 'shy', line: l(`${w.display} nha~`, `${w.display}~`) },
  ]],
  [kw('học|đọc|sách|viết|bài|thi|trường|giáo viên|chữ'), (w) => [
    { say: 'churro', mood: 'determined', line: l(`${w.display}. Tập trung vào!`, `${w.display}. Focus!`) },
    { both: [{ mood: 'bao', is: 'thinking' }, { say: 'bao', line: l('Em đang nghĩ mà… đừng giục~', 'I\u2019m thinking… don\u2019t rush~') }] },
  ]],
  [kw('mẹ|bố|cha|ba|gia đình|ông|bà|con trai|con gái|nhà'), (w) => [
    { say: 'bao', mood: 'love', line: l(`${w.display}… nhớ nhà ghê~`, `${w.display}… I miss home~`) },
    { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }] },
  ]],
  [kw('tiền|mua|bán|quà|chợ|giá|cửa hàng'), (w) => [
    { say: 'bao', mood: 'wink', line: l(`${w.display}! Anh mua quà cho em đi~`, `${w.display}! Buy me a gift~`) },
    { both: [{ act: 'churro', do: 'sweat' }, { say: 'churro', mood: 'worried', line: l('Lại nữa hả… Thôi được.', 'Again?… Fine.') }] },
    { act: 'churro', do: 'gift' },
    { mood: 'bao', is: 'love' },
  ]],
  [kw('mèo|chó|con vật|động vật|chim|cá|gà|bò|lợn|heo|ngựa|thỏ|gấu|khỉ|hổ|sư tử|voi|vịt|chuột'), (w) => [
    { both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'happy', line: l(`${w.display}! Dễ thương quá, em muốn nuôi~`, `${w.display}! So cute, can we keep one?~`) }] },
    { both: [{ act: 'churro', do: 'sweat' }, { say: 'churro', mood: 'worried', line: l('Nuôi rồi ai dọn? …Anh dọn chứ ai.', 'Who\u2019ll clean up? …Me, obviously.') }] },
  ]],
  [kw('đỏ|hồng|cam|vàng|xanh|xanh lá|xanh dương|tím|trắng|đen|nâu|xám|màu|màu sắc'), (w) => [
    { both: [{ act: 'bao', do: 'bloom' }, { say: 'bao', mood: 'wink', line: l(`${w.display}! Màu này hợp với em không anh?`, `${w.display}! Does this color suit me?`) }] },
    { say: 'churro', mood: 'shy', line: l('Màu nào em mặc cũng… được. Đẹp. Rồi đó!', 'Any color looks… fine. Pretty. There!') },
  ]],
  [kw('mưa|ô|dù|ướt'), (w) => [
    { both: [{ act: 'bao', do: 'rain' }, { say: 'bao', mood: 'worried', line: l(`${w.display}… mưa rồi anh ơi!`, `${w.display}… it\u2019s raining!`) }] },
    { walk: 'churro', to: 0.4, fast: true },
    { both: [{ face: 'churro', to: 'bao' }, { act: 'churro', do: 'hug' }, { say: 'churro', line: l('Đứng sát vào anh. Đừng để ướt.', 'Stay close. Don\u2019t get wet.') }] },
  ]],
  [kw('tuyết|băng|đá|mùa đông|đông'), (w) => [
    { both: [{ act: 'bao', do: 'snow' }, { act: 'churro', do: 'shiver' }, { say: 'bao', mood: 'celebrate', line: l(`${w.display}! Mình ra nặn người tuyết đi~`, `${w.display}! Let\u2019s build a snowman~`) }] },
    { say: 'churro', mood: 'worried', line: l('Brrr… Churro mà lạnh là cứng đơ đó!', 'Brrr… cold churros go stiff!') },
  ]],
  [kw('nắng|mặt trời|trời|thời tiết|mùa hè|hè|ấm|nhiều mây|mây|độ'), (w) => [
    { both: [{ act: 'churro', do: 'sun' }, { say: 'churro', mood: 'proud', line: l(`${w.display}. Trời này đi biển là chuẩn.`, `${w.display}. Perfect beach weather.`) }] },
    { say: 'bao', mood: 'happy', line: l('Nhớ bôi kem chống nắng cho em nha~', 'Put sunscreen on me~') },
  ]],
  [kw('bơi|biển|sông|hồ|bể bơi|nước|tắm|bờ'), (w) => [
    { both: [{ act: 'bao', do: 'swim' }, { act: 'churro', do: 'swim' }] },
    { say: 'bao', mood: 'happy', line: l(`${w.display}! Bì bõm bì bõm~`, `${w.display}! Splish splash~`) },
    { say: 'churro', mood: 'worried', line: l('Churro gặp nước là mềm nhũn đó…', 'Churros go soggy in water…') },
  ]],
  [kw('hoa|cây|lá|vườn|công viên|núi|rừng|cỏ|mùa xuân|xuân|mùa thu|thu'), (w) => [
    { both: [{ act: 'bao', do: 'bloom' }, { say: 'bao', mood: 'love', line: l(`${w.display}… đẹp quá à~`, `${w.display}… so pretty~`) }] },
    { both: [{ act: 'churro', do: 'gift' }, { say: 'churro', mood: 'shy', line: l('Hái cho em một bông. Đừng hỏi.', 'Picked one for you. Don\u2019t ask.') }] },
  ]],
  [kw('máy bay|bay|sân bay|chim|bầu trời|nước ngoài'), (w) => [
    { both: [{ act: 'bao', do: 'fly' }, { say: 'bao', mood: 'celebrate', line: l(`${w.display}! Vù vù~ Em bay nè!`, `${w.display}! Whoosh~ I\u2019m flying!`) }] },
    { say: 'churro', mood: 'worried', line: l('Xuống đây! Té bây giờ!', 'Get down! You\u2019ll fall!') },
  ]],
  [kw('xe|ô tô|xe buýt|xe đạp|taxi|tàu|tàu hỏa|tàu điện|lái|lái xe|vé|nhà ga|giao thông'), (w) => [
    { say: 'churro', mood: 'determined', line: l(`${w.display}! Lên xe, anh chở!`, `${w.display}! Hop in, I\u2019ll drive!`) },
    { both: [{ walk: 'churro', to: 0.9, fast: true }, { walk: 'bao', to: 0.72, fast: true, mood: 'celebrate' }] },
    { both: [{ walk: 'churro', to: 0.45, fast: true }, { walk: 'bao', to: 0.27, fast: true }] },
    { say: 'bao', mood: 'happy', line: l('Bin bin~ Anh lái giỏi ghê!', 'Beep beep~ Great driving!') },
  ]],
  [kw('điện thoại|gọi|nhắn tin|tin nhắn|máy tính|internet|ti vi'), (w) => [
    { both: [{ act: 'churro', do: 'ring' }, { say: 'churro', mood: 'surprised', line: l(`${w.display}! Reng reng… Bao gọi.`, `${w.display}! Ring ring… it\u2019s Bao.`) }] },
    { say: 'bao', mood: 'wink', line: l('Alo~ Nhớ anh nên gọi thôi~', 'Hello~ Just missed you~') },
    { say: 'churro', mood: 'shy', line: l('…Mình đứng cạnh nhau mà.', '…We\u2019re standing right here.') },
  ]],
  [kw('mắt|tai|mũi|miệng|tay|chân|đầu|tóc|mặt|răng|bụng|lưng|cơ thể|tim'), (w) => [
    { both: [{ act: 'bao', do: 'point' }, { say: 'bao', mood: 'happy', line: l(`${w.display}! Đây nè~`, `${w.display}! Right here~`) }] },
    { both: [{ act: 'churro', do: 'point' }, { say: 'churro', line: l(`${w.display}. Chỉ đúng chỗ mới tính nha.`, `${w.display}. Point to the right spot.`) }] },
  ]],
  [kw('áo|quần|quần áo|váy|mũ|giày|tất|khăn|kính|mặc|túi'), (w) => [
    { both: [{ act: 'bao', do: 'spin' }, { say: 'bao', mood: 'wink', line: l(`${w.display} mới nè, em đẹp không?`, `New ${w.display}, do I look cute?`) }] },
    { say: 'churro', mood: 'shy', line: l('Đẹp. …Đẹp lắm. Được chưa?', 'Cute. …Very. Happy now?') },
  ]],
  [kw('bác sĩ|y tá|giáo viên|thầy|cô giáo|công nhân|kỹ sư|nhân viên|đầu bếp|cảnh sát|nghề|công việc|làm việc|công ty|đồng nghiệp|sinh viên|học sinh'), (w) => [
    { both: [{ mood: 'churro', is: 'proud' }, { say: 'churro', line: l(`${w.display}. Lớn lên anh làm cái này.`, `${w.display}. That\u2019s my dream job.`) }] },
    { say: 'bao', mood: 'love', line: l('Còn em làm vợ anh~', 'And I\u2019ll be your wife~') },
    { act: 'churro', do: 'shiver' },
  ]],
  [kw('bệnh viện|ngân hàng|siêu thị|chợ|nhà hàng|khách sạn|trường|trường học|thư viện|nhà ga|thành phố|làng|nơi|quán|cà phê|phòng|nhà vệ sinh|hiệu thuốc'), (w) => [
    { say: 'bao', line: l(`Mình đi ${w.display} nha~`, `Let\u2019s go to the ${w.display}~`) },
    { both: [{ walk: 'bao', to: 0.75, mood: 'happy' }, { walk: 'churro', to: 0.55 }] },
    { say: 'churro', mood: 'proud', line: l('Đi theo anh, anh biết đường.', 'Follow me, I know the way.') },
    { both: [{ walk: 'bao', to: 0.25 }, { walk: 'churro', to: 0.05 }] },
  ]],
  [kw('giờ|phút|giây|đồng hồ|sáng|trưa|chiều|tối|hôm nay|ngày mai|hôm qua|tuần|tháng|năm|thứ|chủ nhật|cuối tuần|bây giờ|sớm|muộn|trễ'), (w) => [
    { both: [{ act: 'churro', do: 'ring' }, { say: 'churro', mood: 'determined', line: l(`${w.display}! Đúng giờ học rồi!`, `${w.display}! Study time!`) }] },
    { say: 'bao', mood: 'sleep', line: l('Năm phút nữa thôi mà anh~', 'Five more minutes~') },
    { act: 'churro', do: 'stomp' },
  ]],
  [kw('sinh nhật|quà|bánh kem|chúc mừng|lễ|tết|giáng sinh'), (w) => [
    { both: [{ act: 'bao', do: 'spin' }, { act: 'churro', do: 'gift' }, { mood: 'bao', is: 'celebrate' }] },
    { say: 'churro', mood: 'shy', line: l(`${w.display}… Anh chuẩn bị lâu lắm đó.`, `${w.display}… I prepared this for ages.`) },
    { act: 'bao', do: 'kiss' },
  ]],
  [kw('mạnh|khỏe|cao|to|lớn|nhanh|giỏi|dũng cảm'), (w) => [
    { both: [{ act: 'churro', do: 'stomp' }, { say: 'churro', mood: 'proud', line: l(`${w.display}? Giống anh đó.`, `${w.display}? Like me.`) }] },
    { say: 'bao', mood: 'wink', line: l('Ừm ừm, anh giỏi nhất~', 'Mhm, you\u2019re the best~') },
  ]],
  [kw('nhỏ|bé|thấp|xinh|dễ thương|ngoan|đáng yêu|nhẹ'), (w) => [
    { both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'love', line: l(`${w.display}… giống em nè~`, `${w.display}… like me~`) }] },
    { say: 'churro', mood: 'shy', line: l('…Ừ. Không cãi được.', '…Yeah. Can\u2019t argue.') },
  ]],
  [kw('đi|đến|về|xe|đường|du lịch'), (w) => [
    { say: 'bao', line: l(`${w.display}! Đi cùng em nha~`, `${w.display}! Come with me~`) },
    { both: [{ walk: 'bao', to: 0.7, mood: 'happy' }, { walk: 'churro', to: 0.9 }] },
    { both: [{ walk: 'bao', to: 0.2 }, { walk: 'churro', to: 0.4 }] },
  ]],
]

const NUMBERS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười']

/** Số đếm: nhảy đúng số lần (tối đa 10), Bao đếm to */
function countScene(word: Word): Beat[] | null {
  const vi = word.vi.toLowerCase().replace(/^số\s+/, '').trim()
  const n = NUMBERS.indexOf(vi)
  if (n < 0 || (word.pos && word.pos !== 'number')) return null
  const hops: Beat[] = Array.from({ length: Math.min(n, 10) }, (_, i) => ({
    both: [{ act: i % 2 ? 'churro' : 'bao', do: 'hop' }, { say: 'bao', ms: 650, line: l(NUMBERS[i + 1], String(i + 1)) }],
  }) as Beat)
  return n === 0
    ? [{ say: 'bao', mood: 'thinking', line: l(`${word.display}… là không có gì hết á?`, `${word.display}… means nothing at all?`) }, { say: 'churro', line: l('Đúng. Không. Số không.', 'Right. Zero. Nothing.') }]
    : [...hops, { say: 'churro', mood: 'proud', line: l(`${word.display}! Đếm đúng rồi.`, `${word.display}! Counted right.`) }]
}

/** Từ không thuộc nhóm nào: diễn theo loại từ */
function posScene(w: Word): Beat[] {
  switch (w.pos) {
    case 'verb':
      return [
        { both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'determined', line: l(`Làm thử nào: ${w.display}!`, `Let\u2019s try it: ${w.display}!`) }] },
        { both: [{ act: 'churro', do: 'hop' }, { say: 'churro', line: l(`¡Vamos! ${w.display}!`, `¡Vamos! ${w.display}!`) }] },
      ]
    case 'adjective':
      return [
        { say: 'churro', mood: 'thinking', line: l(`${w.display}… ai ${w.vi} hơn, em hay anh?`, `${w.display}… who\u2019s more ${w.vi}, you or me?`) },
        { both: [{ act: 'bao', do: 'point' }, { say: 'bao', mood: 'wink', line: l('Anh chứ ai~', 'You, of course~') }] },
      ]
    case 'noun':
      return [
        { both: [{ act: 'bao', do: 'point' }, { say: 'bao', mood: 'happy', line: l(`Cái này là ${w.display} nè~`, `This is ${w.display}~`) }] },
        { say: 'churro', line: l(`${w.display}. Nhắc lại ba lần cho nhớ.`, `${w.display}. Say it three times.`) },
      ]
    case 'phrase':
      return [
        { say: 'bao', mood: 'happy', line: l(`${w.display}~`, `${w.display}~`) },
        { say: 'churro', mood: 'proud', line: l('Câu này dùng hoài. Nhớ kỹ nha.', 'You\u2019ll use this a lot. Remember it.') },
      ]
    default:
      return [
        { say: 'churro', line: l(`${w.display}: ${w.vi}.`, `${w.display}: ${w.vi}.`) },
        { both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'happy', line: l('Nhớ rồi~', 'Got it~') }] },
      ]
  }
}

/** Hành động riêng cho nhóm nghĩa (hoặc số đếm); không có thì null */
export function groupScene(word: Word): Beat[] | null {
  const counted = countScene(word)
  if (counted) return counted
  const vi = word.vi.toLowerCase()
  const hit = WORD_ACTS.find(([re]) => re.test(vi))
  return hit ? hit[1](word) : null
}

/** Mọi từ đều có cảnh diễn: theo nhóm nghĩa, không thì theo loại từ */
export function wordScene(word: Word): Beat[] {
  return groupScene(word) ?? posScene(word)
}

let rightRow = 0
let wrongRow = 0

/** Sau mỗi câu: đúng thì làm theo từ (hoặc khen theo chuỗi đúng), sai thì dỗ dành theo số lần sai */
export function answerScene(correct: boolean, word?: Word): Beat[] {
  if (correct) {
    rightRow++
    wrongRow = 0
    const acted = word && groupScene(word)
    if (acted) return acted
    if (rightRow >= 5)
      return [
        { say: 'churro', mood: 'surprised', line: l(`¡Increíble! ${rightRow} câu đúng liền!`, `¡Increíble! ${rightRow} in a row!`) },
        { both: [{ act: 'bao', do: 'spin' }, { act: 'churro', do: 'spin' }, { mood: 'bao', is: 'celebrate' }, { mood: 'churro', is: 'celebrate' }] },
      ]
    if (rightRow >= 3)
      return [
        { both: [{ act: 'bao', do: 'hop' }, { act: 'churro', do: 'hop' }, { mood: 'bao', is: 'happy' }, { mood: 'churro', is: 'proud' }] },
        { say: 'churro', line: l('Không tệ. …Được rồi, giỏi lắm.', 'Not bad. …Okay, great job.') },
      ]
    return [{ both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'happy', line: PRAISE[rightRow % PRAISE.length] }] }]
  }
  wrongRow++
  rightRow = 0
  if (wrongRow >= 3)
    return [
      face,
      { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }, { mood: 'bao', is: 'love' }, { mood: 'churro', is: 'worried' }] },
      { say: 'churro', line: l('Nghỉ một chút rồi làm tiếp. Anh tin em.', 'Take a breath, then go on. I believe in you.') },
    ]
  if (wrongRow === 2)
    return [{ say: 'bao', mood: 'shy', line: l('Không sao đâu, em cũng hay sai mà~', 'It\u2019s okay, I get it wrong too~') }]
  return [
    { both: [{ act: 'churro', do: 'stomp' }, { say: 'churro', mood: 'determined', line: l('Sai rồi! …Lần sau cẩn thận nha.', 'Wrong! …Be careful next time.') }] },
    { mood: 'bao', is: 'sad' },
  ]
}
const PRAISE = [l('Đúng rồi! Giỏi quá~', 'Right! So smart~'), l('Hihi, chuẩn luôn~', 'Hehe, perfect~'), l('Yeah~ Thêm câu nữa nha!', 'Yay~ One more!')]

/** Xong bài: điểm cao thì ăn mừng, đạt thì tự hào, chưa đạt thì ôm nhau động viên */
export function doneScene(ratio: number, passed = true): Beat[] {
  rightRow = 0
  wrongRow = 0
  if (!passed)
    return [
      face,
      { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }, { mood: 'bao', is: 'sad' }, { mood: 'churro', is: 'worried' }] },
      { say: 'churro', line: l('Chưa qua thì làm lại. Lần này anh ngồi cạnh em.', 'Not yet? Again. I\u2019ll sit with you.') },
      { say: 'bao', mood: 'determined', line: l('Ừm! Em làm được mà~', 'Mm! I can do it~') },
    ]
  if (ratio >= 0.9)
    return [
      { both: [{ act: 'bao', do: 'spin' }, { act: 'churro', do: 'spin' }, { mood: 'bao', is: 'celebrate' }, { mood: 'churro', is: 'celebrate' }] },
      { say: 'bao', line: l('Xong bài rồi! Giỏi nhất luôn~', 'All done! You\u2019re the best~') },
      { both: [{ act: 'churro', do: 'gift' }, { say: 'churro', mood: 'proud', line: l('¡Olé! Thưởng cho em nè.', '¡Olé! A reward for you.') }] },
      { act: 'bao', do: 'kiss' },
    ]
  return [
    { both: [{ act: 'bao', do: 'hop' }, { mood: 'bao', is: 'happy' }, { mood: 'churro', is: 'proud' }] },
    { say: 'churro', line: l('Xong rồi. Mai ôn lại mấy câu sai nha.', 'Done. Review the misses tomorrow.') },
  ]
}

/** Hết thẻ ôn hôm nay */
export const reviewDoneScene: Beat[] = [
  { say: 'bao', mood: 'celebrate', line: l('Hết thẻ rồi! Mình đi chơi được chưa anh?', 'No cards left! Can we go play now?') },
  { say: 'churro', mood: 'proud', line: l('Được. Hôm nay em giỏi lắm.', 'Yes. You did great today.') },
  { both: [{ act: 'bao', do: 'hop' }, { act: 'churro', do: 'hop' }] },
]

/** Thêm vào Yêu thích */
export const favoriteScene = (display: string): Beat[] => [
  { both: [{ act: 'bao', do: 'kiss' }, { say: 'bao', mood: 'love', line: l(`Em cũng thích “${display}” lắm~`, `I love “${display}” too~`) }] },
  { say: 'churro', mood: 'shy', line: l('Thích từ đó hơn thích anh hả?', 'More than you like me?') },
]

/** Mốc chuỗi ngày 7, 30, 100… */
export const streakScene = (days: number): Beat[] => [
  { both: [{ walk: 'bao', to: 0.4, mood: 'celebrate' }, { walk: 'churro', to: 0.6, mood: 'celebrate' }] },
  { both: [{ face: 'bao', to: 'churro' }, { face: 'churro', to: 'bao' }] },
  { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }] },
  { say: 'churro', mood: 'proud', line: l(`¡${days} ngày liền! Anh tự hào về em.`, `¡${days} days straight! I\u2019m proud of you.`) },
  { both: [{ act: 'bao', do: 'spin' }, { say: 'bao', line: l('Mình ăn mừng đi~', 'Let\u2019s celebrate~') }] },
]
