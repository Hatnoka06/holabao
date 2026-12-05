# SPEC: Holabao, web học tiếng Tây Ban Nha + tiếng Trung qua cầu nối Anh/Việt

Tên app: **Holabao** = "Hola" (xin chào, tiếng Tây Ban Nha) + "bao" (包, bánh bao). Một app duy nhất chứa cả hai ngôn ngữ.

> File này là nguồn sự thật duy nhất (single source of truth). Claude Code đọc file này trước mỗi task.
> Thay đổi phạm vi chỉ được làm sau khi chủ dự án duyệt (xem mục 9).

=== 1. MỤC ĐÍCH ===
Website này làm gì: một web app (PWA) giúp người mới bắt đầu học song song tiếng Tây Ban Nha (A1 đến B2) và tiếng Trung giản thể (HSK 1 đến HSK 6, giáo trình HSK 3.0 bản 2026), dùng tiếng Anh và tiếng Việt làm cầu nối để nhớ nhanh hơn.

Thành công nghĩa là:
- Mình mở app học ít nhất 5 ngày/tuần, giữ chuỗi check-in 30 ngày liên tục.
- Tỷ lệ nhớ khi ôn (retention trong SRS) đạt từ 85% trở lên.
- Hoàn thành Spanish A1 và HSK 1 trong khoảng 3 đến 4 tháng, sau đó lên dần từng cấp.
- Học trên điện thoại và laptop, tiến độ đồng bộ giữa hai máy, dùng được cả khi mất mạng.

=== 2. NGƯỜI DÙNG ===
Ai: sinh viên (chính mình), người mới hoàn toàn, chưa biết gì về tiếng Tây Ban Nha và tiếng Trung. Biết tiếng Việt (mẹ đẻ) và tiếng Anh (tốt). Sau này có thể mời vài người bạn dùng chung (mỗi người một tài khoản riêng).
Dùng ở đâu: cả hai, điện thoại là chính (học ngắn trên xe buýt), máy tính cho buổi học dài, luyện viết chữ Hán và làm bài kiểm tra.
Mức quen công nghệ: trung bình. Giao diện phải tự giải thích, không cần đọc hướng dẫn.

=== 3. CẤU TRÚC ===
Nhiều trang (SPA có router). Thanh điều hướng dưới cùng trên điện thoại, thanh bên trái trên máy tính.

Menu điều hướng: điện thoại 5 mục chính: Hôm nay / Lộ trình / Luyện tập / Từ điển / Hồ sơ (Luyện tập gồm Ôn tập, Kiểm tra nhanh, Luyện lại lỗi sai và các kỹ năng). Máy tính: thanh bên đủ từng tính năng (Từ vựng, Ngữ pháp, Đọc & dịch, Viết, Nghe, Luyện tập, Kiểm tra nhanh, Ôn tập, Lỗi sai, Từ điển, Lộ trình, Hồ sơ, Cài đặt), trang Hôm nay toàn màn hình. (Chủ dự án yêu cầu 05/12/2026.)

Các phần theo thứ tự:
- Phần 1 Onboarding: chọn ngôn ngữ giao diện (VI/EN), chọn mục tiêu mỗi ngày (10/20/30/45 phút, thêm 60/90 phút tăng tốc theo 10.9), chọn tỷ lệ học (ES/ZH xen kẽ theo ngày, hoặc cả hai mỗi ngày), bài kiểm tra xếp lớp tùy chọn, đăng nhập.
- Phần 2 Hôm nay (trang chủ): nút check-in, chuỗi ngày, vòng tiến độ mục tiêu ngày, "Bài học hôm nay" (gói trộn: thẻ đến hạn ôn + từ mới + lỗi sai gần đây), linh vật chào theo giờ.
- Phần 3 Lộ trình: hai bản đồ cấp độ dạng con đường (ES: Cách học + A1 → A2 → B1 → B2; ZH: Cách học → Pinyin nhập môn → Hán tự nhập môn → HSK1 → ... → HSK6). Mỗi cấp chia thành Unit, mỗi Unit có: Bài giảng ngữ pháp, Từ vựng, Chữ Hán của Unit (chỉ ZH), Đọc, Viết, Nghe, Bài kiểm tra Unit.
- Phần 4 Màn hình bài học: chuỗi bài tập đa dạng (xem mục 5), thanh tiến độ, phản hồi đúng/sai tức thì kèm giải thích và "Mẹo cầu nối".
- Phần 5 Ôn tập: SRS (thẻ đến hạn), Sổ lỗi sai, Ôn nhanh 5 phút, Thi thử cấp độ.
- Phần 6 Từ điển tam ngữ: tìm bằng tiếng Việt, Anh, Tây Ban Nha, chữ Hán, pinyin (có hoặc không dấu). Mỗi mục: nghĩa theo các ngôn ngữ đã bật trong Cài đặt, Hán Việt, ví dụ, nghe, thêm vào SRS, yêu thích.
- Phần 7 Đọc: bài đọc theo cấp, chạm vào từ để xem popup nghĩa/pinyin/Hán Việt, bật tắt pinyin và bản dịch.
- Phần 8 Hồ sơ & Thống kê: lịch heatmap check-in, số từ đã thuộc theo ngôn ngữ và cấp, retention, thời gian học, huy hiệu.
- Phần 9 Cài đặt: sáng/tối/theo hệ thống, ngôn ngữ giao diện, "Ngôn ngữ hiển thị" (xem mục 4.4), giọng đọc + tốc độ, màu thanh điệu, biến thể Tây Ban Nha (es-ES mặc định, es-MX tùy chọn), tải gói offline, xuất dữ liệu, đăng xuất.
- Phần 10 Báo lỗi: nút "Báo lỗi" nhỏ trên mọi thẻ từ, câu ví dụ, bài tập, bài ngữ pháp. Trang "Lỗi đã báo" liệt kê các lỗi mình gửi và trạng thái.

