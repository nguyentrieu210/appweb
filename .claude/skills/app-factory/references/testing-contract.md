# Testing Contract — test máy móc từ Field Ledger, kèm ví dụ từng loại

Nguyên tắc: test KHÔNG cần sáng tạo — sinh máy móc từ ledger + danh mục pattern dưới. Mỗi rule kèm ví dụ cụ thể để AI nào đọc cũng viết được. Chạy trong `npm run verify` (nhóm test) + PHA 6.

## 1. Test sinh từ Field Ledger (mỗi bảng)

Từ mỗi dòng ledger sinh tối thiểu:

- **Validate**: gửi giá trị sai → 422 + đúng câu lỗi tiếng Việt. Ví dụ: `POST /api/customers {phone: "123"}` → 422 "SĐT phải 10 số, bắt đầu 03/05/07/08/09".
- **Required**: bỏ field bắt buộc → 422. Ví dụ: tạo phiếu thu thiếu `customer_id` → 422.
- **UNIQUE**: tạo 2 bản ghi trùng khóa tự nhiên → bản 2 bị 409 kèm thông tin bản trùng. Ví dụ: 2 khách cùng `phone` → 409.
- **Enum/state machine**: chuyển trạng thái sai luật → 422. Ví dụ: phiếu `draft` → `voided` thẳng (chưa `posted`) → 422 nếu ledger khai không cho.

## 2. Bộ test bắt buộc theo pattern backend (ví dụ đích danh)

| Pattern | Test bắt buộc — ví dụ cụ thể |
|---|---|
| Cấp mã atomic | Bắn 10 request tạo phiếu SONG SONG → 10 mã liên tục KHÔNG trùng (PT-0001..0010) |
| Void giữ số | Tạo PT-0005 → void → tạo mới ra PT-0006 (không tái dùng 0005) |
| RLS/permission | Đăng nhập thu ngân chi nhánh A → `GET /api/receipts` chỉ ra phiếu A; gọi thẳng `GET /api/reports/revenue` → 403 (bypass UI phải bị chặn ở server) |
| Webhook idempotent | POST cùng `event_id` 2 lần → 1 bản ghi thanh toán, lần 2 trả 200 no-op |
| Optimistic lock | 2 client cùng sửa 1 khách, client B gửi `updated_at` cũ → 409 + bản mới nhất |
| Soft-delete | DELETE khách → `GET` list không còn, thùng rác có, restore lại được; DELETE phiếu đã `posted` → 422 |
| Audit | Void phiếu → `audit_logs` có dòng action=void, before/after đúng, CÙNG transaction (giả lập lỗi audit → thao tác rollback) |
| Import wizard | File 10 dòng (7 hợp lệ, 2 sai SĐT, 1 trùng) → nhập 7, file lỗi trả về đúng 3 dòng kèm cột lý do |
| AI tool | Thu ngân hỏi "doanh thu tháng này" qua `/api/ai/ask` → trả lời "bạn không có quyền", KHÔNG lộ số |
| Sync offline | Gửi lại cùng `client_op_id` 2 lần → op chỉ áp 1 lần |
| Export-all | Gọi bằng role thường → 403; owner → file có đủ bảng nghiệp vụ |

## 3. Test UI tối thiểu (smoke có kịch bản)

- Mỗi luồng chính 1 kịch bản browser: đăng nhập → tạo bản ghi qua FAB (mobile 390px) và qua nút desktop → thấy trong bảng → mở 3 cột → action trạng thái → toast đúng câu.
- Ví dụ (app spa): đặt lịch trùng giờ KTV → thấy cảnh báo đụng ca ngay khi chọn giờ, không phải sau khi submit.
- **Kanban (nếu app có, BẮT BUỘC test trên browser thật)**: kéo 1 thẻ sang cột khác → PHẢI thấy dialog chip-lý-do bật lên TRƯỚC KHI thẻ đổi cột; bấm 1 chip → thẻ mới đổi cột + audit log có dòng mới kèm lý do; hủy dialog → thẻ trả về cột cũ, status không đổi. Test riêng bước lùi/hủy/từ chối (vd `lost`, `cancelled`) → xác nhận PHẢI chọn chip lý do mới lưu được, không cho bỏ trống. Test cả board tần suất cao (vd bếp/KDS) — dialog vẫn phải xuất hiện, không có ngoại lệ "bỏ qua vì nhanh".
- **AI touchpoint (nếu form/bảng có, BẮT BUỘC test trên browser thật)**: mở đúng form/bảng đã kê trong BRD mục Tích hợp AI → điểm AI phải RENDER ra màn hình đúng vị trí (không chỉ tồn tại trong code); bấm thử → nhận output đánh dấu là bản nháp (nền nhạt/icon ✨), KHÔNG tự ghi DB/tự gửi cho tới khi người dùng chạm vào xác nhận.
- **Lịch sử/vòng đời (nếu entity có, BẮT BUỘC test trên browser thật)**: mở Detail page 1 bản ghi đã qua ít nhất 1 lần đổi trạng thái (từ test Kanban ở trên) → tab/khối Lịch sử phải hiện đúng mốc trạng thái kèm lý do đã chọn, theo thứ tự thời gian mới nhất trên cùng.
- Chụp screenshot 390/412/768/1280 mỗi màn chính (Cổng 6) — soi bằng bảng autofix.

## 4. Quy ước

- Test đặt cạnh route (`*.test.ts`), chạy bằng vitest; data test tạo qua API thật trên D1 local, không mock DB.
- PR ghi bảng: pattern nào có test / pattern nào nợ (kèm lý do + kế hoạch) — nợ im lặng = trả PR.
