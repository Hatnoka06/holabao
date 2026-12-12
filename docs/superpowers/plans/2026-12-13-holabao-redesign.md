# Holabao redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sửa 8 vấn đề giao diện đã báo cáo (bố cục, thứ bậc, khoảng trắng, độ dài trang) theo thứ tự: Hôm nay → Lộ trình → Bài học → Luyện tập → Từ điển → Hồ sơ, không đổi font, màu, icon, linh vật.

**Architecture:** Mỗi task chỉ chạm một trang hoặc một component dùng chung. Chỉnh bố cục và class Tailwind trên token có sẵn (`tokens.json` → CSS). Không thêm thư viện, không thêm icon, không thêm hình. Kiểm chứng bằng Vitest (cấu trúc DOM, thứ tự, số lượng) và Playwright (chiều cao, kích thước, ảnh chụp 360px và 1440px, sáng và tối).

**Tech Stack:** Vite, React 19, TypeScript, Tailwind v4, React Router, Dexie, Vitest, Playwright 1.66 (chạy ở thư mục scratchpad, không commit).

**Spec:** `SPEC.md` (mục 3 Cấu trúc, mục 6 Phong cách, mục 10 Bổ sung chủ dự án); `brand/BRAND.md`; `brand/tokens.json`; `CLAUDE.md`.

## Global Constraints

- Không đổi font: Grandstander (tiêu đề, số, nút), Mali (chữ thường), LXGW WenKai / Noto Sans SC (chữ Hán học).
- Không đổi màu: mọi màu lấy từ `brand/tokens.json`, không viết mã hex mới.
- Không đổi icon, linh vật, cảnh đôi, logo. Không vẽ hình mới, không dùng Lucide/Heroicons, không ảnh AI.
- Không đổi phạm vi tính năng. Mọi mục menu hiện có vẫn còn (chỉ đổi cách nhóm và sắp xếp).
- Chữ thân tối thiểu 16px; vùng chạm tối thiểu 44x44px (SPEC mục 6). Xem quyết định D1 về các chỗ đang dùng 14px.
- Hoạt ảnh dưới 300ms, tắt khi `prefers-reduced-motion`.
- Mỗi task: `npm test` pass, `npm run build` pass, không lỗi console ở 360px và 1440px, sáng và tối; cập nhật `TASKS.md` (một dòng mỗi task).
- Mỗi task thử với cả hai thứ tiếng (`study` = `zh` và `es`) khi có khác biệt về nội dung.
- Commit message tiếng Việt, rõ ràng, mỗi task một commit.

## Review Focus

- Người mới chưa có Unit nào mở: Hôm nay phải hiện chuỗi nhập môn (Cách học, Pinyin, Hán tự) và nút đầu tiên dẫn đúng bước.
- Tên Unit rất dài (ví dụ "Thời gian, sức khỏe, giao tiếp (bổ sung HSK 1)") ở 360px: không tràn, không cắt chữ Hán.
- Chuỗi 0 ngày và chuỗi nhiều ngày: thẻ streak không vỡ hàng.
- Chế độ tối: nền các thẻ pastel (`tint-*`) vẫn đủ tương phản với chữ, theo WCAG AA.
- Cỡ chữ hệ thống lớn (zoom 200%): nút và thẻ không tràn ngang.

Mỗi dòng trên có test gắn vào task sở hữu code (xem các task T1, T5, T7, T12, T14).

---

## Phase 0: Chuẩn bị

### Task T0: Đường nền (baseline)

**Files:**
- Create (scratchpad, không commit): `scratchpad/before/` chứa ảnh chụp 120 màn hình trước khi sửa.

**Interfaces:**
- Consumes: `scratchpad/shoot.mjs` (đã có).
- Produces: danh sách mục menu hiện tại (13 mục desktop, 5 mục điện thoại) dưới dạng ghi chú trong task, để T11 so sánh.

- [ ] **Step 1: Chạy test và build trước khi sửa**

Run: `npm test && npm run build`
Expected: toàn bộ test pass; build thành công không lỗi TypeScript.

- [ ] **Step 2: Chụp 120 màn hình làm mốc**

Run: `node scratchpad/shoot.mjs` (đổi thư mục xuất sang `scratchpad/before`)
Expected: 120 ảnh và `report.json`, không có lỗi console.

- [ ] **Step 3: Ghi danh sách mục menu hiện tại**