=== 4. NỘI DUNG ===
Văn bản: trích xuất, biên tập từ tài liệu học tập cá nhân hoặc tự viết nội dung mẫu (Claude Code tạo và chuẩn hóa toàn bộ nội dung theo quy tắc dưới đây).

4.1 Tài liệu tham khảo & Nguồn dữ liệu (Sử dụng cá nhân)
- **Mục đích sử dụng:** Ứng dụng phục vụ nhu cầu học tập cá nhân (không thương mại hóa, không phát hành công khai). Được phép sử dụng các giáo trình, sách điện tử (PDF, EPUB), tài liệu ôn thi và file bài tập có sẵn trên máy cá nhân (như *Aula Internacional*, *En Marcha*, *Prisma*, *Aprende*, giáo trình *HSK Standard Course*, v.v.) làm nguồn dữ liệu đầu vào.
- **Cách khai thác nội dung:**
  - Claude Code được phép đọc trực tiếp các file tài liệu trong thư mục tham khảo cục bộ để trích xuất từ vựng, cấu trúc ngữ pháp, trình tự Unit, ví dụ minh họa và dạng bài tập.
  - Có thể giữ nguyên hoặc biên tập/việt hóa các câu ví dụ, bài đọc, hội thoại từ giáo trình sao cho phù hợp với định dạng JSON của app và có thêm giải thích cầu nối Anh/Việt.
  - Với file PDF dung lượng lớn (nhiều trang), ưu tiên dùng script Python (`pypdf`/`pdfplumber`) trích xuất từng chương/Unit ra file `.txt` tạm trong `reference/extracted/` trước khi đọc để tránh tràn ngữ cảnh.
- **Quản lý file trong Repo (bắt buộc):**
  - Toàn bộ file sách/PDF gốc đặt trong thư mục `reference/` (ví dụ: `reference/es/aula-1.pdf`, `reference/zh/hsk1.pdf`).
  - **Bắt buộc thêm `reference/`, `*.pdf`, `*.epub` vào `.gitignore`** để không đẩy file dung lượng lớn lên GitHub (tránh lỗi giới hạn dung lượng của GitHub và giữ repo nhẹ để deploy Vercel nhanh).
  - Các dữ liệu mở (như danh sách từ HSK chuẩn, Make Me a Hanzi, Fluent Emoji) vẫn lưu nguồn tại `content/SOURCES.md` để tiện đối chiếu kỹ thuật.

4.2 Tiếng Tây Ban Nha (A1 đến B2)
- Mặc định tiếng Tây Ban Nha chuẩn Tây Ban Nha (es-ES, có vosotros), vì các giáo trình kể trên dùng chuẩn này. Ghi chú khác biệt Mỹ Latinh ở những từ phổ biến (coche/carro, ordenador/computadora, vosotros/ustedes).
- Mỗi cấp khoảng 12 Unit, theo chủ đề kiểu giáo trình giao tiếp. Gợi ý khung:
  - A1: chào hỏi và giới thiệu, quốc tịch và nghề, gia đình, mô tả người, nhà và thành phố, thói quen hằng ngày, đồ ăn và gọi món, mua sắm, thời gian và giờ, sở thích (gustar), thời tiết, kế hoạch (ir a + inf).
  - A2: pretérito perfecto, pretérito indefinido, imperfecto, so sánh, du lịch, sức khỏe, mệnh lệnh khẳng định, kể chuyện quá khứ, đại từ tân ngữ.
  - B1: phân biệt các thì quá khứ, futuro, condicional, presente de subjuntivo (mong muốn, cảm xúc, khuyên), câu điều kiện loại 1, câu gián tiếp, nêu ý kiến.
  - B2: subjuntivo nâng cao, imperfecto de subjuntivo, câu điều kiện loại 2 và 3, câu bị động, từ nối lập luận, viết bài luận ngắn.
- Mục tiêu từ vựng ước lượng (tích lũy): A1 khoảng 600, A2 khoảng 1.200, B1 khoảng 2.500, B2 khoảng 4.000. Chọn từ theo tần suất và theo chủ đề Unit.
- Danh từ luôn kèm mạo từ (el/la), động từ có bảng chia đủ các thì đã học tới cấp đó.

