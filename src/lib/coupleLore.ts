/**
 * Chuyện riêng của Bao và Churro: hồ sơ nhân vật, hỏi chuyện từng bạn, độ thân thiết
 * (mở dần các chương chuyện tình), lời chào theo ngày lễ và thứ trong tuần.
 * Bao là con gái (xưng em/Bao), Churro là con trai (xưng anh). Lời thoại tự viết.
 */
import type { Beat, Line, Who } from './coupleScript'
import type { Backdrop } from './wardrobe'

const l = (vi: string, en: string): Line => ({ vi, en })
const face: Beat = { both: [{ face: 'bao', to: 'churro' }, { face: 'churro', to: 'bao' }] }
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

/* ===== Hồ sơ nhân vật ===== */

export type Profile = { who: Who; name: string; native: string; rows: { label: Line; value: Line }[] }

export const PROFILES: Profile[] = [
  {
    who: 'bao',
    name: 'Bao',
    native: '包包 Bāobao',
    rows: [
      { label: l('Là', 'Is'), value: l('Bánh bao nhân kem trứng, con gái', 'A custard bun, she/her') },
      { label: l('Quê', 'From'), value: l('Thượng Hải, Trung Quốc', 'Shanghai, China') },
      { label: l('Sinh nhật', 'Birthday'), value: l('12 tháng 3', 'March 12') },
      { label: l('Tính cách', 'Personality'), value: l('Dễ thương, hay nũng nịu, giận dỗi đúng 5 phút rồi quên', 'Sweet, clingy, sulks for exactly five minutes') },
      { label: l('Thích', 'Loves'), value: l('Ngủ trưa, trà sữa trân châu, đèn lồng, hát karaoke (dù lạc tông)', 'Naps, bubble tea, lanterns, karaoke (off-key)') },
      { label: l('Ghét', 'Hates'), value: l('Trời lạnh, rau mùi, bị bỏ đi một mình', 'Cold days, coriander, being left alone') },
      { label: l('Giỏi', 'Good at'), value: l('Nhớ chữ Hán, nấu ăn, làm Churro hết giận', 'Remembering hanzi, cooking, calming Churro down') },
      { label: l('Tật xấu', 'Flaw'), value: l('Hay quên từ vừa học, ăn hết phần của Churro', 'Forgets new words, eats Churro’s share') },
      { label: l('Câu cửa miệng', 'Catchphrase'), value: l('“加油 jiāyóu~”', '“加油 jiāyóu~”') },
      { label: l('Đang học', 'Learning'), value: l('Tiếng Tây Ban Nha, do Churro dạy', 'Spanish, taught by Churro') },
    ],
  },
  {
    who: 'churro',
    name: 'Churro',
    native: 'Churro',
    rows: [
      { label: l('Là', 'Is'), value: l('Bánh churro chiên giòn, con trai', 'A crispy churro, he/him') },
      { label: l('Quê', 'From'), value: l('Madrid, Tây Ban Nha', 'Madrid, Spain') },
      { label: l('Sinh nhật', 'Birthday'), value: l('8 tháng 8', 'August 8') },
      { label: l('Tính cách', 'Personality'), value: l('Nóng tính, nói thẳng, ngoài cứng trong mềm', 'Hot-headed, blunt, soft inside') },
      { label: l('Thích', 'Loves'), value: l('Sô-cô-la nóng, đàn guitar, bóng đá, nhảy flamenco (bí mật)', 'Hot chocolate, guitar, football, flamenco (secretly)') },
      { label: l('Ghét', 'Hates'), value: l('Bị khen “dễ thương”, trời mưa (làm anh mềm), dậy muộn', 'Being called cute, rain (makes him soggy), sleeping in') },
      { label: l('Giỏi', 'Good at'), value: l('Chạy nhanh, đàn hát, nhắc người khác đi học', 'Running, playing guitar, making people study') },
      { label: l('Tật xấu', 'Flaw'), value: l('Cáu trước rồi mới nghe, không dám nói “anh thương em”', 'Snaps first, listens later; can’t say “I love you”') },
      { label: l('Câu cửa miệng', 'Catchphrase'), value: l('“¡Venga! Học đi!”', '“¡Venga! Go study!”') },
      { label: l('Đang học', 'Learning'), value: l('Tiếng Trung, do Bao dạy (học chậm nhưng không chịu nhận)', 'Chinese, taught by Bao (slow, won’t admit it)') },
    ],
  },
]

