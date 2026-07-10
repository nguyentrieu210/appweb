# Phân hệ 5 TÁCH 3 APP — sổ bàn giao + hợp đồng liên thông (2026-07-10 tối)

> Quyết định user 2026-07-10 (tối): tách phân hệ 5 (Mua–Bán + CRM + kho vận) thành **3 app riêng**.
> Phân công: **KinhDoanh** = session worktree `C:\AppWeb-wt-saas` (branch `feat/kinhdoanh`) đang giữ ·
> **QuanLyKho** = session đã claim lại (roadmap hàng 2, tái chế 18 màn cũ + kit KeToan) ·
> **CRM** = MỞ, chờ session nhận (hàng 5b roadmap).
> File này là HỢP ĐỒNG ranh giới — 3 session PHẢI theo, đổi gì thì sửa file này trước rồi báo 2 session kia.

## 1. Phạm vi từng app (chia từ BRD phân hệ 5 — nguồn: `C:\AppWeb-wt-saas\KinhDoanh\docs\BRD.md`)

| App | Giữ nghiệp vụ | Bảng ledger (đã có sẵn định nghĩa 9 cột) |
|---|---|---|
| **KinhDoanh** `kinhdoanh` | Bán hàng B2B (báo giá→đơn credit-check→giao→hóa đơn NĐ70) + Mua hàng P2P + Công nợ 2 chiều (cash application, chốt kỳ, đối chiếu, nhắc nợ, cấn trừ) + POS + Ký gửi (bảng kê/hoa hồng) + Danh mục CHỦ SỔ (khách/NCC/hàng/giá/KM/thuế) | FIELD_LEDGER_1 (trừ leads/deals/activities) + FIELD_LEDGER_2 nhóm mua/POS/tiền/ký gửi/hạ tầng |
| **QuanLyKho** `kho` | Tồn kho đa kho, phiếu nhập/xuất/chuyển/hủy, sổ kho bất biến, lô/date/serial, kiểm kê, min-max/ROP, kho ảo ký gửi (tồn tại đại lý), WMS quét mã | FIELD_LEDGER_2 §2 (warehouses*, stock_balances, batches, serials, stock_entries+lines, stock_ledger, stocktakes+lines, warehouse_item_settings) — *warehouses chủ sổ ở Kho |
| **CRM** `crm` | Lead (nguồn, trùng SĐT), Deal kanban 5 stage + loss reason bắt buộc, hoạt động CSKH timeline, phân khách cho sales, cảnh báo churn | FIELD_LEDGER_1: leads, deals, activities (+ customers MIRROR read-only) |

Nghiên cứu PHA 1 (37 nguồn/5 lớp) dùng chung cả 3 app — tóm tắt trong BRD §1-2 + báo cáo research; pháp lý (NĐ70/TT32/GTGT 5tr/BVDLCN consent) đã xác minh hiệu lực 07/2026, khỏi tra lại.

## 2. CHỦ SỔ master data (luật sắt — không app nào nhập tay 2 nơi)

| Dữ liệu | Chủ sổ (được C/U/D) | App khác |
|---|---|---|
| customers, suppliers, items, item_uoms, price_lists, promotions, tax_rates | **KinhDoanh** | mirror read-only, đồng bộ qua internal API |
| warehouses, tồn kho, lô/serial | **QuanLyKho** | KinhDoanh đọc tồn khả dụng qua API (hiển thị kèm timestamp "tồn lúc HH:mm") |
| leads, deals, activities | **CRM** | KinhDoanh xem timeline khách qua API (màn Khách 360) |
| users/roles | PLATFORM_DB từng app + SSO Kairo Desk | danh tính hợp nhất qua Desk, mỗi app tự giữ role |

Mã khớp liên thông: `customers.code`/`tax_code`, `items.code`/`barcode`, `warehouses.code`. Mọi bảng chứng từ đã có `source_app` + `external_ref` (thiết kế sẵn từ BRD §4.0).

## 3. Internal API giữa 3 app (per-tenant, HMAC như SAAS_PLATFORM_OPERATIONS.md §6 — secret RIÊNG từng cặp app, không dùng chung secret PlatformAdmin)

