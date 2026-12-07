/**
 * Kịch bản đôi Bao và Churro.
 * Bao: dễ thương, hay nũng nịu, giận dỗi 5 phút. Churro: nóng tính, nói thẳng, ngoài cứng trong mềm, rất thương Bao.
 * Lời thoại tự viết. Vị trí x tính từ 0 (trái) đến 1 (phải) của sân khấu.
 */
import type { Mood } from '../components/Art'

export type Who = 'bao' | 'churro'
export type Act = 'hop' | 'spin' | 'stomp' | 'kiss' | 'shiver' | 'gift' | 'hug' | 'steam'
export type Beat =
  | { walk: Who; to: number; mood?: Mood }
  | { say: Who; line: Line; mood?: Mood; ms?: number }
  | { mood: Who; is: Mood }
  | { act: Who; do: Act }
  | { face: Who; to: Who | 'left' | 'right' }
  | { wait: number }
  | { both: Beat[] }

type Line = { vi: string; en: string }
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