/* ===== Hỏi chuyện riêng từng bạn ===== */

export const ASK: Record<Who, Beat[][]> = {
  bao: [
    [
      { say: 'bao', mood: 'love', line: l('Quê Bao ở Thượng Hải nè. Sáng nào cũng có xửng hấp bốc khói nghi ngút~', 'I’m from Shanghai. Every morning the steamers puff away~') },
      { say: 'churro', mood: 'thinking', line: l('Bao ra đời trong xửng hấp. Anh ra đời trong chảo dầu. Hợp nhau chưa?', 'She was born in a steamer, me in a fryer. Perfect match.') },
    ],
    [
      { both: [{ hold: 'bao', prop: 'tea' }, { say: 'bao', mood: 'happy', line: l('Món Bao thích nhất là trà sữa trân châu! 珍珠奶茶 zhēnzhū nǎichá~', 'My favourite is bubble tea! 珍珠奶茶 zhēnzhū nǎichá~') }] },
      { say: 'churro', mood: 'worried', line: l('Ngày uống ba ly. Anh đếm rồi.', 'Three cups a day. I counted.') },
      { hold: 'bao' },
    ],
    [
      { say: 'bao', mood: 'shy', line: l('Bao sợ nhất là trời lạnh… với bị bỏ lại một mình.', 'What scares me most: cold days… and being left alone.') },
      { walk: 'churro', to: 0.44 },
      face,
      { both: [{ act: 'churro', do: 'hug' }, { act: 'bao', do: 'hug' }, { say: 'churro', mood: 'shy', line: l('Có anh rồi. Không ai bỏ em đâu.', 'You’ve got me. No one’s leaving you.') }] },
    ],
    [
      { both: [{ dress: 'bao', look: { hat: 'chef' } }, { say: 'bao', mood: 'proud', line: l('Sở trường của Bao là nấu ăn! Món tủ: bánh bao chiên nước~', 'My talent is cooking! Specialty: pan-fried buns~') }] },
      { both: [{ act: 'churro', do: 'sweat' }, { say: 'churro', mood: 'worried', line: l('…Đừng chiên Bao nha. Chiên anh là đủ rồi.', '…Don’t fry yourself. One fried pastry is enough.') }] },
      { dress: 'bao' },
    ],
    [
      { say: 'bao', mood: 'thinking', line: l('Tật xấu của Bao á? Học từ mới xong… năm phút sau quên~', 'My flaw? I learn a word… and forget it five minutes later~') },
      { say: 'churro', mood: 'determined', line: l('Nên mới phải ôn thẻ mỗi ngày. Bạn cũng vậy đó.', 'That’s why we review cards daily. You too.') },
    ],
    [
      { both: [{ hold: 'bao', prop: 'mic' }, { act: 'bao', do: 'sing' }, { say: 'bao', mood: 'celebrate', line: l('Sở thích của Bao là hát karaoke! 啦啦~', 'My hobby is karaoke! 啦啦~') }] },
      { both: [{ act: 'churro', do: 'facepalm' }, { say: 'churro', mood: 'shy', line: l('Lạc tông. Nhưng anh vẫn ngồi nghe hết.', 'Off-key. I still listen to every song.') }] },
      { hold: 'bao' },
    ],
  ],
  churro: [
    [
      { say: 'churro', mood: 'proud', line: l('Anh từ Madrid. Ở đó người ta ăn churros chấm sô-cô-la nóng vào buổi sáng.', 'I’m from Madrid. We dip churros in hot chocolate for breakfast.') },
      { say: 'bao', mood: 'wink', line: l('Chấm anh vào sô-cô-la hả~?', 'So they dip you in chocolate~?') },
      { both: [{ act: 'churro', do: 'steam' }, { say: 'churro', mood: 'determined', line: l('¡Oye! Không phải anh! Họ hàng anh!', '¡Oye! Not me! My cousins!') }] },
    ],
    [
      { both: [{ hold: 'churro', prop: 'guitar' }, { act: 'churro', do: 'strum' }, { say: 'churro', mood: 'shy', line: l('Sở thích hả? Đàn guitar. Và… nhảy flamenco. Đừng nói ai biết.', 'Hobbies? Guitar. And… flamenco. Tell no one.') }] },
      { both: [{ act: 'bao', do: 'clap' }, { say: 'bao', mood: 'celebrate', line: l('Bạn biết rồi đó, hihi~', 'Well, now you know, hehe~') }] },
      { hold: 'churro' },
    ],
    [
      { both: [{ hold: 'churro', prop: 'umbrella' }, { say: 'churro', mood: 'worried', line: l('Anh ghét mưa. Ướt là mềm oặt, mất hết giòn.', 'I hate rain. I go soggy and lose my crunch.') }] },
      { say: 'bao', mood: 'love', line: l('Mềm cũng thương mà~', 'Soggy and still loved~') },
      { hold: 'churro' },
    ],
    [
      { say: 'churro', mood: 'determined', line: l('Điều anh ghét nhất: bị khen “dễ thương”.', 'What I hate most: being called “cute”.') },
      { both: [{ act: 'bao', do: 'kiss' }, { say: 'bao', mood: 'wink', line: l('Anh Churro dễ thương nhất thế giới~', 'Churro is the cutest in the world~') }] },
      { both: [{ act: 'churro', do: 'shiver' }, { act: 'churro', do: 'steam' }, { say: 'churro', mood: 'shy', line: l('…Thôi được. Em nói thì được.', '…Fine. You’re allowed.') }] },
    ],
    [
      { both: [{ hold: 'churro', prop: 'cards' }, { say: 'churro', mood: 'thinking', line: l('Anh đang học tiếng Trung với Bao. 我… 我爱… à không, 我饿了.', 'Learning Chinese with Bao. 我… 我爱… no wait, 我饿了.') }] },
      { both: [{ act: 'bao', do: 'hop' }, { say: 'bao', mood: 'love', line: l('Suýt nói “anh yêu” rồi kìa~', 'You almost said “I love”~') }] },
      { both: [{ act: 'churro', do: 'facepalm' }, { hold: 'churro' }] },
    ],
    [
      { both: [{ act: 'churro', do: 'flex' }, { say: 'churro', mood: 'proud', line: l('Sở trường: chạy nhanh. Từ Madrid tới Thượng Hải… nếu có đường.', 'Talent: running. Madrid to Shanghai… if there were a road.') }] },
      { both: [{ walk: 'churro', to: 0.9, fast: true }, { say: 'bao', mood: 'surprised', line: l('Anh chạy đi đâu đó?!', 'Where are you running?!') }] },
      { walk: 'churro', to: 0.6, fast: true },
      { say: 'churro', mood: 'happy', line: l('Đi đâu cũng quay về chỗ em.', 'Wherever I go, I come back to you.') },
    ],
  ],
}