4.3 Tiếng Trung (HSK 3.0, bản 2026)
- Theo giáo trình HSK mới công bố tháng 11/2025, kỳ thi HSK 1 đến 6 bản mới bắt đầu toàn cầu từ 13/12/2026.
- Số từ tích lũy theo bản 2026: HSK1 = 300, HSK2 = 500, HSK3 = 1.000, HSK6 khoảng 5.400. Số liệu HSK4, HSK5 lấy theo danh sách chính thức hoặc tài liệu trong `reference/`. Nếu không tìm được danh sách 2026, dùng tạm danh sách HSK 3.0 bản 2021 và ghi rõ trong `CONTENT_STATUS.md`, rồi hỏi chủ dự án.
- Chỉ dùng chữ giản thể. Pinyin có dấu thanh (không dùng số), áp dụng biến điệu (3-3, 不, 一) ở dạng phát âm và ghi chú.
- Lượng từ (个, 本, 只...) học theo cụm, so sánh với loại từ tiếng Việt (cái, con, quyển).

Thứ tự học tiếng Trung (có khóa mở theo điều kiện):
1. **Pinyin nhập môn**: thanh mẫu, vận mẫu, 4 thanh + thanh nhẹ, biến điệu, bài nghe phân biệt thanh, bài gõ pinyin. Kết thúc bằng bài kiểm tra pinyin (nghe chọn thanh, nghe gõ pinyin, đọc pinyin chọn âm). Đạt từ 80% mới mở Hán tự nhập môn. Từ vựng trong giai đoạn này chỉ hiện pinyin + nghĩa, chữ Hán mờ phía sau.
2. **Hán tự nhập môn** (sau khi chắc pinyin), khoảng 8 đến 10 bài:
   - Các nét cơ bản (横, 竖, 撇, 点, 捺, 提, 折, 钩) và 7 quy tắc thứ tự nét, luyện viết bằng Hanzi Writer.
   - Bốn cách tạo chữ chính: tượng hình (日, 山, 木), chỉ sự (上, 下), hội ý (休 = người + cây), hình thanh (妈 = 女 chỉ nghĩa + 马 chỉ âm). Nhấn mạnh hình thanh chiếm phần lớn chữ Hán.
   - Bộ thủ: học trước khoảng 50 bộ thường gặp nhất (氵, 亻, 口, 扌, 女, 木, 艹, 讠, 心/忄, 日...), mỗi bộ có nghĩa, Hán Việt (ví dụ 氵 = bộ thủy), 3 chữ ví dụ. Danh sách 214 bộ có trong Từ điển để tra.
   - Tách chữ thành thành phần (dữ liệu decomposition từ Make Me a Hanzi).
   - Bài kiểm tra Hán tự nhập môn, đạt từ 80% mới mở HSK1.
3. **HSK1 đến HSK6**: mỗi Unit có mục "Chữ Hán của Unit" lấy theo danh sách chữ Hán từng cấp trong giáo trình HSK 3.0. Thẻ chữ Hán gồm: chữ, pinyin, Hán Việt, nghĩa, bộ thủ, các thành phần, thứ tự nét (động), câu chuyện ghi nhớ, các từ đã học có chứa chữ này, chữ dễ nhầm (ví dụ 己/已/巳, 人/入, 土/士).
- Người dùng có thể bỏ qua bước khóa bằng bài kiểm tra vượt cấp (đạt từ 85%).

4.3b Bài giảng ngữ pháp (cả ES và ZH)
- Mỗi điểm ngữ pháp là một bài giảng ngắn (đọc trong 3 đến 5 phút), cấu trúc cố định: (1) Dùng để làm gì, (2) Công thức, (3) 4 đến 6 ví dụ có nghe, (4) So sánh với tiếng Việt/Anh, (5) Lỗi người Việt hay mắc, (6) Mẹo nhớ, (7) 5 câu luyện ngay.
- Công thức hiển thị dạng khối màu (ví dụ: Chủ ngữ + 在 + địa điểm + động từ), không chỉ là chữ.
- Có trang "Sổ ngữ pháp" liệt kê mọi điểm đã học, tìm kiếm được, ôn lại bằng SRS.

4.3c Module "Cách học" (bài đầu tiên của mỗi lộ trình, mở lại được bất cứ lúc nào)
Bài giảng ngắn có minh họa về cách nhớ từ và chữ, kèm bài tập áp dụng ngay:
- Ôn tập ngắt quãng và nhớ chủ động: vì sao ôn đúng hạn hiệu quả hơn ôn dồn, cách dùng 4 nút đánh giá cho trung thực.
- Câu chuyện ghi nhớ chữ Hán: ghép nghĩa các thành phần thành một câu chuyện ngắn (休 = người dựa vào cây = nghỉ ngơi). Thẻ chữ có sẵn câu chuyện gợi ý, người dùng tự sửa được câu chuyện của mình.
- Dùng Hán Việt để đoán nghĩa từ ghép, và cảnh báo khi Hán Việt dẫn sai.
- Học theo họ từ: một chữ gốc → nhiều từ (学: 学生, 学校, 大学, 学习).
- Phương pháp từ khóa cho tiếng Tây Ban Nha: nối âm của từ với một hình ảnh tiếng Việt/Anh.
- Học theo cụm, không học từ đơn lẻ (ES: tener hambre; ZH: 打电话).
- Nhận diện cognate và quy tắc đổi đuôi ES ↔ EN.
- Học xen kẽ (interleaving), nói to khi học, tự kiểm tra trước khi xem đáp án.
- Mỗi thẻ từ và thẻ chữ có trường `mnemonic` (mẹo nhớ), hiện sau khi trả lời hoặc khi bấm "Gợi ý".

