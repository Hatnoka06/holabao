# Câu hỏi cần chủ dự án quyết định

1. Giáo trình và danh sách từ HSK bản mới nhất: chưa có trong `reference/zh/`. Bạn có file không? (trước GĐ4)
2. "2 ngày nghỉ phép/tháng": tự dùng hay bấm tay, có cộng dồn không? (GĐ2) Đề xuất: tự dùng, không cộng dồn.
3. Cách tính XP? (GĐ2)
4. Tiếng Tây Ban Nha có thi vượt cấp (đạt 85%) như tiếng Trung không? (GĐ3) Đề xuất: có.
5. C1 và C2: số Unit và mục tiêu từ vựng? Sách trong `reference/` chưa thấy cấp này. (trước khi làm C1)
6. Unit nháp HSK1 đang mở tự do, chưa khóa sau Pinyin/Hán tự nhập môn (chưa có hai phần đó). Khóa ngay khi làm xong (GĐ4). Đồng ý không?
7. Link holabao.vercel.app là công khai. Nội dung hiện tại tự viết nên không vướng bản quyền sách.
8. (Đã chốt 05/12/2026) Màu thanh điệu có bộ sáng/tối riêng trong `tokens.json`, đạt WCAG AA.

## Brand kit còn thiếu / chưa rõ (không tự vẽ)
9. Chưa có hình/trạng thái cho "hôm nay không còn thẻ đến hạn" vào ban ngày: đang dùng linh vật `hello`.
10. Chưa có icon riêng cho nút loa phát âm: đang dùng icon `listening` (nghe).
11. App chưa có onboarding (làm cùng đăng nhập, GĐ2) nên cảnh `greeting` đang đặt tạm ở đầu trang Hồ sơ. Giữ hay bỏ?
12. BRAND.md ghi màn chung dùng cả hai bạn hoặc cảnh đôi; trang Hôm nay đang theo ngôn ngữ đang chọn (Bao hoặc Churro) đúng yêu cầu lượt này. Đồng ý không?
13. Hình đã có nhưng chưa có tính năng để gắn: `surprised` (mở khóa), `love` (yêu thích), `proud` (huy hiệu), `determined` và cảnh `cheer` (kiểm tra, thi thử), cảnh `hug` (xong cấp).
14. App chưa có màn Luyện viết (không thêm tính năng trong lượt này). Khi làm: canvas dùng pointer events + `touch-action: none` (bản mẫu `prototypes/` đã theo cách này, chưa thử trên iPad thật).
