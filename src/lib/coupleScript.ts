/**
 * Kịch bản đôi Bao và Churro.
 * Bao là con gái: dễ thương, hay nũng nịu, giận dỗi 5 phút, xưng "em"/"Bao".
 * Churro là con trai: nóng tính, nói thẳng, ngoài cứng trong mềm, rất thương Bao, xưng "anh".
 * Với người học, cả hai gọi là "bạn".
 * Lời thoại tự viết. Vị trí x tính từ 0 (trái) đến 1 (phải) của sân khấu.
 */
import type { Mood } from '../components/Art'
import type { Backdrop, Look, Prop } from './wardrobe'

export type Who = 'bao' | 'churro'
export type Act =
  | 'hop' | 'spin' | 'stomp' | 'kiss' | 'shiver' | 'gift' | 'hug' | 'steam' | 'eat' | 'sing' | 'bow' | 'sweat' | 'rain' | 'snow' | 'sun' | 'swim' | 'bloom' | 'coin' | 'fly' | 'point' | 'ring'
  | 'wave' | 'dance' | 'clap' | 'facepalm' | 'flex' | 'confused' | 'idea' | 'cry' | 'yawn' | 'highfive' | 'nod' | 'strum' | 'photo'
export type Beat =
  | { hold: Who; prop?: Prop }
  | { dress: Who; look?: Look }
  | { bg: Backdrop }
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

/** `en`: nghĩa tiếng Anh cho câu thoại tiếng Anh (thiếu thì tạm dùng `vi`) */
export type Word = { vi: string; en?: string; display: string; pos?: string }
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
    { both: [{ hold: 'churro', prop: 'tea' }, { act: 'churro', do: 'eat' }] },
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
    { both: [{ hold: 'bao', prop: 'mic' }, { act: 'bao', do: 'sing' }, { say: 'bao', mood: 'happy', line: l(`La la ${w.display}~`, `La la ${w.display}~`) }] },
    { both: [{ hold: 'churro', prop: 'guitar' }, { act: 'churro', do: 'strum' }, { say: 'churro', mood: 'shy', line: l('…Anh hát hay hơn đó.', '…I sing better.') }] },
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
    { both: [{ hold: 'bao', prop: 'book' }, { hold: 'churro', prop: 'pencil' }] },
    { say: 'churro', mood: 'determined', line: l(`${w.display}. Tập trung vào!`, `${w.display}. Focus!`) },
    { both: [{ act: 'bao', do: 'confused' }, { mood: 'bao', is: 'thinking' }, { say: 'bao', line: l('Em đang nghĩ mà… đừng giục~', 'I\u2019m thinking… don\u2019t rush~') }] },
    { both: [{ act: 'bao', do: 'idea' }, { mood: 'bao', is: 'happy' }] },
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
    { both: [{ hold: 'churro', prop: 'umbrella' }, { walk: 'churro', to: 0.4, fast: true }] },
    { both: [{ face: 'churro', to: 'bao' }, { say: 'churro', line: l('Đứng sát vào anh. Đừng để ướt.', 'Stay close. Don\u2019t get wet.') }] },
    { mood: 'bao', is: 'love' },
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
        { say: 'churro', mood: 'thinking', line: l(`${w.display}… ai ${w.vi} hơn, em hay anh?`, `${w.display}… who\u2019s more ${w.en || w.vi}, you or me?`) },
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
        { say: 'churro', line: l(`${w.display}: ${w.vi}.`, `${w.display}: ${w.en || w.vi}.`) },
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
export function answerScene(correct: boolean, word?: Word, opts: { almost?: boolean; lang?: 'es' | 'zh' } = {}): Beat[] {
  if (correct) {
    rightRow++
    wrongRow = 0
    if (opts.almost) return almostScene
    if (rightRow === 10)
      return [
        { both: [{ hold: 'churro', prop: 'trophy' }, { hold: 'bao', prop: 'balloon' }, { dress: 'bao', look: { hat: 'party' } }, { dress: 'churro', look: { hat: 'party' } }] },
        { both: [{ act: 'bao', do: 'dance' }, { act: 'churro', do: 'dance' }, { mood: 'bao', is: 'celebrate' }, { mood: 'churro', is: 'celebrate' }] },
        { say: 'churro', mood: 'proud', line: l('¡Diez! Mười câu đúng liền. Cúp này của bạn!', '¡Diez! Ten in a row. This trophy is yours!') },
        { both: [{ hold: 'bao' }, { hold: 'churro' }, { dress: 'bao' }, { dress: 'churro' }] },
      ]
    const acted = word && groupScene(word)
    if (acted) return acted
    if (rightRow < 3 && opts.lang)
      return opts.lang === 'zh'
        ? [{ both: [{ act: 'bao', do: 'clap' }, { say: 'bao', mood: 'happy', line: pick(ZH_PRAISE) }] }]
        : [{ both: [{ act: 'churro', do: 'nod' }, { say: 'churro', mood: 'proud', line: pick(ES_PRAISE) }] }]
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
  return pick([
    [
      { both: [{ act: 'churro', do: 'stomp' }, { say: 'churro', mood: 'determined', line: l('Sai rồi! …Lần sau cẩn thận nha.', 'Wrong! …Be careful next time.') }] },
      { mood: 'bao', is: 'sad' },
    ],
    [
      { both: [{ act: 'bao', do: 'confused' }, { say: 'bao', mood: 'worried', line: l('Ơ, không phải rồi… Đọc phần “Vì sao?” nha~', 'Oops, not that one… Read the “Why?” box~') }] },
      { act: 'churro', do: 'nod' },
    ],
    [
      { both: [{ act: 'churro', do: 'facepalm' }, { say: 'churro', mood: 'worried', line: l('¡Ay! Suýt nữa thì đúng. Nhìn kỹ đáp án nè.', '¡Ay! Nearly. Look at the answer closely.') }] },
      { both: [{ act: 'bao', do: 'wave' }, { mood: 'bao', is: 'shy' }] },
    ],
  ])
}
const ZH_PRAISE = [l('好棒 hǎo bàng! Giỏi quá~', '好棒 hǎo bàng! So good~'), l('对了 duì le! Đúng rồi nè~', '对了 duì le! That\u2019s right~'), l('太好了 tài hǎo le~ Thêm câu nữa nha!', '太好了 tài hǎo le~ One more!')]
const ES_PRAISE = [l('¡Muy bien! Chuẩn luôn.', '¡Muy bien! Spot on.'), l('¡Correcto! Không tệ đâu.', '¡Correcto! Not bad at all.'), l('¡Eso es! Tiếp đi.', '¡Eso es! Keep going.')]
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
  // Dưới 50%: an ủi, rủ ôn lại; không trách
  if (ratio < 0.5)
    return [
      { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }, { mood: 'bao', is: 'worried' }, { mood: 'churro', is: 'determined' }] },
      { say: 'bao', line: l('Khó ha… Em cũng từng sai y chang vậy đó.', 'Tough one… I got those wrong too.') },
      { say: 'churro', mood: 'proud', line: l('Ôn mấy từ sai với anh 3 phút nha. Lần sau dễ hơn liền.', 'Three minutes on the misses with me. It gets easier fast.') },
    ]
  if (ratio >= 0.8)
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

