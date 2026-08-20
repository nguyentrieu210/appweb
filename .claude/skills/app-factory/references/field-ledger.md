# Field Ledger — Sổ trường dữ liệu: AI nào đọc cũng code được

Mục đích: **loại bỏ mọi quyết định ngầm**. Kết thúc PHA 3, MỌI bảng trong app phải có một ledger — mỗi trường một dòng, khai đủ 9 cột. Sang PHA 5, việc code là DỊCH MÁY MÓC ledger thành code theo bảng quy tắc dưới: AI không cần thông minh, chỉ cần đọc đủ context và làm đúng từng dòng. Trường không có trong ledger = không được code; muốn thêm trường = quay lại sửa ledger trước.

## Cấu trúc ledger (1 dòng = 1 trường, đủ 9 cột)

| Cột | Khai gì |
|---|---|
| 1. Field | tên `snake_case` |
| 2. Kiểu D1 | TEXT / INTEGER / REAL — tiền luôn INTEGER (đồng), ngày TEXT ISO, bool INTEGER 0/1 |
| 3. Ràng buộc | PK / FK→bảng.cột / UNIQUE / NOT NULL / DEFAULT ... |
| 4. Zod | biểu thức Zod đúng cú pháp (`z.string().min(1)`, `z.number().int().positive()`) |
| 5. UI | control chọn từ **danh mục đóng** bên dưới + bắt buộc hay không (`*`) |
| 6. Validate | key trong `shared/validation.ts` + câu lỗi tiếng Việt |
| 7. Autofill | nguồn → rule (theo mục Lớp tự động điền của form-workflow-contract) hoặc `—` |
| 8. Quyền | role nào thấy / role nào sửa (khác nhau ghi rõ) |
| 9. Nghiệp vụ | 1 câu ý nghĩa + trạng thái dẫn xuất nếu có |

**Danh mục UI control ĐÓNG** (chỉ chọn trong đây, mỗi control map 1 component chuẩn của kit/shadcn):
`text` · `textarea` · `money` (phân cách khi gõ, raw int) · `number` · `date` · `datetime` · `select-enum` (kèm danh sách giá trị + label VN) · `link-field` (kiểu ERPNext, kèm entity đích) · `checkbox` · `image` (media-capture) · `signature` · `barcode` (kèm nút sinh mã) · `phone` · `address-vn` (2 cấp) · `code-auto` (mã tự sinh, readonly-prefilled).

## Cột hệ thống bắt buộc (mọi bảng — không cần khai lại từng ledger, chỉ ghi "chuẩn hệ thống")

- Mọi bảng: `id` (TEXT uuid PK), `created_at`, `updated_at` (optimistic lock), `created_by` (FK users).
- Bảng soft-delete: thêm `deleted_at`.
- Bảng chứng từ: thêm `code` (code-auto UNIQUE), `status` (select-enum), `branch_id` (FK, scopeWhere).
- Bảng có demo seed: thêm `is_demo` (INTEGER 0/1).

## Quy tắc dịch ledger → code (máy móc, cấm sáng tạo thêm)

1. Cột 1–3 → dòng trong migration SQL (đủ constraint, index cho FK + cột search).
2. Cột 4 ghép thành Zod schema đặt ở file share 2 phía (client UX + server chốt).
3. Cột 5 → component đúng map của control; thứ tự field trong form = thứ tự dòng ledger.
4. Cột 6 → gọi key validation chung; câu lỗi lấy nguyên văn.
5. Cột 7 → wire autofill đúng nguồn→rule, có dirty-tracking.
6. Cột 8 → ma trận quyền: ẩn/readonly ở UI **và** chặn ở server qua scopeWhere/permission middleware.
7. Bảng nào có `code` → đăng ký counter; có `status` → khai state machine (trạng thái nào → nút gì) ngay dưới ledger.

## Ví dụ điền sẵn — bảng `customers` (khách hàng)

| Field | D1 | Ràng buộc | Zod | UI | Validate | Autofill | Quyền | Nghiệp vụ |
|---|---|---|---|---|---|---|---|---|
| code | TEXT | UNIQUE NOT NULL | `z.string()` | code-auto | — | counter `KH` | mọi role thấy, không sửa | Mã khách tự sinh KH-000123 |
| name | TEXT | NOT NULL | `z.string().min(1).max(120)` | text `*` | normalize tên VN | từ OCR danh thiếp/CCCD nếu dùng | all/all | Tên hiển thị mọi nơi |
| phone | TEXT | UNIQUE | `z.string().regex(vnPhone)` | phone `*` | `vnPhone`: "SĐT phải 10 số, bắt đầu 03/05/07/08/09" | từ text dán Zalo/OCR | all/staff+ | Khóa tự nhiên — check trùng on-blur, link bản ghi trùng |
| email | TEXT | — | `z.string().email().optional()` | text | email | — | all/staff+ | (không bắt buộc) |
| dob | TEXT | — | `z.string().date().optional()` | date | không tương lai | từ CCCD | all/staff+ | Chúc mừng sinh nhật (notify) |
| province_code / ward_code / street | TEXT | — | `z.string().optional()` | address-vn | dataset 2 cấp | từ CCCD | all/staff+ | Địa chỉ 2 cấp mới, bấm mở Maps |
| avatar_key | TEXT | — | `z.string().optional()` | image | mime/size | — | all/staff+ | Chân dung (media-capture), bảng cột 3 |
| group_id | TEXT | FK→customer_groups.id | `z.string().optional()` | link-field→customer_groups | FK tồn tại | — | all/staff+ | Thiếu nhóm → +Thêm mới mở form gốc |
| note | TEXT | — | `z.string().max(500).optional()` | textarea | — | — | all/staff+ | Có nút AI "Viết giúp" |
| opt_out | INTEGER | DEFAULT 0 | `z.boolean()` | checkbox | — | — | all/owner | Không nhận tin nhắn (notify tôn trọng) |

