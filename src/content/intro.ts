// Phần nhập môn: tự biên soạn (SPEC 4.3, 10.8). Không cần mạng; chữ nào cần dữ liệu nét thì scripts/hanzi.ts chép theo INTRO_CHARS.
// Cách đọc so với tiếng Việt là gần đúng, để người mới có điểm bám; nghe giọng đọc mẫu là chuẩn.

type Both = { vi: string; en: string }
export type Sound = { label: string; hanzi: string; pinyin: string; hint: Both }

export const TONES: (Sound & { mark: string; contour: string })[] = [
  { label: 'Thanh 1', mark: 'ā', contour: 'M8 10 H56', hanzi: '妈', pinyin: 'mā', hint: { vi: 'Cao và đều, giữ hơi như thanh ngang nhưng cao hơn. 妈 = mẹ', en: 'High and level. 妈 = mum' } },
  { label: 'Thanh 2', mark: 'á', contour: 'M8 38 L56 10', hanzi: '麻', pinyin: 'má', hint: { vi: 'Đi lên, giống thanh sắc. 麻 = cây gai, tê', en: 'Rising, like asking "huh?". 麻 = hemp, numb' } },
  { label: 'Thanh 3', mark: 'ǎ', contour: 'M8 22 Q24 52 56 14', hanzi: '马', pinyin: 'mǎ', hint: { vi: 'Xuống thấp rồi lên, gần thanh hỏi. Đứng trước thanh khác thì chỉ xuống thấp. 马 = ngựa', en: 'Dips low then rises; before other tones it stays low. 马 = horse' } },
  { label: 'Thanh 4', mark: 'à', contour: 'M8 8 L56 44', hanzi: '骂', pinyin: 'mà', hint: { vi: 'Rơi mạnh và dứt khoát, như ra lệnh; nặng hơn thanh huyền. 骂 = mắng', en: 'Sharp fall, like a command. 骂 = to scold' } },
  { label: 'Thanh nhẹ', mark: 'a', contour: 'M24 30 H40', hanzi: '吗', pinyin: 'ma', hint: { vi: 'Ngắn và nhẹ, không dấu. 吗 = …không? (cuối câu hỏi)', en: 'Short and light, no mark. 吗 = question particle' } },
]

export const INITIALS: Sound[] = [
  { label: 'b', hanzi: '八', pinyin: 'bā', hint: { vi: 'Như "p" tiếng Việt, không bật hơi', en: 'Like an unaspirated "p"' } },
  { label: 'p', hanzi: '怕', pinyin: 'pà', hint: { vi: '"p" bật mạnh hơi ra (đặt tay trước miệng thấy gió)', en: 'Aspirated "p", a puff of air' } },
  { label: 'm', hanzi: '妈', pinyin: 'mā', hint: { vi: 'Như "m"', en: 'Like "m"' } },
  { label: 'f', hanzi: '飞', pinyin: 'fēi', hint: { vi: 'Như "ph"', en: 'Like "f"' } },
  { label: 'd', hanzi: '大', pinyin: 'dà', hint: { vi: 'Như "t" tiếng Việt, không bật hơi', en: 'Unaspirated "t"' } },
  { label: 't', hanzi: '他', pinyin: 'tā', hint: { vi: 'Như "th" tiếng Việt (bật hơi)', en: 'Aspirated "t"' } },
  { label: 'n', hanzi: '你', pinyin: 'nǐ', hint: { vi: 'Như "n"', en: 'Like "n"' } },
  { label: 'l', hanzi: '老', pinyin: 'lǎo', hint: { vi: 'Như "l"', en: 'Like "l"' } },
  { label: 'g', hanzi: '高', pinyin: 'gāo', hint: { vi: 'Như "c/k" tiếng Việt, không bật hơi', en: 'Unaspirated "k"' } },
  { label: 'k', hanzi: '看', pinyin: 'kàn', hint: { vi: '"k" bật mạnh hơi', en: 'Aspirated "k"' } },
  { label: 'h', hanzi: '好', pinyin: 'hǎo', hint: { vi: 'Giữa "h" và "kh", hơi xát trong cổ', en: 'Rough "h", between h and the "ch" in loch' } },
  { label: 'j', hanzi: '叫', pinyin: 'jiào', hint: { vi: 'Như "ch" tiếng Việt, mặt lưỡi phẳng', en: 'Like "j" in jeep, tongue flat' } },
  { label: 'q', hanzi: '七', pinyin: 'qī', hint: { vi: '"ch" bật hơi; không đọc như "qu"', en: 'Aspirated "ch"; never like "qu"' } },
  { label: 'x', hanzi: '学', pinyin: 'xué', hint: { vi: 'Như "x" tiếng Việt, môi dẹt, nhẹ hơn "s"', en: 'Like a soft "sh" with flat lips' } },
  { label: 'zh', hanzi: '中', pinyin: 'zhōng', hint: { vi: 'Như "tr" uốn lưỡi, không bật hơi', en: 'Like "j" with the tongue curled back' } },
  { label: 'ch', hanzi: '吃', pinyin: 'chī', hint: { vi: '"tr" uốn lưỡi, bật hơi', en: 'Like "ch" with the tongue curled back' } },
  { label: 'sh', hanzi: '是', pinyin: 'shì', hint: { vi: 'Như "s" uốn lưỡi', en: 'Like "sh" with the tongue curled back' } },
  { label: 'r', hanzi: '人', pinyin: 'rén', hint: { vi: 'Uốn lưỡi, nghe giữa "r" và "gi"', en: 'Between "r" and the "s" in pleasure' } },
  { label: 'z', hanzi: '字', pinyin: 'zì', hint: { vi: 'Như "ch" ngắn, đầu lưỡi chạm sau răng trên', en: 'Like "ds" in kids' } },
  { label: 'c', hanzi: '菜', pinyin: 'cài', hint: { vi: 'Như "z" nhưng bật hơi (giống "ts")', en: 'Like "ts" in cats, with air' } },
  { label: 's', hanzi: '四', pinyin: 'sì', hint: { vi: 'Như "x" tiếng Việt', en: 'Like "s"' } },
  { label: 'y / w', hanzi: '我', pinyin: 'wǒ', hint: { vi: 'y đọc như "i", w đọc như "u" ở đầu âm tiết', en: 'y sounds like "i", w like "u"' } },
]

