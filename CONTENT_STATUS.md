# Tiến độ nội dung

| Ngôn ngữ | Cấp | Unit | Trạng thái | Lỗi kiểm tra | Nguồn |
|---|---|---|---|---|---|
| ES | A1 | 1 | Nháp (25 từ, 4 điểm ngữ pháp, 1 bài đọc), chưa kiểm tra | 0 lỗi, 0 cảnh báo | Tự viết |
| ZH | HSK1 | 1 | Nháp (23 từ, 5 điểm ngữ pháp, 1 bài đọc), chưa kiểm tra | 0 lỗi, 3 cảnh báo | Tự viết |
| ES | A1 | 2 | Nháp (24 từ, 4 điểm ngữ pháp, 1 hội thoại + 1 bài đọc), chưa kiểm tra | 0 lỗi, 0 cảnh báo | Tự viết |
| ZH | HSK1 | 2 | Nháp (28 từ, 4 điểm ngữ pháp, 1 hội thoại + 1 bài đọc), chưa kiểm tra | 0 lỗi, 1 cảnh báo | Tự viết |

## Cần chủ dự án xem
- Chưa có tài liệu tiếng Trung trong `reference/zh/`.
- Unit 1 ES và HSK1 là NHÁP để chạy thử: mọi mục `needsReview: true`; danh sách từ HSK1 do mình chọn, chưa đối chiếu danh sách HSK bản mới.
- 3 cảnh báo pinyin (xièxie, péngyou, míngzi): do thanh nhẹ, pinyin-pro đọc thanh gốc. Mình giữ thanh nhẹ.
- Ngữ pháp và bài đọc Unit 1 (05/12) do mình tự viết, `needsReview: true`: cần người biết tiếng xem lại, nhất là pinyin biến điệu (bú shì) và lời giải thích.
- Unit 2 (Quốc tịch, nghề nghiệp, số đếm): cảnh báo `nǎr` (哪儿) là do pinyin-pro tách 儿 thành âm riêng; mình giữ cách viết nhi hóa `nǎr`. Câu hội thoại có trường `speaker` (tên người nói).
- Unit 3–7 (gia đình, mô tả người, nhà và thành phố, thói quen, đồ ăn) soạn 05/12/2026: mỗi Unit 19–24 từ, 3 điểm ngữ pháp, 1 hội thoại + 1 bài đọc, đều `needsReview: true`. 0 lỗi; các cảnh báo là thanh nhẹ hoặc âm nhi hóa (yǎnjing, zǎoshang, zhèr…), mình giữ cách viết thông dụng. Unit 8–12 (mua sắm, giờ giấc, sở thích, thời tiết, kế hoạch) xong cùng ngày, cùng quy cách. Tổng: A1 khoảng 265 từ, HSK 1 khoảng 250 từ, chưa đối chiếu danh sách chính thức (xem OPEN_QUESTIONS 19).
- Unit 13–15 ZH (bổ sung HSK 1) soạn 05/12/2026 theo danh sách chính thức HSK 3.0 (bản 2026, cấp 1 = 294 từ; nguồn drkameleon/complete-hsk-vocabulary, MIT, dựa trên danh sách của Bộ Giáo dục TQ). Sau Unit 15, HSK 1 đủ 294/294 từ chính thức. Một số mục trong danh sách viết hoa hoặc thiếu biến điệu (Chē, yīxiē) và 读 bị ghi dòu: mình đã sửa tay. Cảnh báo còn lại là thanh nhẹ (duìbuqǐ, méiguānxi) — đúng cách đọc chuẩn.
- HSK 2 Unit 1 (đi lại, phương hướng) soạn 05/12/2026: 40 từ, 3 điểm ngữ pháp (bổ ngữ 来/去, 往, 离), 1 hội thoại + 1 bài đọc, `needsReview: true`. HSK 2 chuẩn 2026 có 197 từ; 35 từ đã dạy sớm trong HSK 1 Unit 1–12, còn 122 từ cho Unit 2–4.
- Phiên âm cách đọc tiếng TBN sinh tự động bằng luật (src/lib/esPron.ts), không lưu trong JSON.
- HSK 2 Unit 2 (con người, sức khỏe, sở thích) soạn 05/12/2026: 41 từ, 3 điểm ngữ pháp (V得 + tính từ, 从, giới thiệu tên), 1 hội thoại + 1 bài đọc. Còn 81 từ HSK 2 cho Unit 3–4.
- HSK 2 Unit 3 (trường lớp, màu sắc, mua đồ) soạn 05/12/2026: 40 từ, 3 điểm ngữ pháp (bổ ngữ kết quả 完/懂/错, 次, 已经…了), 1 hội thoại + 1 bài đọc. Còn 41 từ HSK 2 cho Unit 4.
- HSK 2 Unit 4 (so sánh, ăn ngoài, ngày Tết) soạn 05/12/2026: 41 từ, 3 điểm ngữ pháp (比, 过, 虽然…但是 / 快要…了 / 别), 1 hội thoại + 1 bài đọc. HSK 2 đủ 197/197 từ chuẩn 2026 (gồm 35 từ đã dạy sớm trong HSK 1).
- HSK 3 Unit 1 (học tập) soạn 05/12/2026: 45 từ, 3 điểm ngữ pháp (遍/次, 听清楚, 对…感兴趣), 1 bài đọc.
- HSK 3 Unit 2 (sức khỏe, cơ thể, cảm xúc) soạn 05/12/2026: 41 từ, 3 điểm ngữ pháp (有点儿/一点儿, 别…了, 吃饱), 1 hội thoại.
- HSK 3 Unit 3 (nhà cửa, đồ dùng) soạn 05/12/2026: 40 từ, 3 điểm ngữ pháp (câu 把, V + 在 + nơi chốn, lượng từ 双/层), 1 hội thoại.
- HSK 3 Unit 4 (thời gian, trình tự) soạn 05/12/2026: 38 từ, 3 điểm ngữ pháp (以前/以后, 就/才, 又/再), 1 hội thoại.
- HSK 3 Unit 5 (đi lại, du lịch, phương hướng) soạn 05/12/2026: 40 từ, 3 điểm ngữ pháp (phương hướng, 坐/骑/开, 从…出发/经过), 1 bài đọc.
- HSK 3 Unit 6 (công việc, liên lạc) soạn 05/12/2026: 42 từ, 3 điểm ngữ pháp (给, bổ ngữ khả năng 得/不, …的时候), 1 hội thoại.
- HSK 3 Unit 7 (đồ ăn, quần áo, tiếp khách) soạn 05/12/2026: 38 từ, 3 điểm ngữ pháp (lặp động từ, tiền tệ, 欢迎/请客/做客), 1 hội thoại.
- HSK 3 Unit 8 (thể thao, giải trí, thiên nhiên) soạn 05/12/2026: 40 từ, 3 điểm ngữ pháp (越来越, 极了/更, 打/踢), 1 bài đọc.
- HSK 3 Unit 9 (ý kiến, lựa chọn, điều kiện) soạn 05/12/2026: 42 từ, 3 điểm ngữ pháp (如果…就, 只要…就/只有…才, 不但…而且/除了), 1 hội thoại.
- HSK 3 Unit 10 (gia đình, quan hệ) soạn 05/12/2026: 41 từ, 3 điểm ngữ pháp (是…的, 跟 + người + 见面/结婚, 对 + người), 1 bài đọc.
- HSK 3 Unit 11 (thay đổi, sự việc) soạn 05/12/2026: 30 từ, 3 điểm ngữ pháp (câu 被, 变/变成, 听说/发现), 1 bài đọc.
- HSK 3 Unit 12 (cách nói thường dùng) soạn 05/12/2026: 25 từ, 3 điểm ngữ pháp (一边…一边, 挺…的/可…了, 向/为). HSK 3 đủ 487/487 từ chuẩn 2026.
- HSK 4 Unit 1 (gia đình, tình cảm): 43 từ, 3 ngữ pháp, 2 bài đọc; needsReview.
- HSK 4 Unit 2 (học tập, thi cử): 47 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 3 (công việc, nghề nghiệp): 48 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 4 (mua sắm, tiền): 46 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 5 (đi lại, du lịch): 51 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 6 (sức khỏe, cơ thể): 49 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 7 (ăn uống, tụ họp): 47 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 8 (nhà ở, đồ dùng): 45 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 9 (truyền thông, công nghệ): 47 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 10 (cảm xúc, tính cách): 49 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 11 (môi trường, xã hội): 54 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 12 (thể thao, giải trí): 54 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 13 (từ nối, trạng từ): 55 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 14 (số lượng, thời gian, phương vị): 53 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 15 (hành động hằng ngày): 57 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 16 (mục tiêu, kế hoạch): 48 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 17 (so sánh, diễn đạt): 46 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 18 (con người, quê hương, lễ tết): 51 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 19 (từ thường dùng 1): 49 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- HSK 4 Unit 20 (từ thường dùng 2): 49 từ, 3 ngữ pháp, 1 bài đọc; needsReview.
- Tiếng TBN A1 Unit 1–6: bổ sung khoảng 160 từ (danh sách tự chọn theo chủ đề, chưa phải danh sách chính thức PCIC); needsReview.
- Tiếng TBN A1 Unit 7–12: bổ sung từ, tổng A1 = 603 từ. Danh sách tự chọn theo chủ đề và tần suất thông dụng, chưa đối chiếu danh sách chính thức PCIC; needsReview.
- Tiếng TBN A2 Unit 1–3 (hiện tại hoàn thành, quá khứ đơn, du lịch): 152 từ, needsReview.
- Tiếng TBN A2 Unit 4–7 (ngày xưa, kể chuyện, so sánh, sức khỏe): needsReview.
- Tiếng TBN A2 Unit 8–12 (mệnh lệnh, đại từ tân ngữ, công việc, môi trường, dự định): A2 = 593 từ, A1+A2 = 1.196. Danh sách từ tự chọn, chưa đối chiếu PCIC/DELE; bảng chia động từ sinh tự động bằng scripts/gen/esconj.py; needsReview.
- Tiếng TBN B1 Unit 1–4 (thì quá khứ, pluscuamperfecto, futuro, condicional): 299 từ, needsReview.
- Tiếng TBN B1 Unit 5–8 (subjuntivo: mong ước, cảm xúc, lời khuyên, ý kiến): needsReview.
- Tiếng TBN B1 Unit 9–12 (cuando + subjuntivo, điều kiện loại 1, câu gián tiếp, đại từ quan hệ): needsReview.
- Tiếng TBN B1 Unit 13–16 (bị động, mệnh lệnh phủ định, cụm động từ, lập luận): needsReview.
- Tiếng TBN B1 Unit 17–19 (ẩm thực, thiên nhiên, đồ vật trong nhà): B1 = 1.248 từ, tích lũy A1–B1 = 2.444. Danh sách từ tự chọn, chưa đối chiếu PCIC/DELE; bảng chia (thêm futuro, condicional, subjuntivo) sinh tự động; needsReview.
- Tiếng TBN B2 Unit 1–4 (tính cách, tuyển dụng, giáo dục, sức khỏe): needsReview; bảng chia từ B2 thêm imperfecto/pluscuamperfecto de subjuntivo và condicional compuesto.
- Tiếng TBN B2 Unit 5–8 (môi trường, khoa học, chính trị, pháp luật; câu điều kiện loại 3, bị động): needsReview.
- Tiếng TBN B2 Unit 9–12 (báo chí, văn học–điện ảnh, nghệ thuật, kinh tế): needsReview.
- Tiếng TBN B2 Unit 13–16 (di cư, xã hội, công nghệ, giao thông): needsReview.
- Tiếng TBN B2 Unit 17–20 (nhà ở, thời trang, thể thao, nông thôn): needsReview.
- Tiếng TBN B2 Unit 21–23 (lịch sử, địa lý, cảm xúc): needsReview.
- Tiếng TBN B2 Unit 24–26 (tranh luận/bài luận, thành ngữ, thay đổi): needsReview.
- Tiếng TBN B2 Unit 27–28 (tả đồ vật, động tác): B2 = 28 Unit, 1.398 từ, tích lũy A1–B2 = 3.842 (mục tiêu SPEC khoảng 4.000, còn thiếu khoảng 160). Danh sách từ tự chọn, chưa đối chiếu PCIC/DELE; needsReview.
- Tiếng TBN C1 Unit 1–4 (hùng biện, lãnh đạo, triết học, khoa học đời sống): needsReview. SPEC không ghi số từ mục tiêu cho C1.
- Tiếng TBN C1 Unit 5–8 (kinh tế, tư pháp, tâm lý, đô thị): needsReview.
- Tiếng TBN C1 Unit 9–12 (sinh thái, phê bình văn học, xã hội số, quan hệ quốc tế): needsReview.
- Tiếng TBN C1 Unit 13–16 (tả người, động từ chính xác, thành ngữ–tục ngữ, văn bản học thuật): needsReview.
- Tiếng TBN C1 Unit 17–20 (giác quan, đạo đức công nghệ, biến thể tiếng TBN, diễn đạt tinh tế): C1 = 20 Unit, 739 từ, tích lũy A1–C1 = 4.581. Từ vựng C1 còn ít so với trình độ C1 thật; chưa đối chiếu PCIC/DELE, chưa có người bản ngữ kiểm; needsReview.
- HSK 5 Unit 1–34 (06/12/2026): đủ 1.530/1.530 từ cấp 5 chuẩn 2026 (1.566 mục, gồm một số từ ngoài danh sách), mỗi Unit 3 điểm ngữ pháp + 1 bài đọc, needsReview. Pinyin câu ví dụ sinh tự động (pinyin-pro + danh sách HSK), chưa rà từng câu; pinyin từ nhiều âm đọc đã rà. Cảnh báo pinyin còn lại phần lớn là thanh nhẹ.
- HSK 6 Unit 1–37 (06/12/2026): đủ 1684/1684 từ cấp 6 chuẩn 2026 (1686 mục trong HSK 6), mỗi Unit 3 điểm ngữ pháp + 1 bài đọc, needsReview. Câu ví dụ, bài đọc, bài tập tự viết. Pinyin câu sinh tự động, chưa rà từng câu; pinyin từ nhiều âm đọc đã rà. Cùng đợt sửa pinyin âm "nhi" ở HSK 5 (哪儿 → nǎr) và trợ từ 地 → de. Chưa có người biết tiếng Trung kiểm; HSK 7–9 chưa soạn.
- Tiếng TBN C2 Unit 1–16 (06/12/2026): 509 từ, tích lũy A1–C2 = 5.090; mỗi Unit 3 điểm ngữ pháp + 1 bài đọc, needsReview. Danh sách từ tự chọn, chưa đối chiếu PCIC/DELE, chưa có người bản ngữ kiểm. Vốn từ C2 ít so với trình độ C2 thật. Cùng đợt sửa chia động từ sau ñ/ll (ciñó, destiñó, escabulló) ở nội dung cũ.

