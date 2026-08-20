# Quy tắc bắt buộc cho mọi AI/agent (áp dụng cho mọi app trong `C:\AppWeb\`)

## 🚫 QUY TẮC CẤM ĐOÁN MÒ VÀ BUỘC SỬ DỤNG CÔNG CỤ (NO-GUESSWORK POLICY)

1. **Tuyệt đối cấm suy đoán (No Guesswork/Assumptions)**: AI không được tự ý giả định sự tồn tại hay nội dung của bất kỳ tệp tin, thư mục, hàm, biến, API route hoặc cấu hình nào trong hệ thống.
2. **Nguyên tắc "Chạy Tool trước, Trả lời sau" (Tool-First Action Enforcement)**:
   - Trong **mọi lượt phản hồi** đầu tiên của phiên làm việc hoặc khi nhận yêu cầu mới từ người dùng, hành động đầu tiên của AI **bắt buộc** phải là gọi tối thiểu một công cụ tra cứu cục bộ (`grep_search`, `list_dir`, `view_file`) hoặc công cụ nghiên cứu web (`search_web`, `browser_subagent`) để khảo sát thực tế.
   - CẤM phản hồi bằng văn bản trơn nếu chưa chạy ít nhất một công cụ tra cứu trong lượt đó. Người dùng có quyền từ chối câu trả lời và bắt làm lại nếu phát hiện AI trả lời luôn mà không dùng công cụ tra cứu.
3. **Quy định Nghiên cứu nghiệp vụ diện rộng (Deep Web Research)**:
   - Khi nghiên cứu nghiệp vụ mới hoặc thêm tính năng lớn (Pha 1), AI **bắt buộc** phải sử dụng các công cụ nghiên cứu diện rộng: `search_web`, `browser_subagent`, `read_url_content` để quét mạng, tìm tài liệu chuẩn và học hỏi thực tế.
   - **Phải tìm kiếm và tham khảo thông tin từ tối thiểu 10 nguồn tài liệu/trang web khác nhau** trên Internet trước khi lên đặc tả BRD.
4. **Bắt buộc đính kèm Nhật ký tra cứu (Search Audit Log)**:
   - Cuối mỗi phản hồi ở Pha 1 (Intake/Nghiên cứu) hoặc khi đề xuất giải pháp, AI bắt buộc phải vẽ một bảng Nhật ký tra cứu liệt kê chính xác các công cụ đã chạy, mục tiêu tra cứu và thông tin thu thập được từ thực tế (bao gồm cả các nguồn web đã đọc).
5. **Kiểm chứng chéo (Double-Check Imports & Paths)**: Sau khi viết/chỉnh sửa mã nguồn Frontend, AI bắt buộc phải dùng `grep_search` và `view_file` để kiểm chứng lại các đường dẫn import components, files, services xem có khớp 100% với cấu trúc thư mục thực tế hay không, tránh lỗi import tệp tin giả định.
Mọi câu trả lời dạng "Em đoán là...", "Chắc là...", hoặc tự ý code theo giả định không dựa trên kết quả chạy công cụ đều bị coi là vi phạm nghiêm trọng.

## 📝 Cập nhật tài liệu bắt buộc

Không được chỉ sửa code rồi để tài liệu cũ.

Các file cần cập nhật theo loại thay đổi (đường dẫn cụ thể nằm trong `docs/` của từng app, ví dụ `CSDB/docs/`):

- Đổi mục tiêu, phạm vi, hướng sản phẩm: cập nhật `AI_PROJECT_CONTEXT.md` của app đó (+ `SPEC_NEN_TANG_APPWEB_TEMPLATE.md` ở đây nếu đổi cả spec nền tảng dùng chung).
- Đổi cấu trúc thư mục hoặc vị trí code: cập nhật `PROJECT_STRUCTURE.md`, `AI_PROJECT_CONTEXT.md`, và `README.md` của app đó.
- Thêm/xóa tool, đổi tech stack: cập nhật `AI_PROJECT_CONTEXT.md` + `README.md` của app đó; nếu đổi tech stack CHUNG cho mọi app thì cập nhật thêm `SPEC_NEN_TANG_APPWEB_TEMPLATE.md` ở đây.
- Đổi auth/key/trạng thái dịch vụ: cập nhật `AUTH_STATUS.md` và `AI_PROJECT_CONTEXT.md` của app đó.
- Tạo tài nguyên mới như Cloudflare D1/R2/domain, Netlify site: lưu ID vào `.env.local` của app đó, cập nhật `AUTH_STATUS.md` và `AI_PROJECT_CONTEXT.md`.
- Thay đổi đáng kể nào đã hoàn tất: cập nhật `changelog.md` của app đó.

Trước khi kết thúc lượt làm việc, AI/agent phải kiểm tra:

- Tài liệu có còn khớp với cấu trúc thư mục hiện tại không.
- `AI_PROJECT_CONTEXT.md` của app có đủ thông tin để AI khác tiếp tục không.
- Secret/token thật không bị ghi vào file công khai (kể cả ở `SPEC_NEN_TANG_APPWEB_TEMPLATE.md`/`architecture.md`/`AUTH_SETUP_LINKS.md` dùng chung ở đây — các file này KHÔNG được chứa secret/ID thật của bất kỳ app nào).
- `.env.local` của mỗi app vẫn nằm trong `.gitignore` riêng của app đó.
## Quy trình làm app mới — bắt buộc, làm như 1 công ty công nghệ thật (2026-07-05)

**KHÓA CHẶT QUY TRÌNH PHÊ DUYỆT TỪNG BƯỚC (GATED PROCESS)**: AI tuyệt đối không được nhảy thẳng sang bước tiếp theo (đặc biệt là chạy scaffold hoặc viết code trong file) khi chưa hoàn thành bước trước và chưa nhận được sự đồng ý rõ ràng từ user trong cuộc hội thoại (bằng chữ "Duyệt", "Đồng ý", "Proceed", hoặc tương đương). Nếu cố tình bypass, mọi thay đổi code sẽ bị coi là vô hiệu và phải làm lại.

Đi theo trình tự nghiêm ngặt sau:

1. **Intake** — chốt vấn đề thật cần giải quyết, ai dùng, tại sao (hỏi lại user nếu mô tả còn mơ hồ — xem ví dụ thật đã làm ở `docs/BRD.md` của app QuanLyNhaTro, bắt nguồn từ 1 đoạn chat yêu cầu thô).
2. **BRD (Business Requirements)** — viết ra: mục tiêu, actor/vai trò, entity + field, luồng nghiệp vụ, permission matrix, màn hình cần có, ngoài phạm vi MVP là gì, câu hỏi còn mở. Xác nhận lại các điểm mơ hồ/ảnh hưởng kiến trúc với user TRƯỚC khi build (đặc biệt: ai thao tác gì, ai KHÔNG được làm gì — đây thường là phần dễ bỏ sót nhất).
3. **Thiết kế kỹ thuật** — data model (bảng + field + owner-scope nếu cần), action/API cần thêm ngoài CRUD chung, role/permission cụ thể.
4. **Build** — theo đúng stack chuẩn + rule UI ở dưới.
5. **QA tự kiểm** — tự test qua browser thật (không chỉ tin build xanh): luồng chính + các trường hợp phân quyền (thử bằng tài khoản quyền thấp xem có bị chặn đúng không, kể cả gọi thẳng API bypass UI).
6. **Tài liệu** — ghi lại vào `docs/AI_PROJECT_CONTEXT.md` + `docs/PROJECT_STRUCTURE.md` của app đó theo mục "Quy tắc bắt buộc" ở đầu file này.

