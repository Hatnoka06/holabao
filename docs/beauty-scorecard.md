# Bảng điểm đẹp (13/12/2026)

Chấm 1–5 theo 7 tiêu chí, nhìn ảnh 360px và 1440px, sáng và tối (`redesign-shots/after`, so sánh trong `redesign-shots/compare`).
Người chấm: Claude, dựa trên ảnh chụp; nên được chủ dự án xem lại vì "đẹp" có phần cảm nhận.

Tiêu chí: **T** thứ bậc (3 giây biết việc chính) · **K** nhịp khoảng trắng · **S** chiều sâu (bóng, nền tint) · **C** cá tính (Bao & Churro đúng lúc) · **M** chuyển động < 400ms, có giảm chuyển động · **Đ** đồng nhất nút, thẻ, tiêu đề · **H** hoàn thiện 360/1440, sáng/tối.

## Thay đổi chung (áp cho mọi trang)

| Việc | Commit | Tiêu chí |
|---|---|---|
| `tokens.json` thêm bóng `card`, `press` (sáng, tối); mọi `Card` có bóng mềm | 4bde1cc | S |
| Nút viền và ô đáp án nổi khối, bấm lún xuống 150ms | 4bde1cc | S, M, Đ |
| `rise` 0,5s → 0,32s, `pop` 0,6s → 0,38s; vẫn tắt hết khi `prefers-reduced-motion` | 4bde1cc | M |
| Màn làm bài: thanh tiến độ dày, thấy được ở câu đầu; phản hồi có nền tint; màn kết quả có ô câu đúng / câu sai | 4bde1cc | T, S, C |
| Linh vật ở đầu Cài đặt, Từ điển, Ôn tập | f29c4dc | C |
| Một thanh tiến độ chung `StepBar` cho bốn màn làm bài | d58db0d | Đ |
| Màn hẹp: thanh tiến độ một hàng riêng | ad73495 | T, H |

## Điểm từng trang (trước → sau)

| Trang | T | K | S | C | M | Đ | H |
|---|---|---|---|---|---|---|---|
| Hôm nay | 4 → 4 | 4 → 4 | 2 → 4 | 5 → 5 | 3 → 4 | 4 → 4 | 4 → 4 |
| Lộ trình | 4 → 4 | 4 → 4 | 2 → 4 | 4 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Bài học: Từ vựng (thẻ từ) | 3 → 4 | 4 → 4 | 2 → 4 | 4 → 4 | 3 → 4 | 3 → 4 | 3 → 4 |
| Bài học: Ngữ pháp | 4 → 4 | 4 → 4 | 2 → 4 | 4 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Bài học: Đọc | 4 → 4 | 4 → 4 | 2 → 4 | 4 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Màn làm bài (câu hỏi) | 3 → 4 | 4 → 4 | 2 → 4 | 4 → 4 | 3 → 4 | 3 → 4 | 3 → 4 |
| Phản hồi đúng / sai | 4 → 4 | 3 → 4 | 2 → 4 | 5 → 5 | 4 → 4 | 4 → 4 | 4 → 4 |
| Kết quả cuối bài | 3 → 4 | 4 → 4 | 2 → 4 | 4 → 4 | 3 → 4 | 3 → 4 | 4 → 4 |
| Luyện tập | 4 → 4 | 4 → 4 | 2 → 4 | 3 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Ôn tập (trống) | 4 → 4 | 4 → 4 | 2 → 4 | 3 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Sổ tay ngữ pháp | 4 → 4 | 4 → 4 | 2 → 4 | 3 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Từ điển | 4 → 4 | 4 → 4 | 2 → 4 | 2 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Hồ sơ | 4 → 4 | 4 → 4 | 3 → 4 | 5 → 5 | 3 → 4 | 4 → 4 | 4 → 4 |
| Cài đặt | 4 → 4 | 4 → 4 | 2 → 4 | 2 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Cách học | 4 → 4 | 4 → 4 | 2 → 4 | 4 → 4 | 3 → 4 | 4 → 4 | 4 → 4 |
| Thi thử cấp | 4 → 4 | 4 → 4 | 2 → 4 | 5 → 5 | 3 → 4 | 3 → 4 | 4 → 4 |

Luyện tập, Sổ tay ngữ pháp: chấm C = 4 vì linh vật có ở trạng thái trống, ở màn kết quả và ở các bài bên trong; đầu trang giữ nút chọn thứ tiếng để không chật ở 360px.

## Còn có thể làm đẹp thêm (chưa làm, dưới mức cần sửa)
- Biểu tượng điều hướng ở nền tối nằm trên ô trắng: đúng bộ icon của brand kit, không vẽ lại (BRAND.md).
- Ba ô chọn lọc trong Từ điển chiếm 2 hàng ở 360px.
- 1440px: các trang một cột (Từ điển, Cài đặt) để trống hai bên; đúng khung đọc `max-w-2xl`, không kéo giãn chữ.

## Công cụ
- Hallmark, Unslop: đã chạy chẩn đoán ở đầu đợt redesign; lần này áp phần hợp BRAND.md (bóng, thứ bậc, chuyển động ngắn).
- GSAP: không dùng. Theo quyết định 13/12, thanh mục tiêu dùng CSS transition và đã gỡ gói `gsap`; các chuyển động ở đây đều là CSS dưới 400ms nên không cần tải thêm thư viện.
- 21st: không cài component. Các phần cần có (thanh tiến độ, thẻ kết quả) dựng bằng token sẵn có để giữ đúng màu, font, bo góc của brand; thêm component ngoài sẽ mang theo kiểu dáng khác.

## Đợt chống "AI làm" (13/12/2026)
Chi tiết từng dấu hiệu, trang và cách sửa ở `docs/anti-slop.md`. Điểm thay đổi so với bảng trên (A bố cục, C linh vật / trạng thái trống, E chữ):

| Màn | Trước → sau | Vì sao |
|---|---|---|
| Hôm nay | A 4 → 5 | Thẻ Lộ trình tóm tắt, 3 gợi ý trò chuyện; 1347px ở 1440px (≤ 1,5 màn hình) |
| Màn làm bài, kết quả, thẻ từ | A 4 → 5 | Thẻ 640px ở 1440px, trống ngang 38%; chữ chính lớn hơn một bậc |
| Phản hồi sai | A 4 → 5 | Câu hỏi luôn trong khung (đo 4/4 bố cục); "Vì sao?" thu gọn; 1440×900 thấy cả nút Tiếp tục |
| Kết quả cuối bài | C 4 → 5 | Ba mức theo điểm: an ủi + Ôn từ sai, khen vừa, cảnh tiệc |
| Cách học | A 4 → 5 | Bước 1 là thẻ chính có tranh, các bước sau là danh sách, hết lưới 6 ô |
| Luyện tập | A 4 → 5 | Một thẻ dẫn đầu; thi thử nổi cấp đang học |
| Hồ sơ | C 4 → 5 | Huy hiệu kế tiếp có tiến độ; lịch trống có Bao & Churro |
| Mọi trang | E 4 → 5 | h1 36px ở màn rộng (gấp 1,8 lần h2); câu khung app bỏ chấm than thừa |

Hallmark sloplint: 0 FAIL (trước 25). Unslop: không còn dấu hiệu mức cao.