4.4 Cầu nối ngôn ngữ và cài đặt hiển thị
Không hiện cùng lúc 4 thứ tiếng. Mặc định mỗi thẻ chỉ hiện: ngôn ngữ đang học + nghĩa tiếng Việt (+ pinyin với tiếng Trung).

Cài đặt "Ngôn ngữ hiển thị" (bật/tắt từng mục, lưu theo tài khoản, đổi nhanh được bằng nút trên thẻ học):
- Nghĩa: Tiếng Việt (mặc định bật), Tiếng Anh (mặc định tắt). Phải bật ít nhất một.
- Tiếng Trung: Pinyin (mặc định bật; khi đã qua HSK1 có thể chuyển sang "chỉ hiện khi chạm"), Hán Việt (mặc định bật), màu thanh điệu.
- Ngôn ngữ còn lại làm cầu nối: hiện từ tương ứng của tiếng kia (đang học ZH thì hiện ES và ngược lại), mặc định tắt.
- Mẹo cầu nối: bật/tắt.
- Có thể đặt khác nhau cho lúc Học bài mới và lúc Ôn tập (ví dụ ôn tập thì ẩn hết, chỉ hiện sau khi trả lời).

Mỗi khái niệm vẫn có `conceptId` chung để nối dữ liệu ES / ZH / EN / VI phía sau. Các loại "Mẹo cầu nối":
- ZH ↔ VI qua Hán Việt: 学生 = học sinh, 大学 = đại học, 电话 = điện thoại. Đánh dấu từ có Hán Việt gần nghĩa hiện đại (cầu mạnh) và từ Hán Việt khác nghĩa (cảnh báo).
- ES ↔ EN qua từ cùng gốc (cognate) và quy tắc đổi đuôi: -ción = -tion, -dad = -ty, -mente = -ly, -oso = -ous. Có danh sách "bạn giả" (false friends): embarazada ≠ embarrassed, éxito ≠ exit, librería ≠ library.
- Ngữ pháp ZH ↔ VI: không chia động từ, thứ tự từ, trợ từ (了 vs "đã/rồi"), lượng từ vs loại từ.
- Ngữ pháp ES ↔ EN: thì, mạo từ, giống ngữ pháp (EN không có, cảnh báo), ser/estar vs "to be".
- Chế độ "So sánh cấu trúc" (tùy chọn, mặc định tắt, mở bằng nút trong bài ngữ pháp): 3 đến 5 câu ví dụ đặt cạnh nhau theo các ngôn ngữ người dùng đã bật.
- Giải thích ngữ pháp viết bằng tiếng Việt (mặc định) hoặc tiếng Anh (theo cài đặt).

4.5 Ảnh và minh họa
- Nguồn thiết kế duy nhất: brand kit `brand/` (bản phục vụ web: `public/brand/`). Đọc `brand/BRAND.md`.
- Logo, 24 icon tính năng, linh vật Bao và Churro (13 trạng thái mỗi bạn), 8 cảnh đôi: chỉ lấy từ brand kit. Khi nào hiện hình nào theo bảng trong `brand/BRAND.md`.
- Không tự vẽ thêm, không dùng Lucide/Heroicons hay icon nét mảnh, không ảnh AI, không ảnh stock. Thiếu hình thì ghi vào `OPEN_QUESTIONS.md`.
- Hình minh họa từ vựng: dùng bộ Microsoft Fluent Emoji (Flat, giấy phép MIT), ghi nguồn trong `content/SOURCES.md`. Chỉ gắn hình cho danh từ/động từ cụ thể, từ trừu tượng không cần hình.

Ngôn ngữ giao diện: song ngữ Việt (mặc định) / Anh, chuyển trong Cài đặt. Nội dung học hiển thị theo cài đặt "Ngôn ngữ hiển thị" ở mục 4.4.

=== 5. TÍNH NĂNG ===
[x] Form: đăng nhập/đăng ký (email nhận link đăng nhập, tùy chọn thêm Google); form báo lỗi (loại lỗi: sai nghĩa / sai pinyin / sai Hán Việt / sai ngữ pháp / âm thanh / khác; ô mô tả; tự gắn ID nội dung).
[x] Bộ lọc / tìm kiếm: từ điển tam ngữ tìm theo VI, EN, ES (bỏ qua dấu), chữ Hán, pinyin có/không dấu; lọc theo ngôn ngữ, cấp, Unit, loại từ, đã thuộc/chưa thuộc, yêu thích.
[ ] Máy tính / công cụ tính: không cần.
[x] Biểu đồ / bảng dữ liệu: thống kê cá nhân (nguồn dữ liệu: lịch sử làm bài và trạng thái SRS của người dùng): số từ đã thuộc theo cấp, retention 30 ngày, phút học theo tuần, heatmap check-in 12 tháng.
[x] Đếm ngược, lịch: lịch heatmap check-in; đếm ngược tới mục tiêu tự đặt (ví dụ ngày thi HSK).
[x] Dark mode: sáng / tối / theo hệ thống.
[x] Chuyển ngôn ngữ: giao diện VI/EN.
[x] Khác:

5.1 Hệ thống ôn tập (SRS)
- Dùng thuật toán FSRS (thư viện `ts-fsrs`). Mỗi thẻ có hướng riêng: nhận diện (ZH → nghĩa), nhớ lại (nghĩa → ZH), nghe (âm → nghĩa), viết (nghĩa → gõ/viết chữ). Với ES: ES → nghĩa, nghĩa → ES (gõ có dấu).
- Đánh giá 4 mức: Quên / Khó / Được / Dễ.
- Giới hạn từ mới mỗi ngày theo mục tiêu (mặc định 10 từ ES + 8 từ ZH khi học cả hai).

5.2 Các dạng bài tập (đa dạng để nhớ lâu, mỗi bài học trộn ít nhất 4 dạng)
1. Thẻ lật (flashcard) có hình và âm thanh.
2. Trắc nghiệm nghĩa (4 đáp án, đáp án nhiễu cùng chủ đề).
3. Nghe và chọn (nghe âm, chọn chữ/nghĩa).
4. Nhận diện thanh điệu (nghe, chọn thanh 1 đến 4 hoặc nhẹ).
5. Gõ pinyin có dấu (chấp nhận gõ số rồi tự đổi: ni3 → nǐ).
6. Viết chữ Hán theo nét (Hanzi Writer, chế độ có gợi ý và không gợi ý).
7. Ghép cặp (chữ ↔ nghĩa, ES ↔ EN, chữ Hán ↔ Hán Việt).
8. Sắp xếp câu (kéo thả ô chữ).
9. Điền vào chỗ trống (cloze), có ô dấu phụ á é í ó ú ñ ü ¿ ¡ trên bàn phím ảo.
10. Chia động từ ES (bảng chia, đúng ngôi, đúng thì).
11. Phân loại giống el/la (kéo vào hai rổ).
12. Chọn lượng từ ZH đúng.
13. Đoán nghĩa qua cầu nối (cho Hán Việt hoặc cognate, đoán nghĩa trước khi xem).
13b. Ghép bộ thủ/thành phần thành chữ, chọn bộ thủ của chữ, phân biệt chữ dễ nhầm.
13c. Đoán âm qua thành phần biểu âm (chữ hình thanh: 妈, 吗, 码 đều đọc gần "ma").
14. Dịch câu VI/EN → ES/ZH bằng ô chữ, và ngược lại.
15. Chính tả nghe (nghe câu, gõ lại).
16. Đọc hiểu (đoạn ngắn + 3 đến 5 câu hỏi).
17. Bắt lỗi (câu có một lỗi, chạm vào chỗ sai).
18. Vòng tốc độ 60 giây (ôn từ đã học).
19. Viết tự do ngắn theo đề, kèm bảng tự chấm (checklist) và bài mẫu để so sánh.
Mỗi câu sai được đưa vào Sổ lỗi sai và quay lại trong 1 đến 3 ngày.

5.3 Bài kiểm tra
- Kiểm tra xếp lớp (tùy chọn khi onboarding).
- Kiểm tra cuối Unit (10 đến 15 câu, đạt từ 80% mới mở khóa Unit sau, có thể làm lại).
- Thi thử cuối cấp: ZH mô phỏng cấu trúc phần thi HSK 3.0 (nghe, đọc, viết) bằng câu hỏi trích xuất từ tài liệu ôn thi hoặc tự biên soạn; ES mô phỏng dạng bài kiểu DELE theo cấp. Có giờ, có điểm, có phân tích kỹ năng yếu.
- Bài kiểm tra tùy chỉnh: chọn ngôn ngữ, Unit, dạng bài, số câu.

5.4 Check-in hằng ngày và động lực
- Nút check-in tự kích hoạt khi hoàn thành mục tiêu ngày (không check-in "rỗng").
- Chuỗi ngày (streak), 2 "ngày nghỉ phép" mỗi tháng để giữ chuỗi.
- XP, huy hiệu theo mốc (7, 30, 100 ngày; 100, 500, 1.000 từ; hoàn thành cấp).
- Linh vật phản ứng theo kết quả, có câu động viên ngắn (không sến, không lặp lại liên tục).
- Không có bảng xếp hạng với người khác.

5.5 Nghe và phát âm
- Dùng giọng đọc của trình duyệt (Web Speech API), nhưng phải ưu tiên giọng chuẩn bản xứ, nghe rõ:
  - Tự xếp hạng giọng có sẵn: ưu tiên giọng có chữ "Natural" hoặc "Online" (Microsoft Edge), rồi "Google español" / "Google 普通话（中国大陆）" (Chrome), rồi giọng "Enhanced/Premium" của Apple (Mónica, Tingting...). Tránh giọng chất lượng thấp mặc định nếu có lựa chọn tốt hơn.
  - Chỉ dùng giọng zh-CN cho tiếng Trung (không dùng zh-TW, zh-HK), es-ES cho tiếng Tây Ban Nha (hoặc es-MX theo cài đặt).
  - Trang "Kiểm tra giọng đọc" trong Cài đặt: nghe thử, chọn giọng, ghi nhớ lựa chọn theo từng thiết bị.
  - Hướng dẫn ngắn có hình: cách tải giọng cao cấp trên iPhone/Android/Windows, và khuyên dùng Edge trên máy tính vì có giọng Natural.
  - Tốc độ: 1.0 / 0.75 / 0.5. Nút nghe từng từ và nghe cả câu.
- Nếu thiết bị không có giọng zh-CN hoặc es-ES: hiện thông báo rõ ràng kèm hướng dẫn cài, không im lặng.