export const FINALS: Sound[] = [
  { label: 'a', hanzi: '八', pinyin: 'bā', hint: { vi: 'Như "a"', en: 'Like "a" in father' } },
  { label: 'o', hanzi: '我', pinyin: 'wǒ', hint: { vi: 'Như "ua/uô" ngắn', en: 'Like "wo"' } },
  { label: 'e', hanzi: '饿', pinyin: 'è', hint: { vi: 'Giữa "ơ" và "ưa"', en: 'Like "uh"' } },
  { label: 'i', hanzi: '你', pinyin: 'nǐ', hint: { vi: 'Như "i"; sau z c s zh ch sh r thì đọc gần "ư"', en: 'Like "ee"; after z c s zh ch sh r it is a buzzy "rr"' } },
  { label: 'u', hanzi: '不', pinyin: 'bù', hint: { vi: 'Như "u"', en: 'Like "oo"' } },
  { label: 'ü', hanzi: '女', pinyin: 'nǚ', hint: { vi: 'Nói "i" rồi tròn môi lại (gần "uy" nói liền). Sau j q x y viết là u', en: 'Say "ee" with rounded lips. Written u after j q x y' } },
  { label: 'ai', hanzi: '爱', pinyin: 'ài', hint: { vi: 'Như "ai"', en: 'Like "eye"' } },
  { label: 'ei', hanzi: '北', pinyin: 'běi', hint: { vi: 'Như "ây"', en: 'Like "ay" in day' } },
  { label: 'ao', hanzi: '好', pinyin: 'hǎo', hint: { vi: 'Như "ao"', en: 'Like "ow" in now' } },
  { label: 'ou', hanzi: '口', pinyin: 'kǒu', hint: { vi: 'Như "âu"', en: 'Like "oh"' } },
  { label: 'an / en', hanzi: '看', pinyin: 'kàn', hint: { vi: 'an như "an", en như "ân"', en: 'an as in "on", en as in "un"' } },
  { label: 'ang / eng / ong', hanzi: '中', pinyin: 'zhōng', hint: { vi: 'ang như "ang", eng như "âng", ong như "ung"', en: 'Nasal: "ahng", "uhng", "oong"' } },
  { label: 'ie / üe', hanzi: '谢', pinyin: 'xiè', hint: { vi: 'ie như "iê", üe như "uê"', en: 'ie as "yeh", üe as "ü-eh"' } },
  { label: 'ian / uan', hanzi: '天', pinyin: 'tiān', hint: { vi: 'ian đọc "iên" (không phải "ian"), uan đọc "oan"', en: 'ian sounds "yen", uan sounds "wan"' } },
  { label: 'iu / ui / un', hanzi: '六', pinyin: 'liù', hint: { vi: 'Viết tắt: iu = iêu, ui = uây, un = uân', en: 'Short forms: iu = iou, ui = uei, un = uen' } },
]

