# Holabao: quy tắc làm việc

Nguồn sự thật: `SPEC.md` (mục 10 ưu tiên). Không tự đổi phạm vi; đề xuất ghi vào `OPEN_QUESTIONS.md`.
Chủ dự án là người mới: giải thích ngắn gọn bằng tiếng Việt khi cần họ làm gì.

## Mỗi phiên
- Đầu phiên đọc SPEC.md, CLAUDE.md, TASKS.md, OPEN_QUESTIONS.md; nói sẽ làm task nào.
- Làm từng task nhỏ; test + build sau mỗi task; commit message rõ ràng.
- Cuối phiên: cập nhật TASKS.md, CONTENT_STATUS.md; tóm tắt đã xong / cần quyết định / phiên sau.

## Stack
Vite, React, TypeScript, Tailwind, React Router, vite-plugin-pwa, Supabase, Dexie,
ts-fsrs, hanzi-writer, pinyin-pro, Zod, Vitest, Playwright. Chi phí 0 đồng.

## Lệnh
`npm run dev` (chạy), `npm test`, `npm run build`, `npm run validate:content` (từ GĐ1),
`npm run test:responsive` (Playwright: 12 độ rộng từ 360 đến 1920px, mọi trang; `SHOTS=1` để chụp ảnh vào `redesign-shots/responsive/`).

## Đặt tên
- Component: `PascalCase.tsx`; hàm/biến: `camelCase`; hook: `useXxx`; test: `*.test.ts(x)` cạnh file.
- Nội dung: `content/es/a1/unit-01.json`, `content/zh/hsk1/unit-01.json`; ID ổn định `es.a1.estudiante`.
- Bảng database: `snake_case`.

## Định nghĩa "xong"
Chạy được ở 360, 768, 1180 và 1440px (điện thoại, iPad dọc, iPad ngang, máy tính), cả sáng và tối,
không lỗi console, test liên quan pass, `npm run test:responsive` pass, đã cập nhật TASKS.md.

## Bản quyền (SPEC 4.1 + 10.1)
- Sách trong `reference/` chỉ dùng lấy thứ tự Unit, chủ đề, từ vựng, điểm ngữ pháp.
- Câu ví dụ, bài đọc, hội thoại, bài tập: tự viết mới, không chép nguyên văn.
- Không commit `reference/`, `*.pdf`, `*.epub`.

## Bí mật
Khóa chỉ để trong `.env.local`; frontend chỉ dùng anon key; không bao giờ commit.

## Nội dung học
1 Unit mỗi lô, validate sau mỗi lô. Không chắc thì `needsReview: true` hoặc ghi CONTENT_STATUS.md.