### 3a. Đồng bộ mirror (chủ sổ đẩy, app nhận upsert — idempotent theo (entity, id, version))
- KinhDoanh → Kho: `items` (kèm track_batch/serial, base_uom) · KinhDoanh → CRM: `customers` (kèm assigned_to để RLS sales **+ `last_order_at` ngày mua gần nhất + `group_name` denormalized** — phụ lục 2026-07-10 đêm, session CRM, user duyệt Cổng 2: phục vụ cảnh báo churn; KinhDoanh cập nhật last_order_at khi đơn bán confirmed/invoiced rồi đẩy mirror như thay đổi thường).
- Đẩy khi ghi thành công (outbox bảng + retry backoff); đêm có job pull-resync đối soát đủ bản ghi.
- **Endpoint phía CRM nhận (đã chốt tên — session KinhDoanh code client theo đây):** `POST /api/internal/mirror/customers` (batch upsert, mỗi op mang `op_id` idempotent) + `GET /api/internal/mirror/customers/checksum` (trả `{count, max_version}` cho job resync đêm) + `GET /api/internal/customers/:code/timeline` (KinhDoanh xem timeline CSKH — nghĩa vụ §2). Secret theo quy ước session Kho: phía CRM giữ `INTERNAL_HMAC_SECRET_KINHDOANH`, phía KinhDoanh giữ `INTERNAL_HMAC_SECRET_CRM` (cùng giá trị per-tenant).

### 3b. Lệnh kho (KinhDoanh → Kho) — FAIL-CLOSED
- `POST /api/internal/stock/reserve` {order_code, lines[{item_code, qty, warehouse_code}], op_id} → Kho giữ tồn (reserved_qty) trả ok/insufficient. **Kho không trả lời được = KHÔNG confirm đơn** (báo "Kho đang mất kết nối — thử lại"), tuyệt đối không confirm mù.
- `POST /api/internal/stock/release` (hủy đơn/nhả giữ) · `POST /api/internal/stock/issue` (lệnh xuất theo đơn → Kho tạo phiếu xuất draft cho thủ kho thực thi, callback `delivered` khi posted) · `POST /api/internal/stock/receipt` (lệnh nhập theo PO — GR nghiệp vụ nằm bên Kho, callback về PO).
- Mọi lệnh mang `op_id` idempotent; callback ký HMAC chiều ngược lại.
- POS: bán được phép trừ tồn **eventual** (lệnh issue async, hàng đợi offline giữ nguyên) — chấp nhận lệch tạm trong ngày, đối soát lúc chốt ca.

### 3c. Ký gửi (saga 2 app)
Bảng kê + hóa đơn + hoa hồng ở KinhDoanh; kho ảo đại lý + tồn ở Kho. Confirm bảng kê = ①KinhDoanh sinh hóa đơn ②gọi Kho issue kho ảo (op_id) ③Kho fail → KinhDoanh void hóa đơn vừa sinh (compensation, tự động + audit). KHÔNG có trạng thái nửa vời không truy vết được.

### 3d. CRM ↔ KinhDoanh
- Convert lead: CRM gọi `POST /api/internal/customers` bên KinhDoanh (tạo khách, trả code) → CRM lưu converted_customer_code.
- Deal thắng: CRM gọi `POST /api/internal/quotations/draft` (KinhDoanh tạo báo giá nháp từ deal) — người bên KinhDoanh hoàn thiện.
- KinhDoanh cung cấp `GET /api/internal/customers/:code/summary` (nợ, hạn mức, doanh số) cho thẻ deal CRM (đúng RLS: chỉ trả khi sales phụ trách khớp).

## 4. Tài sản dùng lại (đỡ làm lại từ đầu)