## Ví dụ điền sẵn — bảng `receipts` (phiếu thu)

| Field | D1 | Ràng buộc | Zod | UI | Validate | Autofill | Quyền | Nghiệp vụ |
|---|---|---|---|---|---|---|---|---|
| code | TEXT | UNIQUE NOT NULL | `z.string()` | code-auto | — | counter `PT:<năm>`, cấp lúc LƯU | all/không | Void giữ số |
| customer_id | TEXT | FK→customers.id NOT NULL | `z.string().min(1)` | link-field→customers `*` | FK + quyền | — | all/staff+ | Chọn xong kích hoạt autofill 3 dòng dưới |
| description | TEXT | NOT NULL | `z.string().min(1)` | textarea `*` | — | template "Thu tiền {dv} {kỳ} — {tên}", sửa được | all/staff+ | Dirty thì không ghi đè |
| account_id | TEXT | FK→accounts.id | `z.string()` | link-field→accounts | FK | map loại đối tượng→TK (khách→131) từ Settings | kế toán/kế toán | TK đối ứng |
| invoice_id | TEXT | FK→invoices.id | `z.string().optional()` | link-field→invoices | FK | lọc theo customer_id, chọn → amount = SỐ CÒN NỢ | all/staff+ | Phân bổ cũ→mới |
| amount | INTEGER | NOT NULL CHECK(>0) | `z.number().int().positive()` | money `*` | "Số tiền phải lớn hơn 0" | từ invoice còn nợ | all/staff+; số to che •••• với viewer | Đồng, không thập phân |
| method | TEXT | NOT NULL DEFAULT 'cash' | `z.enum(['cash','bank'])` | select-enum [Tiền mặt/Chuyển khoản] | — | nhớ lần trước theo user | all/staff+ | bank → hiện VietQR |
| receipt_date | TEXT | NOT NULL | `z.string().date()` | date `*` | không tương lai | hôm nay | all/staff+ | Kỳ báo cáo theo ngày này |
| evidence_key | TEXT | — | `z.string().optional()` | image | — | OCR hóa đơn → prefill amount/date | all/staff+ | BẮT BUỘC khi chi/thu vượt ngưỡng Settings; bất biến sau chốt |
| signature_key | TEXT | — | `z.string().optional()` | signature | — | — | all/staff+ | In lên phiếu |
| status | TEXT | NOT NULL DEFAULT 'draft' | `z.enum(['draft','posted','voided'])` | select-enum ẩn (đổi qua action) | state machine | — | all/kế toán+ | draft→posted (ghi sổ, audit), posted→voided (giữ số, cần lý do) |

## Cổng 3 — Scorecard tự chấm (dán vào cuối tài liệu thiết kế kỹ thuật + tin nhắn xin duyệt)

| # | Tiêu chí | Đạt? | Bằng chứng |
|---|---|---|---|
| 1 | MỌI bảng trong app có ledger đủ 9 cột — ghi rõ đếm: X bảng / X ledger | ✅/❌ | |
| 2 | MỌI bảng có `status` đã khai state machine (trạng thái nào → nút gì, chuyển được sang đâu) ngay dưới ledger | ✅/❌ | |
| 3 | Cột hệ thống bắt buộc đủ ở mọi bảng liên quan (id/created_at/updated_at/created_by, +deleted_at nếu soft-delete, +code/status/branch_id nếu chứng từ) | ✅/❌ | |
| 4 | Mọi FK trỏ đúng bảng.cột thật — không FK "mồ côi" trỏ bảng chưa có ledger | ✅/❌ | |
| 5 | Danh mục (`master-data-contract.md`) đã tách bảng riêng — không lẫn giá trị đặc thù khách vào `select-enum` cứng | ✅/❌ | |

Bất kỳ dòng ❌ → tự vá xong mới xin qua cổng.

**PHA 5/PR**: reviewer đối chiếu code với ledger từng dòng; lệch ledger = trả về.