export const SANDHI: { rule: Both; example: string; pinyin: string }[] = [
  { rule: { vi: 'Hai thanh 3 đứng liền: thanh 3 đầu đọc thành thanh 2 (dấu vẫn viết thanh 3)', en: 'Two 3rd tones: the first is read as a 2nd tone' }, example: '你好', pinyin: 'nǐ hǎo → ní hǎo' },
  { rule: { vi: '不 (bù) đứng trước thanh 4 thì đọc thành bú', en: '不 (bù) becomes bú before a 4th tone' }, example: '不是', pinyin: 'bù shì → bú shì' },
  { rule: { vi: '一 (yī): trước thanh 4 đọc yí, trước thanh 1, 2, 3 đọc yì; đếm số thì giữ yī', en: '一 (yī): yí before a 4th tone, yì before 1st to 3rd; yī when counting' }, example: '一个', pinyin: 'yī gè → yí ge' },
]

/** Bộ bốn thanh cùng một âm, để luyện nghe thanh */
export const TONE_SETS: { hanzi: string; pinyin: string }[][] = [
  [{ hanzi: '妈', pinyin: 'mā' }, { hanzi: '麻', pinyin: 'má' }, { hanzi: '马', pinyin: 'mǎ' }, { hanzi: '骂', pinyin: 'mà' }],
  [{ hanzi: '八', pinyin: 'bā' }, { hanzi: '拔', pinyin: 'bá' }, { hanzi: '把', pinyin: 'bǎ' }, { hanzi: '爸', pinyin: 'bà' }],
  [{ hanzi: '汤', pinyin: 'tāng' }, { hanzi: '糖', pinyin: 'táng' }, { hanzi: '躺', pinyin: 'tǎng' }, { hanzi: '烫', pinyin: 'tàng' }],
  [{ hanzi: '衣', pinyin: 'yī' }, { hanzi: '姨', pinyin: 'yí' }, { hanzi: '椅', pinyin: 'yǐ' }, { hanzi: '意', pinyin: 'yì' }],
  [{ hanzi: '书', pinyin: 'shū' }, { hanzi: '熟', pinyin: 'shú' }, { hanzi: '鼠', pinyin: 'shǔ' }, { hanzi: '树', pinyin: 'shù' }],
]

/** Cặp phụ âm người Việt hay nhầm, để luyện nghe */
export const INITIAL_PAIRS: [{ hanzi: string; pinyin: string }, { hanzi: string; pinyin: string }][] = [
  [{ hanzi: '八', pinyin: 'bā' }, { hanzi: '趴', pinyin: 'pā' }],
  [{ hanzi: '大', pinyin: 'dà' }, { hanzi: '踏', pinyin: 'tà' }],
  [{ hanzi: '哥', pinyin: 'gē' }, { hanzi: '科', pinyin: 'kē' }],
  [{ hanzi: '鸡', pinyin: 'jī' }, { hanzi: '七', pinyin: 'qī' }],
  [{ hanzi: '知', pinyin: 'zhī' }, { hanzi: '资', pinyin: 'zī' }],
  [{ hanzi: '迟', pinyin: 'chí' }, { hanzi: '词', pinyin: 'cí' }],
  [{ hanzi: '是', pinyin: 'shì' }, { hanzi: '四', pinyin: 'sì' }],
  [{ hanzi: '西', pinyin: 'xī' }, { hanzi: '师', pinyin: 'shī' }],
]