/* ===== Thêm cảnh đời thường: thử đồ, đàn hát, uống trà, học cùng, chụp hình… ===== */

const lookAgain = (who: Who): Beat => ({ dress: who })
const putDown: Beat = { both: [{ hold: 'bao' }, { hold: 'churro' }] }

const MORE_SCENES: Beat[][] = [
  // Bao thử đồ, Churro chấm điểm
  [
    { both: [{ walk: 'bao', to: 0.3, mood: 'wink' }, { face: 'churro', to: 'bao' }] },
    { both: [{ dress: 'bao', look: { hat: 'chef' } }, { act: 'bao', do: 'spin' }] },
    { say: 'bao', mood: 'proud', line: l('Hôm nay Bao làm đầu bếp nè! Món đặc biệt: bánh bao nhân… Bao~', 'Chef Bao today! Special of the day: Bao buns… filled with Bao~') },
    { both: [{ act: 'churro', do: 'confused' }, { say: 'churro', mood: 'surprised', line: l('¿Qué? Vậy là em tự ăn mình hả?', '¿Qué? So you eat yourself?') }] },
    { both: [{ dress: 'bao', look: { hat: 'crown' } }, { act: 'bao', do: 'spin' }] },
    { say: 'bao', mood: 'love', line: l('Thế làm công chúa vậy. Đẹp không anh?', 'Princess then. Pretty?') },
    { both: [{ act: 'churro', do: 'shiver' }, { say: 'churro', mood: 'shy', line: l('…Đẹp. Được chưa? Đừng hỏi nữa!', '…Pretty. Happy? Stop asking!') }] },
    lookAgain('bao'),
  ],
  // Churro đàn tặng Bao
  [
    { both: [{ hold: 'churro', prop: 'guitar' }, { face: 'churro', to: 'bao' }] },
    { say: 'churro', mood: 'shy', line: l('Esta canción es para ti. …Bài này tặng em. Nghe một lần thôi đó.', 'Esta canción es para ti. …Just this once.') },
    { both: [{ act: 'churro', do: 'strum' }, { act: 'bao', do: 'dance' }, { mood: 'bao', is: 'love' }] },
    { both: [{ hold: 'bao', prop: 'bouquet' }, { say: 'bao', mood: 'love', line: l('Hoa tặng anh nè~ Hát nữa đi mà~', 'Flowers for you~ Sing again~') }] },
    { both: [{ act: 'churro', do: 'steam' }, { say: 'churro', mood: 'determined', line: l('Đã bảo một lần thôi! …Thôi được, thêm một lần.', 'I said once! …Okay, one more.') }] },
    { act: 'churro', do: 'strum' },
    putDown,
  ],
  // Uống trà
  [
    { both: [{ hold: 'bao', prop: 'tea' }, { hold: 'churro', prop: 'tea' }, { bg: 'cafe' }] },
    { say: 'bao', mood: 'happy', line: l('喝茶吧 hē chá ba~ Uống trà với Bao nha!', '喝茶吧 hē chá ba~ Tea time with Bao!') },
    { say: 'churro', mood: 'thinking', line: l('Anh thích chocolate con churros hơn… Mà thôi, uống cùng em cũng được.', 'I prefer chocolate con churros… but fine, with you.') },
    { both: [{ act: 'bao', do: 'eat' }, { act: 'churro', do: 'eat' }] },
    { both: [{ act: 'churro', do: 'nod' }, { say: 'churro', mood: 'proud', line: l('Bạn cũng nghỉ uống nước đi. Học tiếp cho tỉnh.', 'You take a sip too. Then back to it.') }] },
    putDown,
  ],
  // Học cùng nhau, Bao quên bài
  [
    { both: [{ hold: 'bao', prop: 'book' }, { hold: 'churro', prop: 'book' }, { bg: 'classroom' }] },
    { say: 'churro', mood: 'determined', line: l('Bạn ơi, học cùng tụi mình nè. Ai thuộc từ trước thì thắng!', 'Hey, study with us. First to remember wins!') },
    { both: [{ act: 'bao', do: 'confused' }, { say: 'bao', mood: 'thinking', line: l('Ơ… chữ này đọc sao ta…', 'Uh… how do you read this one…') }] },
    { both: [{ act: 'churro', do: 'facepalm' }, { say: 'churro', mood: 'worried', line: l('¡Ay, Bao! Mới học hôm qua mà!', '¡Ay, Bao! We did it yesterday!') }] },
    { both: [{ act: 'bao', do: 'idea' }, { say: 'bao', mood: 'celebrate', line: l('À nhớ rồi! 记住了 jìzhù le~', 'Got it! 记住了 jìzhù le~') }] },
    { both: [{ act: 'bao', do: 'clap' }, { act: 'churro', do: 'nod' }, { mood: 'churro', is: 'proud' }] },
    putDown,
  ],
  // Chụp hình chung với bạn
  [
    { both: [{ walk: 'bao', to: 0.34, mood: 'wink' }, { walk: 'churro', to: 0.6 }] },
    { both: [{ hold: 'bao', prop: 'camera' }, { say: 'bao', mood: 'happy', line: l('Chụp hình chung với bạn nè! Cười lên nào~', 'Group photo with you! Smile~') }] },
    { both: [{ dress: 'churro', look: { extra: 'sunglasses' } }, { say: 'churro', mood: 'proud', line: l('Khoan! Để anh đeo kính cho ngầu đã.', 'Wait! Sunglasses first. For the cool factor.') }] },
    { say: 'bao', mood: 'celebrate', line: l('一、二、三~ ¡Patata!', '一、二、三~ ¡Patata!'), ms: 1600 },
    { both: [{ act: 'bao', do: 'photo' }, { mood: 'churro', is: 'wink' }] },
    { say: 'churro', mood: 'happy', line: l('Tấm này đẹp. Ba đứa mình đẹp.', 'Nice one. All three of us.') },
    { both: [lookAgain('churro'), { hold: 'bao' }] },
  ],
  // Đèn lồng và quạt flamenco: mỗi bạn khoe văn hoá của mình
  [
    { both: [{ hold: 'bao', prop: 'lantern' }, { bg: 'night' }] },
    { say: 'bao', mood: 'love', line: l('Trung thu ở Trung Quốc ai cũng rước đèn lồng nè. 中秋快乐~', 'Mid-Autumn in China: everyone carries lanterns. 中秋快乐~') },
    { both: [{ hold: 'churro', prop: 'fan' }, { say: 'churro', mood: 'proud', line: l('Ở Tây Ban Nha thì có quạt flamenco. Xem anh nè.', 'In Spain we have flamenco fans. Watch this.') }] },
    { both: [{ act: 'churro', do: 'dance' }, { act: 'bao', do: 'dance' }] },
    { both: [{ act: 'bao', do: 'clap' }, { say: 'bao', mood: 'celebrate', line: l('¡Olé! Bao cũng biết nói ¡Olé! nè~', '¡Olé! Bao can say ¡Olé! too~') }] },
    putDown,
  ],
  // Churro khoe cơ bắp
  [
    { both: [{ act: 'churro', do: 'flex' }, { say: 'churro', mood: 'proud', line: l('Nhìn cơ bắp anh nè. Toàn bột chiên giòn rụm!', 'Check these muscles. Pure crispy dough!') }] },
    { say: 'bao', mood: 'wink', line: l('Bột thì mềm mà anh~', 'Dough is soft though~') },
    { both: [{ act: 'churro', do: 'steam' }, { say: 'churro', mood: 'determined', line: l('Giòn! Anh GIÒN!', 'Crispy! I am CRISPY!') }] },
    { both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'happy', line: l('Giòn mà dễ thương~', 'Crispy and cute~') }] },
  ],
  // Bao buồn ngủ, Churro kéo dậy
  [
    { both: [{ act: 'bao', do: 'yawn' }, { say: 'bao', mood: 'sleep', line: l('Oaaa… buồn ngủ quá… học năm phút nữa thôi nha…', 'Yawn… so sleepy… five more minutes…') }] },
    { both: [{ hold: 'churro', prop: 'pencil' }, { say: 'churro', mood: 'determined', line: l('Năm phút của em là năm mươi phút. ¡Venga, arriba!', 'Your five minutes is fifty. ¡Venga, arriba!') }] },
    { both: [{ act: 'bao', do: 'shiver' }, { mood: 'bao', is: 'surprised' }] },
    { say: 'bao', mood: 'determined', line: l('Dậy rồi dậy rồi! 加油 jiāyóu!', 'Up, I’m up! 加油 jiāyóu!') },
    { hold: 'churro' },
  ],
  // Hỏi nhanh bạn một từ
  [
    { both: [{ hold: 'churro', prop: 'cards' }, { face: 'churro', to: 'left' }] },
    { say: 'churro', mood: 'thinking', line: l('Hỏi nhanh nè bạn: “gracias” nghĩa là gì?', 'Quick quiz: what does “gracias” mean?'), ms: 2600 },
    { wait: 1200 },
    { both: [{ act: 'bao', do: 'wave' }, { say: 'bao', mood: 'happy', line: l('Là cảm ơn! Tiếng Trung là 谢谢 xièxie đó~', 'Thank you! In Chinese it’s 谢谢 xièxie~') }] },
    { both: [{ act: 'churro', do: 'clap' }, { say: 'churro', mood: 'proud', line: l('Bạn trả lời đúng chưa? Đúng thì tự thưởng một tràng vỗ tay.', 'Did you get it? Then give yourself a round of applause.') }] },
    { hold: 'churro' },
  ],
  // Bao hát, Churro chê rồi dỗ
  [
    { both: [{ hold: 'bao', prop: 'mic' }, { act: 'bao', do: 'sing' }, { say: 'bao', mood: 'happy', line: l('Bao hát tặng bạn nè~ 啦啦啦~', 'A song for you~ 啦啦啦~') }] },
    { both: [{ act: 'churro', do: 'facepalm' }, { say: 'churro', mood: 'worried', line: l('Lạc tông từ Bắc Kinh tới Madrid luôn.', 'Off-key from Beijing to Madrid.') }] },
    { both: [{ act: 'bao', do: 'cry' }, { mood: 'bao', is: 'sad' }] },
    { walk: 'churro', to: 0.4, fast: true },
    face,
    { both: [{ act: 'churro', do: 'hug' }, { act: 'bao', do: 'hug' }, { say: 'churro', mood: 'shy', line: l('…Anh đùa thôi. Em hát hay nhất.', '…Kidding. You sing the best.') }] },
    { both: [{ hold: 'bao' }, { mood: 'bao', is: 'love' }] },
  ],
  // Tô mì: Bao ăn hết phần
  [
    { both: [{ hold: 'bao', prop: 'bowl' }, { act: 'bao', do: 'eat' }, { say: 'bao', mood: 'happy', line: l('Mì nè! 面条 miàntiáo~ Xì xụp~', 'Noodles! 面条 miàntiáo~ Slurp~') }] },
    { say: 'churro', mood: 'thinking', line: l('¿Y para mí? Phần anh đâu?', '¿Y para mí? Where’s mine?') },
    { both: [{ act: 'bao', do: 'wave' }, { say: 'bao', mood: 'wink', line: l('Hết rồi, hihi~', 'All gone, hehe~') }] },
    { both: [{ act: 'churro', do: 'facepalm' }, { say: 'churro', mood: 'worried', line: l('Lần nào cũng vậy…', 'Every single time…') }] },
    { hold: 'bao' },
  ],
  // Bóng bay
  [
    { both: [{ hold: 'bao', prop: 'balloon' }, { say: 'bao', mood: 'celebrate', line: l('Bóng bay ơi, đưa Bao lên trời~', 'Balloon, take me up~') }] },
    { act: 'bao', do: 'fly' },
    { both: [{ walk: 'churro', to: 0.26, fast: true, mood: 'surprised' }, { say: 'churro', line: l('¡Espera! Đừng bay đi mất!', '¡Espera! Don’t float away!') }] },
    face,
    { both: [{ act: 'churro', do: 'hug' }, { act: 'bao', do: 'hug' }, { mood: 'bao', is: 'love' }] },
    { hold: 'bao' },
  ],
  // Đập tay
  [
    { both: [{ walk: 'bao', to: 0.38 }, { walk: 'churro', to: 0.58 }] },
    face,
    { say: 'bao', mood: 'determined', line: l('Hôm nay học chăm nè. Đập tay nào!', 'We studied hard today. High five!') },
    { both: [{ act: 'bao', do: 'highfive' }, { act: 'churro', do: 'highfive' }, { mood: 'churro', is: 'happy' }] },
    { say: 'churro', mood: 'proud', line: l('Bạn cũng đập tay với tụi mình đi. Chạm vào màn hình nè.', 'You too. Tap the screen.') },
  ],
  // Cúp dành cho bạn
  [
    { both: [{ hold: 'churro', prop: 'trophy' }, { act: 'churro', do: 'flex' }] },
    { say: 'churro', mood: 'proud', line: l('Cúp này anh giữ cho bạn. Học xong Unit là của bạn.', 'I’m holding this trophy for you. Finish the unit and it’s yours.') },
    { both: [{ act: 'bao', do: 'clap' }, { say: 'bao', mood: 'celebrate', line: l('Bạn làm được mà~ Bao tin bạn!', 'You can do it~ I believe in you!') }] },
    { hold: 'churro' },
  ],
  // Ra biển
  [
    { bg: 'beach' },
    { both: [{ dress: 'churro', look: { extra: 'sunglasses' } }, { dress: 'bao', look: { hat: 'bow' } }] },
    { say: 'churro', mood: 'proud', line: l('¡A la playa! Ra biển thôi!', '¡A la playa! Beach time!') },
    { act: 'bao', do: 'swim' },
    { say: 'bao', mood: 'happy', line: l('Nước mát quá~ 海 hǎi là biển đó bạn!', 'So refreshing~ 海 hǎi means sea!') },
    { both: [lookAgain('churro'), lookAgain('bao')] },
  ],
]
SCENES.push(...MORE_SCENES)

