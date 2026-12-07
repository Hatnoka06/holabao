# Holabao brand kit

Nguồn thiết kế duy nhất cho giao diện. Mọi màu, font, hình phải lấy từ đây.

## Thư mục
- `logo/`: holabao-mark.svg (Bao + Churro), holabao-lockup.svg (hình + chữ), app-icon.svg, app-icon-dark.svg, favicon.svg (chỉ mặt Bao, dùng cho 48px trở xuống).
- `icons/`: 24 icon tính năng, viewBox 64x64. Tên file = tính năng (home, path, review, dictionary, profile, streak, daily-goal, vocabulary, grammar, reading, writing, listening, quiz, mock-exam, pinyin, hanzi, memory-tips, mistakes, stats, badges, settings, report, offline, theme).
- `mascots/`: `bao-<state>.svg` và `churro-<state>.svg`, 13 trạng thái mỗi bạn.
- `scenes/`: 8 cảnh hai bạn tương tác.
- `tokens.json`: màu, font, bo góc.

## Khi nào dùng linh vật nào
Tiếng Trung dùng Bao, tiếng Tây Ban Nha dùng Churro. Màn chung (trang chủ, hồ sơ) dùng cả hai hoặc cảnh đôi.

| state | Khi nào hiện |
|---|---|
| hello | Mở app, đầu bài học |
| happy | Trả lời đúng |
| sad | Trả lời sai (chỉ buồn nhẹ, không phạt) |
| shy | Sai lần thứ hai cùng một câu |
| celebrate | Xong bài học |
| sleep | Hôm nay chưa check-in |
| surprised | Mở khóa cấp/Unit mới |
| thinking | Đang tải, nút Gợi ý |
| wink | Hiện mẹo nhớ |
| love | Thêm vào Yêu thích |
| proud | Nhận huy hiệu |
| determined | Bắt đầu bài kiểm tra |
| worried | Còn dưới 3 giờ là mất chuỗi ngày |

| scene | Khi nào hiện |
|---|---|
| greeting | Onboarding, màn chào mừng |
| high-five | Đạt mốc chuỗi 7, 30, 100 ngày |
| cheer | Trước bài kiểm tra cuối Unit / thi thử |
| hug | Hoàn thành một cấp (A1, HSK1...) |
| read-together | Trạng thái trống của màn Đọc và Từ điển |
| sleep-together | Trạng thái trống buổi tối, chưa check-in |
| comfort | Sai 3 câu liên tiếp |
| celebrate-together | Màn kết quả khi đạt từ 90% |

## Quy tắc
- Viền minh họa luôn #5A3E36, nét 3 đến 4px, đầu nét bo tròn. Không dùng icon nét mảnh kiểu Lucide/Heroicons ở bất kỳ đâu.
- Không vẽ thêm hình bằng AI, không dùng ảnh stock. Cần hình mới: ghi vào OPEN_QUESTIONS.md để chủ dự án đặt vẽ theo cùng phong cách.
- Linh vật không bao giờ cắt xén, kéo méo, đổi màu. Ngoại lệ: chuyển động nhún/thở co giãn tạm thời (dưới 15%) trong app, do src/lib/mascotRig.ts gắn. Trên nền tối giữ nguyên màu thân.
- Font: Grandstander cho tiêu đề, số và nút; Mali cho chữ thường (cả hai đủ dấu tiếng Việt và dấu thanh pinyin). Fredoka chỉ còn dùng cho chữ vẽ sẵn trong hình SVG; ZCOOL KuaiLe chỉ để trang trí chữ Hán lớn; chữ Hán để học dùng LXGW WenKai hoặc Noto Sans SC.
- Icon có chữ (vocabulary, pinyin, hanzi, mistakes) cần nạp Fredoka và ZCOOL KuaiLe trước khi hiển thị.