Đọc `components/Layout.tsx` (mảng `PHONE`, `desk`) và ghi tên từng mục vào `scratchpad/before/nav.txt`.
Expected: file có đủ mục điện thoại và máy tính, làm mốc để T11 không làm mất mục nào.

---

## Phase 1: Trang Hôm nay (vấn đề 2, 3)

### Task T1: Kế hoạch hôm nay lên trước lưới tính năng

**Files:**
- Modify: `pages/Today.tsx` (đổi thứ tự khối JSX)
- Test: `pages/Today.test.tsx` (tạo mới)

**Interfaces:**
- Consumes: `next: PlanItem`, `plan: PlanItem[]` đã có trong `Today`.
- Produces: không có API mới.

- [ ] **Step 1: Viết test thứ tự DOM**

```tsx
it('đặt "Kế hoạch hôm nay" trước "Tính năng"', async () => {
  render(<Today />)  // với Dexie fake-indexeddb và settings mặc định
  const plan = await screen.findByRole('heading', { name: /kế hoạch hôm nay|todayPlan/i })
  const feats = screen.getByRole('heading', { name: /hôm nay học gì|whatToday/i })
  expect(plan.compareDocumentPosition(feats) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})
```

- [ ] **Step 2: Chạy test, xác nhận thất bại**

Run: `npx vitest run pages/Today.test.tsx`
Expected: FAIL (thứ tự hiện tại là lưới trước).

- [ ] **Step 3: Chuyển khối "Kế hoạch" lên sau header và "Từ của ngày"**

Trong `Today.tsx`, di chuyển khối `<section>` của `whatToday` xuống sau `<Card>` "Kế hoạch hôm nay". Không đổi class bên trong.

- [ ] **Step 4: Chạy test, xác nhận đạt**

Run: `npx vitest run pages/Today.test.tsx`
Expected: PASS.

- [ ] **Step 5: Kiểm tra 360px**

Chạy Playwright, đo `plan.getBoundingClientRect().top` ở 360px.
Expected: nhỏ hơn 900px (hiện tại khoảng 1.400px).

- [ ] **Step 6: Commit**

```bash
git add src/pages/Today.tsx src/pages/Today.test.tsx TASKS.md
git commit -m "Hôm nay: kế hoạch hôm nay đặt trước lưới tính năng"
```

### Task T2: Tách 9 ô tính năng thành 6 ô chính và 3 hàng công cụ

**Files:**
- Modify: `pages/Today.tsx` (hàm `FeatureCard`, danh sách `features`)
- Test: `pages/Today.test.tsx`

**Interfaces:**
- Consumes: `features: Feature[]` đã có. `Feature` giữ nguyên kiểu.
- Produces: `ToolRow({ to, icon, title, count? }: ToolRowProps)` nội bộ trong file, không export.

- [ ] **Step 1: Viết test cấu trúc**

```tsx
it('có 6 ô chính và 3 hàng công cụ', async () => {
  render(<Today />)
  const primary = within(screen.getByRole('list', { name: /học chính/i }))
  expect(primary.getAllByRole('link')).toHaveLength(6)
  const tools = within(screen.getByRole('list', { name: /công cụ/i }))
  expect(tools.getAllByRole('link').map((a) => a.textContent)).toEqual(
    expect.arrayContaining([expect.stringMatching(/kiểm tra nhanh/i), expect.stringMatching(/từ điển/i), expect.stringMatching(/lộ trình/i)]),
  )
})
```

- [ ] **Step 2: Chạy test, xác nhận thất bại**