/* ===== Chọc nhiều lần: càng chọc càng phản ứng mạnh ===== */

export const TEASE: Record<Who, { line: Line; mood: Mood; act: Act }[]> = {
  bao: [
    { line: l('Chọc hoài vậy, bạn thích Bao lắm hả~', 'You keep poking… you like me, huh~'), mood: 'shy', act: 'spin' },
    { line: l('Hứ! Nhột chết mất!', 'Hmph! Too ticklish!'), mood: 'surprised', act: 'shiver' },
    { line: l('Bao giận rồi đó nha! …Giận 5 phút thôi.', 'I’m mad now! …For five minutes.'), mood: 'sad', act: 'stomp' },
  ],
  churro: [
    { line: l('Lần nữa là anh giận thật đó.', 'One more and I’m really mad.'), mood: 'determined', act: 'steam' },
    { line: l('¿Otra vez? …Thôi được, chạm nhẹ thôi.', '¿Otra vez? …Fine, gently.'), mood: 'shy', act: 'shiver' },
    { line: l('Đếm nha: uno, dos… ¡tres! Thôi đi học!', 'Counting: uno, dos… ¡tres! Go study!'), mood: 'determined', act: 'stomp' },
  ],
}

/** Chọc tới lần thứ 5: bạn kia nhảy vào bênh */
export const TOO_MUCH: Record<Who, Beat[]> = {
  bao: [
    { both: [{ act: 'bao', do: 'cry' }, { say: 'bao', mood: 'sad', line: l('Huhu, bạn bắt nạt Bao!', 'Waah, you’re bullying me!') }] },
    { both: [{ walk: 'churro', to: 0.44, fast: true, mood: 'determined' }, { act: 'churro', do: 'steam' }] },
    { face: 'churro', to: 'left' },
    { say: 'churro', mood: 'determined', line: l('¡Oye! Đừng bắt nạt Bao của anh!', '¡Oye! Leave my Bao alone!') },
    face,
    { both: [{ act: 'churro', do: 'hug' }, { act: 'bao', do: 'hug' }, { mood: 'bao', is: 'love' }] },
    { say: 'bao', mood: 'wink', line: l('Hì, có anh Churro bảo vệ rồi~', 'Hehe, Churro protects me~') },
  ],
  churro: [
    { both: [{ act: 'churro', do: 'stomp' }, { act: 'churro', do: 'steam' }, { say: 'churro', mood: 'determined', line: l('¡Basta ya! Đủ rồi đó!', '¡Basta ya! That’s enough!') }] },
    { walk: 'bao', to: 0.36, mood: 'worried' },
    { say: 'bao', mood: 'worried', line: l('Anh Churro xì khói rồi kìa. Bạn xin lỗi đi~', 'Churro’s steaming. Say sorry~') },
    { both: [{ act: 'churro', do: 'nod' }, { say: 'churro', mood: 'shy', line: l('…Thôi, tha cho bạn. Đi học đi.', '…Fine, forgiven. Go study.') }] },
  ],
}