/* ===== Độ thân thiết: học và trò chuyện làm hai đứa thân với bạn hơn ===== */

export type Level = { at: number; name: Line }
export const LEVELS: Level[] = [
  { at: 0, name: l('Mới quen', 'Just met') },
  { at: 10, name: l('Bạn học', 'Study buddy') },
  { at: 30, name: l('Bạn thân', 'Close friend') },
  { at: 60, name: l('Tri kỷ', 'Soulmate') },
  { at: 100, name: l('Người nhà', 'Family') },
]

/** Điểm thân thiết: mỗi ngày học 3 điểm, mỗi lần trò chuyện 1 điểm (tối đa 5 điểm trò chuyện mỗi ngày) */
export const bondPoints = (studyDays: number, chats: number) => studyDays * 3 + chats

export function levelOf(points: number) {
  let i = 0
  while (i + 1 < LEVELS.length && points >= LEVELS[i + 1].at) i++
  const next = LEVELS[i + 1]
  return { index: i, level: LEVELS[i], next, progress: next ? (points - LEVELS[i].at) / (next.at - LEVELS[i].at) : 1 }
}

const CHATS_KEY = 'holabao.bond'
const TODAY_KEY = 'holabao.bondToday'

function get(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function set(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* chế độ riêng tư */
  }
}

export const savedChats = () => Number(get(CHATS_KEY) ?? 0) || 0

/** Ghi một lần trò chuyện; trả về true nếu còn được cộng điểm hôm nay */
export function countChat(today: string): boolean {
  const [day, n] = (get(TODAY_KEY) ?? '').split(':')
  const used = day === today ? Number(n) || 0 : 0
  if (used >= 5) return false
  set(TODAY_KEY, `${today}:${used + 1}`)
  set(CHATS_KEY, String(savedChats() + 1))
  return true
}