export const STROKES: { name: Both; char: string; tip: Both }[] = [
  { name: { vi: 'Ngang 横', en: 'Horizontal 横' }, char: '一', tip: { vi: 'Từ trái sang phải', en: 'Left to right' } },
  { name: { vi: 'Sổ 竖', en: 'Vertical 竖' }, char: '丨', tip: { vi: 'Từ trên xuống dưới', en: 'Top to bottom' } },
  { name: { vi: 'Phẩy 撇', en: 'Left-falling 撇' }, char: '丿', tip: { vi: 'Từ trên phải xuống dưới trái', en: 'Down to the left' } },
  { name: { vi: 'Mác 捺', en: 'Right-falling 捺' }, char: '人', tip: { vi: 'Nét thứ hai của 人: xuống dưới phải, đầu nét đè mạnh', en: 'Second stroke of 人: down to the right' } },
  { name: { vi: 'Chấm 点', en: 'Dot 点' }, char: '丶', tip: { vi: 'Một nét ngắn chéo xuống', en: 'A short slanted stroke' } },
  { name: { vi: 'Hất 提', en: 'Rising 提' }, char: '习', tip: { vi: 'Nét cuối của 习: từ dưới trái hất lên phải', en: 'Last stroke of 习: flick up to the right' } },
  { name: { vi: 'Gập 折', en: 'Turning 折' }, char: '口', tip: { vi: 'Nét thứ hai của 口: ngang rồi gập xuống, một nét liền', en: 'Second stroke of 口: across then down in one go' } },
  { name: { vi: 'Móc 钩', en: 'Hook 钩' }, char: '小', tip: { vi: 'Nét đầu của 小: sổ xuống rồi móc lên', en: 'First stroke of 小: down then hook' } },
]

export const ORDER_RULES: { rule: Both; char: string }[] = [
  { rule: { vi: 'Ngang trước, sổ sau', en: 'Horizontal before vertical' }, char: '十' },
  { rule: { vi: 'Phẩy trước, mác sau', en: 'Left-falling before right-falling' }, char: '八' },
  { rule: { vi: 'Trên trước, dưới sau', en: 'Top before bottom' }, char: '三' },
  { rule: { vi: 'Trái trước, phải sau', en: 'Left before right' }, char: '川' },
  { rule: { vi: 'Ngoài trước, trong sau', en: 'Outside before inside' }, char: '月' },
  { rule: { vi: 'Vào nhà trước, đóng cửa sau', en: 'Fill the box, then close it' }, char: '国' },
  { rule: { vi: 'Giữa trước, hai bên sau', en: 'Middle before the sides' }, char: '小' },
]

export const RADICALS: { radical: string; name: string; meaning: Both; examples: string }[] = [
  { radical: '亻', name: 'nhân', meaning: { vi: 'người', en: 'person' }, examples: '你 他 们' },
  { radical: '口', name: 'khẩu', meaning: { vi: 'miệng, ăn nói', en: 'mouth' }, examples: '吃 叫 吗' },
  { radical: '女', name: 'nữ', meaning: { vi: 'phụ nữ', en: 'woman' }, examples: '她 妈 好' },
  { radical: '木', name: 'mộc', meaning: { vi: 'cây, gỗ', en: 'tree, wood' }, examples: '本 林 校' },
  { radical: '氵', name: 'thủy', meaning: { vi: 'nước', en: 'water' }, examples: '汉 河 汤' },
  { radical: '忄', name: 'tâm', meaning: { vi: 'tim, tình cảm', en: 'heart, feeling' }, examples: '忙 快 慢' },
  { radical: '扌', name: 'thủ', meaning: { vi: 'tay, động tác', en: 'hand, action' }, examples: '打 找 把' },
  { radical: '日', name: 'nhật', meaning: { vi: 'mặt trời, ngày', en: 'sun, day' }, examples: '明 早 是' },
  { radical: '讠', name: 'ngôn', meaning: { vi: 'lời nói', en: 'speech' }, examples: '说 谢 词' },
  { radical: '门', name: 'môn', meaning: { vi: 'cửa', en: 'door' }, examples: '们 问' },
  { radical: '土', name: 'thổ', meaning: { vi: 'đất', en: 'earth' }, examples: '地 在' },
  { radical: '宀', name: 'miên', meaning: { vi: 'mái nhà', en: 'roof' }, examples: '家 字' },
  { radical: '艹', name: 'thảo', meaning: { vi: 'cỏ, cây', en: 'grass, plant' }, examples: '茶 花 菜' },
]