/* ===== Chào theo giờ, theo chuỗi ngày, khi bạn vắng lâu ===== */

export function greetScene({ hour, days, checkedIn, away, name = '' }: { hour: number; days: number; checkedIn: boolean; away: boolean; name?: string }): Beat[] {
  const You = name || 'Bạn'
  const YouEn = name || 'You'
  if (away)
    return [
      { both: [{ walk: 'bao', to: 0.34, fast: true, mood: 'surprised' }, { walk: 'churro', to: 0.6 }] },
      { both: [{ act: 'bao', do: 'cry' }, { say: 'bao', mood: 'sad', line: l(`${You} đi đâu mất tiêu vậy! Bao nhớ ${name || 'bạn'} lắm đó!`, `Where did you go, ${name || 'you'}?! I missed you so much!`) }] },
      { say: 'churro', mood: 'shy', line: l('…Anh cũng nhớ. Một chút thôi. Học lại nhẹ nhàng nha.', '…I missed you too. A little. Ease back in.') },
      { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'nod' }, { mood: 'bao', is: 'love' }] },
    ]
  const greet: Beat[] =
    hour < 5 || hour >= 22
      ? [
          { both: [{ act: 'bao', do: 'yawn' }, { say: 'bao', mood: 'sleep', line: l('Khuya rồi mà bạn vẫn học hả… 晚安 wǎn’ān~', 'So late and still studying… 晚安 wǎn’ān~') }] },
          { say: 'churro', mood: 'worried', line: l('Học nhanh rồi đi ngủ. ¡Buenas noches!', 'Quick session, then bed. ¡Buenas noches!') },
        ]
      : hour < 10
        ? [
            { both: [{ act: 'bao', do: 'yawn' }, { say: 'bao', mood: 'hello', line: l(`Chào buổi sáng${name ? ' ' + name : ''}~ 早上好 zǎoshang hǎo!`, `Morning${name ? ' ' + name : ''}~ 早上好 zǎoshang hǎo!`) }] },
            { both: [{ act: 'churro', do: 'wave' }, { say: 'churro', mood: 'hello', line: l('¡Buenos días! Uống nước rồi học nha.', '¡Buenos días! Drink some water, then study.') }] },
          ]
        : hour < 17
          ? [
              { both: [{ act: 'bao', do: 'wave' }, { say: 'bao', mood: 'hello', line: l(`${You} tới rồi~ 你好 nǐ hǎo!`, `${YouEn}${name ? ' is' : '’re'} here~ 你好 nǐ hǎo!`) }] },
              { both: [{ act: 'churro', do: 'wave' }, { say: 'churro', mood: 'hello', line: l('¡Hola! Hôm nay học gì đây?', '¡Hola! What are we learning today?') }] },
            ]
          : [
              { both: [{ act: 'bao', do: 'wave' }, { say: 'bao', mood: 'hello', line: l(`Chiều rồi nè${name ? ' ' + name : ''}~ 晚上好 wǎnshang hǎo!`, `Evening${name ? ' ' + name : ''}~ 晚上好 wǎnshang hǎo!`) }] },
              { both: [{ act: 'churro', do: 'wave' }, { say: 'churro', mood: 'hello', line: l('¡Buenas tardes! Học chút rồi nghỉ.', '¡Buenas tardes! A bit of study, then rest.') }] },
            ]
  const after: Beat[] = checkedIn
    ? [{ both: [{ act: 'churro', do: 'nod' }, { say: 'churro', mood: 'proud', line: l(`Hôm nay ${name || 'bạn'} học rồi. Giỏi đó.`, 'You studied today. Nice.') }] }]
    : days >= 3
      ? [{ both: [{ act: 'bao', do: 'clap' }, { say: 'bao', mood: 'celebrate', line: l(`${days} ngày liền rồi đó! Hôm nay đừng để đứt nha~`, `${days} days in a row! Don’t break it today~`) }] }]
      : []
  return [...greet, ...after]
}