/* ===== Chuyện của Bao và Churro: mỗi mức thân thiết mở một chương ===== */

export type Chapter = { title: Line; level: number; bg: Backdrop; beats: Beat[] }

export const STORY: Chapter[] = [
  {
    title: l('Chương 1: Gặp nhau ở Madrid', 'Chapter 1: Meeting in Madrid'),
    level: 0,
    bg: 'cafe',
    beats: [
      { both: [{ walk: 'bao', to: 0.1, mood: 'worried' }, { walk: 'churro', to: 0.8, mood: 'hello' }] },
      { say: 'bao', mood: 'worried', line: l('Ngày xưa Bao đi du lịch Madrid… rồi lạc đường giữa tiệm bánh.', 'Long ago I visited Madrid… and got lost in a bakery.') },
      { both: [{ act: 'bao', do: 'confused' }, { say: 'bao', mood: 'thinking', line: l('¿D-dónde… está… nhà vệ sinh?', '¿D-dónde… está… the restroom?') }] },
      { both: [{ walk: 'churro', to: 0.42, mood: 'determined' }, { act: 'churro', do: 'steam' }] },
      { face: 'churro', to: 'bao' },
      { say: 'churro', mood: 'determined', line: l('¡Oye! Đứng chắn cửa lò rồi kìa!', '¡Oye! You’re blocking the oven!') },
      { both: [{ act: 'bao', do: 'cry' }, { mood: 'bao', is: 'sad' }] },
      { say: 'churro', mood: 'worried', line: l('…Ê, đừng khóc. Đi theo anh, anh chỉ đường cho.', '…Hey, don’t cry. Follow me, I’ll show you.') },
      { both: [{ walk: 'bao', to: 0.3, mood: 'love' }, { say: 'bao', line: l('Từ hôm đó Bao không lạc nữa. Vì có anh dẫn đi~', 'I never got lost again. He leads the way~') }] },
    ],
  },
  {
    title: l('Chương 2: Buổi hẹn đầu tiên', 'Chapter 2: First date'),
    level: 1,
    bg: 'park',
    beats: [
      { both: [{ dress: 'churro', look: { extra: 'bowtie' } }, { hold: 'churro', prop: 'bouquet' }] },
      { say: 'churro', mood: 'shy', line: l('Lần đầu hẹn Bao, anh mua hoa. Rồi đứng đợi… hai tiếng.', 'First date with Bao. I bought flowers. Then waited… two hours.') },
      { both: [{ walk: 'bao', to: 0.36, fast: true, mood: 'surprised' }, { say: 'bao', line: l('Xin lỗi! Bao ngủ trưa quên mất!', 'Sorry! I napped and forgot!') }] },
      { both: [{ act: 'churro', do: 'stomp' }, { say: 'churro', mood: 'determined', line: l('Hai tiếng! ¡Dos horas!', 'Two hours! ¡Dos horas!') }] },
      face,
      { both: [{ act: 'bao', do: 'kiss' }, { mood: 'bao', is: 'love' }] },
      { both: [{ act: 'churro', do: 'shiver' }, { say: 'churro', mood: 'shy', line: l('…Thôi. Hoa này của em.', '…Fine. These are yours.') }] },
      { both: [{ hold: 'churro' }, { hold: 'bao', prop: 'bouquet' }, { act: 'bao', do: 'spin' }] },
    ],
  },
  {
    title: l('Chương 3: Cãi nhau to', 'Chapter 3: The big fight'),
    level: 2,
    bg: 'sunset',
    beats: [
      { both: [{ walk: 'bao', to: 0.06, mood: 'sad' }, { walk: 'churro', to: 0.8, mood: 'determined' }] },
      { say: 'bao', mood: 'sad', line: l('Có lần tụi mình giận nhau ba ngày. Vì Bao ăn hết bánh sinh nhật của anh…', 'Once we fought for three days. I ate his whole birthday cake…') },
      { both: [{ act: 'churro', do: 'steam' }, { say: 'churro', mood: 'determined', line: l('Cả cái bánh! Anh chưa kịp thổi nến!', 'The whole cake! Before I blew the candles!') }] },
      { both: [{ face: 'bao', to: 'left' }, { face: 'churro', to: 'right' }] },
      { wait: 1200 },
      { both: [{ hold: 'bao', prop: 'bowl' }, { walk: 'bao', to: 0.42, mood: 'shy' }] },
      { say: 'bao', mood: 'shy', line: l('Bao làm bánh mới rồi nè… Tha cho Bao nha?', 'I baked a new one… Forgive me?') },
      { both: [{ face: 'churro', to: 'bao' }, { say: 'churro', mood: 'shy', line: l('…Ba ngày không nói chuyện với em, anh mới là người buồn nhất.', '…Three days without you. I was the saddest one.') }] },
      { hold: 'bao' },
      face,
      { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }, { mood: 'churro', is: 'love' }] },
    ],
  },
  {
    title: l('Chương 4: Bao bị ốm', 'Chapter 4: Bao gets sick'),
    level: 3,
    bg: 'night',
    beats: [
      { both: [{ dress: 'bao', look: { hat: 'nightcap', extra: 'scarf' } }, { mood: 'bao', is: 'sleep' }] },
      { say: 'churro', mood: 'worried', line: l('Mùa đông năm ấy Bao bị cảm. Nguội cả người.', 'That winter Bao caught a cold. Went all cold.') },
      { both: [{ hold: 'churro', prop: 'tea' }, { walk: 'churro', to: 0.4, mood: 'worried' }] },
      face,
      { say: 'churro', mood: 'worried', line: l('Anh thức cả đêm hâm trà gừng. Mười lăm ly.', 'I stayed up warming ginger tea. Fifteen cups.') },
      { both: [{ mood: 'bao', is: 'shy' }, { say: 'bao', line: l('Anh Churro… ấm quá…', 'Churro… so warm…') }] },
      { both: [{ act: 'churro', do: 'hug' }, { act: 'bao', do: 'hug' }, { say: 'churro', mood: 'shy', line: l('Em khỏe là được. Bột anh nguội cũng được.', 'As long as you’re well. I can go cold.') }] },
      { both: [{ hold: 'churro' }, { dress: 'bao' }] },
    ],
  },
  {
    title: l('Chương 5: Lời hứa', 'Chapter 5: The promise'),
    level: 4,
    bg: 'garden',
    beats: [
      { both: [{ walk: 'bao', to: 0.38, mood: 'love' }, { walk: 'churro', to: 0.58, mood: 'shy' }] },
      face,
      { say: 'churro', mood: 'shy', line: l('Bao. Anh… anh có chuyện muốn nói.', 'Bao. I… have something to say.') },
      { both: [{ act: 'churro', do: 'sweat' }, { say: 'churro', mood: 'worried', line: l('Te quiero. 我爱你. Anh thương em. Ba thứ tiếng đó.', 'Te quiero. 我爱你. I love you. In three languages.') }] },
      { both: [{ act: 'bao', do: 'cry' }, { mood: 'bao', is: 'love' }, { say: 'bao', line: l('Lần đầu anh chịu nói đó…', 'The first time you’ve said it…') }] },
      { both: [{ act: 'bao', do: 'hug' }, { act: 'churro', do: 'hug' }, { act: 'bao', do: 'bloom' }] },
      { face: 'churro', to: 'left' },
      { say: 'churro', mood: 'proud', line: l('Còn bạn: học tới nơi tới chốn nha. Tụi mình ở đây suốt.', 'And you: study all the way. We’re here the whole time.') },
      { both: [{ act: 'bao', do: 'wave' }, { say: 'bao', mood: 'celebrate', line: l('Bạn là người nhà của tụi mình rồi~', 'You’re family now~') }] },
    ],
  },
]