## 2026-12-08: Ngữ pháp
- ES A1: 38/38 bài có mục chi tiết, lỗi hay gặp, mẹo (needsReview vẫn true, chờ người bản ngữ xem).
- Sửa giống: agua, hambre (A1), acta, asma (B2) là giống cái dùng "el".
- A1 thêm otherForm cho 35 danh từ chỉ người.
- Cần xem: tháng trong A1 Unit 9 đang ghi kèm "el" (el enero); tiếng TBN thường nói "en enero" không mạo từ.
- Còn lại chưa viết chi tiết: ES A2–C2 (285 bài), ZH HSK1–6 (369 bài).

## Bản tiếng Anh cho công thức ngữ pháp (13/12/2026)
- Thêm `patternEn` cho mọi công thức còn chữ tiếng Việt: A1 28, A2 19, B1 27, B2 24, C1 7, C2 2, HSK1 28, HSK2 7, HSK3 31, HSK4 45, HSK5 63, HSK6 57 (tổng 338). A1 thêm `headEn` cho 27 bảng. Các cấp còn lại không cần `headEn` vì tiêu đề bảng đã có dạng "vi / en".
- Chỉ thêm trường mới: không đổi tiếng Việt, ví dụ, bài tập; không dùng `reference/`. Phần tiếng Trung, tiếng Tây Ban Nha trong công thức giữ nguyên, chỉ dịch phần chú thích tiếng Việt.
- Không có chỗ nào phải đánh `needsReview` thêm. Chỗ mình tự chọn cách dịch: `es.a1.g.planes` "el próximo + tháng" dịch là "month" (chỗ điền tên tháng hoặc "mes"). Người bản ngữ tiếng Anh nên đọc lướt lại câu chữ (ví dụ "extreme example" cho 连…都, "side task" cho 顺便).
- Validate: 230 file, 0 lỗi, 211 cảnh báo (cảnh báo pinyin có từ trước, không liên quan).
- (13/12/2026, đợt 2) Ô bảng và "Lỗi hay gặp": chỉ A1 còn chữ tiếng Việt. Thêm `rowsEn` cho 27 bảng (ô tiếng Tây Ban Nha giữ nguyên), `headEn` thêm cho 5 bảng, `rightEn` cho 1 câu (`el agua (but: las aguas, el agua fría)`). Các cấp A2–C2, HSK1–6 không có ô hay câu lỗi nào chỉ có tiếng Việt. Test `src/content/patternEn.test.ts` quét cả công thức, tiêu đề, ô bảng, lỗi hay gặp ở mọi cấp.

