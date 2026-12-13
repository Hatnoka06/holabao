# TASKS (mỗi dòng làm xong trong một phiên; [x] = xong và đã kiểm tra)

## Giai đoạn 0: khởi tạo
- [x] Tài liệu quản lý (CLAUDE, TASKS, OPEN_QUESTIONS, DECISIONS, CONTENT_STATUS, SOURCES)
- [x] Vite + React + TS + Tailwind, .gitignore
- [x] Trang chủ tạm, chế độ sáng/tối/hệ thống
- [x] Tạo repo GitHub private, đẩy code (Hatnoka06/holabao)
- [x] Kết nối Vercel, deploy (https://holabao.vercel.app)

## Giai đoạn 1: vỏ ứng dụng và schema
- [x] React Router, 5 mục (Hôm nay/Lộ trình/Ôn tập/Từ điển/Hồ sơ), thanh dưới + thanh trái
- [x] Bảng màu, font Nunito / Noto Sans SC / LXGW WenKai
- [x] Màu thanh điệu đạt WCAG AA (bộ sáng/tối riêng, có test)
- [x] i18n giao diện VI/EN, trang Cài đặt cơ bản
- [x] Linh vật Bao và Churro, logo (đã thay bằng brand kit)
- [x] PWA: manifest, icon, service worker, hướng dẫn thêm vào màn hình chính
- [x] Có bản mới thì hiện "Có bản mới, tải lại", dọn cache bản cũ
- [ ] Màn hình chờ riêng cho iPhone (apple-touch-startup-image)
- [x] Schema Zod: từ ZH, từ ES, concept
- [x] Schema Zod: ngữ pháp, bài đọc, Unit, bài tập
- [x] `validate:content`: trường bắt buộc, ID trùng, conceptId, mạo từ ES
- [x] `validate:content`: pinyin-pro, dấu thanh, từ vượt cấp trong câu ví dụ

## Làm lại giao diện theo brand kit (05/12/2026)
- [x] tokens.json -> src/tokens.css, test chống lệch và chống mã màu viết tay
- [x] Icon, linh vật, cảnh đôi, logo, icon PWA từ brand kit; đổi màu và linh vật theo ngôn ngữ
- [x] Trang Hôm nay mới (một danh sách kế hoạch, một nút "Học tiếp", ô "Hôm nay"), menu 5 mục
- [ ] Chủ dự án duyệt giao diện rồi mới đẩy lên web
- [x] Màn Luyện viết chữ Hán (touch-action none; đã thử chuột và cảm ứng giả lập, CHƯA thử iPad thật)

## Tính năng Unit 1 (05/12/2026, đêm)
- [x] Viết: xem nét, tô theo mẫu, tự viết; tiếng TBN chép chính tả
- [x] Ngữ pháp: 5 điểm ZH, 4 điểm ES, điền chỗ trống và xếp câu
- [x] Đọc: chạm từ xem nghĩa, bật tắt pinyin/bản dịch, câu hỏi, dịch Việt sang tiếng học
- [x] Nghe và chọn nghĩa
- [x] Từ điển: lọc thứ tiếng, loại từ, trạng thái; yêu thích
- [x] Lộ trình: 5 kỹ năng bấm được, tiến độ từ, dấu đã làm
- [x] Hôm nay: kế hoạch có đủ kỹ năng; XP; Hồ sơ có huy hiệu
- [x] Chuyển động ngắn, tắt khi máy bật giảm chuyển động

## Chau chuốt giao diện và tốc độ (05/12/2026, sáng)
- [x] Máy tính: thanh bên sát mép trái, phần nội dung căn giữa
- [x] Kế hoạch hôm nay: đếm số mục xong, mục kế tiếp có nút "Bắt đầu", mục xong có dấu tích; bỏ nhãn "Chưa làm"
- [x] Lộ trình: thẻ Unit có số thứ tự và thanh tiến độ; cấp độ chưa có bài gom lại một dòng "Sắp có"
- [x] Từ điển: danh sách gọn một khối, có dấu yêu thích; Hồ sơ: XP nổi bật, chỉ số gọn 2x2, huy hiệu chưa đạt viền đứt
- [x] Bài đọc: bỏ khoảng hở quanh từ ngắn; nút bật/tắt pinyin và bản dịch gọn lại
- [x] Bôi đen chữ, viền khi dùng bàn phím, con trỏ nhập, thanh cuộn theo màu thương hiệu
- [x] Các màn ngoài Hôm nay tải khi mở (file chính giảm từ 612 kB xuống 536 kB)
- [x] Trang Luyện tập: Ôn tập, Kiểm tra nhanh (10 câu trộn nhìn/nhớ/nghe), Luyện lại lỗi sai (đúng thì gỡ khỏi sổ), kỹ năng từng Unit
- [x] Máy tính toàn màn hình: thanh bên đủ tính năng, thẻ chuỗi ngày/XP; Hôm nay có đầu trang, 8 thẻ màu "Hôm nay học gì?", kế hoạch và lộ trình cạnh nhau

## Cách học nhanh hai thứ tiếng (SPEC 10.8, 05/12/2026)
- [x] Kiểm tra cuối Unit 12 câu, đạt 80% mở Unit sau; Unit khóa có màn hướng dẫn
- [x] Nhập môn: Cách học (cả hai), Pinyin + Hán tự (tiếng Trung), Phát âm (tiếng Tây Ban Nha); có luyện nghe, bỏ qua được
- [x] Người mới hoàn toàn: Hôm nay dẫn qua phần nhập môn trước Unit 1
- [x] Chế độ tăng tốc: mục tiêu 60 phút (20/16 từ mới) và 90 phút (25/20), có lời nhắc chia buổi (SPEC 10.9)
- [x] Đủ 12 Unit A1 và 12 Unit HSK 1, mỗi Unit có hội thoại và bài đọc (xong 12/12 mỗi thứ tiếng; trang Đọc chọn được nhiều bài, hiện tên người nói)
- [x] Luyện nói kiểu nhại theo (ghi âm, nghe lại), 06/12/2026: mục Nói trong mỗi Unit, nghe mẫu/nghe chậm, ghi âm, nghe lại, máy chấm chỗ chưa rõ nếu trình duyệt hỗ trợ. Cần thử micro trên điện thoại thật
- [x] Ngày dự kiến đạt từng cấp trên lộ trình (theo tốc độ đạt kiểm tra Unit 4 tuần gần nhất)

## Giai đoạn 2: tài khoản, đồng bộ, SRS
- [x] Tạo Supabase project (chủ dự án), `.env.local`
- [ ] Biến môi trường Vercel + Site URL + mẫu email có mã `{{ .Token }}` (chủ dự án)
- [x] SQL các bảng + Row Level Security; kiểm tra: người chưa đăng nhập bị chặn ghi
- [x] Đăng nhập email (link hoặc mã) trong Cài đặt
- [ ] Thử thật trên 2 máy sau khi cấu hình xong
- [ ] Đồng bộ cài đặt (bảng settings), form báo lỗi nội dung (content_reports)
- [ ] Đăng nhập email (link + mã số), tùy chọn Google; kiểm tra giới hạn gửi email
- [x] Dexie: lưu cục bộ trước (chỉ lưu trên máy, chưa đồng bộ)
- [x] Đồng bộ hai chiều (updated_at mới hơn thắng), thông báo khi không đồng bộ được
- [ ] Lõi SRS ts-fsrs, 4 mức, các hướng thẻ, giới hạn từ mới (SPEC 10.7) (2/4 hướng thẻ: nhận diện, nhớ lại)
- [ ] Onboarding (ngôn ngữ, mục tiêu, tỷ lệ học, đăng nhập)
- [ ] Hôm nay: check-in tự động, chuỗi ngày, ngày nghỉ phép, vòng tiến độ, gói bài hôm nay (chưa có gói bài hôm nay trộn)
- [ ] Thống kê: heatmap, retention, từ đã thuộc, phút học (chưa tách theo cấp, phút chưa theo tuần dạng biểu đồ)
- [ ] Huy hiệu, XP, đếm ngược mục tiêu
- [ ] Xuất dữ liệu JSON, đăng xuất (mới có xuất; đăng xuất chờ đăng nhập)
- [ ] Playwright: luồng check-in và ôn SRS

## Giai đoạn 3: bài tập, kiểm tra, giọng đọc, tra cứu
- [x] Khung màn hình bài học (tiến độ, phản hồi, Mẹo cầu nối, phím tắt) (tiến độ, phản hồi, mẹo cầu nối, phím tắt)
- [ ] Cài đặt "Ngôn ngữ hiển thị" (học mới / ôn tập) (chưa tách học mới / ôn tập)
- [ ] Giọng đọc: xếp hạng giọng, tốc độ, trang kiểm tra giọng, hướng dẫn cài (chưa có hướng dẫn bằng hình)
- [ ] Dạng 1, 2, 3, 7 (thẻ lật, trắc nghiệm, nghe chọn, ghép cặp) (thẻ lật chưa có hình minh họa)
- [ ] Dạng 4, 5 (thanh điệu, gõ pinyin) (đã có gõ pinyin; chưa có nhận diện thanh điệu)
- [x] Dạng 6 (viết chữ Hán, Hanzi Writer)
- [ ] Dạng 8, 9, 14, 15 (sắp xếp câu, điền trống, dịch, chính tả) (đã có; chính tả mới cho ES, dịch mới một chiều VI sang ES/ZH)
- [ ] Dạng 10, 11, 12 (chia động từ, el/la, lượng từ)
- [ ] Dạng 13, 13b, 13c (cầu nối, bộ thủ, thành phần âm)
- [ ] Dạng 16, 17, 19 (đọc hiểu, bắt lỗi, viết tự do)
- [ ] Dạng 18 (vòng 60 giây), Ôn nhanh 5 phút, Sổ lỗi sai (mới có Sổ lỗi sai)
- [ ] Kiểm tra Unit, kiểm tra vượt cấp, mở khóa
- [ ] Kiểm tra tùy chỉnh, khung thi thử HSK/DELE
- [ ] Khung bài xếp lớp
- [ ] Từ điển tam ngữ: tìm kiếm, bộ lọc, 214 bộ thủ, yêu thích, thêm SRS (mới có tìm kiếm, xem chi tiết)
- [ ] Đọc: popup từ, bật tắt pinyin/bản dịch
- [ ] Bài giảng ngữ pháp (khối công thức), So sánh cấu trúc, Sổ ngữ pháp
- [x] Báo lỗi và trang "Lỗi đã báo" (lưu trong máy, sao chép để gửi; chưa gửi lên Supabase)
- [ ] Lộ trình dạng con đường
- [ ] Playwright: luồng làm bài

## Giai đoạn 4: nội dung đầu tiên (chốt số Unit trước khi làm)
- [x] Kiểm tra nguồn HSK bản mới nhất (HSK 3.0, bản 2026)
- [ ] Script trích xuất PDF sang reference/extracted/
- [x] Cách học (ES + ZH): `/intro/how` (xác minh 13/12/2026)
- [x] Pinyin nhập môn + bài kiểm tra (đạt 80%): `/intro/pinyin`, `pass={0.8}`
- [ ] Hán tự: nét, quy tắc, 4 cách tạo chữ
- [ ] Hán tự: ~50 bộ thủ, thành phần, bài kiểm tra
- [x] HSK1 Unit 1 nháp 23 từ đã có để chạy thử (nay đã thay bằng Unit 1–15 đầy đủ)
- [x] HSK1 Unit: 15 Unit, 374 từ, 48 bài ngữ pháp, 29 bài đọc
- [x] Spanish A1 Unit 1: có từ, ngữ pháp, bài đọc, bài kiểm tra
- [x] A1 Unit 2
- [x] A1 Unit 3
- [x] A1 Unit 4
- [x] A1 Unit 5
- [x] A1 Unit 6
- [x] A1 Unit 7
- [x] A1 Unit 8
- [x] A1 Unit 9
- [x] A1 Unit 10
- [x] A1 Unit 11
- [x] A1 Unit 12
- [x] Liên kết concept ES–ZH–EN–VI cho A1/HSK1: mọi từ có `conceptId`, validate kiểm tra tồn tại
- [x] Thi thử cuối cấp mọi cấp HSK 1–6 và A1–C2 (06/12/2026): 30 câu, 30 phút, Nghe/Đọc/Viết, đạt 60%, chỉ ra phần yếu, lưu điểm và đồng bộ. Chưa có phần nói và viết đoạn văn như DELE thật
- [ ] Câu hỏi xếp lớp
- [ ] Gói offline theo cấp
- [ ] Chủ dự án dùng thử, góp ý (DỪNG)

## Giai đoạn 5 trở đi (mỗi cấp một nhánh/PR; chia Unit khi bắt đầu cấp)
- [x] A2 + HSK2 (12 + 4 Unit; needsReview)
- [x] B1 + HSK3 (19 + 12 Unit; needsReview)
- [x] B2 + HSK4 (28 + 20 Unit; needsReview)
- [x] HSK5 (34 Unit, 06/12/2026; needsReview)
- [x] HSK6 (37 Unit, 06/12/2026; needsReview)
- [x] Spanish C1 (20 Unit, 06/12/2026; needsReview)
- [x] Spanish C2 (16 Unit, 06/12/2026; needsReview)

- [x] Tối ưu iPad: dưới 1024px dùng thanh dưới đáy, khung viết vừa màn hình khi xoay (05/12/2026)
- [x] Lộ trình tăng tốc tối đa (SPEC 10.10); mục tiêu 120 và 180 phút
- [ ] Giáo trình đủ HSK 1–6 chuẩn mới và A1–C2 (SPEC 10.11): HSK 1 đủ 294/294 từ chuẩn 2026 (Unit 1–15); phiên âm đọc TBN xong; HSK 2 đủ 197/197 (4 Unit); HSK 3 đủ 487/487 (12 Unit); đồng bộ Supabase chạy; HSK 4 đủ 972/972 (20 Unit); tiếng TBN A1 đủ khoảng 600 từ (603, danh sách tự chọn theo chủ đề); A2 đủ 12 Unit (593 từ, cộng A1 là 1.196); B1 đủ 19 Unit (1.248 từ, tích lũy 2.444); B2 đủ 28 Unit (1.398 từ, tích lũy 3.842); C1 đủ 20 Unit (739 từ, tích lũy 4.581); HSK 5 đủ 1.530/1.530 từ chuẩn 2026 (34 Unit); HSK 6 đủ 1.684/1.684 từ chuẩn 2026 (37 Unit); C2 đủ 16 Unit (509 từ, tích lũy 5.090). Chưa tick vì nội dung chưa có người biết tiếng kiểm
- [x] Luyện nói nhại theo (xem dòng trên)

- [x] iPad: sửa nút "Luyện tập" đè nội dung, thanh bên cụt; nhớ chỗ đang học; sai thì hiện đáp án; thu gọn Unit; thanh chuyển mục trong bài; Từ điển xem thêm (06/12/2026). Lỗi thanh bên chưa kiểm lại trên iPad thật.
- [x] Làm lại thì ra câu hỏi và đáp án mới; nút "Làm mới" ở mọi bài luyện và bài học từ (06/12/2026)

## Kiểm tra nút và trang (06/12/2026)
- [x] Mở tự động 229 Unit x 7 trang (đã mở khóa tạm): không lỗi console, không trang trống
- [x] Bấm tự động mọi nút trên 29 trang chính và mọi ô trong Cài đặt: không lỗi
- [x] Ô "Nghĩa tiếng Việt/Anh" cuối cùng giờ bị khóa kèm chú thích (trước đây bấm không phản hồi)

## Cập nhật app (06/12/2026)
- [x] Cài đặt hiện giờ build của bản đang chạy và nút "Kiểm tra bản mới" (tự tải và mở lại)
- [x] Màn đăng nhập khi mở app (email + mã, có "Học thử"); đăng nhập một lần mỗi máy, tiến độ tự lưu
- [x] Cài đặt (ngôn ngữ, giao diện, mục tiêu, thứ tiếng, hiển thị) đi theo tài khoản qua hồ sơ Supabase (user_metadata), không cần bảng mới
- [x] Đăng nhập bằng tên + mật khẩu (tạo tài khoản ngay trong app); email cũ vẫn vào bằng mã và đặt được mật khẩu. Cần tắt "Confirm email" trong Supabase
- [x] Font mới: Grandstander (tiêu đề, số, nút) + Mali (chữ thường), đủ dấu Việt/TBN/pinyin; bỏ Nunito (thiếu ǐ ǒ ǚ)
- [x] Hệ chuyển động mới: đổi màn mờ-rõ, nút bấm nảy lò xo, linh vật nhún và thở, thanh tiến độ có vệt sáng, báo đúng bung đốm màu, tab trượt
- [x] Linh vật sống: tự tách mắt/má/tay/thân trong SVG (mascotRig.ts), thở, chớp mắt, mắt nhìn theo ngón tay, vẫy tay, nhún theo tâm trạng, nước mắt/sao/Z/tim cử động; chạm vào thì nhún và bay tim
- [x] Thanh bên máy tính/iPad: cuộn được tới cuối (dvh thay lvh), nút thu gọn chỉ còn icon, nhớ lựa chọn
- [x] Sân khấu Bao & Churro (Hôm nay + màn đăng nhập): tính cách đôi yêu nhau (Bao nũng nịu, Churro nóng tính mà thương), 7 cảnh tự diễn, dáng đi riêng (Bao chân sáo, Churro dậm chân), động tác riêng (nhảy, xoay, dậm, hôn gió, tặng tim, ôm, xì khói), chạm để trêu, khuya chưa học thì ngủ cạnh nhau. Lời thoại tự viết, needsReview
- [x] Bao & Churro phản ứng theo bài: diễn theo nghĩa từ (17 nhóm: ăn, uống, ngủ, chạy, nhảy, hát, yêu, vui, buồn, nóng, lạnh, chào, cảm ơn, học, gia đình, mua sắm, đi), khen theo chuỗi câu đúng, dỗ khi sai, ăn mừng/động viên khi xong bài; có ở câu hỏi mọi kỹ năng, bài từ vựng, ôn thẻ, từ điển, yêu thích, mốc chuỗi ngày. Bong bóng thoại không đè nhau, không tràn mép
- [x] Thêm nhóm từ: con vật, màu sắc, mưa, tuyết, nắng/thời tiết, bơi/biển, hoa/cây, máy bay/bay, xe cộ, điện thoại/máy tính, cơ thể, quần áo, nghề nghiệp, nơi chốn, thời gian, sinh nhật/lễ, mạnh/cao, nhỏ/xinh; số đếm nhảy đúng số lần. ~3.000/10.328 từ có cảnh riêng, còn lại diễn theo loại từ (động/danh/tính từ, cụm từ) nên từ nào cũng có cảnh
- [x] Giọng đọc: nhận mọi giọng cùng thứ tiếng (es-MX, zh-TW…), ghi vùng, đổi là nghe thử; thêm tốc độ 1.25× và độ cao giọng; nút loa trên thanh bài học mở chỉnh nhanh
- [x] Pinyin khi luyện tập: Tự động (HSK 1–2 luôn hiện, từ HSK 3 chạm để hiện) / Luôn hiện / Chạm để hiện / Ẩn; dưới đề, đáp án, ô xếp chữ, thẻ ôn; tra pinyin bằng từ điển trong app
- [x] Khung đứng yên: không nảy khi kéo quá mép, không phóng to khi chạm hai lần, thanh cuộn giữ chỗ, đổi màn chỉ mờ dần, sang câu mới tự về đầu câu

- [x] Sửa chấm sai khi gõ danh từ kèm mạo từ ("la clase" giờ đúng như "clase"); test trong logic.test.ts
- [x] Tiếng đúng/sai (Web Audio tự tổng hợp, mở khóa âm thanh iOS ở lần chạm đầu); bật/tắt trong Cài đặt → giọng đọc; đi theo tài khoản (holabao.sound)

## Ngữ pháp xem lại được (2026-12-08)
- [x] Sổ tay ngữ pháp (`/grammar`, ô trong Luyện tập): mọi bài theo cấp → Unit, tìm kiếm, mục lục, nút Unit trước/sau
- [x] Bài ngữ pháp có đề mục đánh số, bảng, ví dụ từng mục, Lỗi hay gặp (✗/✓), Mẹo nhớ (schema: sections, mistakes, tip — tùy chọn)
- [x] Giống đực/cái cho từng danh từ (`src/lib/gender.ts`): lý do theo đuôi, ngoại lệ, số nhiều, el agua, dạng nam/nữ cho từ chỉ người (`otherForm`)
- [x] Luyện "el hay la?" tự sinh từ danh từ mỗi Unit (trong luyện Ngữ pháp), phản hồi kèm lý do
- [x] Viết chi tiết 38 bài ngữ pháp ES A1
- [x] Rà soát 692 bài lý thuyết: sửa 4 lời giải thích, đổi công thức HSK5–6 sang tiếng Việt
- [ ] Viết chi tiết ES A2 → C2 và ZH HSK1 → HSK6 (cùng khuôn sections / mistakes / tip)
- [x] Câu luyện nghe tự đọc một lần khi hiện ra (bài học, câu hỏi từ, kỹ năng Nghe, thi thử); bấm loa để nghe lại
- [x] Giải thích sau mỗi câu ("Vì sao?"): chọn nghĩa, gõ từ, ngữ pháp, xếp câu, nghe, đọc, chính tả, thi thử
- [x] Chấm "Gần đúng" cho câu gõ (`src/lib/feedback.ts`): sai dấu, gõ nhầm 1–2 chữ, pinyin thiếu thanh → vẫn tính điểm; sai mạo từ, sai thanh → sai kèm lý do

## Bao và Churro có hồn hơn (2026-12-08)
- [x] Tủ đồ: 15 món (nơ, hoa cài tóc, mũ len, mũ đầu bếp, kính, kính râm, khăn, băng đô 加油/¡Olé!, mũ tiệc, mũ tốt nghiệp, vương miện, nơ cổ…), mở dần theo số ngày học; tự đổi mỗi ngày, Noel đội mũ đỏ, ngủ đội mũ ngủ, thi đeo băng đô, đỗ đội mũ tốt nghiệp. Chọn trong Hồ sơ, đồng bộ theo tài khoản.
- [x] Đạo cụ cầm tay: sách, bút, trà, quạt, đèn lồng, đàn guitar, ô, bóng bay, micro, thẻ từ, cúp, hoa, tô mì, máy ảnh, cờ.
- [x] Phông nền: sáng, công viên, vườn hoa đào, biển, quán cà phê, lớp học, hoàng hôn, đêm sao, tiệc; tự theo giờ hoặc tự chọn; chế độ tối làm dịu.
- [x] 13 hành động mới (vẫy, nhảy, vỗ tay, cạn lời, khoe cơ, bối rối, nảy ý, khóc, ngáp, đập tay, gật đầu, gảy đàn, chụp hình) và 15 cảnh đời thường mới.
- [x] Nói chuyện với hai đứa ở trang Hôm nay (chào, dạy một câu, mệt, khen, kể chuyện cười, đang làm gì); chào theo giờ, nhớ bạn khi vắng; chọc nhiều lần thì cáu, chọc quá thì bạn kia bênh; khen bằng tiếng của ngôn ngữ đang học; gần đúng có cảnh riêng; 10 câu đúng liền được cúp.
- [x] Bao là con gái (xưng em), Churro là con trai (xưng anh); ghi ở đầu coupleScript.ts.
- [x] Chi tiết hơn (2026-12-09): hồ sơ nhân vật trong Hồ sơ (quê, sinh nhật, tính cách, thích/ghét, sở trường, tật xấu, câu cửa miệng); "Hỏi chuyện Bao/Churro" (6 cảnh mỗi bạn); độ thân thiết 5 mức mở 5 chương chuyện tình (gặp nhau ở Madrid, buổi hẹn đầu, cãi nhau to, Bao bị ốm, lời hứa); hai đứa gọi tên bạn; chào theo ngày lễ (Tết, Trung thu, Giáng sinh, Năm mới, Ba Vua, Valentine, 8/3, 20/10, Día del Libro, sinh nhật Bao 12/3 và Churro 8/8) và theo thứ trong tuần; phông nền có chim, bướm, diều, thuyền, hơi trà, đom đóm, sao băng, kim đồng hồ chạy.

## Cải tiến web (2026-12-09)
- [x] Mở app nhanh hơn: giáo trình nhúng dạng JSON.parse (plugin fastJson trong vite.config.ts).
- [x] Lần cài đầu nhẹ hơn: nét viết chữ Hán (8 MB, ~1900 tệp) chỉ tải khi dùng rồi giữ lại; precache từ 12 MB xuống ~7 MB.
- [x] Lộ trình: tên bài không bị bẻ dòng, nhãn "Đã đạt" nằm dưới tên, nút "Các mục của bài" nằm dưới thẻ.
- [x] Trang Hôm nay: thẻ "Từ của ngày" (lấy từ Unit đang học, nghe được, có câu ví dụ).
- [x] Test kiểm tra cuối Unit duyệt ~230 Unit, đôi khi quá 5 giây khi chạy song song: nới lên 30 giây (logic đã kiểm 60 lượt, không lỗi).
- [x] Tải giáo trình hai phần: phần nhẹ (từ, nghĩa, tên bài) tải ngay, ~0,46 MB nén thay vì ~1,7 MB; phần nặng (câu ví dụ, chia động từ, ngữ pháp, bài đọc) tải ngầm theo cấp sau khi màn đầu hiện (src/content/split.ts, ContentGate cho các trang cần).
- [x] Ba phông chữ Hán (~300 KB CSS) không còn chặn màn đầu; CSS chặn màn đầu từ 183 KB xuống 27 KB nén.
- [x] Từ của ngày: thêm loại từ, giống đực/cái, pinyin cho câu ví dụ.
- [x] Sửa trang trắng sau khi có bản mới: bản cũ trong bộ nhớ ngoại tuyến gọi tệp đã bị xoá. Giờ tệp tải hỏng hoặc 8 giây chưa vẽ gì thì tự tải lại một lần (index.html); lỗi khi đang chạy thì hiện thông báo kèm nút Tải lại (src/components/Crash.tsx).

## Redesign toàn app (2026-12-13) — tiến độ
Kế hoạch: `docs/superpowers/plans/2026-12-13-holabao-redesign.md`. Ảnh: `redesign-shots/before` (mốc), `redesign-shots/wip` (đang làm). Bị gitignore.
- [x] T0 Đường nền: 180 test pass trước khi sửa; 121 ảnh mốc.
- [x] Hôm nay (commit 79def6c): kế hoạch lên trước; 6 ô học chính + 3 hàng công cụ; cỡ chữ theo thang; test `Today.test.tsx`.
- [x] Lộ trình (commit 48b53ca): câu khóa hiện một lần mỗi cấp; Unit khóa gọn; chỉ cấp đang học mở sẵn; test `Roadmap.test.tsx`. Ảnh 360px: 2844px → 2309px.
- [x] Commit kế hoạch và .gitignore (57a9735).
- [x] Màn khóa bài học (be2ab1c): hai bước đánh số 1 · 2, chỉ bước 1 là nút chính; test `Locked.test.tsx`.
- [x] Bài học đã mở: đã chụp và chấm (`docs/beauty-scorecard.md`); thanh tiến độ chung `StepBar` (d58db0d, ad73495).
- [x] Bỏ `uppercase` và `tracking-wide` ở `GrammarDoc.tsx` và `WordCard.tsx` (db55edf); test `caps.test.ts`.
- [x] Luyện tập (a307e96): Unit gom theo cấp, chỉ cấp đang học mở sẵn; test `Practice.test.tsx`. Chưa chụp lại 360px.
- [x] Ôn tập, Từ điển, Hồ sơ, Cài đặt, thanh điều hướng: bóng thẻ, nút nổi khối, linh vật đầu trang (4bde1cc, f29c4dc); điểm trong `docs/beauty-scorecard.md`.
- [x] Thang cỡ chữ: chữ thân 16px (SPEC mục 6), quyết định D1 (ae63a0e); test `typography.test.ts`.
- [x] 21st: đã quyết không cài (13/12/2026). Lý do: component ngoài mang kiểu dáng riêng, lệch font, màu, bo góc của brand; thanh tiến độ và thẻ kết quả dựng bằng token sẵn có.
- [x] Chuyển động thanh mục tiêu ngày: thử GSAP rồi đổi sang CSS transition theo quyết định 13/12 (9915e91); tắt khi prefers-reduced-motion; đã gỡ gói gsap.
- [x] Nhắc học và mục tiêu tuần (7552bd4), offline, có test.
- [x] hairline cho trạng thái trống: đã quyết không dùng (13/12/2026). Trạng thái trống dùng cảnh Bao & Churro có sẵn trong brand kit; BRAND.md cấm vẽ hình mới.
- [ ] humanizer cho chuỗi tiếng Anh, marketing microcopy: chưa làm.
- [x] Chụp `redesign-shots/after` (169 ảnh) và `redesign-shots/compare`; chấm lại theo 7 tiêu chí; CONTENT_STATUS.md, OPEN_QUESTIONS.md đã cập nhật.
Ghi chú: BRAND.md giữ nguyên font, icon, linh vật; màu có thể đổi trong tokens.json theo chỉ dẫn mới nhất của chủ dự án.

## Sửa sau review và bản tiếng Anh cho ngữ pháp (13/12/2026)
- [x] Review nhánh redesign (4dd4a29); đề và nghĩa theo ngôn ngữ app (780c50f).
- [x] Phiên âm TBN kiểu Việt chỉ hiện khi giao diện tiếng Việt (16005c9); test `EsPron.test.tsx`.
- [x] Vùng bấm tối thiểu 44px: chip trò chuyện, mục lục ngữ pháp, link Sổ tay (c93830f); test `tapTargets.test.ts`. Còn lại: từ chạm được trong bài đọc hẹp hơn 44px vì là chữ nằm trong câu (cao 44px).
- [x] Bỏ GSAP: file JS tải lần đầu 453,97 kB → 383,15 kB (gzip 151,38 → 122,99 kB).
- [x] Schema `patternEn`, `table.headEn` (bd3a7eb); bổ sung cho A1–C2 và HSK1–6, mỗi cấp một commit; test `content/patternEn.test.ts` chặn công thức hoặc tiêu đề bảng còn tiếng Việt ở giao diện tiếng Anh.
- [x] Bản tiếng Anh cho ô bảng (`rowsEn`) và lỗi hay gặp (`rightEn`): chỉ A1 còn thiếu, đã bổ sung (ea7e388, 21224d3); test quét giáo trình bắt cả hai.

## Phân loại các mục còn mở (13/12/2026)
Không tick những mục dưới đây vì chưa làm thật; ghi rõ lý do để phiên sau chọn việc.
- **Cần chủ dự án:** biến môi trường Vercel + mẫu email; thử thật trên 2 máy; Google đăng nhập (cần tạo OAuth); duyệt giao diện; dùng thử, góp ý; script trích PDF (cần file trong `reference/`, không commit).
- **Tính năng lớn GĐ2–3, mỗi mục cần một phiên riêng có kế hoạch:** SRS đủ 4 hướng thẻ; onboarding; gói bài hôm nay trộn; thống kê theo cấp; huy hiệu, XP; đăng xuất; Playwright luồng check-in và làm bài; dạng bài 4, 10–13, 16–19; kiểm tra vượt cấp, tùy chỉnh, xếp lớp; từ điển 214 bộ thủ; popup từ khi đọc; so sánh cấu trúc; lộ trình dạng con đường; gói offline theo cấp; màn chờ iPhone.
- **Nội dung lớn:** viết chi tiết ngữ pháp A2–C2, HSK1–6 theo khuôn A1; đối chiếu đủ danh sách HSK chuẩn mới; Hán tự (4 cách tạo chữ, khoảng 50 bộ thủ) cần rà lại phần nhập môn đang có.

## Chống cảm giác "AI làm" (13/12/2026)
- [x] Hôm nay 1440px: thẻ Lộ trình tóm tắt, 3 gợi ý + Thêm; 1347px (0e9e9b4)
- [x] Màn làm bài, kết quả, thẻ từ 1440px: thẻ 640px, chữ lớn hơn (9d68b7e)
- [x] Màn sai đáp án: câu hỏi luôn trong khung, "Vì sao?" thu gọn (3675837)
- [x] Màn kết quả theo điểm: <50% động viên + Ôn từ sai, 50–79% khen vừa, ≥80% ăn mừng; vi + en (92e9b98)
- [x] Hallmark sloplint 0 FAIL: transform thay width/left, token hoá màu/font, aria-hidden (d4b5563)
- [x] Câu chữ khung app bỏ chấm than thừa, trạng thái trống cụ thể (e8553f0)
- [x] Cách học, Luyện tập có điểm nhấn thay lưới ô bằng nhau (d9986ce)
- [x] Hồ sơ: huy hiệu kế tiếp, lịch trống có Bao & Churro (b6ccd42)
- [x] docs/anti-slop.md, docs/beauty-scorecard.md cập nhật

## Sửa đồng bộ giữa các thiết bị (13/12/2026)
- [x] Tiến độ không sang máy khác từ 05/12: số giây học lưu dạng số lẻ (99.71), cột trên Supabase là số nguyên nên máy chủ từ chối (400) và cả lần đồng bộ dừng ở bước đó. Giờ làm tròn trước khi gửi và khi cộng giờ học; thêm test máy chủ chỉ nhận số nguyên.
- [x] Đồng bộ chắc hơn: mỗi bảng đồng bộ riêng (một bảng lỗi không chặn các bảng khác), làm tròn mọi cột số; Hồ sơ > Tài khoản có nút "Đồng bộ ngay" và hiện lỗi cụ thể; app cài trên máy tự lên bản mới khi rời app rồi quay lại.

## Tối ưu mọi cỡ màn hình (13/12/2026)
- [x] Hôm nay: container query, hai cột chỉ khi khung ≥ 1040px (cột chính ≥ 640px); iPad ngang một cột
- [x] Thẻ kỹ năng: icon trên chữ khi hẹp; công cụ: số đếm dưới tên; hàng 7 ngày không tràn ở 360px
- [x] Nói dùng icon phát âm của brand kit (khác Nghe)
- [x] `npm run test:responsive`: 22 trang × 12 độ rộng (360–1920) × sáng (vi) / tối (en): không cuộn ngang, không chữ đè, không chữ bị cắt — 24/24 pass
- [x] Vùng bấm ≥ 44px ở 390px cảm ứng (đã đạt từ trước), không nội dung chỉ hiện khi rê chuột
- [x] CLAUDE.md: định nghĩa xong kiểm tra ở 360, 768, 1180, 1440px
- [x] Hôm nay bỏ lặp: "Hôm nay học gì?" chỉ còn kỹ năng ngoài Kế hoạch (`notInPlan`) + 3 công cụ, đều là hàng gọn; kế hoạch 2 cột khi cột chính ≥ 640px
- [x] Khung 720–1039px (iPad ngang): kế hoạch trên cùng, Từ của ngày + Lộ trình bên trái, trò chuyện bên phải; trang 1180×820 ≤ 1,8 màn hình (`e2e/today-length.spec.ts`)
- [x] Bong bóng thoại chạm bảng "你好！/¡Hola!" (lớp học, 1366px): chữ trên bảng mờ đi khi bị bong bóng chạm; `e2e/bubble.spec.ts` ép câu dài nhất ở 360/1180/1366/1440, vi/en
- [x] iPad không đồng bộ vì máy đang gắn với tài khoản khác (holabao.uid khác): thêm nút "Đưa tiến độ máy này vào tài khoản này" (hỏi trước, gộp bản mới hơn thắng).
