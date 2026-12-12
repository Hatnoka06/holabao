# Chống cảm giác "AI làm" (13/12/2026)

Cách soát:
- Chẩn đoán theo `/unslop` trên mọi trang, ở 360px và 1440px, sáng và tối.
- Chạy `sloplint` của hallmark trên `src/` (`--genre playful --scope app`).
- Ràng buộc: giữ font, icon, linh vật, nội dung trong `content/`; màu chỉ lấy từ `brand/tokens.json`; không đổi chức năng.
- Ảnh trước và sau nằm ở `redesign-shots/compare/` (thư mục chỉ lưu trên máy, không commit).

Mức độ: **cao** là thấy ngay "template", **vừa** là lộ khi nhìn kỹ, **thấp** là chấp nhận được hoặc do brand.

## Dấu hiệu tìm thấy và đã sửa

| # | Dấu hiệu | Trang | Mức | Đã sửa thế nào | Commit |
|---|---|---|---|---|---|
| 1 | Lưới 6 thẻ đánh số giống hệt nhau (2×3), nút dài hết cỡ | Cách học | cao | Bước 1 thành thẻ chính có tranh Bao & Churro đọc sách, số lớn màu nhấn. Bước 2–6 là danh sách dọc có vạch chia. Nút "Đã hiểu" rộng 320px, canh phải ở màn rộng | d9986ce |
| 2 | 4 ô công cụ bằng nhau, không có việc chính | Luyện tập | cao | Việc nên làm ngay (Ôn tập khi có thẻ đến hạn, không thì Kiểm tra nhanh) đứng đầu, rộng hết hàng, chữ và icon to. 3 cách còn lại gọn bên dưới | d9986ce |
| 3 | 6 ô "Chưa thi" y hệt nhau | Luyện tập, Thi thử cấp | cao | Cấp đang học nổi lên (viền nhấn, chữ to, "Cấp đang học"). Cấp chưa thi khác viền đứt và thấp hơn | d9986ce |
| 4 | Trạng thái trống chỉ là ô xám: 6 huy hiệu khoá, 364 ô lịch | Hồ sơ | cao | Thêm "Huy hiệu kế tiếp" với số lớn, thanh tiến độ, "Còn N ngày". Lịch trống thay bằng tranh hai bạn ngủ và một câu giải thích | b6ccd42 |
| 5 | Dấu chấm than thừa ở khung app: lời chào, nhắc học, mốc chuỗi, thi đạt, sổ lỗi trống | Hôm nay, Hồ sơ, Kiểm tra nhanh, Thi thử, Nói | vừa | Viết lại bằng câu thường, theo giọng Bao & Churro. "!" chỉ còn ở lời khen khi làm bài (Đúng rồi!, Gần đúng!, Xong bài rồi!...). Test `src/copyVoice.test.ts` giữ quy tắc này | e8553f0 |
| 6 | Câu trống chung chung ("Chưa có lỗi sai nào. Giỏi lắm!") | Sổ lỗi sai | vừa | Nói rõ câu sai sẽ nằm ở đây để luyện lại | e8553f0 |
| 7 | Trạng thái trống một dòng chữ xám | Nói (Unit không có câu) | vừa | Thêm Bao đang nghĩ (`Empty` + `Mascot`) | e8553f0 |
| 8 | Màn kết quả giống nhau dù 1/10 hay 10/10 | Kết quả cuối bài | vừa | Dưới 50%: an ủi, nút chính "Ôn từ sai". 50–79%: khen vừa. Từ 80%: cảnh tiệc | 92e9b98 |
| 9 | Animate `width` cho thanh tiến độ, `left` cho Bao & Churro đi, `width`/`margin` cho thanh bên | Mọi trang | vừa (lỗi sàn hallmark) | Thanh tiến độ trượt bằng `transform` (`src/lib/barFill.ts`). Hai bạn đi bằng `translateX` với container query. Thanh bên thu gọn tức thì | d4b5563 |
| 10 | Vệt sáng trên thanh tiến độ lặp mãi | Mọi thanh tiến độ | vừa | Chạy một lần khi thanh xuất hiện | d4b5563 |
| 11 | Giá trị màu, font cứng ngoài token (`rgb(255 255 255/0.3)`, `#000`, `'Noto Sans SC Variable'`) | StepBar, bóng linh vật ở nền tối, chữ Trung | vừa | Thêm `shadow.fill` vào `tokens.json` và dùng `--c-bg`, `--font-zh-ui` | d4b5563 |
| 12 | Mũi tên dính chữ ("Unit 2 →") | Sổ tay ngữ pháp | thấp | Icon chevron SVG `aria-hidden` cạnh chữ | d4b5563 |
| 13 | SVG trang trí thiếu `aria-hidden` | Cảnh Bao & Churro | thấp | Đã thêm | d4b5563 |
| 14 | Tiêu đề trang chỉ to hơn tiêu đề mục 1,5 lần | Mọi trang | vừa | h1 lên `lg:text-4xl` (36px so với h2 20px, tỉ lệ 1,8) ở màn rộng | (đợt cuối) |
| 15 | Bong bóng thoại đệm 6px, lệch lưới 4px | Cảnh Bao & Churro | thấp | 4px 12px | d4b5563 |
| 16 | Trang Hôm nay dài 2595px, liệt kê đủ 12 Unit | Hôm nay | cao | Thẻ "Lộ trình của bạn" tóm tắt, 3 gợi ý trò chuyện kèm nút "Thêm". Còn 1347px ở 1440px | 0e9e9b4 |
| 17 | Thẻ làm bài 672px, chữ giữ cỡ điện thoại ở màn rộng | Làm bài, kết quả, thẻ từ | vừa | Thẻ 640px, chữ chính lên một bậc ở `lg` | 9d68b7e |
| 18 | Màn sai đáp án đẩy câu hỏi khỏi màn hình | Kiểm tra nhanh, bài học | cao | Focus không cuộn, "Vì sao?" thu gọn, phản hồi 2 cột ở màn rộng | 3675837 |