## Soát nội dung trong đợt chống "AI làm" (13/12/2026)
- Không sửa file nào trong `content/` (từ vựng, câu ví dụ, ngữ pháp, bài đọc giữ nguyên).
- Chỉ đổi chuỗi giao diện trong `src/i18n.ts` và lời thoại Bao & Churro trong `src/lib/coupleScript.ts`:

| Loại | Thay đổi |
|---|---|
| Lời chào, nhắc học, mốc chuỗi, thi đạt (vi + en) | Bỏ "!" thừa, câu ngắn theo giọng hai bạn |
| Sổ lỗi sai trống (vi + en) | "Chưa có lỗi sai nào. Giỏi lắm!" → nói rõ câu sai sẽ vào đây |
| Màn kết quả (mới, vi + en) | resultLow/Mid/High + ghi chú, "Ôn từ sai" |
| Cảnh kết thúc Bao & Churro | Thêm cảnh an ủi khi dưới 50%; ăn mừng từ 80% (trước 90%) |
| Hồ sơ (mới) | "Huy hiệu kế tiếp", "Còn N ngày/từ", câu lịch trống |
| Luyện tập (mới) | "Cấp đang học" |

- Validate: 230 file, 0 lỗi, 211 cảnh báo (cảnh báo pinyin có từ trước, không đổi).