Run: `npx vitest run pages/Today.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Tách danh sách và thêm `ToolRow`**

Ô chính: Từ vựng, Ngữ pháp, Đọc & dịch, Viết, Nghe, Nói (giữ `FeatureCard`, giảm `min-h-44` còn `min-h-36`). Hàng công cụ: Kiểm tra nhanh, Từ điển, Lộ trình, mỗi hàng cao tối thiểu 44px, icon kích thước 32, chữ 16px, không dùng icon 64px. Dùng đúng icon name cũ (`quiz`, `dictionary`, `path`).

- [ ] **Step 4: Chạy test, xác nhận đạt**

Run: `npx vitest run pages/Today.test.tsx`
Expected: PASS.

- [ ] **Step 5: Kiểm tra chiều cao hàng công cụ**

Playwright ở 360px: đo mỗi `ToolRow`.
Expected: chiều cao từ 44px trở lên, không có ô nào dùng icon 64px.

- [ ] **Step 6: Commit**

```bash
git commit -am "Hôm nay: 6 ô chính, 3 hàng công cụ"
```

### Task T3: Cân đối hai cột ở 1440px

**Files:**
- Modify: `pages/Today.tsx` (lớp grid của khối cuối)
- Test: script đo kích thước trong scratchpad (không commit)

**Interfaces:**
- Consumes: khối `grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]` đã có.
- Produces: không có.

- [ ] **Step 1: Đo chiều cao hai cột hiện tại ở 1440px**

Playwright: lấy `height` của cột Kế hoạch và cột Lộ trình.
Expected: ghi số liệu làm mốc (hiện chênh khoảng 2 lần).

- [ ] **Step 2: Đưa "Lộ trình" và "Từ của ngày" vào cột phải, "Kế hoạch" và tính năng chính vào cột trái**

Giữ nguyên thứ tự trên màn hình điện thoại (cột phải nằm sau cột trái ở 360px). Cột phải giới hạn chiều cao: Lộ trình chỉ hiện cấp đang học, các cấp khác thu gọn (phụ thuộc T6).

- [ ] **Step 3: Đo lại**

Expected: chênh lệch chiều cao hai cột không quá 15% ở 1440px. Ở 360px không có cột nào bị khuất.

- [ ] **Step 4: Chạy build và test**

Run: `npm test && npm run build`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git commit -am "Hôm nay: cân hai cột ở 1440px"
```

### Task T4: Bỏ cỡ chữ tùy ý trên Hôm nay

**Files:**
- Modify: `pages/Today.tsx`

**Interfaces:**
- Consumes: thang cỡ chữ từ `index.css`/Tailwind.
- Produces: không có.

- [ ] **Step 1: Viết test không còn cỡ chữ ngoài thang**

Dùng `grep` trong test (Vitest đọc file): `Today.tsx` không chứa `text-[`.

- [ ] **Step 2: Chạy test, xác nhận thất bại**

Expected: FAIL (còn `text-[0.7rem]`).

- [ ] **Step 3: Thay `text-[0.7rem]` bằng `text-xs` và đưa các khoảng cách lẻ về bội số của 4**

- [ ] **Step 4: Chạy test và build**

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git commit -am "Hôm nay: cỡ chữ theo thang, khoảng cách bội số 4"
```

---

## Phase 2: Trang Lộ trình (vấn đề 4)

### Task T5: Thu gọn thẻ Unit đang khóa

**Files:**
- Modify: `components/Roadmap.tsx`, `pages/Path.tsx` (nếu cần đổi lớp)
- Test: `components/Roadmap.test.tsx` (tạo mới)

**Interfaces:**
- Consumes: `Roadmap({ detail?: boolean })` đã có, dữ liệu từ `useUnits()`.
- Produces: không đổi props.

- [ ] **Step 1: Viết test**

```tsx
it('câu "Làm đạt bài kiểm tra..." chỉ hiện một lần cho mỗi cấp', () => {
  render(<Roadmap detail />)  // fixture: HSK 1 với 15 Unit khóa
  expect(screen.getAllByText(/làm đạt bài kiểm tra/i)).toHaveLength(1)
})
```

- [ ] **Step 2: Chạy test, xác nhận thất bại**

Expected: FAIL (hiện 15 lần).

- [ ] **Step 3: Đưa câu khóa lên tiêu đề cấp; thẻ Unit khóa thành một hàng: số, tên, icon khóa**

Hàng khóa cao tối đa 56px, khoảng cách giữa hàng 4px. Dùng icon khóa đã có trong code, không thêm icon.

- [ ] **Step 4: Chạy test, xác nhận đạt**

Expected: PASS.

- [ ] **Step 5: Đo ở 360px**

Expected: chiều cao trang `/path` giảm ít nhất 40% so với `scratchpad/before/light-360-path.png` (2.844px).

- [ ] **Step 6: Commit**

```bash
git add src/components/Roadmap.tsx src/components/Roadmap.test.tsx TASKS.md
git commit -m "Lộ trình: thu gọn Unit khóa, câu khóa hiện một lần cho mỗi cấp"
```

### Task T6: Mở một cấp, thu các cấp còn lại

**Files:**
- Modify: `components/Roadmap.tsx`
- Test: `components/Roadmap.test.tsx`

**Interfaces:**
- Consumes: `current` từ `useUnits()` (Unit đang học, có `level`).
- Produces: không đổi props.

- [ ] **Step 1: Viết test**

```tsx
it('chỉ cấp của Unit đang học mở sẵn', () => {
  render(<Roadmap detail />)  // current: HSK 2
  expect(screen.getByRole('button', { name: /HSK 2/ })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: /HSK 1/ })).toHaveAttribute('aria-expanded', 'false')
})
```

- [ ] **Step 2: Chạy test, xác nhận thất bại**

- [ ] **Step 3: Thêm trạng thái mở theo cấp; mỗi tiêu đề cấp hiện "x/y bài"**

Dùng `Fold` đã có trong `Roadmap.tsx`.

- [ ] **Step 4: Chạy test và build**

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git commit -am "Lộ trình: chỉ mở cấp đang học, hiện tiến độ từng cấp"
```