/* ===== Ngày lễ và thứ trong tuần ===== */

const md = (d: Date) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const ymd = (d: Date) => `${d.getFullYear()}-${md(d)}`
// Ngày âm lịch đổi theo năm
const LUNAR_NEW_YEAR = ['2026-02-17', '2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03']
const MID_AUTUMN = ['2026-09-25', '2027-09-15', '2028-10-03', '2029-09-22', '2030-09-12']

/** Cảnh mở đầu cho ngày đặc biệt; ngày thường thì null */
export function holidayScene(now: Date, name = ''): { bg: Backdrop; beats: Beat[] } | null {
  const you = name || l('bạn', 'you').vi
  const youEn = name || 'you'
  const key = md(now)
  if (LUNAR_NEW_YEAR.includes(ymd(now)))
    return { bg: 'party', beats: [
      { both: [{ hold: 'bao', prop: 'lantern' }, { dress: 'bao', look: { hat: 'bow' } }] },
      { both: [{ act: 'bao', do: 'bow' }, { say: 'bao', mood: 'celebrate', line: l(`新年快乐 xīnnián kuàilè! Chúc mừng năm mới ${you}~`, `新年快乐 xīnnián kuàilè! Happy New Year, ${youEn}~`) }] },
      { both: [{ act: 'churro', do: 'coin' }, { say: 'churro', mood: 'proud', line: l('Lì xì nè. Năm mới học chăm hơn năm cũ.', 'Red envelope for you. Study harder this year.') }] },
    ] }
  if (MID_AUTUMN.includes(ymd(now)))
    return { bg: 'night', beats: [
      { both: [{ hold: 'bao', prop: 'lantern' }, { hold: 'churro', prop: 'lantern' }] },
      { say: 'bao', mood: 'love', line: l('中秋快乐! Trung thu rồi, ngắm trăng ăn bánh nướng nha~', '中秋快乐! Mid-Autumn: mooncakes and moon-gazing~') },
      { say: 'churro', mood: 'shy', line: l('Bánh trung thu… ngon hơn churros một chút. Một chút thôi.', 'Mooncakes… slightly better than churros. Slightly.') },
    ] }
  switch (key) {
    case '01-01':
      return { bg: 'party', beats: [
        { both: [{ dress: 'bao', look: { hat: 'party' } }, { dress: 'churro', look: { hat: 'party' } }, { act: 'bao', do: 'dance' }, { act: 'churro', do: 'dance' }] },
        { say: 'churro', mood: 'celebrate', line: l('¡Feliz Año Nuevo! Ở Tây Ban Nha nửa đêm phải ăn 12 quả nho đó.', '¡Feliz Año Nuevo! In Spain we eat 12 grapes at midnight.') },
        { say: 'bao', mood: 'happy', line: l(`Năm nay ${you} học giỏi gấp đôi nha~`, `Twice as smart this year, ${youEn}~`) },
      ] }
    case '01-06':
      return { bg: 'party', beats: [
        { both: [{ dress: 'churro', look: { hat: 'crown' } }, { say: 'churro', mood: 'proud', line: l('Hôm nay là Día de Reyes, ngày Ba Vua. Trẻ con Tây Ban Nha được quà!', 'Día de Reyes today. Spanish kids get presents!') }] },
        { both: [{ act: 'churro', do: 'gift' }, { say: 'bao', mood: 'love', line: l('Quà của Bao đâu~?', 'Where’s mine~?') }] },
      ] }
    case '02-14':
      return { bg: 'garden', beats: [
        { both: [{ hold: 'churro', prop: 'bouquet' }, { walk: 'churro', to: 0.44 }] },
        face,
        { say: 'churro', mood: 'shy', line: l('San Valentín… cầm đi. Đừng hỏi gì hết.', 'San Valentín… take these. No questions.') },
        { both: [{ act: 'bao', do: 'kiss' }, { say: 'bao', mood: 'love', line: l('情人节快乐~ Anh dễ thương nhất!', '情人节快乐~ You’re the cutest!') }] },
      ] }
    case '03-08':
      return { bg: 'garden', beats: [
        { both: [{ hold: 'churro', prop: 'bouquet' }, { say: 'churro', mood: 'proud', line: l(`Ngày 8/3. Hoa này cho Bao, và cho ${you} nữa.`, `March 8th. Flowers for Bao, and for ${youEn}.`) }] },
        { both: [{ act: 'bao', do: 'spin' }, { say: 'bao', mood: 'love', line: l('Hihi, anh hôm nay ngọt ngào ghê~', 'Hehe, you’re so sweet today~') }] },
      ] }
    case '03-12':
      return { bg: 'party', beats: [
        { both: [{ dress: 'bao', look: { hat: 'party' } }, { hold: 'churro', prop: 'balloon' }] },
        { say: 'churro', mood: 'celebrate', line: l('¡Feliz cumpleaños, Bao! Hôm nay sinh nhật Bao!', '¡Feliz cumpleaños, Bao! It’s Bao’s birthday!') },
        { both: [{ act: 'bao', do: 'cry' }, { mood: 'bao', is: 'love' }, { say: 'bao', line: l(`${you} cũng nhớ sinh nhật Bao hả? Cảm động quá~`, `You remembered too, ${youEn}? I’m so touched~`) }] },
      ] }
    case '04-23':
      return { bg: 'classroom', beats: [
        { both: [{ hold: 'bao', prop: 'book' }, { hold: 'churro', prop: 'bouquet' }] },
        { say: 'churro', mood: 'proud', line: l('Día del Libro. Ở Barcelona người ta tặng nhau sách và hoa hồng.', 'Día del Libro. In Barcelona people swap books and roses.') },
        { say: 'bao', mood: 'happy', line: l('Vậy hôm nay đọc thêm một bài nha~', 'So let’s read one more lesson today~') },
      ] }
    case '08-08':
      return { bg: 'party', beats: [
        { both: [{ dress: 'churro', look: { hat: 'party' } }, { hold: 'bao', prop: 'balloon' }] },
        { say: 'bao', mood: 'celebrate', line: l('生日快乐 shēngrì kuàilè! Hôm nay sinh nhật anh Churro~', '生日快乐 shēngrì kuàilè! It’s Churro’s birthday~') },
        { both: [{ act: 'churro', do: 'shiver' }, { say: 'churro', mood: 'shy', line: l('…Đừng hát to. Mà thôi, hát đi.', '…Don’t sing loudly. Okay, sing.') }] },
      ] }
    case '10-20':
      return { bg: 'garden', beats: [
        { both: [{ hold: 'churro', prop: 'bouquet' }, { say: 'churro', mood: 'proud', line: l('Ngày Phụ nữ Việt Nam. Hoa cho Bao, và cho những người phụ nữ ở nhà bạn.', 'Vietnamese Women’s Day. Flowers for Bao, and the women in your life.') }] },
        { both: [{ act: 'bao', do: 'kiss' }, { mood: 'bao', is: 'love' }] },
      ] }
    case '12-24':
    case '12-25':
      return { bg: 'night', beats: [
        { both: [{ dress: 'bao', look: { hat: 'santa' } }, { dress: 'churro', look: { hat: 'santa', extra: 'scarf' } }, { act: 'bao', do: 'snow' }] },
        { say: 'churro', mood: 'happy', line: l('¡Feliz Navidad! Giáng sinh vui vẻ nha.', '¡Feliz Navidad! Merry Christmas.') },
        { both: [{ act: 'churro', do: 'gift' }, { say: 'bao', mood: 'love', line: l(`圣诞快乐 shèngdàn kuàilè! Quà cho ${you} nè~`, `圣诞快乐 shèngdàn kuàilè! A gift for ${youEn}~`) }] },
      ] }
  }
  return null
}