/* ===== Bạn nói chuyện với hai đứa ===== */

type Phrase = { text: string; say: string; vi: string; en: string }
export const PHRASES: Record<'es' | 'zh', Phrase[]> = {
  zh: [
    { text: '加油', say: 'jiāyóu', vi: 'cố lên', en: 'you can do it' },
    { text: '没关系', say: 'méi guānxi', vi: 'không sao đâu', en: 'it’s okay' },
    { text: '慢慢来', say: 'mànman lái', vi: 'từ từ thôi', en: 'take it slow' },
    { text: '你真棒', say: 'nǐ zhēn bàng', vi: 'bạn giỏi thật', en: 'you’re great' },
    { text: '太好了', say: 'tài hǎo le', vi: 'tuyệt quá', en: 'awesome' },
    { text: '好久不见', say: 'hǎojiǔ bú jiàn', vi: 'lâu rồi không gặp', en: 'long time no see' },
    { text: '我饿了', say: 'wǒ è le', vi: 'mình đói rồi', en: 'I’m hungry' },
    { text: '一起学习吧', say: 'yìqǐ xuéxí ba', vi: 'cùng học nhé', en: 'let’s study together' },
    { text: '明天见', say: 'míngtiān jiàn', vi: 'mai gặp nhé', en: 'see you tomorrow' },
    { text: '我想你', say: 'wǒ xiǎng nǐ', vi: 'mình nhớ bạn', en: 'I miss you' },
  ],
  es: [
    { text: '¡Ánimo!', say: 'A-ni-mo', vi: 'cố lên', en: 'keep going' },
    { text: 'No pasa nada', say: 'no pa-sa na-da', vi: 'không sao đâu', en: 'it’s fine' },
    { text: 'Poco a poco', say: 'po-co a po-co', vi: 'từ từ thôi', en: 'little by little' },
    { text: '¡Eres genial!', say: 'e-res he-nial', vi: 'bạn tuyệt lắm', en: 'you’re awesome' },
    { text: '¡Qué bien!', say: 'que bien', vi: 'hay quá', en: 'how nice' },
    { text: '¿Qué tal?', say: 'que tal', vi: 'dạo này sao rồi', en: 'how’s it going' },
    { text: '¡Buen provecho!', say: 'buen pro-ve-cho', vi: 'chúc ngon miệng', en: 'enjoy your meal' },
    { text: 'Tengo sueño', say: 'ten-go sue-ño', vi: 'mình buồn ngủ', en: 'I’m sleepy' },
    { text: 'Hasta mañana', say: 'as-ta ma-ña-na', vi: 'mai gặp nhé', en: 'see you tomorrow' },
    { text: 'Me encanta', say: 'me en-can-ta', vi: 'mình rất thích', en: 'I love it' },
  ],
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

export type ChatId = 'hello' | 'tired' | 'teach' | 'praise' | 'joke' | 'doing'
export const CHATS: { id: ChatId; label: Line }[] = [
  { id: 'hello', label: l('Chào hai bạn!', 'Hi you two!') },
  { id: 'teach', label: l('Dạy mình một câu', 'Teach me a phrase') },
  { id: 'tired', label: l('Mình mệt quá', 'I’m tired') },
  { id: 'praise', label: l('Khen mình đi', 'Praise me') },
  { id: 'joke', label: l('Kể chuyện cười', 'Tell a joke') },
  { id: 'doing', label: l('Hai bạn đang làm gì?', 'What are you doing?') },
]

/** Lời đáp khi bạn bấm một câu. `study`: ngôn ngữ đang học, người dạy là bạn nói thứ tiếng đó */
export function chatScene(id: ChatId, study: 'es' | 'zh'): Beat[] {
  switch (id) {
    case 'hello':
      return pick([
        [
          { both: [{ act: 'bao', do: 'wave' }, { act: 'churro', do: 'wave' }, { mood: 'bao', is: 'hello' }, { mood: 'churro', is: 'hello' }] },
          { say: 'bao', mood: 'happy', line: l('你好呀~ Bao chờ bạn nãy giờ đó!', '你好呀~ I’ve been waiting for you!') },
          { say: 'churro', mood: 'hello', line: l('¡Hola! Tới trễ rồi. …Nhưng tới là tốt.', '¡Hola! You’re late. …But you came.') },
        ],
        [
          { both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'love', line: l('A, bạn đây rồi! Ôm một cái nào~', 'There you are! Hug~') }] },
          { both: [{ act: 'churro', do: 'nod' }, { say: 'churro', mood: 'shy', line: l('Chào. Anh không có mừng đâu nha. …Có một chút.', 'Hi. I’m not excited. …A little.') }] },
        ],
      ])
    case 'tired':
      return [
        { both: [{ walk: 'bao', to: 0.36, mood: 'worried' }, { walk: 'churro', to: 0.58, mood: 'worried' }] },
        { both: [{ hold: 'bao', prop: 'tea' }, { say: 'bao', mood: 'worried', line: l('Uống ly trà nóng nè. Nghỉ năm phút rồi học tiếp nha~', 'Have some hot tea. Rest five minutes~') }] },
        { say: 'churro', mood: 'thinking', line: l('Mệt thì học ít thôi. Ôn vài thẻ là đủ giữ chuỗi.', 'Tired? Do a little. A few cards keeps your streak.') },
        { both: [{ act: 'churro', do: 'hug' }, { act: 'bao', do: 'hug' }, { say: 'bao', mood: 'love', line: l(study === 'zh' ? '慢慢来 mànman lái: từ từ thôi~' : 'Poco a poco: từ từ thôi~', study === 'zh' ? '慢慢来 mànman lái: take it slow~' : 'Poco a poco: little by little~') }] },
        { hold: 'bao' },
      ]
    case 'teach': {
      const p = pick(PHRASES[study])
      const teacher: Who = study === 'zh' ? 'bao' : 'churro'
      const other: Who = teacher === 'bao' ? 'churro' : 'bao'
      return [
        { both: [{ hold: teacher, prop: 'cards' }, { act: teacher, do: 'idea' }] },
        { say: teacher, mood: 'proud', line: l(`Câu này nè: “${p.text}” (${p.say})`, `Here: “${p.text}” (${p.say})`), ms: 2800 },
        { say: teacher, mood: 'happy', line: l(`Nghĩa là “${p.vi}”. Đọc to theo ${teacher === 'bao' ? 'Bao' : 'anh'} nha!`, `It means “${p.en}”. Say it out loud!`) },
        { both: [{ act: other, do: 'clap' }, { say: other, mood: 'celebrate', line: other === 'bao' ? l(`${p.text}! Bao nói được rồi nè~`, `${p.text}! I can say it~`) : l(`${p.text}. Dễ mà. Nói lại lần nữa.`, `${p.text}. Easy. Again.`) }] },
        { hold: teacher },
      ]
    }
    case 'praise':
      return pick([
        [
          { both: [{ act: 'bao', do: 'clap' }, { say: 'bao', mood: 'love', line: l('Bạn giỏi nhất! 你真棒 nǐ zhēn bàng~', 'You’re the best! 你真棒 nǐ zhēn bàng~') }] },
          { both: [{ act: 'churro', do: 'nod' }, { say: 'churro', mood: 'proud', line: l('¡Eres genial! …Đừng có kiêu nha.', '¡Eres genial! …Don’t get cocky.') }] },
        ],
        [
          { both: [{ hold: 'churro', prop: 'trophy' }, { say: 'churro', mood: 'proud', line: l('Ngày nào cũng mở app học là giỏi hơn khối người rồi.', 'Showing up every day already beats most people.') }] },
          { both: [{ act: 'bao', do: 'dance' }, { say: 'bao', mood: 'celebrate', line: l('Bao tự hào về bạn lắm~', 'I’m so proud of you~') }] },
          { hold: 'churro' },
        ],
      ])
    case 'joke':
      return pick([
        [
          { say: 'bao', mood: 'wink', line: l('Vì sao bánh bao không sợ thi? …Vì Bao luôn “hấp” dẫn~', 'Why isn’t Bao scared of exams? …Because I’m always well-steamed~') },
          { both: [{ act: 'churro', do: 'facepalm' }, { say: 'churro', mood: 'worried', line: l('¡Ay, madre mía! Dở tệ.', '¡Ay, madre mía! Terrible.') }] },
          { both: [{ act: 'bao', do: 'hop' }, { mood: 'churro', is: 'happy' }] },
        ],
        [
          { say: 'churro', mood: 'proud', line: l('Biết vì sao anh nóng tính không? Vì anh vừa ra lò.', 'Know why I’m hot-headed? Fresh out of the fryer.') },
          { both: [{ act: 'bao', do: 'clap' }, { say: 'bao', mood: 'happy', line: l('Hihi, nóng giòn~', 'Hehe, hot and crispy~') }] },
        ],
        [
          { say: 'bao', mood: 'proud', line: l('Bao học tiếng Tây Ban Nha rồi: Bao-nito!', 'I learned Spanish: Bao-nito!') },
          { both: [{ act: 'churro', do: 'confused' }, { say: 'churro', mood: 'thinking', line: l('Là “bonito” (đẹp). Không có Bao-nito.', 'It’s “bonito” (pretty). No Bao-nito.') }] },
          { say: 'churro', mood: 'shy', line: l('…Nhưng em bonito thật.', '…But you are bonito.') },
          { act: 'bao', do: 'kiss' },
        ],
      ])
    case 'doing':
      return pick(MORE_SCENES)
  }
}

/** Câu "gần đúng": cả hai suýt reo lên */
export const almostScene: Beat[] = [
  { both: [{ act: 'bao', do: 'sweat' }, { say: 'bao', mood: 'surprised', line: l('Suýt nữa thôi! Chỉ sai một chút xíu~', 'So close! Just a tiny slip~') }] },
  { both: [{ act: 'churro', do: 'nod' }, { say: 'churro', mood: 'thinking', line: l('Tính là đúng. Nhưng nhớ sửa chỗ đó nha.', 'Counts as right. But fix that bit.') }] },
]