---

## Phase 3: Trang Bài học (vấn đề 5, 8)

### Task T7: Màn khóa: một nút chính cho bước đang làm

**Files:**
- Modify: `components/Locked.tsx`
- Test: `components/Locked.test.tsx` (tạo mới)

**Interfaces:**
- Consumes: danh sách bước khóa đã có trong `Locked`.
- Produces: không đổi props.

- [ ] **Step 1: Viết test**

```tsx
it('khi cả hai bước còn thiếu, chỉ bước đầu có nút đặc', () => {
  render(<Locked />)  // fixture: chưa đạt Pinyin và Hán tự
  const solid = screen.getAllByRole('link').filter((a) => a.className.includes('bg-accent'))
  expect(solid).toHaveLength(1)
  expect(solid[0].textContent).toMatch(/pinyin/i)
})
```

- [ ] **Step 2: Chạy test, xác nhận thất bại**

- [ ] **Step 3: Đánh số bước "Bước 1", "Bước 2"; nút bước đầu là nút đặc, bước sau là nút viền**

Giữ nguyên nội dung chữ đã có.

- [ ] **Step 4: Chạy test và build**

- [ ] **Step 5: Commit**

```bash
git commit -am "Màn khóa: thứ tự bước, một nút chính"
```

### Task T8: Khảo sát và sửa màn bài học đã mở

**Files:**
- Modify: `pages/Lesson.tsx`, `pages/Skill.tsx` (tùy kết quả khảo sát)
- Test: `pages/Lesson.test.tsx` (nếu cần)

**Interfaces:**
- Consumes: tiến độ Unit từ `useUnits()`.
- Produces: không có.

Lưu ý: kế hoạch này chưa xem màn bài học đã mở. Đây là lý do T8 bắt đầu bằng khảo sát.

- [ ] **Step 1: Mở khóa một Unit trong môi trường thử và chụp 360px và 1440px, sáng và tối**

Ghi cách mở khóa (khóa `holabao.*` nào trong localStorage hoặc Dexie) vào ghi chú task.
Expected: có ảnh chụp, mô tả bằng hai câu cho từng màn: phần trống, phần nào nặng nhất.

- [ ] **Step 2: Chọn tối đa ba thay đổi có thể đo được (khoảng trắng, thứ bậc nút, độ dài tiêu đề)**

Ghi vào ghi chú task trước khi sửa.

- [ ] **Step 3: Viết test cho từng thay đổi đã chọn, chạy thất bại, sửa, chạy đạt**

- [ ] **Step 4: Đo ở 1440px: không có dải trống quá 30% chiều cao màn hình**

- [ ] **Step 5: Commit**

```bash
git commit -am "Bài học: <nội dung theo khảo sát>"
```

### Task T9: Bỏ chữ viết hoa có giãn chữ

**Files:**
- Modify: `components/GrammarDoc.tsx` (dòng 20), `components/WordCard.tsx` (dòng 31)
- Test: `components/GrammarDoc.test.tsx` hoặc test kiểm chuỗi trong `src/` (tạo mới nếu cần)

**Interfaces:**
- Consumes: không có.
- Produces: không có.

- [ ] **Step 1: Viết test chuỗi lớp**

Các file trong `components/` không chứa `uppercase` và `tracking-wide`.

- [ ] **Step 2: Chạy test, xác nhận thất bại**

Expected: FAIL (2 chỗ).

- [ ] **Step 3: Xóa `uppercase`, đổi `tracking-wide` thành không giãn; giữ chữ thường đúng câu**

Chữ "Công thức" giữ nguyên dạng chữ hoa đầu câu, không dùng CSS uppercase.

- [ ] **Step 4: Chạy test và build**

- [ ] **Step 5: Commit**