/** Một câu theo thứ trong tuần, chen vào sau lời chào */
export function weekdayBeat(now: Date): Beat | null {
  switch (now.getDay()) {
    case 1:
      return { both: [{ act: 'churro', do: 'flex' }, { say: 'churro', mood: 'determined', line: l('Thứ Hai. Tuần mới, từ mới. ¡Vamos!', 'Monday. New week, new words. ¡Vamos!') }] }
    case 3:
      return { say: 'bao', mood: 'thinking', line: l('Giữa tuần rồi… ôn lại từ hôm thứ Hai chưa nè?', 'Midweek… reviewed Monday’s words yet?') }
    case 5:
      return { both: [{ act: 'bao', do: 'dance' }, { say: 'bao', mood: 'celebrate', line: l('Thứ Sáu rồi~ Học xong là cuối tuần!', 'Friday~ Finish studying, then weekend!') }] }
    case 6:
    case 0:
      return { both: [{ hold: 'bao', prop: 'balloon' }, { say: 'bao', mood: 'happy', line: l('Cuối tuần nè~ Học nhẹ nhàng thôi, rồi đi chơi!', 'Weekend~ Light study, then play!') }] }
    default:
      return null
  }
}

/* ===== Tên bạn muốn hai đứa gọi ===== */

export const NAME_KEY = 'holabao.nickname'
export const savedName = () => (get(NAME_KEY) ?? '').trim().slice(0, 20)
export const saveName = (name: string) => set(NAME_KEY, name.trim().slice(0, 20))