5.6 Đồng bộ và offline
- Đăng nhập để đồng bộ tiến độ giữa điện thoại và máy tính.
- Offline-first: mọi thao tác ghi vào IndexedDB trước, đẩy lên server khi có mạng. Xung đột: bản có `updated_at` mới hơn thắng, theo từng thẻ.
- Nút "Tải gói offline" theo cấp (nội dung + hình).

5.7 Cài về máy (PWA, "lưu về máy như bookmark")
- Web app manifest, icon đủ cỡ (kể cả apple-touch-icon), màn hình chờ, chạy toàn màn hình khi mở từ màn hình chính.
- Service worker cache vỏ ứng dụng và nội dung đã tải.
- Hướng dẫn "Thêm vào màn hình chính" riêng cho iPhone (Safari: Chia sẻ → Thêm vào MH chính) và Android/Chrome (nút cài đặt).

=== 6. PHONG CÁCH ===
Cảm giác mong muốn: trẻ trung, dễ thương, thân thiện, sạch sẽ, dễ nhìn lâu. Cute nhưng không trẻ con.

Màu, font, bo góc:
- `brand/tokens.json` là nguồn màu DUY NHẤT. Không viết mã màu ở nơi khác; CSS được sinh từ file này.
- Màu theo ngôn ngữ đang chọn: `chinese` (Bao), `spanish` (Churro). Màn chung dùng `primary`.
- Mục menu đang chọn: nền `tint.pink`, chữ đậm.
- Màu thanh điệu pinyin lấy theo `color.tone`, bật tắt được. Kiểm tra độ tương phản đạt WCAG AA ở cả chế độ sáng và tối.
- Font: Fredoka cho tiêu đề và số, Nunito cho chữ thường, ZCOOL KuaiLe chỉ trang trí chữ Hán lớn; chữ Hán để học dùng LXGW WenKai hoặc Noto Sans SC. Chữ Hán trên thẻ tối thiểu 48px trên điện thoại.

Website tham khảo:
- Duolingo: lộ trình dạng con đường, bài học ngắn, linh vật có cảm xúc.
- HelloChinese: cách dạy pinyin và thanh điệu cho người mới.
- Pleco: màu thanh điệu và popup tra từ.
- Anki: sự nghiêm túc của hệ thống ôn tập ngắt quãng.

Tránh:
- Gradient nặng, hiệu ứng kính mờ, hình 3D bóng bẩy, ảnh trông như AI tạo.
- Quá nhiều animation. Animation ngắn (dưới 300ms), tắt khi người dùng bật "giảm chuyển động" (prefers-reduced-motion).
- Emoji rải khắp giao diện (chỉ dùng emoji như hình minh họa từ vựng).
- Chữ quá nhỏ: thân chữ tối thiểu 16px, vùng chạm tối thiểu 44x44px.

Bố cục đáp ứng: thiết kế cho điện thoại trước (390px, không vỡ ở 360px), sau đó tablet và máy tính (tối đa nội dung khoảng 1100px). Phím tắt trên máy tính: 1 đến 4 chọn đáp án, Space lật thẻ/nghe, Enter kiểm tra.

=== 7. DỮ LIỆU ===
Có lưu dữ liệu người dùng nhập.

Nội dung học (tĩnh): file JSON trong repo, build cùng ứng dụng, không nằm trong database.
- Cấu trúc thư mục: `content/es/a1/unit-01.json`, `content/zh/hsk1/unit-01.json`, `content/concepts/*.json`, `content/grammar/...`, `content/reading/...`.
- Mỗi mục có ID ổn định (ví dụ `zh.hsk1.xuesheng`, `es.a1.estudiante`), liên kết qua `conceptId`.
- Trường bắt buộc của từ ZH: hanzi, pinyin (có dấu), hanViet, nghĩa VI, nghĩa EN, loại từ, cấp HSK, ít nhất 1 câu ví dụ (có pinyin + dịch VI/EN), ghi chú cầu nối nếu có.
- Trường bắt buộc của từ ES: từ, mạo từ (nếu danh từ), nghĩa VI, nghĩa EN, loại từ, cấp CEFR, ít nhất 1 câu ví dụ (dịch VI/EN), cognate/false friend nếu có, bảng chia (nếu động từ).
- Schema kiểm tra bằng Zod.

Dữ liệu người dùng (Supabase Postgres): bảng `profiles`, `settings`, `review_states` (trạng thái FSRS theo thẻ), `attempts` (lịch sử làm bài), `daily_log` (check-in, phút học, XP), `mistakes`, `favorites`, `content_reports` (báo lỗi).

Ai xem được: chỉ chính người dùng đó. Bật Row Level Security trên mọi bảng (`user_id = auth.uid()`). Riêng `content_reports`: người dùng xem được báo cáo của mình; chủ dự án đọc qua Supabase dashboard để sửa nội dung. Có nút xuất toàn bộ dữ liệu cá nhân ra JSON.

=== 8. RÀNG BUỘC ===
Deadline: không có deadline cứng. Làm theo các giai đoạn ở mục 9, mỗi giai đoạn phải chạy được và deploy được.
Cần xuất ra: link xem trực tuyến (Vercel, gói miễn phí), repo GitHub (nên đặt chế độ Private vì có chứa nội dung trích xuất từ giáo trình cá nhân).
Tên miền / nơi host đã có chưa: chưa. Dùng tên miền miễn phí `*.vercel.app`.
Đối tượng sẽ xem link: chỉ mình (có thể mời vài người bạn sau, mỗi người một tài khoản).