```bash
git commit -am "Bỏ chữ viết hoa và giãn chữ trong bài ngữ pháp và thẻ từ"
```

---

## Phase 4: Trang Luyện tập (vấn đề 1, 6)

### Task T10: Nhóm danh sách "Theo Unit" theo cấp, thu gọn

**Files:**
- Modify: `pages/Practice.tsx`
- Test: `pages/Practice.test.tsx` (tạo mới)

**Interfaces:**
- Consumes: `own: Unit[]`, `levels`, `current` đã có.
- Produces: không có.

- [ ] **Step 1: Viết test**

```tsx
it('danh sách Unit nằm trong các khối cấp, chỉ cấp hiện tại mở', () => {
  render(<Practice />)
  expect(screen.getAllByRole('group', { name: /cấp/i }).length).toBeGreaterThan(0)
  expect(screen.getAllByRole('button', { expanded: true })).toHaveLength(1)
})
```

- [ ] **Step 2: Chạy test, xác nhận thất bại**

- [ ] **Step 3: Nhóm `own` theo `levelOf(unit)`, mỗi cấp một `Fold` có `aria-label`**

Không xóa Unit nào. Mỗi Unit vẫn có liên kết.

- [ ] **Step 4: Chạy test và build**

- [ ] **Step 5: Đo ở 360px: chiều cao trang Luyện tập**

Expected: dưới 1.800px (hiện khoảng 13.860px).

- [ ] **Step 6: Commit**

```bash
git commit -am "Luyện tập: nhóm Unit theo cấp, thu gọn"
```

### Task T11: Sắp xếp menu máy tính theo nhóm (không mất mục)

**Files:**
- Modify: `components/Layout.tsx` (mảng `desk`)
- Test: `components/Layout.test.tsx` (tạo mới)

**Interfaces:**
- Consumes: danh sách mục từ T0 (`scratchpad/before/nav.txt`).
- Produces: không có.

- [ ] **Step 1: Viết test so danh sách với mốc T0**

```tsx
it('không mất mục menu nào so với mốc', () => {
  render(<Layout />)  // máy tính
  const names = screen.getAllByRole('link').map((a) => a.textContent?.trim())
  for (const expected of BASELINE_NAV) expect(names).toContain(expected)
})
```

- [ ] **Step 2: Chạy test, xác nhận đạt (đây là test chặn mất mục)**

- [ ] **Step 3: Nhóm mục theo ba khối có tiêu đề câu thường; khoảng cách giữa mục 4px, giữa khối 24px, mục cao 36px**

- [ ] **Step 4: Chạy test, build; đo ở 1440px**

Expected: chiều cao mục và khoảng cách đúng như trên.

- [ ] **Step 5: Commit**

```bash
git commit -am "Menu máy tính: nhóm theo khối, khoảng cách theo thang"
```

---

## Phase 5: Trang Từ điển (vấn đề 7)

### Task T12: Khảo sát và sửa Từ điển

**Files:**
- Modify: `pages/Dictionary.tsx`
- Test: `pages/Dictionary.test.tsx` (nếu cần)

**Interfaces:**
- Consumes: danh sách từ đã có.
- Produces: không có.

- [ ] **Step 1: Chụp Từ điển ở 360px, sáng và tối; đo cỡ chữ và kích thước vùng chạm**

Expected: danh sách các dòng dưới 44px hoặc chữ dưới 16px, ghi vào ghi chú.

- [ ] **Step 2: Viết test cho từng dòng đã ghi nhận, chạy thất bại**

- [ ] **Step 3: Sửa (cỡ chữ thân 16px, vùng chạm 44px, khoảng cách theo thang)**

- [ ] **Step 4: Chạy test, build; kiểm tra ảnh chụp**

- [ ] **Step 5: Commit**

```bash
git commit -am "Từ điển: cỡ chữ thân 16px, vùng chạm 44px"
```

---

## Phase 6: Trang Hồ sơ (vấn đề 7)

### Task T13: Khảo sát và sửa Hồ sơ

**Files:**
- Modify: `pages/Profile.tsx`
- Test: `pages/Profile.test.tsx` (nếu cần)

**Interfaces:**
- Consumes: số liệu thống kê đã có.
- Produces: không có.

- [ ] **Step 1: Chụp Hồ sơ ở 360px và 1440px, sáng và tối**

- [ ] **Step 2: Viết test cho các điểm đã ghi nhận (thứ bậc số liệu, vùng chạm, cỡ chữ)**