export const HAN_VIET: { hanzi: string; pinyin: string; hanViet: string }[] = [
  { hanzi: '学生', pinyin: 'xuéshēng', hanViet: 'học sinh' },
  { hanzi: '老师', pinyin: 'lǎoshī', hanViet: 'lão sư (thầy giáo)' },
  { hanzi: '中国', pinyin: 'Zhōngguó', hanViet: 'Trung Quốc' },
  { hanzi: '大学', pinyin: 'dàxué', hanViet: 'đại học' },
  { hanzi: '国家', pinyin: 'guójiā', hanViet: 'quốc gia' },
  { hanzi: '文化', pinyin: 'wénhuà', hanViet: 'văn hóa' },
  { hanzi: '问题', pinyin: 'wèntí', hanViet: 'vấn đề' },
  { hanzi: '世界', pinyin: 'shìjiè', hanViet: 'thế giới' },
]

/** Chữ để tập viết ở phần Hán tự nhập môn: ít nét, gặp nhiều */
export const WRITE_CHARS = ['一', '十', '人', '大', '小', '口', '日', '月']

/** Mọi chữ phần nhập môn cần dữ liệu nét (viết hoặc xem hoạt hình) */
export const INTRO_CHARS = [...new Set([...STROKES.map((s) => s.char), ...ORDER_RULES.map((r) => r.char), ...WRITE_CHARS])]

export const HOW_TO: { title: Both; body: Both }[] = [
  { title: { vi: 'Mỗi ngày một nhịp', en: 'One rhythm every day' }, body: { vi: 'Ôn thẻ đến hạn trước (khoảng 10 phút, hai thứ tiếng trộn chung), rồi học từ mới, rồi một kỹ năng: nghe, đọc, viết hoặc nói. Học đều mỗi ngày tốt hơn học dồn.', en: 'Review due cards first (about 10 minutes, both languages mixed), then new words, then one skill. Daily beats cramming.' } },
  { title: { vi: 'Cùng chủ đề, hai thứ tiếng', en: 'Same topic, two languages' }, body: { vi: 'Unit 1 của cả hai đều là chào hỏi. Học một ý một lần, gắn với hai cách nói. Thẻ từ có "cầu nối" chỉ sang từ cùng nghĩa ở thứ tiếng kia.', en: 'Unit 1 in both is greetings. Learn an idea once, attach two ways to say it. Word cards link to the twin word.' } },
  { title: { vi: 'Tận dụng tiếng Việt', en: 'Use what you know' }, body: { vi: 'Tiếng Trung: nhiều từ có âm Hán Việt gần giống (学生 học sinh). Tiếng Tây Ban Nha: nhiều từ giống tiếng Anh (universidad, profesor) và đọc gần như viết.', en: 'Chinese: many words sound like their Sino-Vietnamese reading. Spanish: many English look-alikes, and spelling matches sound.' } },
  { title: { vi: 'Nói to, nhại theo', en: 'Say it out loud' }, body: { vi: 'Nghe câu mẫu, nói theo ngay, ghi âm rồi nghe lại. Tự trả lời trước khi xem đáp án: nhớ lâu hơn đọc lại nhiều lần.', en: 'Listen, repeat at once, record and compare. Answer before looking: it sticks better than rereading.' } },
  { title: { vi: 'Kiểm tra để mở bài', en: 'Test to move on' }, body: { vi: 'Hết mỗi Unit có bài kiểm tra 12 câu; đạt 80% mới mở Unit sau. Sai câu nào thì câu đó vào Sổ lỗi sai để luyện lại.', en: 'Each unit ends with a 12-question test; 80% opens the next unit. Mistakes go to your mistake book.' } },
  { title: { vi: 'Nghe thêm ngoài app', en: 'Extra listening' }, body: { vi: 'Mỗi ngày 10 đến 15 phút podcast hoặc phim có phụ đề, ở mức hiểu được khoảng 70 đến 80%.', en: '10 to 15 minutes a day of podcasts or shows you understand at about 70 to 80%.' } },
]

/* ---------- Tiếng Tây Ban Nha: phát âm nhập môn ---------- */
export type EsSound = { label: string; word: string; hint: Both }

export const ES_VOWELS: EsSound[] = [
  { label: 'a', word: 'casa', hint: { vi: 'Như "a". casa = nhà', en: 'Like "a" in father. casa = house' } },
  { label: 'e', word: 'mesa', hint: { vi: 'Như "ê". mesa = cái bàn', en: 'Like "e" in bed. mesa = table' } },
  { label: 'i', word: 'sí', hint: { vi: 'Như "i". sí = vâng', en: 'Like "ee". sí = yes' } },
  { label: 'o', word: 'ojo', hint: { vi: 'Như "ô". ojo = mắt', en: 'Like "o" in more. ojo = eye' } },
  { label: 'u', word: 'uno', hint: { vi: 'Như "u". uno = một', en: 'Like "oo". uno = one' } },
]