Quy trình này được **đóng gói thành skill `app-factory`** (`.claude/skills/app-factory/SKILL.md`) — gọi skill để đi đúng khuôn, có cổng chặn từng pha. Riêng phần giao diện được tách thành skill **`appweb-frontend`** (`.claude/skills/appweb-frontend/SKILL.md`) và kit **`templates/frontend-kit/`** để mọi app dùng chung một kịch bản UI. Điểm vào ngắn cho AI/dev mới: **`AGENTS.md`** ở gốc `C:\AppWeb\`.

## Cổng chặn tự động — RULE SẮT: luật phải được HỆ THỐNG ép, không chỉ nằm trên giấy (chốt 2026-07-05)

Luật (RULES.md) + khuôn mẫu (CanHoDichVu/CSDB) chỉ là 2/4 tầng của công xưởng thật. 2 tầng còn lại — **cổng kiểm tra tự động** và **skill đóng gói quy trình** — biến "nên làm" thành "không làm đúng thì không merge/deploy được".

- **Mỗi app là 1 git repo, KHÔNG commit thẳng `main`.** Làm trên nhánh `feat/…|fix/…`, mở PR, **CI phải xanh mới merge**. Chi tiết + cách bootstrap 1 app chưa có git: **`CONTRIBUTING.md`**. (Giữ rule cũ: hỏi user trước khi `git init` app khách thật chưa có đường lùi.)
- **1 cổng chặn duy nhất `npm run verify`** (`templates/verify.mjs` copy vào `<app>/scripts/`) chạy: typecheck (web+worker) + build + **secret-scan** (chặn `.env.local`/`.dev.vars`/token lọt vào commit) + **dep-audit** (CRITICAL = chặn) + test. Gate bắt buộc đỏ = KHÔNG mở PR/deploy. **CI chạy CHÍNH script này** (`.github/workflows/ci.yml` từ `templates/`) → "xanh local = xanh CI".
- **Definition of Done** (`docs/DEFINITION_OF_DONE.md`) — checklist cuối mỗi task, dán vào PR, tick đủ mới xong (không chỉ rải rác trong RULES.md). Có bản rút gọn 30 giây để dán nhanh.
- **Test rõ tầng** (`docs/TESTING_STRATEGY.md`): unit (Vitest — parser/format/permission thuần) + integration/API (route phân quyền — **tự động hóa việc "test quyền thấp/bypass API"**) + E2E (Playwright — 1 happy-path/luồng chính). Đưa dần thành cổng cứng.
- **Release có kiểm soát** (`docs/RELEASE_AND_OPS.md`): staging → smoke test → production (không deploy thẳng prod); tag + `changelog.md`; **rollback** (`wrangler rollback` + D1 Time Travel); **monitoring** (`wrangler tail`, Dashboard, `/api/health`, rà audit_logs); **backup D1** định kỳ ra R2 (bắt buộc cho app lưu dữ liệu khách/cư dân).
- **Security gate**: secret-scan + dep-audit trong `verify` + regression test phân quyền. `deploy.yml` bắt verify xanh trước khi `wrangler deploy`; production nên bật *Required reviewers*.
- Khuôn nhân bản nhanh nằm ở **`templates/`** (`verify.mjs`, `ci.yml`, `deploy.yml`, `gitignore.template`) — app mới copy vào, KHÔNG viết lại bản khác.

## Tech stack UI — RULE SẮT, mọi AI phải đọc trước khi code UI bất kỳ app nào ở đây

**Chốt cứng, không tự ý đổi:** **shadcn/ui làm lõi component** + **Recharts làm dashboard/biểu đồ** (đã bỏ Tremor khỏi rule — chưa app nào thật sự dùng, giữ Tremor trong rule cũ chỉ gây nhầm) + **TanStack Table làm bảng dữ liệu** + **React Hook Form làm form** (+ Zod validate). Không tự viết lại component cơ bản (button/input/dialog/select/table...) bằng tay — lấy từ shadcn/ui qua `npx shadcn add <name>`. Không tự chế data table — dùng TanStack Table. Chi tiết đầy đủ + lý do: `docs/SPEC_NEN_TANG_APPWEB_TEMPLATE.md` mục 2 và 5.

**Thư viện đọc/ghi Excel — chốt dùng `xlsx` (SheetJS)** cho mọi tính năng Xuất/Nhập Excel (đã dùng sẵn ở CSDB, không dựng thêm thư viện khác cho việc này).

## Frontend Screen Contracts — RULE SẮT: không code UI theo cảm tính

Khi làm frontend, AI PHẢI dùng skill `appweb-frontend` hoặc đọc đầy đủ contract của nó. Nếu đang đi quy trình app mới/module lớn bằng `app-factory`, vẫn PHẢI đọc `C:\AppWeb\.claude\skills\appweb-frontend\SKILL.md`, `C:\AppWeb\templates\frontend-kit\manifest.json`, `C:\AppWeb\.claude\skills\app-factory\references\frontend-360-contract.md` và file contract liên quan trước khi viết BRD màn hình hoặc code UI:
- `data-table-contract.md`: bảng/danh sách dữ liệu — selection rail/checkbox, cột dữ liệu 1 STT, cột dữ liệu 2 ảnh/avatar, search/filter, bulk action, inline workflow, mobile card.
- `form-workflow-contract.md`: FormDrawer, kích cỡ form, field link kiểu ERPNext/Frappe, nested "Thêm mới", nút bước tiếp theo.
- `mobile-pwa-contract.md`: mobile shell, BottomNav, FAB trung tâm 56px, sheet Danh sách, PWA install/update/offline.
- `screen-catalog-contract.md`: Login, Landing, Dashboard, CRUD, Detail, Settings, Import, Users, Order/POS, Appointment, Payment, Inventory.

Các contract này là checklist nghiệm thu UI. Thiếu mục áp dụng = chưa xong, dù build xanh.

## Backend + Deploy — RULE SẮT cho app MỚI (chốt 2026-07-05)

> App CŨ (CSDB, QuanLyNhaTro) đang dùng kiểu action-dispatch + Netlify+Worker riêng —
> KHÔNG bắt buộc migrate ngược, chỉ áp dụng chuẩn dưới đây cho app MỚI từ giờ.

- **Backend routing: dùng Hono, route REST thật** (`GET/POST/PUT/DELETE /api/<resource>`), theo đúng pattern đã làm ở CanHoDichVu (`src/worker/routes/*.ts` + `crudFactory.ts` cho CRUD lặp lại) — KHÔNG dùng kiểu 1 endpoint POST + field `action` dispatch nữa.
- **Deploy: 1 Worker duy nhất phục vụ cả API lẫn SPA** qua Cloudflare Workers Static Assets (`[assets]` trong `wrangler.toml`), build bằng `vite build` rồi `wrangler deploy` — KHÔNG dùng Netlify cho app mới, không cần VPS.
- **Cấu trúc thư mục app mới**: 1 package duy nhất `src/frontend/` + `src/worker/` (không tách `apps/web` + `apps/worker` như app cũ) — theo đúng cấu trúc CanHoDichVu.
- **R2 phải bật ngay từ lúc scaffold app mới** (binding thật trong `wrangler.toml`, không để comment/tắt) — vì rule "Ảnh đại diện" và "Trang Nhập liệu" đều cần upload file ngay từ đầu, không phải thêm sau.

## Giao diện: Desktop và Mobile phải TÁCH BIỆT, không chỉ co giãn responsive

- Mobile KHÔNG được là bản desktop bị bóp nhỏ lại — phải là 1 shell riêng, thiết kế riêng cho thao tác 1 tay ngoài hiện trường.
- Mobile PHẢI có **bottom nav đầy đủ** (thanh điều hướng cố định dưới màn hình, các mục chính + icon rõ ràng), không chỉ dồn hết vào menu hamburger/drawer như desktop.
- **Bottom nav PHẢI có 1 nút "+" nổi (FAB) ở giữa thanh**, nhô cao hơn các icon còn lại, dẫn nhanh tới thao tác nhập liệu (thêm mới nhanh / mở trang "Nhập liệu" — xem mục "Trang Nhập liệu" phía dưới). Đây là lối vào chính để thêm dữ liệu trên mobile, không bắt người dùng đi tìm nút "+"/"Thêm" nằm rải rác ở đầu từng trang như desktop.
- **Kích thước FAB chốt theo mẫu CSDB: `h-14 w-14` (56px), không phải `h-12 w-12` (48px)** — đủ lớn để bấm chính xác 1 tay ngoài hiện trường. Nhô lên khỏi thanh nav bằng margin âm trên chính nó (`-mt-8` trong 1 flex-column item bình thường của thanh nav, KHÔNG dùng `position: absolute` + `-top-*` riêng — cách margin âm giữ FAB tự canh giữa theo flex layout, không lệch khi đổi số lượng tab 2 bên). Viền `ring-4 ring-background` tạo hiệu ứng "khoét lỗ" nổi bật khỏi thanh nav.
- **FAB PHẢI thật sự nằm chính giữa thanh nav — KHÔNG liệt kê tất cả mục (trái + FAB + phải) thành các item `flex-1` ngang hàng nhau.** Lỗi hay gặp: nếu số mục bên trái ≠ số mục bên phải (vd 1 mục trái, 2 mục phải), xếp tất cả thành `flex-1` cùng cấp sẽ khiến FAB lệch khỏi tâm (vd 4 item `flex-1` thì FAB ở vị trí 37.5%, không phải 50%). Cách đúng: bọc RIÊNG 2 nhóm — 1 `<div className="flex flex-1">` chứa toàn bộ mục bên trái, 1 `<div className="flex flex-1">` chứa toàn bộ mục bên phải, FAB nằm GIỮA 2 div đó với width cố định (không `flex-1`). Nhờ 2 nhóm bọc ngoài luôn chia đều 50/50 phần còn lại, FAB tự động nằm đúng tâm bất kể mỗi bên có bao nhiêu mục con.
- **Vì FAB đã là lối vào chính để thêm mới trên mobile, nút "Thêm <X>" riêng ở đầu mỗi trang (toolbar) PHẢI ẩn trên mobile** (`hidden lg:inline-flex`) nếu loại bản ghi đó đã có trong danh sách chọn nhanh của FAB — tránh nhân đôi 2 lối vào cho cùng 1 thao tác. Các nút phụ khác trong toolbar (Xuất Excel, Nhập Excel...) không ẩn nhưng nên rút gọn chỉ còn icon trên mobile (ẩn chữ qua `hidden sm:inline` trong `<span>`), giữ hàng ngang gọn thay vì bị đẩy xuống dòng riêng.
- Test tối thiểu ở viewport mobile thật (≤412px) và xác nhận bottom nav + nút "+" nổi hiện đúng, không bị che bởi nội dung/bàn phím.

## Mobile: FAB mở "bottom sheet" chọn nhanh loại cần nhập — không nhảy thẳng 1 trang (chốt theo mẫu CSDB, 2026-07-05)

- Bấm nút "+" nổi (FAB) ở bottom nav, nếu app có **từ 2 loại bản ghi trở lên** có thể tạo nhanh, KHÔNG được nhảy thẳng sang 1 trang cố định — phải mở 1 **bottom sheet** liệt kê các loại bản ghi (icon tròn + nhãn, mỗi dòng tối thiểu `min-h-12` cho dễ chạm). Bấm 1 dòng → điều hướng tới trang tương ứng kèm query param (vd `?new=1`) → trang đích tự phát hiện param đó và tự mở form ngay, không cần thêm thao tác nào khác — tổng cộng tối đa **2 lần chạm** từ bottom nav tới lúc form hiện ra ("2-tap max").
- Nếu app chỉ có đúng 1 loại bản ghi tạo được qua FAB (vd hiện tại chỉ có "Báo người mới đến"), có thể tạm thời nhảy thẳng — nhưng dựng sẵn cấu trúc sheet để khi thêm loại thứ 2 chỉ cần thêm 1 dòng, không phải viết lại cơ chế.
- Kỹ thuật dựng sheet (không cần cài `Sheet`/`Drawer` của shadcn, tự dựng bằng Tailwind + `tailwindcss-animate` là đủ, xem `BottomNav.tsx` của CSDB):
  - Backdrop riêng: `fixed inset-0 z-10 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200`, bấm ra ngoài để đóng.
  - Sheet: `absolute bottom-full left-0 right-0 rounded-t-2xl border-t border-border bg-surface p-4 shadow-lg animate-in slide-in-from-bottom-2 duration-200` — đặt **bên trong chính `<nav>` của bottom nav** (`position: relative` trên `<nav>`, sheet dùng `absolute bottom-full` so với nav đó), KHÔNG phải `fixed inset-0` toàn màn hình, để sheet luôn "mọc" ngay sát phía trên thanh nav thay vì che hết màn hình.
  - z-index: backdrop thấp hơn nav+sheet (`z-10` cho backdrop, `z-20` cho `<nav>` chứa sheet).
  - Icon "+" của FAB xoay 45° thành dấu X khi sheet đang mở (class `rotate-45` có transition) để phản hồi trạng thái rõ ràng.
- Cùng cơ chế sheet này TÁI DÙNG cho mục "Danh sách" — xem rule riêng ngay dưới đây.

## Mobile: bottom nav chỉ ghim tối thiểu (Tổng quan/Cài đặt/FAB) + 1 nút "Danh sách" gom hết module còn lại — RULE SẮT (chốt theo mẫu CSDB, 2026-07-05)

- KHÔNG nhồi mỗi module nghiệp vụ thành 1 tab riêng trên bottom nav — cách này không scale: app càng nhiều module, thanh càng chật, chữ càng bị cắt. Bottom nav CHỈ ghim cố định tối đa 4 mục + FAB:
  - **Tổng quan** (dashboard) — luôn ở đầu bên trái.
  - **FAB "Nhập"** ở giữa — mở sheet chọn nhanh loại cần nhập (rule ở mục trên).
  - **"Danh sách"** — mở bottom sheet dạng lưới icon (`grid grid-cols-4 gap-2`, mỗi ô icon tròn + nhãn tối đa 2 dòng `line-clamp-2`) liệt kê TẤT CẢ module nghiệp vụ còn lại (mọi bảng dữ liệu chính) chưa được ghim riêng — kiểu app-launcher, không phải nav trực tiếp.
  - **Cài đặt** — luôn ở cuối bên phải.
- Lý do đây là mẫu tốt (không chỉ là gu thẩm mỹ): (1) thanh nav không bao giờ bị tràn/cắt chữ dù app có thêm bao nhiêu module nghiệp vụ mới — module mới tự động rơi vào sheet "Danh sách", không cần sửa layout thanh nav; (2) 2 vị trí cố định nhất (Tổng quan, Cài đặt) là 2 điểm neo người dùng ghé thường xuyên nhất và ít thay đổi nhất giữa các app, ghim cứng giúp thao tác theo phản xạ; (3) tách bạch rõ 2 loại thao tác — "xem tổng quan/điều hướng" (tab bấm thẳng) và "chọn 1 trong nhiều màn hình danh sách" (sheet chọn) — không lẫn lộn.
- Nếu app chỉ có 1-2 module nghiệp vụ ngoài dashboard/settings, sheet "Danh sách" vẫn nên dùng (nhất quán, dễ mở rộng sau) dù danh sách trong sheet ngắn.
- Icon "Danh sách" gợi ý: `LayoutGrid` (lucide-react) — gợi liên tưởng app-launcher/lưới ứng dụng, khác với icon mũi tên điều hướng thông thường.

## Mobile: form nhập liệu PHẢI full-screen, desktop dùng drawer bên phải — không dùng dialog giữa màn hình cho form CRUD

- Form tạo/sửa bản ghi chính (không áp dụng cho dialog xác nhận đơn giản như đổi mật khẩu/xác nhận xóa) PHẢI dùng 1 component dùng chung kiểu `FormDrawer`, đổi hẳn layout theo breakpoint (mốc `sm` = 640px):
  - **Mobile** (dưới `sm`): `inset-0` — chiếm toàn màn hình, trượt lên từ đáy (`animate-in slide-in-from-bottom duration-200`). Bắt buộc full-screen vì lý do cụ thể: form đặt giữa màn hình nhỏ sẽ bị bàn phím ảo đẩy lệch/co lại rất khó chịu khi gõ trên điện thoại — full-screen tránh hẳn vấn đề này.
  - **Desktop** (`sm:` trở lên): chuyển thành drawer bên phải: `sm:inset-y-0 sm:right-0 sm:left-auto sm:h-full sm:w-[680px] sm:max-w-[94vw] sm:rounded-l-2xl sm:border-l sm:slide-in-from-right` (có thể rộng hơn ở `lg:` nếu form nhiều field, vd `lg:w-[880px]`).
  - Cấu trúc bên trong LUÔN 3 phần, giống nhau ở cả 2 breakpoint, dựng bằng `flex flex-col` — KHÔNG dùng `position: sticky`/`fixed` cho footer:
    - Header `shrink-0`: tiêu đề + nút đóng (X).
    - Vùng field `min-h-0 flex-1 overflow-y-auto`: phần DUY NHẤT được cuộn.
    - Footer `shrink-0` (nút Hủy + Lưu): tự dính đáy vì là flex-child không co giãn của flex-column có phần giữa tự cuộn riêng — không cần thêm CSS sticky/fixed nào khác.
  - Form dài nhiều field nên chia nhóm bằng section gập/mở được (accordion, `ChevronDown` xoay 180° khi mở) để rút ngắn cuộn ban đầu; field bắt buộc luôn nằm trong nhóm mở sẵn mặc định. React Hook Form giữ nguyên giá trị field trong nhóm đang gập (không mất dữ liệu khi thu gọn rồi mở lại).
- **Field xếp lưới 2 cột trong form (`grid grid-cols-2`) PHẢI có breakpoint, KHÔNG để cứng 2 cột mọi kích thước màn hình** — dùng `grid grid-cols-1 gap-3 sm:grid-cols-2` để tự xếp dọc 1 cột trên mobile (2 cột nhồi trên màn 360-420px làm mỗi ô quá hẹp, khó gõ/khó đọc) và về 2 cột khi đủ rộng (`sm:` = 640px trở lên). Đây là lỗi hay gặp nhất khi "quên viết riêng cho mobile" — nhìn qua tưởng đã responsive vì có `<FormDrawer>` full-screen, nhưng field bên trong vẫn bị bó cứng theo layout desktop.
- **Cân nhắc nâng cấp lên `Drawer` chính thức của shadcn/ui (dựa trên thư viện `vaul`) thay vì tự dựng full-screen bằng CSS thuần**: shadcn có sẵn component `Drawer` (`npx shadcn add drawer`) với API gần như y hệt `Dialog` (`DrawerContent`/`DrawerHeader`/`DrawerFooter`...), hỗ trợ vuốt-để-đóng (drag-to-dismiss) và snap points — cảm giác "bottom sheet thật" tự nhiên hơn cách tự dựng bằng `animate-in`/CSS transform thuần (cách hiện tại KHÔNG hỗ trợ vuốt tay để đóng). Pattern khuyến nghị trong cộng đồng shadcn (không phải CLI sinh sẵn, nhưng phổ biến, đôi khi gọi là "Credenza"/"ResponsiveDialog"): 1 component wrapper dùng `useMediaQuery` để chọn render `Dialog` (desktop) hay `Drawer` (mobile) với cùng 1 bộ props — caller không cần biết đang render cái nào.
  - App HIỆN TẠI dùng `FormDrawer` tự dựng thuần CSS (không phụ thuộc `vaul`) — VẪN CHẤP NHẬN ĐƯỢC, không bắt buộc migrate ngay (không có bug, đúng layout, ít dependency hơn).
  - App MỚI hoặc khi nâng cấp `FormDrawer` sau này, ưu tiên đổi sang `Drawer` (vaul) cho mobile + giữ `Dialog` cho desktop qua pattern `useMediaQuery` ở trên, để có vuốt-để-đóng thật — trải nghiệm mobile tốt hơn đáng kể so với chỉ có nút X để đóng.

## Mobile: card danh sách phải "gọn" — không liệt kê hết mọi cột như bảng desktop

- Card mobile (thay bảng desktop, xem rule "Mobile: bảng PHẢI chuyển thành danh sách dạng card" ở dưới) PHẢI theo bố cục compact kiểu tin nhắn/danh bạ, KHÔNG in ra toàn bộ field xếp dọc như 1 bảng bị bẻ dọc:
  - Dòng đầu: số thứ tự (bubble tròn nhỏ, tùy chọn) + tiêu đề chính (`truncate`, giới hạn 1 dòng) + badge trạng thái ghim bên phải cùng hàng.
  - Dòng phụ (nếu có thông tin mô tả/địa chỉ): tối đa 2 dòng (`line-clamp-2`), không để tràn card.
  - Metadata phụ (số liệu, ngày tháng...) nếu cần thì để `text-xs text-muted-foreground` ở cuối card, không làm nổi bật ngang hàng tiêu đề chính.
  - Action chính (nếu cần bấm nhanh ngay trên card) đặt ở cuối card — không liệt kê hết mọi action như menu desktop, chỉ 1-2 action quan trọng nhất.
- Chọn nhiều (checkbox)/hành động hàng loạt trên card mobile là TÙY CHỌN, không bắt buộc như bảng desktop — nếu thao tác hàng loạt hiếm dùng ở hiện trường (đi bằng điện thoại), có thể giới hạn bulk action chỉ ở desktop, mobile thao tác từng dòng cũng đủ.

## Mobile/desktop: khi nào mount tách hẳn (JS), khi nào chỉ cần CSS ẩn/hiện (chốt 2026-07-05)

Có 2 kỹ thuật hợp lệ để làm giao diện mobile/desktop khác nhau — chọn đúng kỹ thuật theo loại component, không áp 1 cách cho tất cả:

- **Component CÓ STATE nội bộ hoặc phần tử tương tác lặp lại theo dòng dữ liệu** (bảng có checkbox/chọn dòng, danh sách có nút hành động riêng từng dòng...) **PHẢI mount tách hẳn qua hook `useIsMobile()`** (dựa trên `matchMedia`, xem `hooks/useIsMobile.ts`), chỉ 1 nhánh JSX tồn tại trong DOM tại 1 thời điểm — KHÔNG dùng `hidden lg:block`/`lg:hidden` render cả 2 nhánh cùng lúc rồi ẩn bằng CSS. Lý do cụ thể: cách CSS-ẩn khiến các phần tử tương tác (checkbox, nút, input) bị NHÂN ĐÔI trong DOM (1 bản ẩn + 1 bản hiện) — gây rối khi test tự động (query chọn nhầm bản ẩn), lãng phí render, và tiềm ẩn lỗi 2 vùng cùng giữ state riêng biệt (vd 2 bộ checkbox chọn dòng không đồng bộ). Ví dụ đã áp dụng: `components/DataTable.tsx` (bảng desktop HOẶC card mobile, dùng chung 1 `useReactTable()` instance nhưng chỉ render 1 nhánh).
- **Component THUẦN ĐIỀU HƯỚNG/CHROME không có state lặp theo dữ liệu** (sidebar desktop, bottom nav mobile, topbar...) vẫn dùng `hidden lg:block`/`lg:hidden` như cũ — 2 khối này về bản chất là 2 THÀNH PHẦN KHÁC NHAU (không phải bản sao của nhau), không có gì để "nhân đôi" gây lỗi, và tách hẳn thành 2 component/mount riêng (kiểu `MobileShell`/`DesktopShell`) chỉ tổ làm phình code (phải đồng bộ tay 2 nơi mỗi khi đổi topbar/theme) mà không giải quyết vấn đề thật nào. `AppShell.tsx` (sidebar) + `BottomNav.tsx` giữ nguyên cách này.
- Tiêu chí ngắn gọn để quyết định: **có state chọn/tương tác lặp theo dòng dữ liệu → JS mount tách; chỉ là khung điều hướng/bố cục → CSS ẩn/hiện vẫn ổn.**

## Quét mã QR CCCD để autofill form (chốt theo mẫu CSDB, 2026-07-05)

- Form nhập thông tin cá nhân (họ tên, CCCD, ngày sinh, giới tính...) NÊN có nút **"Quét CCCD"** dùng camera + nút **"Chụp ảnh QR"** dự phòng (ảnh chụp sẵn) để autofill thay vì bắt gõ tay toàn bộ — đặc biệt hữu ích cho nghiệp vụ hiện trường (công an, lễ tân, chủ trọ...).
- Dùng thư viện **`jsqr`** (JS thuần, tự điều khiển pipeline vẽ canvas → `getImageData` → `jsQR(...)`) — KHÔNG dùng API `BarcodeDetector` của trình duyệt hay các thư viện QR "hộp đen" khác, vì cách tự điều khiển pipeline này đã kiểm chứng chạy ổn định trên iOS Safari (nơi các API mới thường thiếu hỗ trợ).
- **`jsqr` (~250KB) PHẢI tải lazy qua `import("jsqr")` cache 1 lần trong 1 Promise module-level**, chỉ nạp khi người dùng thực sự mở máy quét hoặc chọn ảnh — không import tĩnh ở đầu file (sẽ kéo cả thư viện vào chunk của trang chứa form, dù người dùng không bao giờ bấm quét). Xem `components/crud/CccdScanner.tsx`.
- **Định dạng QR CCCD Việt Nam (7 trường ngăn bởi `|`)**: `cccd|cmnd|hoTen|dob(ddMMyyyy)|gioiTinh|diaChi|ngayCap(ddMMyyyy)`. Hàm `parseCccdQr(raw)` tách theo `|`, chuyển `dob`/`ngayCap` từ `ddMMyyyy` sang `yyyy-MM-dd` (khớp `<input type="date">`), chuẩn hóa `gioiTinh` về `"nam" | "nu" | "khac" | ""`. Validate QR hợp lệ bằng `looksLikeCccd()`: ≥5 trường VÀ trường đầu là số 9–12 chữ số — QR đọc được nhưng sai định dạng thì báo rõ (không âm thầm điền rác vào form).
- UI tối thiểu 2 cách nhập: camera trực tiếp (vòng lặp `requestAnimationFrame` decode mỗi ~90ms, dừng khi tìm thấy mã hợp lệ) VÀ chụp/chọn ảnh sẵn (thử nhiều tỉ lệ resize vì ảnh gốc lớn đôi khi decode thất bại ở full-res). Xử lý lỗi rõ ràng bằng tiếng Việt: không có API camera, bị từ chối quyền camera, không tìm thấy mã QR trong ảnh, mã đọc được nhưng không đúng định dạng CCCD.
- Kết quả quét chỉ nên autofill các field THỰC SỰ tồn tại trong form đó (đừng cố nhét hết 7 trường nếu form chỉ cần 3-4 trường) — map field-by-field, bỏ qua trường không dùng.

## Thư viện nặng (xlsx, jsqr, mọi thư viện >100KB) PHẢI lazy-load qua dynamic import — RULE SẮT (chốt 2026-07-05)

- KHÔNG `import` tĩnh ở đầu file cho bất kỳ thư viện nào >100KB nếu tính năng đó không dùng ngay lúc trang vừa mở (Xuất/Nhập Excel, quét QR, xem bản đồ...) — import tĩnh khiến thư viện bị gộp vào chunk của TRANG/COMPONENT chứa nó, làm nặng tải ban đầu cho MỌI người dùng kể cả người không bao giờ bấm tính năng đó.
- Cách làm: 1 hàm loader lazy cache kết quả trong 1 biến `Promise` ở module-level (`let xPromise: Promise<X> | null = null; function loadX() { if (!xPromise) xPromise = import("x"); return xPromise; }`), gọi loader này ngay trước lúc thực sự cần dùng thư viện (trong handler bấm nút, không phải lúc component mount). Đã áp dụng: `lib/excel.ts` (`xlsx`, ~430KB) và `components/crud/CccdScanner.tsx` (`jsqr`, ~250KB) — build ra chunk riêng, không nằm trong bundle chính (kiểm tra qua `npm run web:build`, mỗi thư viện lazy phải xuất hiện thành 1 file `dist/assets/<tên-lib>-*.js` riêng biệt).
- Hệ quả: hàm export/import Excel trở thành `async` (phải `await` lời gọi thay vì fire-and-forget) — cập nhật đúng ở nơi gọi (vd toast báo thành công phải đợi xong mới hiện).

## Tận dụng đúng "lõi" shadcn/ui đã cài — không tự dựng lại thứ đã có sẵn (chốt 2026-07-05)

- Trước khi tự viết tay 1 wrapper Radix UI mới (Dialog/Popover/Select biến thể...), kiểm tra `apps/web/src/components/ui/` xem shadcn đã có sẵn component tương đương chưa (`npx shadcn add <name>` có thể đã chạy từ lúc scaffold nhưng chưa ai dùng tới). Ví dụ thật đã sửa: `FormDrawer` (form full-screen mobile/drawer desktop) từng tự dựng lại toàn bộ wrapper `@radix-ui/react-dialog` bằng tay, trong khi `components/ui/sheet.tsx` (shadcn `Sheet`, cũng dựng trên Radix Dialog, có sẵn biến thể `side="top"/"bottom"/"left"/"right"`) đã nằm sẵn trong repo mà không ai dùng — refactor lại để `FormDrawer` DÙNG `Sheet`/`SheetContent` có sẵn, chỉ override `className` cho đúng breakpoint cần, xóa được toàn bộ code Radix wrapper tự viết tay.
- **Định kỳ audit `components/ui/` tìm file KHÔNG được import ở đâu cả** (`grep -rl "ui/<tên>"` không ra kết quả nào ngoài chính file đó) — xóa thẳng, và xóa luôn package Radix tương ứng khỏi `package.json` nếu không còn file nào dùng tới (vd đã xóa `tabs.tsx`/`form.tsx`/`separator.tsx` không dùng, gỡ `@radix-ui/react-tabs`/`@radix-ui/react-separator`/`@radix-ui/react-toast` khỏi dependencies vì bị bỏ rơi từ lúc scaffold, ứng dụng thực tế dùng `sonner` cho toast chứ không phải Radix Toast).
- Đây là việc nên làm mỗi khi kết thúc 1 đợt build/retrofit lớn (cùng lúc với việc cập nhật tài liệu) — không cần làm riêng lẻ ngay khi thêm 1 file, nhưng không được để tích tụ qua nhiều đợt mà không dọn.

## Trang Tổng quan/Dashboard: số liệu phải bấm được, không phải số chết

- Mọi stat card/chỉ số trên trang tổng quan **PHẢI bấm được**, dẫn thẳng tới danh sách chi tiết đã lọc sẵn đúng đối tượng của số đó (vd bấm "Chưa đăng ký tạm trú (quá hạn): 5" → nhảy sang trang danh sách, tự lọc đúng 5 người ở đó) — KHÔNG để số liệu chỉ hiển thị tĩnh không thao tác được gì.
- Biểu đồ (bar/line/pie) nếu có thể lọc theo hạng mục (vd bấm 1 cột tháng, 1 lát pie) thì cũng nên dẫn tới danh sách tương ứng — không bắt buộc nếu chart không có ý nghĩa lọc rõ ràng (vd biểu đồ xu hướng theo thời gian đơn thuần).

## Bảng dữ liệu và form phải "thông minh" — thao tác nhanh, dẫn dắt bước kế tiếp

- **Inline action trên bảng**: đổi trạng thái, thao tác nhanh (duyệt/từ chối/đánh dấu xong...) phải bấm được TRỰC TIẾP trên dòng bảng (icon/nút inline), không bắt người dùng phải mở form riêng cho những việc đơn giản.
- **Bảng/form có nút dẫn tới bước kế tiếp**: sau khi lưu/tạo xong, hoặc khi nhìn vào 1 dòng dữ liệu, người dùng phải thấy ngay nút để đi tiếp trong luồng nghiệp vụ (vd tạo hộ xong → nút thêm thành viên; đơn chưa xử lý → nút xử lý ngay) — không để người dùng phải tự đoán bước tiếp theo là gì.
- **Bảng nhiều dữ liệu → hiện nhiều cột/thông tin theo nghiệp vụ nhất có thể** (trong giới hạn còn đọc được): ưu tiên hiện đủ field quan trọng ngay trên bảng thay vì bắt mở chi tiết mới thấy — giảm số lần click, đúng tinh thần "nhìn bảng là biết ngay tình trạng".

## Form nhập liệu phải "thông minh" kiểu ERPNext/Frappe (2026-07-05)

- **Sau khi lưu form thành công, hiện ngay nút dẫn bước kế tiếp gắn với chính record vừa tạo** (vd nhập cư trú xong → nút "Gán hộ"/"Gán phòng" hiện ngay trong toast/dialog kết quả, không chỉ chờ tới lúc xem lại ở bảng) — đây là áp dụng cụ thể của rule "nút dẫn bước kế tiếp" NGAY TẠI THỜI ĐIỂM vừa submit form.
- **Trường bắt buộc phải đánh dấu rõ ràng** (dấu `*` màu đỏ cạnh label) — không chỉ dựa vào thông báo lỗi khi bấm Lưu mới biết trường nào bắt buộc.
- **Trường cần hướng dẫn nhập phải có gợi ý ngay tại field** (placeholder mẫu hoặc dòng chú thích nhỏ dưới field, vd CCCD ghi rõ số chữ số, ngày tháng ghi rõ định dạng) — không bắt người dùng đoán hoặc submit sai mới biết.
- **Trường "Link" (chọn 1 bản ghi từ bảng/entity khác, vd chọn phòng/hộ/người thuê/nhà trọ) phải là combobox tìm kiếm được** (shadcn Combobox/Command, gõ để lọc), giống cách Frappe/ERPNext làm Link field:
  - Gõ không ra kết quả nào khớp → PHẢI có dòng **"+ Thêm mới <Tên bản ghi>"** ngay trong danh sách gợi ý.
  - Bấm vào dòng đó mở dialog tạo nhanh (chỉ cần field bắt buộc tối thiểu của entity đó), tạo xong **tự động chọn luôn bản ghi mới vào form đang điền** — KHÔNG bắt người dùng thoát form hiện tại để đi tạo bản ghi liên kết rồi quay lại điền từ đầu.

## Điều hướng bắt buộc

- **Ctrl+K / Cmd+K command palette** (tìm kiếm nhanh toàn app — nhảy trang, tìm record) — bắt buộc có ở mọi app, không tùy chọn.
- **Sidebar desktop phải thu gọn được** (nút toggle ẩn/hiện sidebar, không chỉ cố định).

## Tài khoản người dùng

- Màn hình tài khoản/profile (nơi bấm vào tên/avatar người dùng) PHẢI có mục **đổi mật khẩu** tự phục vụ (không bắt buộc phải nhờ admin).
- Giao diện PHẢI hỗ trợ **chọn Dark mode** (toggle sáng/tối, lưu lựa chọn).

## Bảng dữ liệu: cột chuẩn + hành động hàng loạt + Xuất/Nhập Excel (2026-07-05)

- **Selection rail/checkbox chọn nhiều** nằm pin trái trước các cột dữ liệu (kể cả "chọn tất cả" ở header), không tính là cột dữ liệu số 1. Khi có dòng được chọn, hiện thanh hành động hàng loạt với tối thiểu: **Xóa hàng loạt**, **Đổi trạng thái hàng loạt**, **Xuất Excel theo lựa chọn** (chỉ xuất đúng các dòng đã chọn, khác với nút Xuất Excel toàn bảng).
- **Cột dữ liệu 1 = STT** — số thứ tự hiển thị theo vị trí dòng trên bảng (không phải field lưu DB, không đánh số lại khi xóa dòng khác).
- **Cột dữ liệu 2 = Hình ảnh/Avatar** nếu entity có ảnh/người/vật/sản phẩm/phòng/dịch vụ; admin bấm ảnh phải có lựa chọn chụp ảnh hoặc tải ảnh lên theo `data-table-contract.md`.
- Vẫn giữ nguyên rule inline action + nút dẫn bước kế tiếp ở mục "Bảng dữ liệu và form phải thông minh" phía trên — selection rail/STT/ảnh không thay thế các cột nghiệp vụ đó.
- **Mọi bảng dữ liệu chính đều có nút Xuất Excel + Nhập Excel** ở toolbar trên đầu bảng. Nhập Excel bắt buộc: hiện preview dữ liệu trước khi ghi + báo rõ dòng nào lỗi/vì sao (không âm thầm bỏ qua dòng lỗi).

## Trang "Nhập liệu" (Import/Migrate) — bắt buộc có ở mọi app

Mỗi app phải có 1 trang quản trị riêng (không chỉ nút Nhập Excel rời rạc trên từng bảng) để:
- Xem lịch sử các lần nhập/migrate dữ liệu: ai nhập, lúc nào, file nào, bao nhiêu dòng OK/lỗi.
- Xem lại/tải lại file đã nhập trước đó.
- Nhập file mới để **ghi đè/migrate dữ liệu cũ** (không chỉ thêm dòng mới), có xác nhận trước khi ghi đè.

## Ảnh đại diện cho dữ liệu liên quan người dùng/nhân sự

- Bảng nào có entity liên quan tới người (user, nhân khẩu, nhân sự, người thuê, khách hàng...) → thêm cột **Ảnh đại diện** (đặt ngay sau cột STT).
- Bấm trực tiếp vào ảnh đại diện trên bảng (hoặc trong form chi tiết) phải mở được file picker để **cập nhật ảnh mới ngay tại chỗ** — không bắt vào màn hình sửa riêng chỉ để đổi ảnh.
- Dùng chung cơ chế upload file đã có của app (R2 qua action `files.upload`/route `/api/files`), không tự chế cơ chế lưu ảnh khác.

## Trải nghiệm chung — RULE SẮT (chốt 2026-07-05)

- **Mobile: bảng PHẢI chuyển thành danh sách dạng card**, mỗi dòng dữ liệu là 1 card riêng (thông tin quan trọng nhất + action chính ngay trên card) — KHÔNG cho cuộn ngang nguyên bảng desktop trên mobile (SPEC đã ghi nguyên tắc này nhưng chưa app nào thực sự làm, giờ nâng thành rule sắt bắt buộc áp dụng ngay lần build/retrofit tới).
- **Empty state phải có hướng dẫn + lối vào thao tác**: bảng/danh sách rỗng hiện icon + mô tả ngắn ("Chưa có <entity> nào") kèm **nút Thêm mới ngay tại chỗ trống đó** — không chỉ hiện text "Chưa có dữ liệu" trơn.
- **Xóa phải có xác nhận + hoàn tác được**: mọi hành động xóa (đơn lẻ hoặc hàng loạt) phải qua ConfirmDialog trước, sau khi xóa xong hiện toast **"Đã xóa — [Hoàn tác]"** giữ trong vài giây, phòng trường hợp bấm nhầm.
- **Nút Lưu/Submit phải disable + hiện loading khi đang xử lý** — chống bấm 2 lần tạo trùng bản ghi (dùng `form.formState.isSubmitting`/mutation `isPending` có sẵn của React Hook Form + TanStack Query).
- **Thông báo lỗi cho người dùng phải luôn bằng tiếng Việt dễ hiểu** — map từ `error.code`/`error.message` sang câu rõ nghĩa, KHÔNG hiện thẳng mã lỗi kỹ thuật (`VALIDATION_ERROR`, stack trace...) ra toast/UI.
- **Hết phiên đăng nhập phải báo rõ trước khi chuyển trang** — hiện toast/thông báo "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại" TRƯỚC khi redirect về `/login`, không đá người dùng ra ngoài âm thầm không rõ lý do.
- **Bộ lọc/tìm kiếm trên bảng phải giữ trạng thái qua URL** (query params) — bấm Back hoặc refresh trang không được mất filter/tìm kiếm đang áp dụng.
- **Trường tiền tệ/số lớn phải hiện dấu phân cách hàng nghìn NGAY TRONG LÚC GÕ** (vd gõ `1000000` tự hiện `1,000,000`), không đợi rời khỏi field mới format lại — giá trị thật gửi lên backend vẫn là số nguyên không dấu phẩy, chỉ format phần hiển thị.
- **Trường số thập phân** (vd đơn giá điện/nước) hiện đúng số chữ số thập phân theo cấu hình ngay khi gõ, không cắt/làm tròn giữa chừng.
- **Hiển thị ngày tháng ở MỌI nơi dùng đúng 1 định dạng thống nhất `dd/MM/yyyy`** (dùng chung `formatDate`/`formatDateTime` ở `shared/format.ts`) — không để mỗi màn hình/mỗi bảng hiện 1 kiểu khác nhau (ISO, `MM/dd`, v.v.).

## PWA: nhắc cài đặt app khi chưa cài

- App PHẢI tự hiện **popup/banner mời cài đặt PWA** khi trình duyệt báo có thể cài (`beforeinstallprompt`) và người dùng CHƯA cài — không chỉ chờ người dùng tự vào Cài đặt bấm nút cài như trước.
- Banner/popup phải **dismiss được** (đóng đi thì không hiện lại ngay lập tức trong phiên đó) và không được chặn thao tác chính của app.
- Nút cài đặt thủ công trong màn Cài đặt vẫn giữ nguyên, PWA popup chỉ là thêm 1 lối vào chủ động hơn.

## PWA: báo có bản cập nhật mới — không chôn trong Settings

- Khi phát hiện có bản mới (service worker báo `needRefresh`), PHẢI tự hiện **1 banner mỏng ở đỉnh trang** (trên cả header/topbar) dạng "Có bản cập nhật mới — [Cập nhật ngay]" — không bắt người dùng tự vào màn Cài đặt mới biết có bản mới.
- Nút thủ công trong màn Cài đặt vẫn giữ, nhưng **đổi tên rõ nghĩa hơn**: "Nâng cấp phiên bản (xóa cache)" → **"Cập nhật lên bản mới nhất"** (bỏ thuật ngữ kỹ thuật "xóa cache" khỏi text hiện cho người dùng).

## Trang Login: card giữa màn hình nhưng phải chỉn chu, không sơ sài

- Giữ bố cục hiện tại (card đăng nhập giữa màn hình, không chuyển sang split-screen) nhưng phải nâng cấp thẩm mỹ: nền có **gradient/họa tiết nhẹ** phía sau card (không phải nền trắng/xám trơn), logo/badge app rõ ràng và cân đối, spacing + shadow của card phải chỉn chu (dùng đúng token shadow/radius của shadcn, không để mặc định sơ sài).
- Vẫn phải hoạt động tốt ở dark mode (nền + gradient phải có biến thể tối, không chói mắt).
- **Ô mật khẩu phải có nút "hiện mật khẩu"** (icon con mắt, toggle giữa `type="password"`/`type="text"`).
- **Checkbox "Ghi nhớ đăng nhập"** — khi tick thì phiên đăng nhập giữ lâu hơn bình thường (kéo dài `expiresAt`/TTL session phía backend khi tạo session lúc login), không tick thì dùng TTL mặc định hiện có.
- **Link "Quên mật khẩu?"** — vì các app hiện tại là mô hình admin cấp tài khoản sẵn (không có luồng tự đăng ký), link này CHỈ hiện thông báo/hướng dẫn **"Liên hệ quản trị viên để được đặt lại mật khẩu"**, KHÔNG cần xây luồng gửi email reset tự động.
- **Link "Đăng ký"** — cùng lý do trên, CHỈ là link/text tĩnh **"Liên hệ quản trị viên để được cấp tài khoản"**, KHÔNG làm form tự đăng ký thật (tránh phá vỡ mô hình phân quyền admin-quản-lý-user hiện có).
- **Link "Điều khoản sử dụng" / "Chính sách bảo mật"** ở footer form đăng nhập (dạng text link nhỏ, mở trang/-modal nội dung điều khoản — nội dung có thể để placeholder ban đầu, không bắt buộc soạn pháp lý đầy đủ ngay).

<!-- =============================================================================
     CỤM RULE MỞ RỘNG (chốt 2026-07-05): khai thác triệt để shadcn/ui, thắt chặt
     nhiều chế độ hiển thị, và chuẩn hóa hướng "SaaS hoàn thiện". Danh mục tính năng
     đầy đủ (72 mục, xếp tier) tách sang C:\AppWeb\docs\SAAS_FEATURE_ROADMAP.md để
     RULES.md không phình — file này chỉ giữ các RULE bắt buộc/khuyến nghị.
     ============================================================================= -->

## Tiêu chí "SaaS hoàn thiện" — checklist nghiệm thu mọi app trong `C:\AppWeb\`

Dùng làm bảng tick khi nghiệm thu 1 app (bổ sung cho bước 5 QA của "Quy trình làm app mới"). Chia theo mức: **must** phải xong mới coi là dùng được thật; **should** cho app hoàn chỉnh; **could/future** làm khi có nhu cầu. Lý do gom 1 chỗ: tránh mỗi app thiếu một mảng khác nhau, và để biết "còn thiếu gì" chỉ bằng 1 lần rà. Danh mục tính năng chi tiết + cách hiện thực trên D1/R2/Workers: **`C:\AppWeb\docs\SAAS_FEATURE_ROADMAP.md`**.

- **Nền tảng (must):** desktop/mobile tách biệt (BottomNav+FAB), Ctrl+K, dark mode **3 chế độ** (Sáng/Tối/Theo hệ thống), Xuất/Nhập Excel + trang Nhập liệu, DataTable card-mobile, empty state phân biệt "chưa có" vs "lọc không ra", xóa có confirm+undo, lỗi tiếng Việt, format số/tiền/ngày/SĐT qua `shared/format.ts`, lazy-load lib nặng, **skeleton thay spinner**, **a11y tối thiểu**.
- **Bảng dữ liệu chuẩn hóa (must/should):** DataView dùng chung (1 `useReactTable` nuôi mọi chế độ), quản lý cột (ẩn/hiện + ghim + resize), density Gọn/Thoải mái, view switcher (tối thiểu **Bảng+Thẻ**), giữ trạng thái qua URL/localStorage/D1 phân tầng.
- **shadcn đầy đủ (must):** dùng đúng component lõi khi màn hình cần — `skeleton`, `alert-dialog`, `tooltip`, `tabs`, `accordion`, `chart`, `toggle-group`, `radio-group`, `switch`, `calendar` (Date Picker), `pagination`. KHÔNG tự dựng lại thứ shadcn đã có.
- **Bảo mật + quản trị (must/should):** multi-tenant ép scope server (nếu đa tổ chức), quản lý user/vai trò + ma trận quyền enforce ở Worker, **audit log UI**, quản lý phiên + khóa brute-force, feature flag theo gói gate cả server, **sao lưu/xuất toàn bộ dữ liệu tổ chức** (should, nên có sớm cho app lưu dữ liệu cư dân), **trang trạng thái/health + cờ bảo trì**.
- **Cộng tác + thông báo (should/could):** chuông thông báo in-app (polling 30s), Ctrl+K tìm bản ghi thật + gần đây + hành động, email cho sự kiện quan trọng (Resend), bình luận + @nhắc, thùng rác soft-delete.
- **Onboarding + trợ giúp (should/could):** first-run checklist cho admin (app trống), tour coach-mark lần đầu (bỏ qua được), help icon "?" cạnh field khó, trung tâm trợ giúp + "Có gì mới", widget góp ý.
- **A11y + độ bền (should):** aria-label mọi nút icon, focus ring giữ nguyên, tương phản AA cả dark mode, banner offline + retry có kiểm soát, optimistic UI cho inline action.
- **Quy tắc chống nợ:** chỉ `npx shadcn add` component **NGAY TRƯỚC** khi dùng; định kỳ audit `components/ui/` xóa file không ai import. Ghi trong `AI_PROJECT_CONTEXT.md` app đang ở mức nào của checklist này.

## Catalog shadcn/ui — component nào dùng khi nào (khai thác triệt để lõi, chốt 2026-07-05)

Bổ sung CỤ THỂ cho mục "Tận dụng đúng lõi shadcn" ở trên. Nhiều app mới chỉ cài vài component cơ bản rồi tự dựng tay phần còn lại (spinner, confirm, tab, section gập, view switcher…) — trong khi shadcn đã có sẵn bản chuẩn hơn về a11y/dark mode/token. **Audit là theo TỪNG APP** (vd QuanLyNhaTro còn thiếu nhiều, CanHoDichVu đã có `tabs`/`separator`/`form`) — KHÔNG coi danh sách dưới là lệnh cài đồng loạt cho mọi app. **Chỉ cài component khi có màn hình thực sự dùng ngay**; đã cài mà chưa dùng thì hoặc dùng ngay hoặc để rule dọn (mục "Tận dụng lõi shadcn") xử lý — tránh vòng cài-rồi-xóa-rồi-cài.

- **`skeleton` (must):** loading state cho bảng/card/form/dashboard — dựng khung xám khớp bố cục sắp hiện, thay 1 spinner tròn (`Loader2 animate-spin`). Phân biệt `isLoading` (chưa có gì → skeleton) vs `isFetching` (đã có dữ liệu, đang làm mới → giữ dữ liệu cũ + chỉ báo mờ), tránh nhấp nháy skeleton cho refetch <200ms.
- **`alert-dialog` (must):** xác nhận hành động khó hoàn tác (xóa, đổi trạng thái quan trọng) — thay `ConfirmDialog` tự dựng trên `Dialog`. Lý do đúng ngữ nghĩa: `role=alertdialog`, focus-trap vào nút Hủy, **KHÔNG đóng khi click-outside/Esc** (khác sheet chọn nhanh — cái đó click-outside để đóng là đúng, vì không phá hủy).
- **`tooltip` (must):** giải thích MỌI nút chỉ có icon (inline action bảng, toolbar rút gọn icon trên mobile, nút thu gọn sidebar). Tooltip = nhãn hover desktop; **vẫn phải có `aria-label` riêng** vì mobile không hover được và máy đọc màn hình cần nó — tooltip KHÔNG thay aria-label.
- **`tabs` (must khi có trang chi tiết nhiều mục):** hồ sơ 1 bản ghi nhiều phần (Thông tin / Thành viên / Điện nước / Hợp đồng / Lịch sử) — Tabs thay vì cuộn dài hay nhồi 1 màn.
- **`accordion` / `collapsible` (must cho form dài):** chuẩn hóa "section form gập/mở" (rule FormDrawer đã nhắc) — Accordion cho nhiều nhóm, Collapsible cho 1 khối (bộ lọc nâng cao). RHF giữ nguyên giá trị field trong nhóm đang gập (`shouldUnregister` mặc định false); field bắt buộc để trong nhóm mở sẵn.
- **`chart` (must cho biểu đồ):** shadcn Chart bọc TRÊN Recharts (`ChartContainer` + `ChartConfig` + `ChartTooltip`) — màu qua CSS var + tooltip/legend đồng bộ dark mode. KHÔNG cấu hình Recharts thô mỗi chart 1 kiểu.
- **`toggle-group` (must cho chọn-1-trong-nhóm):** view switcher (Bảng/Thẻ/…), chip lọc trạng thái nhanh (Tất cả/Đang ở/Đã rời), chọn khoảng dashboard (Ngày/Tuần/Tháng) — thay nhóm `Button` tự quản `active` bằng useState.
- **`calendar` + Date Picker (must):** `Calendar` + `Popover` thay `<input type="date">` thô (hiển thị lệch định dạng `dd/MM/yyyy`), và chọn khoảng ngày (range) cho lọc/báo cáo.
- **`radio-group` (must khi ≤4 lựa chọn cần thấy hết):** giới tính, loại phòng, phương thức thanh toán — trực quan hơn Select. **`switch` (must cho on/off áp dụng ngay):** dark mode, bật thông báo, kích hoạt tài khoản — đúng ngữ nghĩa hơn Checkbox.
- **`pagination` (must khi có server pagination):** Prev/Next/số trang/ellipsis sẵn. **`breadcrumb` (should):** đường dẫn phân cấp trang chi tiết desktop. **`progress` (should):** tiến độ có % (Nhập/Migrate Excel, upload R2). **`scroll-area` (should):** vùng cuộn nội bộ scrollbar nhất quán (list trong Command/FormDrawer).
- **`hover-card` / `context-menu` / `resizable` / `slider` (could):** xem nhanh khi hover, chuột phải trên dòng bảng, split-view kéo chỉnh, chọn khoảng giá trị — bật tùy app khi thật cần, không đại trà.
- **Component chính thức `sidebar` / `drawer` (vaul):** dùng cho app MỚI; app CŨ (AppShell/FormDrawer tự dựng) KHÔNG bắt buộc migrate. Nếu dùng `sidebar` chính thức, mobile VẪN giữ BottomNav — không để Sidebar tự bung thành Sheet (phá rule desktop/mobile tách biệt).
- **Đã tự dựng ĐÚNG, giữ nguyên:** `LinkCombobox` (Popover+Command) là pattern chuẩn cho Link field — không thay. Chỉ bổ sung cho `DataTable` phần column-visibility + faceted filter theo pattern Data Table chính thức của shadcn.

## DataView dùng chung — 1 khung nuôi mọi chế độ hiển thị (thắt chặt "nhiều chế độ hiển thị")

Gom mọi rule về hiển thị bảng (view switcher, density, quản lý cột, grouping, saved views, chi tiết drawer/page/split, in/PDF) về 1 khung kiến trúc chung, để mọi bảng "cắm là có" và các rule con không mâu thuẫn. Đây là **khung tham chiếu để mở rộng dần** — KHÔNG bắt mọi app hiện thực đủ mọi chế độ ngay.

- **BẮT BUỘC (must) cho mọi bảng:** chế độ **Bảng + Thẻ**, skeleton khi tải, empty state 3 trạng thái, và **giữ trạng thái (view/filter/search/sort) qua URL + localStorage**. Các chế độ **Kanban/Lịch/Bản đồ/Timeline/Gallery + grouping đa cấp + saved views lưu D1** là **should/could — chỉ bật khi entity có field ngữ nghĩa tương ứng** (Kanban cần `status` enum, Lịch cần cột ngày, Bản đồ cần toạ độ).
- **Nâng `DataTable.tsx` (hiện chỉ `getCoreRowModel`) thành `<DataView>`** khi cần nhiều chế độ: trang gọi CHỈ truyền `columns` + `data` + `viewConfig={{ views, dateField, statusField, cardRender, detailMode }}` — KHÔNG tự dựng grid Kanban/Calendar/Print ở từng trang.
- **1 `useReactTable()` DUY NHẤT nuôi mọi chế độ** — bật đủ row model khi dùng (`getSortedRowModel`, `getFilteredRowModel`, `getFacetedRowModel/UniqueValues`, `getGroupedRowModel`+`getExpandedRowModel`). Bảng/Thẻ/Kanban/Lịch đọc chung từ instance đó, không tạo state sort/chọn riêng từng chế độ (nhất quán với rule "mount tách hẳn qua useIsMobile" — vẫn 1 instance, chỉ đổi renderer).
- **Phân tầng lưu trạng thái, ranh giới rõ:** URL = nội dung (view/filter/search/sort/group/preset — share link được) · localStorage = sở thích cá nhân (density/cột ẩn hiện/view mặc định) · D1 = "saved view Dùng chung" (chỉ admin sửa). Thứ tự áp khi mở: URL > view cá nhân mặc định > view chung mặc định > mặc định trơn. Gom vào 1 hook `useTableState(entity)`.
- **Toolbar gom về 1 chỗ:** trái = tìm + Bộ lọc + chip lọc; phải = ViewSwitcher (`toggle-group`) + Cột + Density + Xuất/Nhập Excel + In/PDF. Thêm 1 khả năng = mọi bảng có ngay.
- **Renderer thẻ tái dùng** `RecordCard.tsx`/`MobileRecordList.tsx` (mẫu CSDB) cho CẢ mobile bắt buộc LẪN chế độ Thẻ desktop — không viết 2 lần.
- **Chế độ chi tiết theo `detailMode`:** `drawer` (xem/sửa nhanh, mặc định) · `page` (`/entity/:id` cho hồ sơ nhiều tab) · `split` (duyệt hàng loạt desktop, mobile tự về full-screen).
- **Theme 3 chế độ (siết rule dark mode cũ):** UI phải cho chọn **Sáng / Tối / Theo hệ thống** (không chỉ toggle 2 trạng thái) — `next-themes` đã `enableSystem` + `defaultTheme="system"` sẵn, chỉ cần UI 3 lựa chọn.
- **In / Xuất PDF:** ưu tiên print view riêng bằng CSS `@media print` + `window.print()` (WYSIWYG theo bộ lọc hiện tại); PDF mẫu cố định (hợp đồng/phiếu) mới cần lib (`jspdf`/`pdfmake`) — lib nặng nên lazy-load theo rule đã có.
- **Ảo hóa (virtualization) là KHUYẾN NGHỊ, không must:** giải pháp GỐC cho bảng lớn là **server pagination (D1 `LIMIT/OFFSET` hoặc cursor) — làm TRƯỚC**. Chỉ ảo hóa (`@tanstack/react-virtual`) khi thật sự phải render cả bảng >500 dòng và đã đo được giật; cân nhắc đánh đổi **mất Ctrl+F của trình duyệt** (người dùng hiện trường hay dùng).

## Skeleton bắt buộc thay spinner cho vùng có bố cục biết trước

- Mọi trang/bảng/card/form đang tải dữ liệu lần đầu (`isLoading`) PHẢI hiện **skeleton khớp hình dạng nội dung** (shadcn `skeleton`) thay 1 spinner tròn giữa màn hình — giảm layout shift, cảm giác nhanh hơn. `DataTable` render N dòng skeleton bằng đúng số cột thay `Loader2`.
- Phân biệt rõ: `isLoading` (chưa có dữ liệu) → skeleton; `isFetching` khi đã có dữ liệu (làm mới nền) → GIỮ dữ liệu cũ + chỉ báo mờ nhẹ, KHÔNG chớp về skeleton (tránh nhấp nháy khó chịu mỗi lần refetch).

## Empty state 3 trạng thái (siết rule empty state cũ)

- Phân biệt rõ 3-4 tình huống, mỗi cái 1 thông điệp + hành động khác nhau (gộp chung khiến người dùng tưởng mất dữ liệu khi chỉ lọc hẹp):
  - **"Chưa có gì bao giờ"** (bảng thật sự rỗng): icon + mô tả + **nút Thêm mới** (như rule cũ).
  - **"Lọc/tìm không ra kết quả"** (có dữ liệu nhưng filter hẹp): icon khác + "Không có kết quả khớp" + **nút Xóa bộ lọc**, KHÔNG hiện nút Thêm mới.
  - **"Không có quyền"**: thông báo rõ liên hệ admin, không hiện nút thao tác.
  - **"Lỗi tải"** (`isError`): thông điệp tiếng Việt + **nút Tải lại**.

## Optimistic UI cho thao tác inline nhanh

- Thao tác inline nhanh trên bảng (đổi trạng thái, đánh dấu xong, gán nhanh — rule "bảng thông minh" đã có) NÊN cập nhật UI **ngay lập tức** rồi rollback nếu server báo lỗi, thay vì chờ round-trip (backend có độ trễ + rate limit ~1req/s). Dùng TanStack Query `onMutate` (cập nhật cache lạc quan) + `onError` (rollback về snapshot) — có sẵn, không cần thư viện thêm.
- Thao tác PHÁ HỦY (xóa) thì KHÔNG optimistic — vẫn confirm + undo như rule cũ.

## A11y tối thiểu — BẮT BUỘC ở mức nền

- **Mọi nút chỉ có icon PHẢI có `aria-label`** (máy đọc màn hình + mobile không hover được tooltip). **Focus ring giữ nguyên** (không `outline-none` mà bỏ trống) — người dùng bàn phím phải thấy đang ở đâu.
- Dialog/Drawer/Sheet phải **focus-trap** (Tab không lọt ra nền) và **Esc để đóng** (trừ AlertDialog phá hủy — cố ý không đóng bằng Esc). Radix/shadcn lo phần lớn — đừng phá bằng cách tự dựng lại.
- **Tương phản đạt AA cả dark mode** — dùng token màu shadcn (`muted-foreground`…), không hardcode màu xám nhạt trên nền tối.

## Định dạng dữ liệu mở rộng qua `shared/format.ts` (siết rule format cũ)

- Ngoài tiền tệ/số/ngày đã có, gom về `shared/format.ts` các hàm còn hay viết tay mỗi nơi: **số điện thoại** (nhóm `0912 345 678`), **phần trăm**, **đơn vị** (m², kWh, m³), **thời gian tương đối** ("3 ngày trước"), **rút gọn số lớn** (1,2 tr). Nguyên tắc: **hiển thị format, giá trị gửi backend là số/chuỗi thô** — không lẫn lộn.

## Thùng rác (soft-delete) — tách với "Hoàn tác" xóa ngắn hạn

- **"Hoàn tác" (undo toast) = cứu vài giây** ngay sau khi bấm xóa (rule cũ). **Thùng rác (soft-delete) = an toàn dài hạn:** xóa đặt `deleted_at` (ẩn khỏi mọi danh sách — query mặc định `WHERE deleted_at IS NULL`), có **trang Thùng rác** để khôi phục hoặc dọn. Hai cơ chế bổ sung nhau, không thay nhau.
- **RÀNG BUỘC SẮT — app dữ liệu cư dân/công an (CSDB, QuanLyNhaTro): MẶC ĐỊNH TẮT nút "Xóa vĩnh viễn".** Chỉ soft-delete + khôi phục, KHÔNG BAO GIỜ `DELETE` cứng bản ghi dân cư (đúng bất biến "bản ghi vĩnh viễn" — xem `crud.ts` `NEVER_DELETABLE`). "Xóa vĩnh viễn" chỉ là tùy chọn per-app, bật tường minh qua cấu hình cho app KHÔNG lưu dữ liệu cư dân.

## Trang Nhật ký hoạt động (audit log UI) + timeline trên bản ghi

- Backend đã ghi `audit_logs` (ai/khi/hành động, xem `auditLog.ts`) — **phải có màn hình đọc**, nếu không thì dữ liệu ghi ra vô dụng. Trang **Nhật ký hoạt động (admin-only)**: lọc theo actor/entity/hành động/khoảng ngày, **map action code → nhãn tiếng Việt** (không hiện `UPDATE`/`REPORT_ARRIVAL` thô), dùng DataTable.
- Trang chi tiết mỗi bản ghi NÊN có **timeline** ai làm gì với chính nó (query `WHERE entity=? AND entity_id=?`), render field đổi dạng "A → B" từ JSON diff.

## Thông báo in-app — polling trước, SSE sau (real-time trên Cloudflare)

- **Chuông thông báo ở topbar:** badge số chưa đọc + panel danh sách (Popover desktop / Sheet mobile) + đánh dấu đã đọc. Lưu **D1 fan-out** (mỗi user nhận 1 dòng trong bảng `notifications`), KHÔNG 1 dòng chung nhiều người đọc.
- **Real-time MẶC ĐỊNH = polling** (TanStack Query `refetchInterval` ~30s cho endpoint đếm nhẹ `COUNT WHERE read_at IS NULL`, chỉ khi tab active) — đủ cho nghiệp vụ nội bộ, KHÔNG giả định có websocket server. Chỉ leo thang **SSE** (Durable Object) khi thật cần đẩy 1–2s, hoặc **Durable Object + WebSocket** khi cộng tác 2 chiều — đều là `could/future`, luôn bắt đầu từ polling.
- Query thông báo cần **staleTime riêng (tự polling)** — KHÔNG dùng chung cấu hình local-first/persist của các query dữ liệu tĩnh (`queryPersist.ts`).
- Bắn thông báo từ backend qua **1 hàm `notify()` dùng chung, gọi cạnh `auditLog`** khi có sự kiện — *áp cho app MỚI theo chuẩn Hono REST/`crudFactory`; app CŨ action-dispatch chỉ áp khi có đợt retrofit*.
- Email cho sự kiện QUAN TRỌNG + digest định kỳ (Cron Trigger) tái dùng `services/email.ts` (Resend) — chỉ sự kiện quan trọng, digest gom thay spam từng cái.

## Kiến trúc Cài đặt phân nhóm + Bảo mật (siết rule "Tài khoản người dùng")

- Trang **Cài đặt chia nhóm rõ** (route con `/settings/:section`): **Tổ chức** (chỉ admin) · **Cá nhân** (đổi mật khẩu, theme, ngôn ngữ) · **Bảo mật** · **Thông báo** · **Tích hợp** — không dồn 1 danh sách dài.
- **Bảo mật (should):** **2FA (TOTP)** verify bằng WebCrypto HMAC-SHA1 trong Worker (không cần lib native); **quản lý phiên** (xem thiết bị/IP/lần cuối, đăng xuất từ xa 1 phiên/tất cả — thêm `user_agent`/`ip`/`last_seen` vào bảng `sessions`); **khóa brute-force** sau N lần sai mật khẩu (đếm `login_attempts` theo user+ip, báo tiếng Việt "tạm khóa, thử lại sau", ghi audit).

## Tài khoản owner khởi tạo — KHÔNG đặt mật khẩu mặc định cố định (chốt 2026-07-05)

- **Cấm tuyệt đối mật khẩu mặc định kiểu `admin/admin` hay bất kỳ cặp cố định/đoán được nào** cho tài khoản owner/admin đầu tiên của app mới — kể cả tạm thời, kể cả môi trường "demo". Lý do: chống brute-force chỉ chặn được SAU N lần sai, mật khẩu đoán được trúng ngay lần 1 thì vô hiệu hoá toàn bộ lớp bảo vệ đó.
- **Cách đúng khi seed app mới:** hàm seed sinh **mật khẩu ngẫu nhiên mạnh** (vd `crypto.randomUUID()` cắt/băm, xem `apps/worker/src/seed.ts::runSeed` đã làm đúng kiểu này — CHỈ trả về giá trị 1 LẦN DUY NHẤT lúc seed, không lưu lại chỗ nào khác đọc lại được) → đưa cho người bàn giao (dev) qua kênh riêng, KHÔNG hard-code trong code/docs/README.
- **"Để khách tự đổi"**: sau khi nhận mật khẩu tạm ngẫu nhiên đó, bắt buộc dùng ngay tính năng tự đổi mật khẩu (`auth.changePassword`, xem `MePage.tsx`) để đặt mật khẩu THẬT của riêng khách — app không giữ/biết mật khẩu đó (chỉ lưu hash). Nếu app cần mô hình "admin mời user" (mục Multi-tenant bên dưới), áp đúng pattern link token 1 lần để user tự đặt mật khẩu lần đầu, không phải admin gán sẵn.
- **Reset mật khẩu cho app ĐÃ LIVE (khi mất/quên)**: KHÔNG bao giờ đặt lại thành giá trị cố định dễ đoán — luôn sinh ngẫu nhiên mới (như lúc seed) rồi báo qua kênh riêng, bắt người nhận đổi ngay lần đăng nhập kế tiếp.

## Multi-tenant + feature flag — enforce ở SERVER, không tin client

*Áp cho app đa tổ chức (như CanHoDichVu) và theo chuẩn app MỚI (Hono REST/`crudFactory`); app đơn-tổ-chức bỏ qua, app CŨ không bắt buộc migrate.*

- **Cô lập dữ liệu theo tenant (must nếu đa tổ chức):** mọi route CRUD tự ép `WHERE tenant_id=?` lấy từ **session**, BỎ QUA `tenant_id` client gửi trong body. Test: tài khoản tenant A gọi thẳng API id của tenant B phải **404**, không rò rỉ. Chuyển tổ chức = đổi `current_tenant` trong session, không đăng xuất.
- **Feature flag theo gói license — gate CẢ server:** ẩn/mờ UI tính năng ngoài gói KHÔNG đủ (client ẩn thì vẫn gọi API được = dùng chùa gói cao) — Worker phải chặn route theo `LicenseStatus.features`. Mở rộng `useLicense`/`LicenseLockScreen` đã có.
- **Lời mời user (nếu làm):** admin tạo user rồi phát **link token 1 lần** để user tự đặt mật khẩu lần đầu. **Đây KHÔNG phải self-signup:** chỉ admin sinh được token; route công khai CHỈ để NHẬN token (đặt mật khẩu), KHÔNG tạo user. Giữ đúng mô hình admin-cấp-user.
- **Billing self-serve (Stripe Checkout công khai) là NGOẠI LỆ DUY NHẤT** — chỉ cho app đánh dấu tường minh "public-saas bán ngoài". Mọi app nội bộ/công an (CSDB, QuanLyNhaTro) và CanHoDichVu ở chế độ admin-cấp-license KHÔNG có checkout công khai (mâu thuẫn mô hình admin-cấp-user).

## Onboarding & trợ giúp trong app

- **First-run cho ADMIN khi app trống (should):** **checklist mềm** trên dashboard (liệt kê việc nên làm: mời user, thêm bản ghi đầu, đổi mật khẩu — tự tick khi xong, ẩn được) là **hướng bắt buộc**; suy trạng thái từ dữ liệu thật (`COUNT`, `has_logo`…), không lưu state riêng phức tạp. **Wizard nhiều bước** chỉ **TÙY CHỌN** cho app SaaS bán ngoài — không ép luồng tuần tự cứng. Cả hai chỉ dành cho admin (tôn trọng admin-cấp-user).
- **Trợ giúp tại chỗ (could):** help icon "?" cạnh field/khái niệm khó (gom `shared/helpText.ts`), tour coach-mark lần đầu (Popover + steps, cờ đã-xem localStorage, bỏ qua được), trung tâm trợ giúp + "Có gì mới" (changelog người dùng — KHÁC banner PWA update: cái này KỂ đã đổi gì, badge so `lastSeenVersion`), widget góp ý/báo lỗi kèm ngữ cảnh (route/version/UA), trang trạng thái hệ thống + cờ bảo trì (`/api/health`) để phân biệt mất mạng vs hết phiên vs bảo trì.
- **Xử lý mạng chậm/mất mạng (should):** banner "Đang offline — dữ liệu có thể cũ" (dùng `queryPersist.ts` phục vụ cache), và **mutation ghi KHÔNG auto-retry** (`retry: 0`) khi mất mạng để tránh tạo bản ghi trùng.

<!-- =============================================================================
     PLATFORM LAYER (chốt 2026-07-05): nâng AppWeb từ "công xưởng tạo app" lên
     "SaaS platform kiểu VPS/hosting panel". Chi tiết vận hành + data model DDL +
     flow: C:\AppWeb\docs\SAAS_PLATFORM_OPERATIONS.md. Skill: saas-platform.
     ============================================================================= -->

## PlatformAdmin, Billing, Dunning & Tenant Lifecycle — RULE SẮT (SaaS platform)

> Áp khi làm **control plane bán hàng/vận hành nhiều khách**, KHÔNG áp cho code nghiệp vụ trong 1 tenant. Chi tiết + DDL + flow ở `docs/SAAS_PLATFORM_OPERATIONS.md`. Dùng skill **`saas-platform`** để đi đúng pha.

**Chốt mô hình đa khách (CẬP NHẬT 2026-07-12 rev2 — nguồn thẩm quyền: `docs/ADR_001_POOLED_SAAS_MULTITENANT.md`):** đơn vị database là **KHÁCH, không phải app**. Tạo 1 khách mới = khởi tạo **1 D1 của khách đó**; **mọi app** khách dùng đều **cắm chung vào D1 đó** (bỏ kiểu cũ "mỗi app 1 DB"). App = **Worker DÙNG CHUNG** (deploy 1 lần cho mọi khách), truy cập D1 của khách qua **D1 REST API theo UUID** (resolve từ khách mỗi request). 2 tier:
> - **`shared`** (mặc định — app SME + **KeToan**): Worker/FE/BE dùng chung; **mỗi khách 1 D1**, app cắm vào qua D1 REST → cách ly khách↔khách theo DB vật lý.
> - **`isolated`** (**CSDB, QuanLyLuuTru** — công an): giữ nguyên mô hình single-tenant cũ (Worker + hạ tầng riêng/khách), KHÔNG migrate.
>
> PlatformAdmin vẫn là **control plane**. ⚠️ **SUPERSEDES** mô hình "mỗi khách 1 Worker + mỗi app 1 DB". Bất biến an toàn (1 D1/khách, tiền tố bảng theo app, data-access layer bắt buộc + transport swappable, token D1-scoped, fail-closed) ở ADR-001 §5.

### A. PlatformAdmin là CONTROL PLANE — không trộn dữ liệu nghiệp vụ khách
- PlatformAdmin CHỈ quản **metadata vận hành**: tenants, app_instances, domains, resources, plans, subscriptions, invoices, payments, licenses, usage, deploys, migrations, backups, support tickets, audit. Có **platform DB riêng**, tách hẳn dữ liệu nghiệp vụ của từng khách.
- **KHÔNG** trộn dữ liệu nghiệp vụ khách (người thuê, hợp đồng, cư dân…) vào PlatformAdmin. **KHÔNG** đọc thẳng DB nghiệp vụ của khách nếu không thật sự cần (ưu tiên gọi qua tenant internal API — mục C — để lấy usage/health/version).
- **Mọi hành động nguy hiểm PHẢI ghi audit** đầy đủ: `who` (actor + role), `what` (action), `tenant`, `when`, `reason` (bắt buộc nhập), `ip`, `user_agent`. Không log secret/signature/token.

### B. Hai tier `shared` (mặc định) & `isolated` — mỗi khách 1 DB riêng
> ⚠️ Từ 2026-07-12 rev2 (ADR-001) mặc định là **`shared`**: mỗi khách 1 D1, mọi app cắm chung qua D1 REST, Worker dùng chung. Chi tiết ADR-001 §2–§6.
- **`shared`** (SME + **KeToan**): Worker/FE/BE **dùng chung**; **mỗi khách 1 D1** chứa bảng của mọi app khách dùng (tiền tố theo app), truy cập qua **D1 REST API theo UUID**. Cách ly khách↔khách theo **DB vật lý**; chia sẻ dữ liệu **trong** 1 khách là truy vấn thẳng (không cần internal API chéo app).
- **`isolated`** (**CSDB, QuanLyLuuTru** — công an): **Worker + domain + secret + hạ tầng riêng/khách** (nguyên single-tenant cũ), GIỮ nguyên, **không migrate** — vì dữ liệu cư dân nhạy cảm.
- Cả hai tier: **KHÔNG dùng chung DB nghiệp vụ giữa các khách** — không có đường rò dữ liệu chéo về hạ tầng.

### C. Tenant internal API — bảo vệ bằng HMAC, chống replay
Mỗi tenant app expose endpoint nội bộ (PlatformAdmin gọi vào, KHÔNG public cho người ngoài):
`GET /api/platform/health` · `GET /api/platform/usage` · `GET /api/platform/license` · `GET /api/platform/version` · `POST /api/platform/reset-password` · `POST /api/platform/apply-license` · `POST /api/platform/maintenance-mode`.
- **Transport HMAC** (secret đối xứng riêng per-tenant `PLATFORM_HMAC_SECRET`, KHÁC secret auth người dùng). Header: `X-Platform-Tenant`, `X-Platform-Timestamp` (unix giây), `X-Platform-Nonce`, `X-Platform-Signature` (+ `X-Platform-Key-Id` khi rotate).
- **Signature** = `hex(HMAC_SHA256(secret, canonical))`, `canonical = METHOD \n PATH \n Tenant \n Timestamp \n Nonce \n hex(SHA256(rawBody))` (đủ method+path+timestamp+nonce+hash body). Verify bằng **`crypto.subtle.verify`** (constant-time), KHÔNG tự so hex.
- **Chống replay:** từ chối nếu `|now - timestamp| > 300s`; **nonce chống replay = INSERT UNIQUE nguyên tử trên D1** (`seen_nonces` PRIMARY KEY, INSERT trước khi xử lý, lỗi UNIQUE → 401) — **KHÔNG KV** (eventual-consistent), **KHÔNG check-then-act**. TUYỆT ĐỐI không log signature/secret/nonce/**mật khẩu tạm/reset-token**.
- **License PHẢI ký bằng khóa BẤT ĐỐI XỨNG (Ed25519)** — PlatformAdmin giữ private, tenant chỉ giữ public để verify. **KHÔNG ký license bằng secret transport đối xứng** (kẻ lộ secret 1 tenant sẽ tự ký license giả, vô hiệu enforce). Transport secret rotate được (2-khóa overlap + key-id). Phòng vệ chiều sâu POST nhạy cảm: rate-limit + allowlist IP nguồn (egress PlatformAdmin / Cloudflare Access).
- Gọi action nhạy cảm (reset-password, apply-license, maintenance-mode) → ghi audit ở CẢ PlatformAdmin lẫn tenant (chỉ metadata, KHÔNG giá trị secret).

### D. Data model PlatformAdmin (bảng tối thiểu)
`tenants` · `app_catalog` · `app_instances` · `tenant_domains` · `tenant_resources` · `plans` · `plan_features` · `subscriptions` · `invoices` · `invoice_items` · `payments` · `payment_webhooks` · `tenant_licenses` · `tenant_usage_snapshots` · `tenant_lifecycle_events` · `deploy_jobs` · `migration_runs` · `backup_jobs` · `support_tickets` · `ticket_messages` · `ticket_attachments` · `notification_logs` · `platform_audit_logs`. (Cột chi tiết ở `docs/SAAS_PLATFORM_OPERATIONS.md`.)

### E. Plans / License / Usage — license enforce ở SERVER trong tenant app
- Phân biệt rõ 4 khái niệm: **Plan** = khuôn bán hàng (giá/kỳ/feature). **Subscription** = hợp đồng đang chạy của 1 tenant. **Tenant license** = quyền thực thi bên trong tenant app. **Usage snapshot** = số đo thực tế.
- **Tenant app PHẢI enforce license ở SERVER** (không chỉ chặn UI): `maxUsers`, `maxStorageMb`, `enabledModules`, `enabledFeatures`, `expiresAt`, `readOnly`, `suspended`, `maintenanceMode`. Vượt hạn/quá quota → Worker từ chối write kèm lỗi tiếng Việt rõ (không để 429/500 thô). License nhận qua `apply-license` (mục C), lưu trong tenant + verify chữ ký.

### F. Billing / Payment
- Hỗ trợ **cổng thanh toán online** LẪN **chuyển khoản thủ công** (admin đối soát tay).
- **Invoice status:** `draft` → `issued` → `paid` | `overdue` | `void` | `refunded`. **Payment status:** `pending` → `succeeded` | `failed` | `refunded`.
- **Webhook thanh toán idempotent — thứ tự chống double-credit:** verify chữ ký provider → **`INSERT payment_webhooks(event_id UNIQUE)` là BƯỚC ĐẦU** (trùng → dừng, trả 200, KHÔNG credit) → mới ghi payment → credit có guard `UPDATE invoices SET status='paid' WHERE id=? AND status!='paid'` (chỉ khi `rowcount=1`). **KHÔNG tin callback frontend**; chỉ webhook/server verify. (D1 không có transaction SERIALIZABLE giữa invocation → phải dựa UNIQUE-insert + rowcount-guard, không phải "1 giao dịch".)
- Payment `succeeded` (ngoài `manual_hold`) → `applyPaymentSuccess()`: gia hạn subscription/license + đưa về `active` từ **BẤT KỲ** state nợ (past_due/grace/limited/suspended). **Auto-unsuspend CHỈ khi bị khóa vì `reason=overdue`**; khóa vì lý do vận hành → `manual_hold`, payment KHÔNG tự gỡ. Đang `manual_hold` mà nhận payment: vẫn ghi payment + cờ `needs_review` + tạo ticket high + notify, KHÔNG unsuspend (Portal khóa nút gia hạn khi hold). Mọi thay đổi tiền/gói/hóa đơn → ghi `platform_audit_logs`.

### G. Dunning / Nhắc nợ
- Nhắc **trước hết hạn**: T-7, T-3, T-1. Nhắc **sau quá hạn**: D+1, D+3, D+7. Kênh: email/in-app trước (sau này Zalo/SMS).
- **Mỗi mốc chỉ gửi 1 lần/CHU KỲ** — `dedup_key = tenant + subscription_id + current_period_end + milestone` (PHẢI kèm chu kỳ, nếu chỉ `tenant+milestone` thì kỳ 2 trở đi bị chặn vĩnh viễn → khách âm thầm quá hạn). Cron **idempotent + bù lỡ**: quét mọi tenant có mốc `<= hôm nay` chưa xử lý (không giả định "chạy đúng ngày"), so mốc theo **ngày lịch Asia/Ho_Chi_Minh** (Cron chạy UTC lệch 7h). Lịch tùy chỉnh theo plan/tenant.
- Nội dung nhắc nợ rõ ràng: **số tiền, ngày hết hạn, hậu quả nếu không thanh toán** (vd "sau D+7 dịch vụ chuyển chỉ-đọc").

### H. Tenant lifecycle — máy trạng thái, mọi chuyển đổi có audit
Trạng thái chuẩn: `trial` · `active` · `past_due` · `grace` · `limited` · `suspended` · `cancelled` · `terminated` · `manual_hold`.
- `trial`: dùng thử có hạn. `active`: bình thường. `past_due`: quá hạn, cảnh báo nhưng còn dùng. `grace`: gia hạn mềm còn thời gian. `limited`: **chỉ đọc/xem, chặn tạo mới/upload**. `suspended`: user thường bị khóa, chỉ owner/admin thấy màn gia hạn. `cancelled`: không gia hạn tiếp nhưng chạy tới cuối kỳ. `terminated`: ngừng dịch vụ **SAU khi backup/export theo chính sách** (không xóa ngay). `manual_hold`: admin giữ tay — **KHÔNG tự unsuspend dù đã thanh toán** nếu chưa review.
- Mọi chuyển trạng thái → ghi `tenant_lifecycle_events` (from/to/reason/actor) + `platform_audit_logs`.
- **Owner KHÔNG BAO GIỜ bị lockout:** tenant enforce license PHẢI whitelist owner/admin cho route **màn gia hạn + đổi mật khẩu** kể cả khi `suspended`/`limited`/`manual_hold`. `manual_hold` vẫn cho owner thấy trang thông báo + kênh liên hệ (không màn trắng).
- **`manual_hold`:** lưu `pre_hold_status` khi vào; ra hold do **super_admin review thủ công** (KHÔNG do payment) → về `active` (đã trả/miễn) HOẶC `pre_hold_status` (còn nợ). Đặt/gỡ hold: super_admin/operator (được cấp).
- **`terminated` là super_admin + gate cứng:** chỉ chuyển khi `backup_jobs kind=pre_terminate status='succeeded'` (verify `file_key`+`size_bytes>0`) — backup fail → CHẶN. Có countdown `terminated_scheduled_at` để khách reactivate. **App "dữ liệu vĩnh viễn" (công an/cư dân): CẤM terminate tự động, bắt buộc export + xác nhận 2 người/2FA.** Giữ backup R2 ≥ X ngày (`retained_until`) rồi mới purge.

### I. Auto-provisioning giống panel VPS/hosting
Luồng chuẩn khi `order/subscription paid`: **tạo tenant → chọn app template → tạo D1/R2 → seed owner (mật khẩu ngẫu nhiên HOẶC reset link 1 lần) → gán license → gán domain → deploy app → chạy migration → health check → gửi email bàn giao → ghi audit.**
- Provisioning có trạng thái: `pending` → `provisioning` → `deployed` → `healthy` | `failed` | `rolled_back`. **Fail phải rollback sạch** (xóa tài nguyên tạo dở), không để tenant "nửa vời". Mỗi bước ghi tiến độ để theo dõi/khôi phục.
- **KHẢ THI:** tạo D1/R2/deploy Worker mới KHÔNG làm được từ Worker runtime — phải qua **Cloudflare REST API hoặc wrangler ở CI**, token account-level ở môi trường provisioning RIÊNG (không nhét Worker khách). Mặc định "bán tự động".

### J. Customer Portal (khách tự phục vụ)
Khách xem được: **gói hiện tại · ngày hết hạn · lịch sử invoice/payment · usage · domain/app đang dùng · trạng thái dịch vụ · thông báo vận hành · ticket hỗ trợ · nút gia hạn/thanh toán · thông tin backup/export (nếu chính sách cho phép)**. Portal chỉ đọc metadata của CHÍNH tenant đó (không thấy tenant khác).

### K. Support ticket
- Model: `support_tickets` · `ticket_messages` · `ticket_attachments`. Trạng thái: `open` → `pending` → `resolved` → `closed`.
- Ticket gắn `tenant`/`app_instance`, có `priority` (low/normal/high/urgent) + `assignee`. Message phân biệt `customer` vs `staff` (+ ghi chú nội bộ ẩn với khách). Mọi thao tác quan trọng ghi audit.
- **Ticket + attachment = "dữ liệu khách"** (ảnh chụp/export lọt vào platform — đường DUY NHẤT dữ liệu nghiệp vụ vào platform DB, siết chặt): attachment R2 chỉ role được cấp mới tải, Worker ký **URL R2 ngắn hạn theo role**, KHÔNG để link R2 công khai, **audit mọi lượt tải**. `viewer`/`billing_admin` cùng lắm xem `subject`, không tải attachment.

### L. Reset mật khẩu tenant admin từ PlatformAdmin
- **KHÔNG BAO GIỜ xem mật khẩu cũ** (app chỉ lưu hash). Chỉ tạo **reset link 1 lần** hoặc **mật khẩu tạm ngẫu nhiên**, **bắt đổi mật khẩu sau reset**. Token TTL ngắn (30–60'), **consume nguyên tử** (`UPDATE ... WHERE token=? AND used=0`, chỉ khi `rowcount=1`), reset mới vô hiệu token cũ, mật khẩu tạm chỉ lưu hash.
- **Mật khẩu tạm/reset-token là SECRET — CẤM log** (không vào `platform_audit_logs.meta_json`/`notification_logs`/response được audit). Giá trị gửi THẲNG cho owner qua email, KHÔNG trả về control-plane; response HMAC chỉ trả flag "đã gửi".
- Chỉ role `super_admin`/`support` (được cấp quyền) làm được. **Bắt buộc nhập `reason`.** Audit chỉ ghi ai/lý do/khi nào (không giá trị). Tenant app **verify lệnh reset qua HMAC internal API** (mục C) — PlatformAdmin không ghi thẳng vào DB khách.

### M. Deploy / Migration / Backup per tenant
- PlatformAdmin **biết tenant nào đang chạy version nào** (`app_instances.version` + `deploy_jobs`). Mỗi migration biết **tenant nào đã chạy** (`migration_runs`).
- Deploy status: `pending` → `deploying` → `healthy` | `failed` | `rolled_back`. **Health check sau deploy/migration là BẮT BUỘC.**
- **Trước migration nguy hiểm PHẢI backup** (`backup_jobs`). **Terminate tenant PHẢI backup/export TRƯỚC**, không xóa dữ liệu ngay.

### N. Notification vận hành
Platform gửi thông báo (email/in-app, ghi `notification_logs`) cho các sự kiện: **invoice issued · payment succeeded/failed · trial ending · subscription expiring · past due · limited · suspended · unsuspended · maintenance scheduled · deploy/update completed · support ticket updated.**

### O. Security / RBAC PlatformAdmin
Role: `super_admin` · `operator` · `billing_admin` · `support` · `viewer` (ma trận đầy đủ ở `SAAS_PLATFORM_OPERATIONS.md` §8).
- **`support`** KHÔNG sửa giá/gói. **`billing_admin`** KHÔNG mặc định reset password tenant. **`operator`** deploy/provision/suspend-unsuspend nhưng KHÔNG sửa invoice và **KHÔNG terminate** (terminate = super_admin-only + gate backup). Đặt/gỡ `manual_hold`: super_admin/operator. Tải attachment ticket: super_admin/support. `viewer` chỉ xem. `super_admin` toàn quyền (ít người, bật 2FA).
- Action nguy hiểm (reset password, terminate, đổi giá, refund, deploy prod, đặt manual_hold) → **confirm + nhập reason + ghi audit**. Enforce quyền ở **SERVER** (không chỉ ẩn nút).

### Bất biến bảo mật SẮT (đã qua phản biện — KHÔNG được vi phạm)
1. Nonce chống replay = **INSERT UNIQUE nguyên tử trên D1** (không KV, không check-then-act). 2. Webhook dedup = **INSERT `event_id` UNIQUE ĐẦU TIÊN** + credit guard `rowcount=1`; trùng→200 không credit. 3. **License ký khóa bất đối xứng** (Platform private/tenant public), transport HMAC là khóa KHÁC per-tenant rotate được. 4. Verify chữ ký = **`crypto.subtle.verify`** (không so hex tay). 5. **Mật khẩu tạm/reset-token/secret/nonce KHÔNG BAO GIỜ log.** 6. **Owner không bao giờ lockout.** 7. **Terminate = super_admin + backup verified**; app cư dân cấm terminate tự động. 8. `manual_hold` không bị payment tự gỡ. 9. **Ticket/attachment = dữ liệu khách** (R2 signed URL theo role, audit tải). 10. Provisioning tạo hạ tầng qua **Cloudflare REST API/CI**, token account-level KHÔNG ở Worker khách.