- [ ] **Step 3: Sửa theo đúng các điểm đã ghi nhận**

- [ ] **Step 4: Chạy test, build**

- [ ] **Step 5: Commit**

```bash
git commit -am "Hồ sơ: thứ bậc số liệu, vùng chạm, cỡ chữ"
```

---

## Phase 7: Toàn cục (vấn đề 7)

### Task T14: Thang cỡ chữ chung

**Files:**
- Modify: `index.css` (thang cỡ chữ), các component dùng `text-xs` và `text-sm` làm chữ thân.
- Test: `src/typeScale.test.ts` (tạo mới: đếm và kiểm chỗ dùng `text-xs` cho chữ thân).

**Interfaces:**
- Consumes: quyết định D1.
- Produces: không có.

- [ ] **Step 1: Chờ quyết định D1 (xem dưới)**

Không làm task này nếu D1 chưa được duyệt.

- [ ] **Step 2: Viết test đếm, chạy thất bại**

Hiện có 20 chỗ `text-xs` và 100 chỗ `text-sm`.

- [ ] **Step 3: Đưa chữ thân lên 16px theo đúng quyết định D1; chữ phụ giữ 14px hoặc 12px**

- [ ] **Step 4: Chạy test, build; chụp 120 ảnh và so với mốc**

- [ ] **Step 5: Commit**

```bash
git commit -am "Thang cỡ chữ: chữ thân 16px theo BRAND"
```

### Task T15: Kiểm tra cuối

**Files:**
- Modify: `TASKS.md`, `CONTENT_STATUS.md` (cuối phiên, theo CLAUDE.md)

**Interfaces:**
- Consumes: mọi task trước.
- Produces: không có.

- [ ] **Step 1: Chạy `npm test && npm run build`**

Expected: PASS.

- [ ] **Step 2: Chụp 120 ảnh, so với `scratchpad/before`, kiểm tra từng trang**

Expected: không lỗi console, không chuyển hướng ngoài ý muốn, không tràn ngang ở 360px.

- [ ] **Step 3: Chạy Hallmark/Unslop audit lại (chỉ chẩn đoán)**

Expected: báo cáo mới; so số vấn đề với báo cáo đầu.

- [ ] **Step 4: Cập nhật `TASKS.md`, tóm tắt đã xong / cần quyết định / phiên sau**

---

## Quyết định cần chủ dự án duyệt

- **D1. Cỡ chữ thân.** SPEC yêu cầu tối thiểu 16px, nhưng nhiều chỗ đang dùng 14px. Đề xuất: chữ thân (tên, mô tả) 16px; chữ phụ (ghi chú, nhãn đếm) giữ 14px. Nếu không đồng ý, T14 đổi thành "chỉ chỉnh chỗ bị khuất".
- **D2. Thứ tự Hôm nay.** Đề xuất: kế hoạch lên trước, lưới tính năng xuống dưới (T1, T2). Đây là thay đổi bố cục, không đổi tính năng.
- **D3. Menu máy tính.** Đề xuất: giữ mọi mục, chỉ nhóm thành ba khối có tiêu đề (T11). Không bỏ mục nào, đúng SPEC mục 3.

## Thứ tự và cách làm

- Thứ tự: T0 → Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5 → Phase 6 → Phase 7 → T15.
- Đề xuất cách thực hiện: **Native** (mình làm trực tiếp trong phiên này). Các task dùng chung `Roadmap`, `Layout` và thang cỡ chữ, nên cần làm tuần tự và giữ ngữ cảnh. Chi phí thấp hơn subagent. Mỗi task vẫn có test và ảnh chụp, nên lỗi được bắt ngay.
- Các task T8, T12, T13 phụ thuộc khảo sát, nên có thể điều chỉnh sau khi chụp.

## Self-review

- Spec coverage: 8 vấn đề → T1–T2 (2), T3 (3), T5–T6 (4), T10 (1), T11 (6), T14 + T4 (7), T9 (8), T7 (5). Khớp.
- Thứ tự ưu tiên của chủ dự án: Hôm nay (T1–T4) → Lộ trình (T5–T6) → Bài học (T7–T9) → Luyện tập (T10–T11) → Từ điển (T12) → Hồ sơ (T13). Khớp.
- Phạm vi: không thêm, không bớt tính năng; không đổi font/màu/icon/linh vật.
- Chưa biết: màn bài học đã mở (T8) và Từ điển, Hồ sơ (T12, T13) chưa được xem kỹ; các task đó có bước khảo sát trước.
