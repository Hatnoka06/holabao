# Quyết định kỹ thuật

- Viết cấu hình Vite bằng tay thay vì dùng template: chỉ giữ file cần thiết.
- Tailwind v4 qua `@tailwindcss/vite`; màu là biến CSS, chế độ tối bằng class `dark` trên `<html>`.
- Chữ trên nút màu chính dùng `#1C1B22` (chữ trắng không đủ tương phản; `#2B2A33` chỉ đạt khoảng 4,2:1 trên màu tiếng Trung).
- Font Nunito tự host qua Fontsource để dùng được khi mất mạng.
- Làm trước một phần GĐ2/GĐ3 không cần tài khoản (lưu trên máy, SRS, bài học) để app dùng thử được ngay.
- Tạm quyết: ngày nghỉ phép tự dùng, 2 ngày/tháng, không cộng dồn (chờ câu hỏi 2).
- Thẻ mới học xong đến hạn sau 1 ngày; FSRS mục tiêu ghi nhớ 0,9.
- Thời gian học: mỗi bước tính tối đa 60 giây.
- Vercel: project `holabao`, team Hobby "UniFlow"; GitHub App chỉ được truy cập repo `holabao`.
- 05/12/2026, chủ dự án chốt: giao diện theo brand kit `brand/`; `tokens.json` là nguồn màu duy nhất (thay bảng màu cũ ở SPEC mục 6). Bản mẫu không được duyệt (chuyển vào `prototypes/`, không phải một phần của app).
- `src/tokens.css` sinh từ `brand/tokens.json` bằng `npm run tokens`; có test chống lệch.
- Linh vật, icon nhúng inline từ `public/brand/` (để dùng được font Fredoka/ZCOOL trong SVG).
- Linh vật `worried`: từ 21:00 (còn dưới 3 giờ), chưa check-in và chuỗi đang > 0.
- Chữ trên nút màu tiếng Trung dùng `color.bg.dark` để đạt tương phản.
- Kế hoạch hôm nay sinh từ dữ liệu thật (thẻ đến hạn, từ mới); mục ôn chỉ hiện khi có thẻ.
- Icon cài app dùng `app-icon.svg`; web chưa đổi được icon đã cài theo sáng/tối nên `app-icon-dark.svg` chỉ dùng làm favicon khi app ở chế độ tối.
- 05/12/2026, chủ dự án chốt: thay `color.tone` trong tokens.json bằng bộ sáng/tối riêng (khác file zip brand kit gốc trong `Claude outputs/`).
- Cập nhật PWA kiểu hỏi trước (`registerType: prompt`). Cache vỏ app của bản cũ được xóa khi bản mới kích hoạt; cache font giữ lại (tên file theo nội dung, cần để học chữ Hán khi mất mạng).
- Fredoka không có chữ tiếng Việt: tiêu đề giao diện tiếng Việt dùng Nunito đậm; Fredoka chỉ cho số, tiếng Anh, tiếng Tây Ban Nha (khác BRAND.md vì không khả thi).
- Dữ liệu nét chữ Hán tự chép vào `public/hanzi/` lúc build (không gọi CDN ngoài), để viết được khi mất mạng.
- Viết: đúng nếu sai không quá 2 nét; viết 5 chữ khác nhau trong ngày thì phần Viết tính là xong.
- Câu trả lời sai ở ngữ pháp/đọc/nghe/viết không vào Sổ lỗi sai (Sổ này hiện chỉ cho từ vựng).
- Hiệu ứng giữ dưới 300ms theo SPEC mục 6, không có hoạt ảnh lặp.

## 05/12/2026: thanh điều hướng và trang Luyện tập
- Chủ dự án muốn thanh điều hướng đủ chức năng và giao diện máy tính toàn màn hình như ảnh mẫu.
- Điện thoại giữ 5 mục cho dễ bấm; "Ôn tập" gộp vào mục mới "Luyện tập". Máy tính có chỗ nên mỗi tính năng một mục.
- Kiểm tra nhanh dùng từ đã học (ít hơn 4 thì lấy từ Unit đang học); câu sai vào Sổ lỗi sai như bài học từ.
- Thẻ pastel dùng màu tint của brand kit; chế độ tối chỉ phủ 16% để không chói.

## 05/12/2026: chế độ tăng tốc
- Chủ dự án hỏi có học dồn được không và chọn thêm mức tăng tốc.
- Thêm 60 và 90 phút thay vì bỏ hẳn giới hạn: số thẻ ôn mỗi ngày tăng theo số từ mới, không có trần thì vài tuần sau sẽ ngập thẻ ôn.
- Cài đặt hiện số từ mới tương ứng mỗi mức và lời nhắc chia 2 buổi khi chọn mức tăng tốc.

- 05/12/2026: Đồng bộ nhật ký ngày lấy số lớn hơn của từng cột (không ghi đè theo updated_at), để học trên hai máy cùng ngày không mất phút/XP. Máy đã có tiến độ của tài khoản A thì không đồng bộ khi đăng nhập tài khoản B.