Tất cả nằm ở `C:\AppWeb-wt-saas\KinhDoanh\` (đọc trực tiếp được, sẽ merge về main):
- `docs/BRD.md` (+3 đợt Đính chính) · `docs/TECHNICAL_DESIGN.md` · `docs/FIELD_LEDGER_1.md`/`_2.md` — bảng nào thuộc app nào lấy nguyên định nghĩa 9 cột, state machine đã chốt.
- `migrations/` — SQL đã dịch máy móc từ ledger, chạy sạch D1 local: bốc block CREATE TABLE theo app mình.
- `migrations/platform/0001_init.sql` — schema auth/session/lockout/SSO dùng nguyên cho mọi app (đổi seed role theo app).
- `src/worker/` (auth PBKDF2 100k + session hash + lockout + sso-exchange Ed25519 + setup owner — đã curl test 20 kịch bản) + `src/frontend/` shell (đang hoàn thiện) — copy pattern.
- Gotchas scaffold đã trả học phí: npm `overrides {"@babel/plugin-transform-runtime":"^7.29.0"}` (plugin-react 6 rolldown đòi Babel 8 đá vite-plugin-pwa) · thêm `src/frontend/vite-env.d.ts` · TS6 bỏ `baseUrl` · stub `migrations/platform/0001_init.sql` của scaffold RỖNG làm `db:migrate` fail ("SQL code did not contain a statement") · PBKDF2 100k trần cứng · batch_id NOT NULL DEFAULT '' (NULL phá UNIQUE).
- Registry ngành: entry `kinhdoanh` đã ghi (worktree, file `industries-fnb-ban-le.md`); CRM/Kho tự derive entry riêng theo §5.

## 5. Việc từng session

- **KinhDoanh (worktree)**: gỡ leads/deals/activities + bảng kho lõi khỏi BRD/ledger/migrations của mình; thêm bảng mirror + outbox + client lệnh kho; sửa credit-check dùng reserve API. Tiếp tục đợt 1 (auth/shell đã xong phần lớn).
- **QuanLyKho**: nhận ledger nhóm kho ở trên làm chuẩn dữ liệu (đối chiếu với 18 màn cũ); expose 4 endpoint lệnh kho §3b + callback; kho ảo ký gửi type='consignment'.
- **CRM (session mới nhận)**: đi đủ 7 PHA nhưng PHA 1 dùng chung research; BRD riêng từ mảnh CRM của BRD gốc; nhận mirror customers; 3 endpoint §3d.
- Cả 3: SSO Kairo Desk + HMAC per-cặp-app; KHÔNG đổi hợp đồng §2-3 đơn phương.

> **Tiến độ QuanLyKho (2026-07-10, session Kho):** đợt 2 đang build = 4 endpoint §3b + nhận mirror items §3a + kho ảo `loai='consignment'` + `reserved_qty`; HMAC per-cặp — đề xuất tên secret 2 bên: `INTERNAL_HMAC_SECRET_KINHDOANH` (phía Kho) / `INTERNAL_HMAC_SECRET_KHO` (phía KinhDoanh), cùng giá trị per-tenant, base URL trao khi nối thật. Reserve theo (item_code, warehouse_code) KHÔNG theo lô ở đợt 2 — hội tụ ledger đầy đủ (lô/serial/kiểm kê/WMS) = đợt 3 của Kho. Callback `delivered`/`received` outbox + cron retry backoff.

> **Tiến độ CRM (2026-07-11, session CRM):** **BUILD XONG 8/8 đợt** (BRD→TECHNICAL_DESIGN→FIELD_LEDGER đã duyệt Cổng 2-3 tối 2026-07-10, rồi build hết PHA 5 luôn) — Auth/SSO · Users&Settings · Lead S2 đầy đủ · **Mirror + internal API §3a/§3d** · Deal S3 kanban · Hoạt động S5 + Khách 360 S4 · Dashboard S1+Báo cáo S6+AI+cron · Audit S10+Demo seed. `npm run verify` xanh mọi gate bắt buộc, nhánh `feat/build-v1` (repo `C:\AppWeb\CRM`, chưa merge main, chưa deploy). HMAC per-cặp đã code xong CẢ 2 CHIỀU đúng tên hợp đồng: CRM giữ `INTERNAL_HMAC_SECRET_KINHDOANH`, đề xuất KinhDoanh giữ `INTERNAL_HMAC_SECRET_CRM` (cùng giá trị per-tenant) — canonical string: `METHOD \n PATH \n TIMESTAMP \n NONCE \n sha256(body)`, header `X-Internal-Timestamp/-Nonce/-Signature`, chống replay bằng bảng `internal_nonces` (KHÔNG có trường tenant vì 1 cặp app = 1 kết nối riêng, khác PlatformAdmin đa-tenant). Đã tự test đủ 3 endpoint outbound (`POST /api/internal/customers` convert lead fail-closed, `POST /api/internal/quotations/draft` deal thắng fail-open+retry, `GET /api/internal/customers/:code/summary` proxy) + 3 endpoint inbound (`POST /api/internal/mirror/customers` batch upsert idempotent op_id, `GET checksum`, `GET timeline`) bằng **mock KinhDoanh server nội bộ** (chưa nối app KinhDoanh thật — khi đó đổi base URL + secret ở Settings › Liên thông Kairo là chạy). Việc còn lại nếu làm tiếp: test tự động, nối liên thông thật, Settings hiển thị trạng thái kết nối/test-connection, xuất toàn bộ dữ liệu, rà nốt operator-convenience 58 mục, deploy staging/production.
