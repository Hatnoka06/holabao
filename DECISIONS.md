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