## Đã soát, không phải dấu hiệu (giữ có chủ đích)

- **Không có gradient tím/xanh, chữ gradient, viền phát sáng, bóng to.** Bóng thẻ là `shadow.card` trong `tokens.json`, nhỏ và trung tính.
- **Emoji làm icon: không có.** Icon là bộ brand kit. Dấu ✓ ✗ trong "Lỗi hay gặp" là ký hiệu đúng/sai, có `aria-hidden`.
- **Chữ in hoa giãn cách: không có.**
- **`animate-pulse` ở nút ghi âm (Nói):** báo đang ghi thật, là trạng thái sống, giữ.
- **`[data-speaking]` lặp:** chỉ chạy khi máy đang đọc, tắt khi đọc xong, giữ.
- **Mặt trời trong cảnh phồng nhẹ (`bd-sun`):** thuộc tranh brand. Đã tắt khi bật giảm chuyển động.
- **4 họ font (miễn trừ hallmark 37):**
  - Grandstander (tiêu đề) và Mali (thân) do BRAND.md quy định.
  - LXGW WenKai (chữ Hán khi học) và Noto Sans SC (chữ Trung ở giao diện) cần cho tiếng Trung.
- **Chữ "unlock" trong tiếng Anh** (Unit, quần áo "unlock"): nghĩa đen, nội dung thật sự đang khoá. Không phải từ quảng cáo.
- **Không dùng 21st:** component ngoài mang kiểu dáng khác, lệch brand.

## Còn lại (mức thấp, chưa sửa)

- Sổ tay ngữ pháp, tóm tắt mỗi Unit: "Unit 1 · Chào hỏi…" và các điểm ngữ pháp nối bằng " · ".
  - Đây là mục lục, đọc được.
  - Nếu muốn bỏ hẳn thì tách thành danh sách, nhưng sẽ dài gấp đôi ở 360px.
- Hồ sơ nhân vật: hai thẻ Bao và Churro có cùng cấu trúc. Đây là so sánh có chủ đích, màu riêng mỗi bạn.
- Thi thử cấp ở 360px: ô cấp đang học chiếm 2 cột, các cấp còn lại thành 2 cột nhỏ. Hơi dài khi môn có 6 cấp.

## Kết quả lint

- Hallmark `sloplint src --genre playful --scope app`:
  - Trước: 25 FAIL, 2 REFLEX.
  - Sau: **0 FAIL, 0 WARN, 1 miễn trừ có lý do (37)**.
- Unslop chạy lại trên mọi trang (360 và 1440, sáng và tối): **không còn dấu hiệu mức cao**. Các mục mức thấp ghi ở trên.