export const ES_CONSONANTS: EsSound[] = [
  { label: 'h', word: 'hola', hint: { vi: 'Câm, không đọc: hola đọc "ô-la"', en: 'Silent: hola sounds "o-la"' } },
  { label: 'j', word: 'jamón', hint: { vi: 'Như "h" bật mạnh trong cổ (gần "kh")', en: 'A rough "h" from the throat' } },
  { label: 'g + e/i', word: 'gente', hint: { vi: 'Đọc như j ("kh"). gente = mọi người', en: 'Same as j. gente = people' } },
  { label: 'g + a/o/u', word: 'gato', hint: { vi: 'Như "g" tiếng Việt. gato = con mèo', en: 'Hard "g". gato = cat' } },
  { label: 'gue / gui', word: 'guitarra', hint: { vi: 'Đọc "ghê / ghi", chữ u câm', en: '"ge / gi" with a hard g; u is silent' } },
  { label: 'c + a/o/u', word: 'como', hint: { vi: 'Như "c/k"', en: 'Like "k"' } },
  { label: 'c + e/i, z', word: 'cena', hint: { vi: 'Mỹ Latin đọc "x"; Tây Ban Nha đọc như "th" tiếng Anh', en: '"s" in Latin America, "th" in Spain' } },
  { label: 'qu + e/i', word: 'queso', hint: { vi: 'Đọc "k", chữ u câm. queso = phô mai', en: '"k", u is silent. queso = cheese' } },
  { label: 'll / y', word: 'llamo', hint: { vi: 'Gần "gi" hoặc "d" tiếng Việt miền Bắc', en: 'Like "y" in yes (or "j" in some regions)' } },
  { label: 'ñ', word: 'España', hint: { vi: 'Như "nh". España = Tây Ban Nha', en: 'Like "ny" in canyon' } },
  { label: 'r (giữa từ)', word: 'pero', hint: { vi: 'Rung lưỡi nhẹ một lần. pero = nhưng', en: 'One quick tap. pero = but' } },
  { label: 'rr, r đầu từ', word: 'perro', hint: { vi: 'Rung lưỡi mạnh nhiều lần. perro = con chó', en: 'Rolled r. perro = dog' } },
  { label: 'v = b', word: 'vino', hint: { vi: 'v đọc như b. vino = rượu vang', en: 'v sounds like b. vino = wine' } },
  { label: 'd (giữa từ)', word: 'nada', hint: { vi: 'Nhẹ, gần "đ" lướt. nada = không gì', en: 'Soft, like "th" in this' } },
  { label: 'ch', word: 'chico', hint: { vi: 'Như "ch". chico = cậu bé', en: 'Like "ch" in chip' } },
]

export const ES_STRESS: { rule: Both; examples: string }[] = [
  { rule: { vi: 'Từ tận cùng bằng nguyên âm, n hoặc s: nhấn âm tiết kế cuối', en: 'Ends in a vowel, n or s: stress the second-to-last syllable' }, examples: 'CA-sa, HA-blan, a-MI-gos' },
  { rule: { vi: 'Tận cùng bằng phụ âm khác: nhấn âm tiết cuối', en: 'Ends in another consonant: stress the last syllable' }, examples: 'ha-BLAR, ciu-DAD, es-pa-ÑOL' },
  { rule: { vi: 'Có dấu sắc thì nhấn đúng chỗ có dấu (dấu không đổi âm, chỉ chỉ chỗ nhấn)', en: 'A written accent marks the stress' }, examples: 'ca-FÉ, tam-BIÉN, ja-MÓN' },
  { rule: { vi: 'Câu hỏi, câu cảm thán có thêm dấu ngược ở đầu: ¿…? ¡…!', en: 'Questions and exclamations open with ¿ and ¡' }, examples: '¿Cómo estás? ¡Hola!' },
]

/** Cặp từ dễ nghe nhầm, để luyện nghe */
export const ES_PAIRS: [string, string][] = [
  ['pero', 'perro'], ['caro', 'carro'], ['mesa', 'misa'], ['casa', 'cosa'],
  ['peso', 'beso'], ['gato', 'pato'], ['papa', 'papá'], ['tomo', 'tomó'],
]
