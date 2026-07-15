# BRD Writing Guide — đặc tả 360°: "A làm như này, B làm như kia" đến từng component

> Dùng ở PHA 2 của `app-factory`. Đây là KHUÔN BẮT BUỘC của `<App>/docs/BRD.md`.
> Chuẩn nghiệm thu duy nhất: **một AI/dev KHÁC — chưa từng nói chuyện với khách — đọc xong BRD
> code đúng app mà không phải hỏi lại câu nào.** Vì sao khắt khe: BRD là hợp đồng giữa pha đặc tả
> và pha build; mỗi lỗ hổng ở đây thành "code mò → hỏi lại → sửa đi sửa lại" ở PHA 5, đắt gấp nhiều lần.
> Mọi chỗ viết "sẽ bổ sung sau", "tương tự màn trên", "hình ảnh tượng trưng", "dùng dữ liệu giả"
> = BRD chưa đạt.

## Mục lục
0. [Nhật ký đọc contract](#0-nhật-ký-đọc-contract-đọc-trước-khi-viết-bất-kỳ-mục-nào) — đọc TRƯỚC khi viết
1. [Cấu trúc BRD bắt buộc](#1-cấu-trúc-brd-bắt-buộc-đúng-thứ-tự) — 11 mục, đúng thứ tự
2. [Danh sách nghiệp vụ bắt buộc](#2-danh-sách-nghiệp-vụ-bắt-buộc-rà-từng-mục-không-đợi-khách-đòi) — rà từng mục
3. [Kịch bản per-actor](#3-kịch-bản-per-actor-business-flows--mục-5) — khuôn Business Flows
4. [Screen Spec Card](#4-screen-spec-card-mvp-screens--mục-7) — khuôn từng màn hình
5. [Bảng field từng entity](#5-bảng-field-từng-entity-mục-4) — khuôn Entities
6. [Ma trận quyền theo endpoint](#6-ma-trận-quyền-theo-endpoint-mục-6)
7. [Scorecard Cổng 2](#7-scorecard-cổng-2-tự-chấm-trước-khi-xin-duyệt) — tự chấm trước khi xin duyệt
8. [Trang Login & Auth flow](#8-trang-login--auth-flow) — khuôn riêng cho màn đăng nhập + bảo mật + multi-tenant

---

## 0. Nhật ký đọc contract (đọc TRƯỚC khi viết bất kỳ mục nào)

**Vì sao có mục này:** kinh nghiệm thực tế — lúc viết BRD hay bỏ sót nghiệp vụ KHÔNG PHẢI vì luật không
có sẵn, mà vì agent không dừng lại đọc đúng contract lúc cần (`references/*.md` chỉ nạp context khi
chủ động đi tra — luật có sẵn trong hệ thống không có nghĩa là tự động được áp nếu không dừng lại đọc).
Mục này ép đọc THẬT, mô phỏng đúng cơ chế "Nhật ký tra cứu" đã dùng hiệu quả ở PHA 1 (research web) —
áp dụng lại cho việc đọc CONTRACT NỘI BỘ trước khi viết BRD.

**Luật cứng**: trước khi viết bất kỳ mục nào trong BRD (kể cả mục 0 Assumptions), đọc ĐỦ các file dưới
và điền bảng — mỗi dòng phải có **rule cụ thể trích dẫn** (không được ghi chung chung "đã đọc, ổn" hay
để trống cột 3). Dòng nào cột 3 trống hoặc mơ hồ = COI NHƯ CHƯA ĐỌC, phải quay lại đọc thật:

| Contract file | Đã đọc? | Rule cụ thể đã áp dụng (1 câu, không chung chung) | Áp dụng ở mục/heading nào trong BRD |
|---|---|---|---|
| `screen-catalog-contract.md` | ✅/❌ | | |
| `data-table-contract.md` | ✅/❌ | | |
| `form-workflow-contract.md` | ✅/❌ | | |
| `mobile-pwa-contract.md` | ✅/❌ | | |
| `master-data-contract.md` | ✅/❌ | | |
| `media-capture-contract.md` | ✅/❌ | | |
| `print-contract.md` | ✅/❌ | | |
| `notify-contract.md` | ✅/❌ | | |
| `polish-contract.md` | ✅/❌ | | |
| `backend-contract.md` | ✅/❌ | | |
| `field-ledger.md` (xem trước dù chạy chính ở PHA 3 — định hình đúng bảng field mục 4/5) | ✅/❌ | | |
| `operator-convenience.md` | ✅/❌ | | |
| `pos-fnb-contract.md` (CHỈ app F&B — ghi "Không áp dụng" nếu không phải) | ✅/❌/N-A | | |

Dòng nào ❌ (chưa đọc) → dừng lại đọc trước khi viết tiếp; viết BRD mà chưa đọc đủ = tự chế lệch chuẩn,
Cổng 2 sẽ bắt lại ở Scorecard tiêu chí 10 (§7).

---

## 1. Cấu trúc BRD bắt buộc (đúng thứ tự)

| # | Mục | Nội dung tối thiểu |
|---|---|---|
| 0 | **Assumptions & Câu hỏi mở** | Bảng giả định đã tự quyết theo mặc định xưởng (mỗi dòng: giả định → căn cứ → rủi ro nếu sai) + bảng câu hỏi chờ user trả lời — gom hỏi 1 lượt ở cổng, không hỏi vặt giữa chừng |
| 1 | **Vấn đề (Problem)** | Thực trạng, nỗi đau xếp hạng bằng số (từ PHA 1), lý do hệ thống cần tồn tại |
| 2 | **Mục tiêu (Goal)** | Kết quả định lượng + quy tắc nghiệp vụ bất biến (vd: dữ liệu cư dân không xóa cứng) + "điều kiện tin dùng" nguyên văn lời khách (pain-drill nấc 4) |
| 3 | **Actor & Vai trò** | Bảng từng tác nhân: nhiệm vụ, phạm vi dữ liệu thấy (row-level scope), quyền thao tác |
| 4 | **Thực thể dữ liệu** | Bảng field TỪNG entity theo khuôn §5 — cấm liệt kê kiểu `products(id, name, price)` |
| 5 | **Luồng nghiệp vụ** | Kịch bản per-actor TỪNG BƯỚC theo khuôn §3, kèm nhánh lỗi/ngoại lệ từng bước |
| 6 | **Ma trận quyền** | Theo khuôn §6 — từng endpoint cụ thể, không tick/cross mơ hồ |
| 7 | **MVP Screens** | MỖI màn 1 Screen Spec Card đủ 6 khối theo khuôn §4 |
| 8 | **Ngoài phạm vi** | Tính năng/tích hợp/tự động hóa chưa làm bản này — giới hạn kỳ vọng rõ |
| 9 | **Ràng buộc đã chốt (Decided)** | Tham số cứng, ngưỡng cảnh báo, logic autofill mặc định |
| 10 | **Định danh sản phẩm** | `slug` (kebab), tên hiển thị, HỌ NGÀNH (tra `appweb-frontend/references/industry-design-registry.md`), tier `shared`/`isolated` + lý do, gói bán kèm, 1 dòng `app_catalog` (mô tả bán hàng + icon) — dữ liệu để PHA 7 publish lên hub |

### 1.1 Chia BRD thành nhiều file khi app lớn (chống tràn context)

Mặc định BRD là 1 file `<App>/docs/BRD.md`. Khi mục 7 (MVP Screens) có **quá 8 màn**, TÁCH Screen Spec Card ra khỏi BRD.md — không file nào được vượt quá kích thước 1 agent đọc/viết an toàn trong 1 lượt:

- `<App>/docs/BRD.md` giữ nguyên mục 0-6, 8-10 (spine: Assumptions, Problem, Goal, Actor, Entities, Flows, Permission Matrix, Out-of-scope, Decided, Định danh sản phẩm).
- Mục 7 trong BRD.md CHỈ còn **bảng chỉ mục**: STT / Tên màn / route / file chi tiết / trạng thái (✅ đủ 6 khối + Khối 2b / ❌ chưa xong) — KHÔNG viết card đầy đủ tại BRD.md.
- Mỗi màn → 1 file riêng `<App>/docs/brd-screens/<NN>-<slug>.md` (NN = số thứ tự 2 chữ số khớp bảng chỉ mục), chứa ĐỦ 6 khối + Khối 2b của ĐÚNG 1 màn đó — không màn nào chung file với màn khác.
- Áp tương tự cho mục 4 (Bảng field entity) khi **quá 10 entity**: BRD.md giữ bảng chỉ mục, chi tiết field từng entity sang `<App>/docs/brd-entities/<slug>.md`.
- Áp tương tự cho mục 5 (Kịch bản per-actor/Business Flows) khi **quá 10 luồng**: BRD.md giữ bảng chỉ mục (tên luồng, actor chính, file chi tiết), chi tiết từng luồng + nhánh lỗi sang `<App>/docs/brd-flows/<slug>.md`.
- Vì sao: file nhỏ = agent viết/đọc/build TỪNG màn/entity/luồng không cần load cả BRD vào context — PHA 5 build phần nào chỉ mở đúng file phần đó, không đọc cả BRD. Ngưỡng 8 màn/10 entity/10 luồng là ước lượng, không phải mốc cứng — thấy file bắt đầu dài thì tách sớm, đừng đợi phình mới tách.
- App nhỏ (≤8 màn, ≤10 entity, ≤10 luồng): giữ nguyên 1 file `BRD.md`, không cần tách.

## 2. Danh sách nghiệp vụ bắt buộc (rà TỪNG mục, không đợi khách đòi)

**Nguyên tắc Full-Scope:** AI chủ động thiết kế đủ các nghiệp vụ bổ trợ tạo thành giải pháp chuyên
nghiệp hoàn chỉnh ngay từ đầu — tuyệt đối không đợi khách yêu cầu mới bổ sung. Từng mục dưới phải
được rà và ghi kết luận vào BRD: **[áp dụng → nằm ở mục BRD nào]** hoặc **[không áp dụng → lý do]**.

1. **Phân quyền & tài khoản**: hồ sơ cá nhân, đổi mật khẩu, quản lý nhân viên (roles & permissions), phân tầng truy cập dữ liệu (row-level security).
2. **Thùng rác & bất biến tài chính**: soft-delete (`deleted_at`) cho bản ghi thường; CẤM xóa cứng bản ghi tài chính/giao dịch/dân cư.
3. **Nhật ký hoạt động (Audit log)**: mọi hành động nhạy cảm — ai làm gì, lúc nào, giá trị trước/sau.
4. **Báo cáo & thống kê**: dashboard số liệu động, biểu đồ, bộ lọc đa chỉ mục, xuất/nhập Excel.
5. **Thông báo & ca làm việc**: thông báo in-app, cảnh báo hết hạn, chấm công/ca kíp (app có nhân sự).
6. **Mã vạch hàng hóa–tồn kho**: app có sản phẩm/tồn kho bắt buộc có barcode + quét mã (súng & camera, QR lẫn 1D) ở nhập/xuất/kiểm kê/POS — spec: `screen-catalog-contract.md` mục Inventory.
7. **Kanban/Pipeline**: dữ liệu chảy theo giai đoạn bắt buộc có view kanban kéo-thả song song bảng — spec: `screen-catalog-contract.md` mục Kanban/Pipeline.
8. **Tích hợp AI**: tối thiểu 1 điểm AI hữu dụng thật; trợ lý hỏi đáp PHẢI query database thật + đúng phân quyền người hỏi (tool-calling theo session hoặc SQL read-only + scope server chèn); output AI ghi/gửi luôn là bản nháp người duyệt — spec: `screen-catalog-contract.md` mục Tích hợp AI.
9. **Layout 3 cột kiểu Codex (list–detail–context) — 100% màn BẢNG desktop, không ngoại lệ**: bấm dòng → bảng co cột trái + chi tiết giữa + ngữ cảnh/AI phải; hàng đợi duyệt xử lý xong tự nhảy bản ghi kế — spec: `screen-catalog-contract.md` mục Layout 3 cột.
10. **Ảnh chụp – chữ ký – QR sinh mã**: rà bảng điểm-chụp-bắt-buộc (ảnh sản phẩm, chân dung hồ sơ người, bằng chứng thu-chi/nhập-xuất, proof-of-delivery, trước/sau dịch vụ, sự cố, selfie chấm công); chữ ký tay bàn giao/nhận tiền; VietQR khi có thu tiền + QR trên mọi phiếu in; OCR & parse tập tin gợi ý điền (CCCD, hóa đơn giấy, danh thiếp, text dán từ Zalo → prefill bản nháp) — spec: `media-capture-contract.md`.
11. **In ấn**: hóa đơn nhiệt 58/80mm (POS bắt buộc, in tự động sau thanh toán), phiếu A4/A5 có khu chữ ký + số chứng từ + QR + tiền bằng chữ, tem mã vạch hàng loạt — spec: `print-contract.md`.
12. **Nhắc & nhắn khách đa kênh**: in-app + Web Push + cổng nối Zalo Business (OA/ZNS) BẮT BUỘC mọi app (Settings kết nối, adapter chung, chưa nối vẫn chạy) + SMS/email tùy chọn; nhắc T-7/T-3/T-1, nhắc hẹn, nhắc nợ; chu kỳ–hạn–gia hạn 1 chạm — spec: `notify-contract.md`.
13. **Mã sinh tự động MỌI loại** (KH/SP/đơn/phiếu/NV/hợp đồng): ô mã tự điền sẵn; chứng từ cấp số lúc lưu, hủy giữ số; server cấp số duy nhất — spec: `screen-catalog-contract.md` mục Mã & đánh số.
14. **Calendar view** Ngày/Tuần/Tháng, desktop kéo-thả dời hẹn — khi app có lịch/phòng/ca — spec: `screen-catalog-contract.md` mục Calendar.
15. **Tiện VN + niềm tin dữ liệu**: SĐT bấm gọi + chat Zalo, địa chỉ 2 cấp mới + mở Maps, tìm không dấu; nút xuất TOÀN BỘ dữ liệu trong Settings; [TÍCH HỢP] đối soát ngân hàng khớp VietQR; biểu đồ theo token — spec: `screen-catalog-contract.md` mục Tiện ích VN.
16. **Lớp tự động điền (smart defaults)**: mỗi form kèm bảng autofill trong BRD — chọn đối tượng → tự điền diễn giải + tài khoản đích theo map Settings; chọn SP → giá/thuế/ĐVT; phiếu thu → số còn nợ; ngày/kỳ/người lập/mã điền sẵn; nhớ lựa chọn theo user; không đè ô user sửa tay — spec: `form-workflow-contract.md` mục Lớp tự động điền. Link field kiểu ERPNext: thiếu là `+ Thêm mới` mở FORM GỐC đầy đủ, lưu xong quay về đúng form đang nhập.
17. **Lớp đẳng cấp (polish)**: phản hồi <100ms + virtualize + prefetch; phím tắt + Ctrl+K hành động; autosave draft + chống sửa đè; hàng đợi offline (POS bán được khi mất mạng); setup wizard + dữ liệu mẫu 1 nút tạo/xóa; KPI so kỳ + drill-down 100%; che số nhạy cảm + quản lý phiên + 2FA owner — spec + checklist verify: `polish-contract.md`.
18. **Lịch sử & vòng đời entity (History & Lifecycle)**: mọi entity nghiệp vụ chính có Detail page VÀ có trạng thái/giai đoạn (khách hàng, ứng viên, học viên/hội viên, sản phẩm, hợp đồng, deal…) bắt buộc có khối/tab "Lịch sử" kể đủ câu chuyện vòng đời bản ghi — không chỉ audit log chay (ai sửa field gì) — gồm: mốc trạng thái/giai đoạn theo thời gian (kèm chip lý do/ghi chú nếu đổi qua Kanban — mục Kanban/Pipeline, luật KHÔNG NGOẠI LỆ kể cả board tần suất cao), sự kiện nghiệp vụ quan trọng gắn với bản ghi, và audit trail field-level khi cần. Tái dùng 1 component chuẩn (không tự chế mỗi entity 1 kiểu) — spec: `screen-catalog-contract.md` mục Lịch sử & vòng đời entity.
19. **Danh mục dùng chung (Master Data)** — ƯU TIÊN HÀNG ĐẦU, rà TRƯỚC khi viết bảng field entity: mọi field "chọn 1 trong danh sách admin tự cấu hình được" (Phòng ban, Chức vụ, Chi nhánh, Lớp học, Nhóm khách, Nguồn khách…) PHẢI là bảng D1 riêng + màn quản lý CRUD + Link Field có "+ Thêm mới", KHÔNG hardcode. Sidebar app BẮT BUỘC có mục "Danh mục" riêng, không chìm trong Settings. BRD mục 4 phải có bảng "Danh mục dùng chung" liệt kê đủ — spec: `master-data-contract.md`.

**"Giao diện thật, không placeholder":** mọi Screen Spec Card mô tả 100% component thật, empty state
3 trạng thái, skeleton khớp cấu trúc dữ liệu, popup confirm, lỗi tiếng Việt. Không có chỗ cho
"sau này sẽ cập nhật".

## 3. Kịch bản per-actor (Business Flows — mục 5)

Mỗi luồng nghiệp vụ = 1 bảng kịch bản TỪNG BƯỚC. Vì sao dạng bảng: nó ép chỉ rõ **AI làm — làm Ở ĐÂU
(màn nào, component nào) — HỆ THỐNG làm gì — AI THẤY GÌ tiếp theo**; văn xuôi dễ trốn chi tiết, bảng thì không.

| Bước | Ai (role) | Làm gì (màn hình + component cụ thể) | Hệ thống làm gì (API + side effect) | Ai thấy gì tiếp theo |
|---|---|---|---|---|

Dưới MỖI bảng, bắt buộc mục **Nhánh lỗi/ngoại lệ**: từng bước có thể hỏng thế nào → hệ thống phản ứng
gì (thông báo lỗi tiếng Việt nào, rollback gì, ai được báo).

**Ví dụ điền sẵn — luồng "Đặt lịch hẹn spa" (rút gọn 3 bước):**

| Bước | Ai | Làm gì | Hệ thống làm gì | Ai thấy gì tiếp theo |
|---|---|---|---|---|
| 1 | Lễ tân | Màn **Lịch hẹn** → nút `+ Tạo hẹn` (desktop: nút primary góc phải; mobile: FAB) → FormDrawer: chọn khách (link field, gõ SĐT 4 số cuối), dịch vụ, KTV, giờ | `POST /api/appointments` — Zod validate; check trùng giờ KTV; cấp mã `LH-####` qua counters atomic; audit log cùng transaction | Lễ tân: toast "Đã tạo hẹn LH-0012 — 14:00 thứ Ba", dòng mới đầu bảng. KTV Lan: notify in-app "Bạn có hẹn mới 14:00" |
| 2 | KTV | Màn **Hẹn của tôi** (mobile) → mở card hẹn → nút `Bắt đầu` khi khách đến | `PATCH /api/appointments/:id/status` — state machine `booked → in_progress`; ghi giờ bắt đầu thật | KTV: card chuyển "Đang thực hiện" + đếm giờ. Lễ tân: badge trạng thái đổi màu trên bảng |
| 3 | Thu ngân | Màn **Thanh toán** → chọn hẹn `done` → sinh VietQR hoặc tiền mặt | `POST /api/payments` — allocation vào hẹn; webhook VietQR idempotent; in hóa đơn nhiệt tự động | Thu ngân: toast + phiếu in. Khách: (tùy chọn) ZNS cảm ơn. Owner: doanh thu dashboard nhảy realtime |

**Nhánh lỗi:** B1 — KTV trùng giờ → 409, toast "KTV Lan đã có hẹn 14:00–15:00. Chọn giờ khác hoặc đổi KTV." (không tạo bản ghi). B2 — khách không đến → nút `No-show`, state `booked → no_show`, đếm vào báo cáo tỷ lệ hủy. B3 — webhook đến 2 lần → `payment_webhooks.event_id` UNIQUE, lần 2 bỏ qua, không double phiếu thu.

## 4. Screen Spec Card (MVP Screens — mục 7)

**MỖI màn hình 1 card, đủ 6 khối** — cấm viết "tương tự màn trên":

1. **Định danh**: tên màn / route / role được vào / contract áp dụng (`data-table` / `form-workflow` / `screen-catalog` mục nào / `pos-fnb`…).
2. **Layout**: Desktop (từng vùng: sidebar? bảng cột nào? 3 cột list–detail–context?) — Mobile (BottomNav tab nào? card list thay bảng? FormDrawer full-screen?). Hai cột riêng, cấm "giống desktop".

**Khối 2b — Khai đủ nghiệp vụ bắt buộc CHO MÀN NÀY (bắt buộc, không được bỏ trống dòng nào):** Danh sách nghiệp vụ bắt buộc §2 chỉ rà 1 LẦN cho CẢ app — bảng dưới bắt khai LẠI riêng từng màn, để không có màn nào lọt lưới khi build. Mỗi dòng ghi "Áp dụng — [cụ thể, chỉ rõ component/API]" hoặc "Không áp dụng — [lý do 1 câu]":

| # (đối chiếu §2) | Mục | Khai cho màn này |
|---|---|---|
| 7 | Kanban/Pipeline | |
| 8 | Tích hợp AI | |
| 18 | Lịch sử & vòng đời | |
| 2 | Thùng rác/soft-delete (bản ghi màn này xóa kiểu gì) | |
| 4 | Báo cáo/thống kê (màn này có xuất số liệu/biểu đồ không) | |
| 5+12 | Thông báo & nhắc đa kênh (hành động ở màn này có bắn thông báo/Zalo không) | |
| 6 | Mã vạch (màn này có quét/gắn barcode không) | |
| 10 | Ảnh/chữ ký/QR/OCR-parse (màn này có điểm chụp/ký/quét/parse không) | |
| 11 | In ấn (màn này có in phiếu/hóa đơn/tem không) | |
| 13 | Mã sinh tự động (form màn này có field mã cần tự sinh không) | |
| 14 | Calendar view (màn này có lịch/phòng/ca cần xem Ngày-Tuần-Tháng không) | |
| 15 | Tiện VN (SĐT bấm gọi/Zalo, địa chỉ mở Maps, tìm không dấu — màn này có field nào cần) | |
| 19 | Danh mục (form màn này có field nào chọn-từ-danh-sách — đối chiếu bảng "Danh mục dùng chung" mục 4, có phải Link Field + "Thêm mới" chưa) | |

Mục 1 (Phân quyền) và 3 (Audit log) KHÔNG lặp lại ở đây — đã bắt buộc sẵn trong bảng Component (cột "Quyền") và Khối Lịch sử phía dưới. Mục 9 (Layout 3 cột) và 16 (Autofill) đã có khối riêng (2 và 5). Mục 17 (Lớp đẳng cấp) áp dụng đồng loạt MỌI màn như nhau, chấm 1 lần ở `polish-contract.md` khi verify — không cần khai riêng từng màn vì không phân biệt được gì.
3. **Bảng COMPONENT** (đến từng component nhỏ nhất): mỗi dòng 1 component — Tên (shadcn/kit chuẩn, không tự chế) / Dữ liệu nguồn (endpoint + field) / Hành vi (click/hover/submit) / Quyền theo role / Trạng thái đặc biệt.
4. **Bảng HÀNH ĐỘNG**: mỗi dòng 1 nút/thao tác — API (method + path) / Validate / Thành công (toast + điều hướng) / Lỗi tiếng Việt tương ứng. **Màn chỉ-đọc (Dashboard, Báo cáo, Audit Log, Kanban…) ghi "Không áp dụng — màn chỉ đọc" — không bỏ trống.**
5. **Bảng AUTOFILL**: theo `form-workflow-contract.md` mục Lớp tự động điền. **Màn không có form (Dashboard, Báo cáo, Kanban, Settings readonly…) ghi "Không áp dụng — màn không có form nhập liệu" — không bỏ trống.**
6. **7 trạng thái màn hình**: loading (skeleton khớp cấu trúc) / empty 3 trạng thái (chưa có dữ liệu — hướng dẫn tạo; lọc không ra — nút xóa lọc; lỗi tải — nút thử lại) / error / offline / thiếu quyền / dữ liệu dài (virtualize + paginate) / in-flight (disable nút + spinner).

**Ví dụ điền sẵn (rút gọn) — màn "Danh sách lịch hẹn" app spa:**

- **Định danh**: Lịch hẹn — `/appointments` — Owner, Lễ tân (toàn chi nhánh), KTV (chỉ hẹn của mình) — contract: `data-table` + `screen-catalog` mục Appointment + Layout 3 cột.
- **Layout**: Desktop — bảng TanStack 8 cột (checkbox, STT, mã, khách+SĐT, dịch vụ, KTV, giờ, trạng thái badge, action) + bấm dòng mở 3 cột. Mobile — tab `Lịch hẹn` BottomNav, card list (khách + giờ + badge), FAB `+`. **Kanban**: Không áp dụng — luồng hẹn `booked→in_progress→done/no_show` là trạng thái tuyến tính đơn giản, đã có Calendar view, không phải giai đoạn nhiều nhánh cần kanban. **AI**: Áp dụng — gợi ý khung giờ trống hợp lý khi chọn KTV (mục AI trong FORM). **Lịch sử**: Áp dụng — khối Lịch sử trên Detail page hẹn hiện mốc `booked→in_progress→done/no_show` theo thời gian.
- **Component** (trích 3 dòng):

| Component | Dữ liệu | Hành vi | Quyền | Trạng thái |
|---|---|---|---|---|
| `DataTable` (TanStack) | `GET /api/appointments?date=&status=` | sort/filter/paginate server-side; bấm dòng mở detail 3 cột | KTV: server tự scope `staff_id = session.user` | skeleton 8 cột khi loading |
| `Badge` trạng thái | field `status` | màu theo state machine (booked xanh, in_progress vàng, done xám, no_show đỏ) | đọc: mọi role | — |
| `DateRangePicker` | param `date` | đổi → refetch, ghi nhớ lựa chọn theo user | mọi role | mặc định hôm nay |

- **Hành động** (trích 2 dòng):

| Thao tác | API | Validate | Thành công | Lỗi |
|---|---|---|---|---|
| `+ Tạo hẹn` | `POST /api/appointments` | Zod: khách/dịch vụ/KTV/giờ bắt buộc; giờ không quá khứ | toast + dòng mới + notify KTV | "KTV đã có hẹn giờ này…" (409) |
| Hủy hẹn (row action) | `PATCH …/status` | confirm dialog + lý do bắt buộc | badge đổi + undo 5s | "Hẹn đã bắt đầu, không thể hủy" (422) |

- **Autofill**: chọn khách → SĐT + hạng thẻ tự điền; chọn dịch vụ → thời lượng + giá; KTV gợi ý theo người khách hay chọn lần trước.
- **7 trạng thái**: đủ (empty chưa-có-dữ-liệu: minh họa + nút `+ Tạo hẹn đầu tiên`; lọc-không-ra: "Không có hẹn khớp bộ lọc" + nút xóa lọc; …).

## 5. Bảng field từng entity (mục 4)

Mỗi entity 1 bảng, mỗi field 1 dòng, đủ cột: **Tên trường / Kiểu D1 chính xác (TEXT, INTEGER, REAL…) /
Khóa (PK/FK/UNIQUE) / Ràng buộc (nullable, default) / Zod server / Ý nghĩa nghiệp vụ**. Nêu rõ trạng thái
dẫn xuất (tự tính từ field khác). Đây là tiền thân của Field Ledger 9 cột ở PHA 3 (`field-ledger.md`) —
BRD ghi đúng thì PHA 3 chỉ việc mở rộng, không làm lại.

## 6. Ma trận quyền theo endpoint (mục 6)

Mỗi dòng: **HTTP method + endpoint cụ thể** (vd `POST /api/occupants/report-arrival`) / role được gọi /
cách xác thực phiên / logic scope server. Lưu ý kiến trúc (ADR-001, tier `shared`): cách ly khách↔khách
là VẬT LÝ (mỗi khách 1 D1; data-access layer resolve `customer_db_uuid` theo session, fail-closed) —
KHÔNG dùng cột `tenant_id`; `scopeWhere(session)` chỉ lo scope TRONG 1 khách (chi nhánh/kho/owner/ca).
Chặn quyền ở SERVER, không chỉ ẩn nút.

## 7. Scorecard Cổng 2 (tự chấm TRƯỚC khi xin duyệt)

Dán bảng này vào cuối BRD **và** vào tin nhắn xin user duyệt. Vì sao: bảng tự chấm bắt lộ chỗ thiếu
mà cảm giác "chắc xong rồi" che mất — đặc biệt khi model thi hành nhỏ/context đã dài.

| # | Tiêu chí | Đạt? | Bằng chứng (mục/heading trong BRD) |
|---|---|---|---|
| 1 | Đủ 11 mục cấu trúc (§1), đúng thứ tự | ✅/❌ | |
| 2 | MỌI màn có Screen Spec Card đủ 6 khối + Khối 2b không dòng nào bỏ trống — ghi rõ đếm: X màn / X card (BRD đã tách file §1.1: khớp bảng chỉ mục) | ✅/❌ | |
| 3 | MỌI entity có bảng field đủ cột §5 — X entity / X bảng | ✅/❌ | |
| 4 | MỌI luồng có kịch bản per-actor + nhánh lỗi từng bước | ✅/❌ | |
| 5 | Ma trận quyền phủ 100% endpoint đã khai (không endpoint mồ côi, không action thiếu API) | ✅/❌ | |
| 6 | Danh sách nghiệp vụ bắt buộc (§2): TỪNG mục có kết luận áp-dụng-ở-đâu / loại-vì-sao | ✅/❌ | |
| 7 | Assumptions & Câu hỏi mở đã lập; câu hỏi gom 1 lượt, không còn TBD trôi nổi | ✅/❌ | |
| 8 | Định danh sản phẩm (mục 10) đã chốt đủ | ✅/❌ | |
| 9 | Không còn placeholder ("sau này", "tương tự", "dữ liệu giả") — grep lại chính BRD | ✅/❌ | |
| 10 | Nhật ký đọc contract (§0) đủ MỌI file, KHÔNG dòng nào cột "rule cụ thể" bỏ trống/chung chung | ✅/❌ | |

Bất kỳ dòng ❌ → tự vá xong mới xin qua cổng. Cổng 2 = scorecard toàn ✅ **+ user duyệt**.

---

## 8. Trang Login & Auth flow

> **Login là màn đặc biệt — không phải CRUD.** Khối Actions và Autofill phải điều chỉnh cho khớp
> thực tế auth thay vì copy nguyên khuôn từ màn CRUD. Phần này là khuôn BẮT BUỘC cho màn Login
> trong BRD — mọi BRD phải có ít nhất 1 Screen Spec Card cho Login theo khuôn này.

### 8.1 Screen Spec Card cho Login (6 khối — điều chỉnh)

**1. Định danh:**
- Tên màn: **Đăng nhập** — route `/login` — **Public** (không cần đăng nhập) — contract: `auth`
- Đi kèm các route phụ: `/forgot-password`, `/reset-password/:token`

**2. Layout:**

| Nền tảng | Mô tả |
|---|---|
| **Desktop** | Card căn giữa màn hình (max-w-[420px]), phía trên: logo + tên app, form đăng nhập, link "Quên mật khẩu?" dưới ô password, nút Đăng nhập full-width. Nếu cần chọn tenant thủ công: ô input tenant slug phía trên ô email. Background: màu nhạt hoặc ảnh ngành (từ `industry-design-registry.md`). |
| **Mobile** | Full-screen, logo trên cùng, form stacked dọc, nút Đăng nhập sticky bottom. Bottom sheet "Quên mật khẩu?" thay vì route riêng. |

**3. Bảng COMPONENT:**

| Component | Dữ liệu | Hành vi | Quyền | Trạng thái |
|---|---|---|---|---|
| `Input` (email/SĐT) | form field `email` | focus tự động khi mount; Enter → jump xuống password | Public | error border đỏ + message dưới khi sai định dạng |
| `Input` (password, type=password) | form field `password` | Enter → submit; icon mắt toggle hiện/ẩn | Public | error border đỏ khi sai mật khẩu |
| `Checkbox` (Ghi nhớ tôi) | form field `remember_me` | lưu email vào localStorage (KHÔNG lưu password) | Public | mặc định unchecked |
| `Button` (Đăng nhập) | — | submit form → `POST /api/auth/login`; disable + spinner khi đang gọi | Public | loading: spinner + "Đang đăng nhập…"; disabled khi form chưa valid |
| `Link` (Quên mật khẩu?) | — | mở drawer/route `/forgot-password` | Public | — |
| `Input` (tenant slug) — nếu cần | form field `tenant` | chỉ hiện khi không detect được subdomain; gợi ý autocomplete từ danh sách tenant user từng đăng nhập | Public | chỉ hiện ở môi trường dev/localhost |

**4. Bảng HÀNH ĐỘNG (auth — không phải CRUD):**

| Thao tác | API | Validate | Thành công | Lỗi |
|---|---|---|---|---|
| Đăng nhập | `POST /api/auth/login` | Zod: email bắt buộc + định dạng email; password bắt buộc + min 8 ký tự | Set httpOnly cookie (access_token 15ph + refresh_token 7d) → redirect `/dashboard` | "Email hoặc mật khẩu không đúng" (401); "Tài khoản bị khóa, thử lại sau X phút" (423); "Tài khoản chưa kích hoạt — kiểm tra email" (403) |
| Đăng xuất | `POST /api/auth/logout` | Có session | Clear cookie; invalidate refresh_token trong DB → redirect `/login` | "Không thể đăng xuất — thử lại" (500) |
| Quên mật khẩu | `POST /api/auth/forgot-password` | Zod: email bắt buộc + định dạng email | Luôn hiện toast "Nếu email tồn tại, link đặt lại mật khẩu đã được gửi" (không leak user) — gửi email/SMS chứa token hết hạn 15ph | Rate limit: "Bạn đã yêu cầu quá nhiều lần — thử lại sau 1 phút" (429) |
| Đặt lại mật khẩu | `POST /api/auth/reset-password` | Zod: token bắt buộc + password mới (min 8, 1 hoa, 1 thường, 1 số) + confirm khớp | Toast "Mật khẩu đã được đặt lại" → redirect `/login` | "Link đặt lại mật khẩu đã hết hạn — yêu cầu link mới" (410); "Mật khẩu không đủ mạnh" (422) |

**5. Bảng AUTOFILL:**

> **Không áp dụng khuôn autofill CRUD** (không có "chọn đối tượng → tự điền trường"). Thay vào đó:
> - **"Ghi nhớ tôi"**: checkbox → lưu email vào `localStorage`; lần sau tự điền email vào ô input (KHÔNG tự điền password).
> - **Tenant gợi ý**: nếu user từng đăng nhập ở tenant nào, tự động gợi ý tenant đó ở lần sau (lưu vào `localStorage` key `last_tenant_slug`).
> - **Redirect sau login**: nếu user bị kick về `/login` do token hết hạn, sau khi login thành công redirect về đúng trang đang làm dở (lưu `return_url` vào query param `?redirect=`).

**6. 7 trạng thái màn hình:**

| Trạng thái | Mô tả |
|---|---|
| **Loading (skeleton)** | Không có skeleton cho login (màn tĩnh, render ngay). Chỉ có spinner trên nút Đăng nhập khi đang gọi API. |
| **Empty** | Không áp dụng — login không có danh sách dữ liệu. |
| **Error — sai mật khẩu** | Border đỏ ô email + password; message đỏ dưới form: "Email hoặc mật khẩu không đúng. Bạn còn X lần thử." Nút "Quên mật khẩu?" highlight. |
| **Error — tài khoản bị khóa** | Message đỏ: "Tài khoản tạm khóa trong 30 phút do đăng nhập sai quá nhiều lần. Vui lòng thử lại sau hoặc liên hệ quản trị viên." Nút Đăng nhập disabled. Đếm ngược thời gian còn lại nếu biết. |
| **Offline** | Toast: "Không có kết nối mạng — vui lòng kiểm tra kết nối và thử lại." Nút Đăng nhập disabled. |
| **In-flight** | Nút Đăng nhập: spinner + "Đang đăng nhập…"; tất cả input disabled; không cho sửa form khi đang gọi API. |
| **Token hết hạn (bị kick về login)** | Query param `?reason=expired` → toast vàng: "Phiên đăng nhập hết hạn — vui lòng đăng nhập lại." Không phải lỗi đỏ. |

### 8.2 Auth flow — bảng kịch bản per-actor

**F0 — Đăng nhập (mọi role):**

| Bước | Ai | Làm gì (màn hình + component) | Hệ thống làm gì (API + side effect) | Ai thấy gì tiếp theo |
|---|---|---|---|---|
| 1 | User | Màn **Đăng nhập** `/login` → nhập email + password → Enter hoặc bấm nút Đăng nhập | `POST /api/auth/login` — Zod validate; resolve tenant từ subdomain (hoặc input tenant nếu dev); query user trong D1 của tenant đó; bcrypt verify password; check `failed_login_count` < 10 và `locked_until` < now; tạo session row + access_token JWT (15ph) + refresh_token (7d, hash lưu DB); set httpOnly cookie; audit log `login_success`; reset `failed_login_count = 0` | User: redirect về `/dashboard` (hoặc `?redirect=` url gốc). Owner: không khác gì. |
| 2 | Hệ thống (định kỳ) | Tự động — không ai làm gì | `POST /api/auth/refresh` — client interceptor (axios/TanStack) gọi khi access_token hết hạn; gửi refresh_token từ cookie; verify hash + chưa hết hạn + chưa bị revoke; cấp access_token mới + rotate refresh_token (revoke cái cũ) | User: không thấy gì (transparent). Nếu refresh_token cũng hết hạn → redirect `/login?reason=expired`. |
| 3 | User | Màn **bất kỳ** → bấm avatar góc phải → `Đăng xuất` | `POST /api/auth/logout` — revoke refresh_token trong DB; clear cookie; audit log `logout` | User: redirect `/login`. |

**Nhánh lỗi F0:**

| Bước | Lỗi | Phản ứng hệ thống |
|---|---|---|
| 1 | Sai mật khẩu | 401 — "Email hoặc mật khẩu không đúng" + tăng `failed_login_count` + audit log `login_failed`. Lần thứ 10 trong 15ph → set `locked_until = now + 30ph`, audit log `account_locked`. |
| 1 | Tài khoản bị khóa | 423 — "Tài khoản tạm khóa trong X phút do đăng nhập sai quá nhiều lần." + hiển thị thời gian còn lại. |
| 1 | Tài khoản chưa kích hoạt | 403 — "Tài khoản chưa được kích hoạt. Vui lòng kiểm tra email kích hoạt hoặc liên hệ quản trị viên." |
| 1 | Không resolve được tenant (subdomain lạ / thiếu tenant input) | 400 — "Không xác định được đơn vị. Nhập mã đơn vị để tiếp tục." + hiện ô input tenant. |
| 2 | Refresh token hết hạn / bị revoke | 401 — clear cookie + redirect `/login?reason=expired` + toast vàng "Phiên đăng nhập hết hạn." |
| 2 | Refresh token bị đánh cắp (re-use detection) | Phát hiện refresh token đã bị revoke mà vẫn được gửi → revoke TOÀN BỘ token của user đó + audit log `token_reuse_suspected` + redirect `/login?reason=security`. |

### 8.3 Security rules — mặc định xưởng (agent tự áp, không hỏi user)

| Quy tắc | Giá trị mặc định | Ghi chú |
|---|---|---|
| **Rate limit** | 5 lần sai / 15 phút / IP | Trả về header `X-RateLimit-Remaining` để client hiển thị |
| **Khóa tài khoản** | 10 lần sai liên tiếp → khóa 30 phút | Audit log `account_locked`; Owner nhận notify in-app (tùy chọn) |
| **Password policy** | Min 8 ký tự, ít nhất 1 chữ hoa + 1 chữ thường + 1 chữ số | Check ở Zod server `reset-password` và màn đổi mật khẩu trong app |
| **Token expiry** | Access token 15 phút, Refresh token 7 ngày | Cấu hình trong biến môi trường, có thể override theo ngành |
| **Refresh token rotation** | Mỗi lần refresh → revoke token cũ + cấp token mới | Tự động, transparent với client |
| **Reuse detection** | Nếu refresh token đã-revoke được gửi lại → revoke toàn bộ session của user | Bảo vệ chống đánh cắp token |
| **Cookie flags** | `httpOnly: true`, `secure: true` (production), `sameSite: 'lax'`, `path: '/'` | Access token cũng để httpOnly (không lưu localStorage — tránh XSS) |
| **Audit log** | Ghi mọi sự kiện: `login_success`, `login_failed`, `account_locked`, `logout`, `password_reset`, `token_refresh`, `token_reuse_suspected` | Dùng entity AuditLog, không ghi password vào log |

### 8.4 Multi-tenant — resolve tenant trước khi xác thực

> Kiến trúc ADR-001: database-per-customer. Login phải biết user thuộc tenant nào
> TRƯỚC KHI query bảng `users` — vì mỗi tenant có 1 D1 riêng.

| Môi trường | Cách resolve | Ví dụ |
|---|---|---|
| **Production (có subdomain)** | Extract từ `Host` header: pattern `<tenant>.appweb.vn` | `erp.giatla.appweb.vn` → tenant slug `giatla` → tra bảng `tenants` ở DB quản trị → lấy `customer_db_uuid` → kết nối D1 tương ứng |

**Luồng resolve tenant:**

1. Nhận request `POST /api/auth/login` với `Host` header
2. Middleware `tenantResolver`: extract subdomain → tra bảng `tenants` (DB quản trị trung tâm) → lấy `customer_db_uuid` + D1 connection string
3. Nếu subdomain không khớp tenant nào → trả 400 "Không xác định được đơn vị" + hiện ô input tenant
4. Nếu không có subdomain (localhost / dev) → đọc tenant từ body field `tenant_slug` → resolve như trên
5. Sau khi resolve được D1 → query `users` table trong D1 đó → xác thực bình thường
6. **Fail-closed**: nếu bất kỳ bước nào lỗi → trả lỗi, KHÔNG fallback về tenant mặc định

### 8.5 Entity liên quan

**E0 — User (trong mỗi tenant D1):** Xem khuôn §5 để liệt kê đủ cột. Các field đặc thù auth:

| Field cần có trong Entity User | Mục đích |
|---|---|
| `email` (TEXT, UNIQUE) | Định danh đăng nhập chính |
| `password_hash` (TEXT, NOT NULL) | bcrypt hash |
| `failed_login_count` (INTEGER, DEFAULT 0) | Đếm số lần sai liên tiếp |
| `locked_until` (TEXT, nullable) | ISO timestamp — null = không khóa |
| `last_login_at` (TEXT, nullable) | Lần đăng nhập cuối |
| `is_active` (INTEGER, DEFAULT 0) | 0 = chưa kích hoạt, 1 = hoạt động, 2 = bị vô hiệu hóa |

**E0b — Session (trong mỗi tenant D1):** Entity quản lý phiên đăng nhập:

| Field | Kiểu D1 | Mục đích |
|---|---|---|
| `id` | TEXT PK | UUID session |
| `user_id` | TEXT FK → users.id | Ai sở hữu session |
| `refresh_token_hash` | TEXT NOT NULL | Hash của refresh token |
| `expires_at` | TEXT NOT NULL | ISO timestamp hết hạn |
| `revoked_at` | TEXT nullable | ISO timestamp — null = còn hiệu lực |
| `user_agent` | TEXT nullable | Thiết bị đăng nhập |
| `ip_address` | TEXT nullable | IP lúc đăng nhập |
| `created_at` | TEXT DEFAULT now() | — |

### 8.6 Endpoint auth — bổ sung vào Ma trận quyền (§6)

Các endpoint auth là **Public** (không cần role), nhưng có rate limit riêng:

| Method | Endpoint | Role | Ghi chú |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Rate limit: 5/phút/IP. Resolve tenant trước khi xác thực. |
| `POST` | `/api/auth/logout` | Authenticated | Cần session cookie hợp lệ. |
| `POST` | `/api/auth/refresh` | Public (có refresh_token) | Gửi refresh_token từ cookie. Không cần access token. |
| `POST` | `/api/auth/forgot-password` | Public | Rate limit: 1/phút/IP. Không leak user. |
| `POST` | `/api/auth/reset-password` | Public (có token) | Token từ email/SMS, hết hạn 15ph. |
| `GET` | `/api/auth/me` | Authenticated | Trả về user hiện tại + role + tenant info. Dùng để client verify token còn sống. |

### 8.7 Checklist Login — tự kiểm trước khi nộp BRD

Trước khi xin duyệt Cổng 2, xác nhận từng mục:

- [ ] Có Screen Spec Card Login đủ 6 khối (theo khuôn §8.1 — không copy khuôn CRUD)
- [ ] Có bảng kịch bản F0 (login + refresh + logout) + nhánh lỗi từng bước
- [ ] Có bảng Security rules (rate limit, lockout, password policy, token expiry, rotation, reuse detection)
- [ ] Có mô tả multi-tenant resolve (subdomain → customer_db_uuid, fail-closed)
- [ ] Entity User có đủ các field auth (`password_hash`, `failed_login_count`, `locked_until`, `is_active`)
- [ ] Entity Session có đủ field + quan hệ FK → users
- [ ] Ma trận quyền có 6 endpoint auth (login, logout, refresh, forgot-password, reset-password, me)
- [ ] Audit log ghi đủ 7 sự kiện auth (login_success, login_failed, account_locked, logout, password_reset, token_refresh, token_reuse_suspected)
- [ ] Không hỏi user về chính sách mật khẩu / thời gian token / cơ chế login — tự áp mặc định xưởng