Stack kỹ thuật (giữ đơn giản, chi phí 0 đồng):
- Vite + React + TypeScript, Tailwind CSS, React Router.
- `vite-plugin-pwa` (manifest + service worker).
- Supabase (Auth + Postgres), Dexie (IndexedDB) cho offline.
- `ts-fsrs` (SRS), `hanzi-writer` (thứ tự nét), `pinyin-pro` (kiểm tra pinyin khớp chữ Hán), Zod.
- Vitest cho unit test, Playwright cho vài luồng chính (check-in, làm bài, ôn SRS).
- Lưu ý: Supabase gói miễn phí tạm dừng project sau khoảng 1 tuần không hoạt động; app phải vẫn chạy offline và hiện thông báo dễ hiểu khi không đồng bộ được.
- Biến môi trường trong `.env.local`, không commit khóa bí mật. Chỉ dùng anon key ở frontend.

=== 9. CÁCH LÀM VIỆC (SPEC-DRIVEN GIỮA CLAUDE CHAT VÀ CLAUDE CODE) ===
Các file điều phối trong repo:
- `SPEC.md`: file này. Claude Code không tự sửa phạm vi; đề xuất thay đổi ghi vào `OPEN_QUESTIONS.md`.
- `CLAUDE.md`: quy tắc làm việc ngắn gọn cho Claude Code (tạo ở bước đầu, trỏ về SPEC.md).
- `TASKS.md`: checklist theo giai đoạn, đánh dấu [x] khi xong và đã kiểm tra.
- `OPEN_QUESTIONS.md`: câu hỏi cần chủ dự án quyết định. Chủ dự án mang sang Claude chat để bàn, rồi cập nhật SPEC.md.
- `DECISIONS.md`: ghi lại quyết định kỹ thuật kèm lý do (1 đến 3 dòng mỗi mục).
- `CONTENT_STATUS.md`: bảng tiến độ nội dung theo ngôn ngữ/cấp/Unit, số lỗi kiểm tra, nguồn dữ liệu.

Thứ tự xây dựng (toàn bộ nội dung A1 đến B2 và HSK1 đến HSK6 nằm trong phạm vi; chia giai đoạn để kiểm soát chất lượng):
- Giai đoạn 0: khởi tạo repo, CLAUDE.md, TASKS.md, deploy trang trống lên Vercel.
- Giai đoạn 1: vỏ ứng dụng (điều hướng, theme sáng/tối, VI/EN, PWA), schema nội dung, script kiểm tra nội dung.
- Giai đoạn 2: Supabase Auth + bảng + RLS, offline sync, SRS, check-in, thống kê cơ bản.
- Giai đoạn 3: toàn bộ dạng bài tập + bài kiểm tra, giọng đọc, báo lỗi.
- Giai đoạn 4: nội dung Cách học + Pinyin nhập môn + Hán tự nhập môn + HSK1 + Spanish A1 đầy đủ. Dừng lại để chủ dự án dùng thử và góp ý.
- Giai đoạn 5 trở đi: lần lượt A2 + HSK2, B1 + HSK3, B2 + HSK4, HSK5, HSK6. Mỗi cấp là một nhánh/PR riêng, qua kiểm tra mới merge.

Quy trình tạo nội dung (bắt buộc):
- **Đọc tài liệu nguồn (nếu có):** Trước khi tạo nội dung cho một cấp độ hoặc Unit, kiểm tra thư mục `reference/` xem chủ dự án đã đặt giáo trình tương ứng vào chưa. Nếu có, đọc (hoặc trích xuất text qua Python sang `reference/extracted/`) và bám sát lộ trình, từ vựng, điểm ngữ pháp, ví dụ của sách đó để chuyển đổi thành file JSON chuẩn của app. Nếu không có tài liệu tương ứng, tự biên soạn bám sát khung CEFR/HSK ở mục 4.2 và 4.3.
- Tạo theo lô nhỏ (1 Unit mỗi lô), chạy `npm run validate:content` sau mỗi lô.
- Script kiểm tra: đủ trường bắt buộc, không trùng ID, pinyin khớp chữ Hán (so với `pinyin-pro`, ghi cảnh báo khi lệch), dấu thanh hợp lệ, câu ví dụ ZH chỉ dùng từ thuộc cấp hiện tại hoặc thấp hơn (cho phép tối đa 1 từ mới có chú thích), từ ES có mạo từ đúng, mọi `conceptId` đều tồn tại.
- Hán Việt và nghĩa tiếng Việt do mô hình tạo có thể sai: đánh dấu `needsReview: true` cho mục chưa kiểm tra, hiển thị chấm nhỏ trong giao diện.
- Khi gặp lỗi không tự sửa được hoặc dữ liệu nguồn không chắc chắn: ghi vào `CONTENT_STATUS.md` mục "Cần chủ dự án xem" và báo rõ trong tin nhắn cuối phiên. Không đoán im lặng.

