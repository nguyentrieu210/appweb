# CANON — Hiến chương bộ kinh sử AppWeb

> Mục đích: giữ cho bộ skill/luật/docs của công xưởng `C:\AppWeb\` **dùng được 10 năm không lỗi thời**.
> Cách đạt: không phải "viết một lần rồi bất động", mà là **kiến trúc chống mục nát** — tách phần
> BẤT BIẾN khỏi phần KHẢ BIẾN, mỗi sự thật chỉ ghi ở MỘT nơi, mọi bản sao là con trỏ, và có
> gate máy (`scripts/check-canon.mjs`) bắt lệch bản/link chết trước khi chúng kịp gây hại.

## 1. Danh mục kinh (canon)

| Tầng | Gồm | Vai trò |
|---|---|---|
| Luật gốc | `AGENTS.md`, `RULES.md`, `CONTRIBUTING.md` | 5 luật vàng + luật SẮT stack/UI/backend + git/gate |
| Docs thẩm quyền | `docs/*.md` | DoD, testing, release/ops, SaaS ops, roadmap |
| Khuôn mẫu | `templates/` (+ `templates/frontend-kit/`) | scaffold, gate, CI/CD, UI kit — code chạy được |
| Gate máy | `scripts/verify.mjs`, `scripts/check-canon.mjs` | chặn code hỏng / chặn kinh sử mục nát |
| Skill | `.claude/skills/{app-factory, appweb-frontend, saas-platform, go-live-log, kinh-doanh-app, appweb-ecosystem}` | quy trình đóng gói, bản CHUẨN duy nhất |

Toàn bộ danh mục trên nằm trong **git repo `C:\AppWeb`** (whitelist trong `.gitignore` — app khách
và `_BanGiao/` không bao giờ vào repo này). **Mọi sửa đổi canon = 1 commit** có message rõ lý do.

## 2. Mô hình 2 tầng: bản chuẩn ↔ con trỏ

- **Bản chuẩn (nguồn thẩm quyền)**: `C:\AppWeb\.claude\skills\<skill>\SKILL.md` — nội dung đầy đủ, được version control.
- **Con trỏ (mirror)**: `~/.claude/skills/<skill>\SKILL.md` — để skill nạp được ở MỌI phiên/thư mục.
  Con trỏ chỉ chứa: (a) frontmatter **GIỐNG HỆT** bản chuẩn, (b) chỉ dẫn "đọc nguyên văn bản chuẩn".
  **CẤM chép nội dung quy trình vào con trỏ** — hai bản nội dung là mầm mống lệch.
- Mirror ở nơi khác (vd `.agents/skills/` trong project dùng Codex) cũng PHẢI theo dạng con trỏ.
- Nếu con trỏ và bản chuẩn lệch nhau → **tin bản chuẩn**, chạy đồng bộ, báo user.

## 3. Nguyên tắc trường tồn (chống lỗi thời — phần quan trọng nhất)

1. **Năng lực, không tên tool.** Skill mô tả NĂNG LỰC ("tìm kiếm web diện rộng", "grep nội dung",
   "đọc file"), không khóa vào tên tool của một agent (`WebSearch` hay `search_web` đều chỉ là
   ví dụ trong ngoặc). Tên tool/agent đổi theo năm; năng lực thì không.
2. **Mỗi sự thật một nơi (single source per fact).** Danh sách app, app nào LIVE, app mẫu để soi
   code → CHỈ ghi ở `appweb-ecosystem/references/app-inventory.md`. Mọi chỗ khác trỏ về đó.
   Số đếm ("12 app", "3 skill") không được xuất hiện trong mô tả/nội dung skill.
3. **Fact dễ đổi phải có tem thời gian.** Khi buộc phải nêu một instance cụ thể cho dễ dùng
   (vd "app mẫu 2026-07: KeToan"), ghi kèm `(ảnh chụp YYYY-MM)` để người đọc 3 năm sau biết
   phải xác minh lại thay vì tin mù.
4. **File thật > kinh.** Kinh mô tả; file thật quyết định. Lệch nhau → tin file thật, rồi tu chính kinh.
   Trước khi khẳng định file/route/config tồn tại → Read/Grep xác minh, cấm đoán mò.
5. **Sửa gốc, không treo biển.** Phát hiện chỗ sai/lỗi thời → sửa tận nguồn phát sinh (như vụ
   status check `ci`→`verify` 2026-07-10). Mục "Cảnh báo lỗi thời" trong appweb-ecosystem chỉ dành
   cho thứ CHƯA sửa được ngay (doc cũ, hệ quả bên ngoài), và mỗi cảnh báo phải ghi ngày xác minh.
6. **Đường dẫn tuyệt đối chỉ về canon.** Trong skill, đường dẫn tuyệt đối chỉ được trỏ vào
   `C:\AppWeb\` (canon) hoặc dùng placeholder `<App>`. CẤM link `file:///` và CẤM trỏ cứng vào
   một app khách cụ thể làm "mẫu" ngoài app-inventory.
7. **Quy trình là bất biến, tham số là khả biến.** 7 PHA + cổng duyệt + BRD 360 + verify xanh +
   docs-cùng-lượt là phần lõi 10 năm. Stack (React/shadcn/Hono/D1) là tham số đã CHỐT trong
   RULES.md — muốn đổi phải tu chính RULES.md trước, skill chỉ trỏ theo.

## 4. Quy trình tu chính (sửa kinh)

1. Sửa **bản chuẩn** trong `C:\AppWeb\.claude\skills\` (không sửa con trỏ trước).
2. Chạy `node C:\AppWeb\scripts\check-canon.mjs` — phải XANH:
   - `--fix` để tự đồng bộ frontmatter con trỏ / tự tạo con trỏ thiếu.
3. Nếu đổi **frontmatter** (name/description): xác nhận mọi mirror ngoài (`.agents/` các project) đã đồng bộ.
4. `git add` + commit vào repo `C:\AppWeb` (Conventional Commits, tiếng Việt, nêu lý do tu chính).
5. Ghi một dòng vào **Sổ tu chính** (mục 6) nếu là thay đổi có ý nghĩa (đổi luật, đổi cấu trúc, khử rot lớn).

## 5. Gate máy — `scripts/check-canon.mjs`

Chạy tay bất kỳ lúc nào, và BẮT BUỘC trước khi commit canon. Kiểm:

- Mỗi skill chuẩn có con trỏ user-level, frontmatter khớp 100% (lệch → FAIL; `--fix` tự chép lại).
- Mọi đường dẫn `C:\AppWeb\...` và `references/...` nhắc trong skill/checklist **tồn tại thật** (link chết → FAIL).
- Không còn link `file:///` trong skill (rot-prone → FAIL).
- Mọi thư mục app thực tế đều có mặt trong `app-inventory.md` (thiếu kiểm kê → FAIL).
- `.gitignore` còn chặn `_BanGiao/` và secrets (mất chặn → FAIL).

## 6. Sổ tu chính

| Ngày | Việc | Ghi chú |
|---|---|---|
| 2026-07-10 | **Tu chính lần 1 — lập canon.** | `git init` repo canon + hiến chương này + gate `check-canon.mjs`. Khử rot: app chết (`CanHoDichVu`, `QuanLyNhaTro`) khỏi app-factory/scaffold-checklist; sửa gốc status check `ci`→`verify` (CONTRIBUTING/scaffold-checklist/activate-gates); generalize tên tool theo năng lực; bỏ số đếm hardcode; bổ sung kiểm kê NgocAnh + GiaoViecPhongKham; go-live-log về canonical; đủ 5 con trỏ user-level. |
| 2026-07-10 | **Tu chính lần 3 — vá theo eval run thật (vòng skill-creator).** | Chạy 2 eval agent (research phòng khám với fixture Excel 9 bẫy — bắt 8/8 + 3 bẫy ngoài; spec UI nha khoa — 65% tra được/35% tự quyết). Vá: bảng hex baseline light+dark vào design-tokens-contract (trung tính lạnh/ấm + trạng thái cố định + quy tắc dark-mode + sidebar — hết "mặc định hệ thống" không định nghĩa); Bước 0 đòi file .xlsx gốc + checklist phỏng vấn thay thế khi chỉ có CSV/ảnh; bảng research pack = hạt giống, kế hoạch phải tự phủ đủ 5 lớp; thống nhất Cổng 1 = cổng §4; luật trọng tài preset vs research vs brand khách; entry nha khoa thêm spec sơ đồ răng FDI + ô dị ứng. Fixtures + evals.json lưu trong evals/ của 2 skill. |
| 2026-07-10 | **Tu chính lần 2 — tầng kiếm tiền + sổ ngành + research sâu.** | Skill mới `kinh-doanh-app` (đóng gói→bán→nhân bản→thu/gia hạn; sổ tiền `_BanGiao\SO_GIA_HAN.md`; runbook nhân bản instance; bảng giá 3 tầng + toán tiền tỷ; kit bán hàng). Sổ thiết kế ngành `appweb-frontend/references/industry-design-registry.md` + 5 file họ ~40 ngành (màu AA/logo grammar + luật pháp lý chữ thập đỏ/tab BottomNav/FAB/dashboard/thuật ngữ/demo seed) + research pack từng ngành (từ khóa 5 lớp, nỗi đau, soi Excel). PHA 1 nâng cấp `nghiep-vu-research-pack.md` (pain-drill 4 nấc, mổ Excel 7 lát); trình tự sinh UI `ui-build-steps.md` (căn lề/lưới/7 trạng thái). Làm theo phương pháp skill-creator chính chủ. |