Định nghĩa "xong" cho mỗi task: chạy được trên Chrome điện thoại (360px) và máy tính, cả sáng và tối, không lỗi console, test liên quan pass, đã cập nhật TASKS.md.
=== 10. BỔ SUNG CHỦ DỰ ÁN ĐÃ DUYỆT (05/12/2026) ===
Mục này được ưu tiên nếu khác với các mục phía trên.

10.1 Bản quyền (thay cho phần "giữ nguyên" ở mục 4.1): link *.vercel.app ai có cũng mở được, nên sách trong `reference/` chỉ dùng để lấy thứ tự Unit, chủ đề, danh sách từ và điểm ngữ pháp. Câu ví dụ, hội thoại, bài đọc, bài tập phải tự viết mới, không chép nguyên văn.
10.2 Phạm vi cấp độ: tiếng Tây Ban Nha A1 đến C2 (mở rộng từ B2). Tiếng Trung Mandarin, giản thể, HSK 1 đến HSK 6 theo bản mới nhất.
10.3 Học liên kết: ZH, ES, EN và VI phải được nối với nhau (conceptId, Mẹo cầu nối) để học nhanh hơn. Đây là yêu cầu cốt lõi, và app phải có đầy đủ chức năng trong spec.
10.4 Check-in: tự động khi đạt mục tiêu ngày. Nút check-in chỉ hiện trạng thái và tiến độ.
10.5 Xếp giai đoạn: GĐ1 thêm linh vật, logo. GĐ2 thêm onboarding, huy hiệu, đếm ngược. GĐ3 thêm Từ điển, Đọc, Sổ ngữ pháp, khung bài xếp lớp. GĐ4 thêm gói offline, câu hỏi xếp lớp.
10.6 Đăng nhập: ngoài link email, thêm mã số gửi qua email để gõ trong app đã cài ra màn hình chính.
10.7 Từ mới mỗi ngày (ES/ZH khi học cả hai): 10 phút 4/3; 20 phút 7/5; 30 phút 10/8; 45 phút 15/12. Ngày chỉ học một tiếng thì dùng số của tiếng đó.

10.9 Chế độ tăng tốc (chủ dự án duyệt 05/12/2026): thêm mục tiêu 60 phút (20/16 từ mới) và 90 phút (25/20). Khi chọn, cài đặt nhắc chia 2 buổi và giữ phần Ôn tập.
10.10 Lộ trình tăng tốc tối đa (chủ dự án giao Claude chọn, 05/12/2026):
  - Mục tiêu: sau 4 tháng nói được cả hai thứ tiếng ở mức giao tiếp hằng ngày (A2, chạm B1; HSK 2–3 chuẩn mới). HSK 4 và DELE B2 khoảng tháng 10–12 nếu học 3–4 giờ/ngày; nhanh hơn nếu học nhiều giờ hơn.
  - HSK theo chuẩn mới (HSK 3.0), số từ cộng dồn: cấp 1 300, cấp 2 500, cấp 3 1.000, cấp 4 2.000. Tiếng Tây Ban Nha theo khung CEFR và Plan Curricular Instituto Cervantes: A1 khoảng 600, A2 1.200, B1 2.500, B2 4.000.
  - Thêm mục tiêu 120 phút (30/25 từ mới) và 180 phút (40/30).
  - Không lệch pha: học cả hai ngay từ đầu (phần nhập môn đã có). Mỗi cấp có thi thử theo dạng đề HSK / DELE trước khi lên cấp.
  - Nội dung các cấp sau làm theo danh sách từ chính thức; thứ tự: bổ sung HSK 1 đủ 300 và A1 đủ 600, rồi HSK 2 + A2, HSK 3 + B1, HSK 4 + B2. Luyện nói nhại theo làm sớm, trước khi sang cấp 2.
10.11 Phạm vi giáo trình (chủ dự án yêu cầu 05/12/2026): làm đủ HSK 1–6 chuẩn mới (5.400 từ cộng dồn) và A1–C2. Làm lần lượt từng cấp theo thứ tự ở 10.10, mỗi cấp chia Unit theo chủ đề, mỗi Unit một lô, kiểm tra sau mỗi lô. Danh sách từ lấy từ nguồn chính thức hoặc nguồn mở có giấy phép, để trong `reference/` (không commit).
10.8 Cách học nhanh hai thứ tiếng (duyệt 05/12/2026), làm theo thứ tự:
  (1) Kiểm tra cuối Unit 12 câu (từ vựng, nghe, ngữ pháp, xếp câu); đạt 80% mới mở Unit sau cùng thứ tiếng; thi thử cuối cấp sau.
  (2) Tiếng Trung bắt đầu bằng Pinyin + thanh điệu + Hán tự nhập môn; tiếng Tây Ban Nha vào Unit 1 ngay.
  (3) Unit hai thứ tiếng ghép cặp cùng chủ đề; mỗi Unit có hội thoại và bài đọc ngắn; đủ 12 Unit A1 và 12 Unit HSK 1 trước khi lên cấp.
  (4) Luyện nói kiểu nhại theo: nghe mẫu, ghi âm, nghe lại so sánh.
  (5) Lộ trình hiện ngày dự kiến đạt từng cấp theo số phút mỗi ngày.
  Mục tiêu tham khảo khi học 60 phút/ngày cho cả hai: A2 + HSK 2 sau 4 đến 6 tháng; B1 + HSK 3–4 sau 12 đến 18 tháng.
