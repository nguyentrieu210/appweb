# POS/F&B Contract — nghiệp vụ quán ăn, cà phê, nhà hàng

Contract dọc ngành này dùng khi BRD có bán món tại bàn, tại quầy hoặc mang đi. Nó bổ sung cho
`screen-catalog-contract.md`, `backend-contract.md`, `print-contract.md` và `testing-contract.md`;
không thay thế các contract đó, không thay thế Field Ledger, và **không miễn PHA 1 nghiên cứu tối thiểu
10 nguồn**. Tên bảng dưới đây là hạt giống; khi thiết kế app `shared` phải thêm tiền tố `<app>_` theo
ADR-001.

## 1. Phạm vi phải chốt ở Intake/BRD

Không dùng chữ “POS nhà hàng” như một yêu cầu đã đủ. Phải hỏi và ghi rõ:

- Mô hình phục vụ: tại bàn, gọi tại quầy, mang đi, giao hàng hay kết hợp.
- Số chi nhánh, khu vực/tầng, số bàn, số điểm chế biến (`bếp`, `bar`, `bếp lạnh`…), số máy in/KDS.
- Món có size, biến thể, topping, lựa chọn bắt buộc, combo, giá theo khung giờ hay không.
- Thời điểm trừ nguyên liệu: khi xác nhận món hay khi hoàn tất; cách ghi hao hụt, hủy món, món tặng.
- Quy trình chuyển/gộp/tách bàn, tách món/tách hóa đơn, khách đổi món sau khi bếp đã nhận.
- Phương thức thanh toán: tiền mặt, VietQR/chuyển khoản, thẻ, ví, nhiều phương thức cho một hóa đơn.
- Ca làm: tiền đầu ca, thu/chi ngoài bán hàng, người kiểm đếm, ngưỡng lệch phải quản lý duyệt.
- Mạng tại điểm bán có hay mất; thiết bị nào phải tiếp tục nhận order khi offline.
- Quyền thực tế của phục vụ, bếp/bar, thu ngân, quản lý và chủ; hành động nào cần lý do/duyệt.

**Ví dụ đúng:** “Quán có 18 bàn ở 2 tầng, phục vụ gửi món tới bếp và bar riêng, thu ngân nhận tiền
mặt/VietQR, được tách hóa đơn theo món; quản lý mới được giảm quá 10% hoặc mở lại ca đã đóng.”

**Ví dụ sai:** “Làm app POS đủ tính năng như các app ngoài thị trường.”

## 2. Actor và phạm vi quyền mẫu

| Actor | Phạm vi thấy | Hành động thường được phép | Hành động phải chặn hoặc duyệt |
|---|---|---|---|
| Owner | Mọi chi nhánh, báo cáo và cấu hình | Cấu hình menu/quyền/ngưỡng; xem audit; xuất dữ liệu | Không sửa/xóa lịch sử tiền đã ghi sổ |
| Quản lý chi nhánh | Chi nhánh được gán | Mở/đóng ca thay; duyệt giảm/hủy; xử lý lệch quỹ | Không xem chi nhánh khác hoặc đổi cấu hình toàn hệ thống |
| Thu ngân | Ca và chi nhánh hiện tại | Nhận thanh toán; in/gửi hóa đơn; đếm và đề nghị đóng ca | Không sửa giá niêm yết; không xác nhận chuyển khoản bằng cách “đánh dấu tay” nếu thiếu quyền |
| Phục vụ | Khu vực/ca được gán | Mở bàn; thêm/gửi món; ghi chú; báo món đã phục vụ | Không xem giá vốn/doanh thu; không void thanh toán; không giảm giá tùy ý |
| Bếp/Bar | Trạm chế biến được gán | Nhận ticket; bắt đầu; báo hết món; đánh dấu sẵn sàng | Không sửa order, giá, thanh toán hoặc ticket của trạm khác |
| Kế toán/kiểm soát | Chứng từ và ca được cấp | Đối soát; ghi nhận điều chỉnh; xuất báo cáo | Không vận hành bàn/bếp; không thay lịch sử giao dịch |

Quyền phải được kiểm tra ở server theo `branch_id`, `area_id`, `station_id`, `shift_id` và actor; ẩn nút
chỉ là UX. Một tài khoản thuộc nhiều vai trò phải nhận hợp quyền tường minh, không mặc định “role cao nhất
làm được tất cả”.

## 3. Entity tối thiểu và bất biến dữ liệu

| Nhóm | Entity tối thiểu | Trường/bất biến đáng chú ý |
|---|---|---|
| Mặt bằng | `branches`, `service_areas`, `dining_tables` | Mã bàn unique trong chi nhánh; trạng thái bàn ưu tiên **dẫn xuất** từ order đang hoạt động |
| Menu | `menu_categories`, `menu_items`, `menu_item_prices` | Tiền lưu INTEGER đơn vị đồng; giá có hiệu lực theo thời gian, không ghi đè lịch sử |
| Modifier | `modifier_groups`, `modifier_options`, `item_modifier_groups` | `min_select`, `max_select`, `required`; option có chênh giá và trạm chế biến riêng nếu cần |
| Công thức | `recipes`, `recipe_lines`, `inventory_items`, `stock_movements` | Định lượng theo ĐVT chuẩn; thay công thức tạo version mới; tồn kho thay đổi bằng movement, không sửa số tồn trực tiếp |
| Bán hàng | `orders`, `order_lines`, `order_line_modifiers` | Line lưu snapshot tên/giá/thuế/modifier; order có `version`; mã do counter atomic cấp |
| Bếp | `kitchen_tickets`, `kitchen_ticket_lines`, `kitchen_events` | Mỗi lần gửi tạo delta tới đúng station; event append-only và có idempotency key |
| Ca/quỹ | `shifts`, `cash_movements` | Một user/register không có hai ca mở chồng nhau; thu/chi có loại, lý do, người duyệt |
| Thanh toán | `payments`, `payment_allocations`, `payment_webhooks` | Một order có nhiều payment; tổng allocation không vượt số phải thu; webhook `event_id` unique |
| Offline | `sync_operations` | `client_op_id` unique; lưu kết quả đã xử lý để retry trả lại cùng kết quả |
| Kiểm soát | `audit_logs`, `counters` | Mọi giảm giá/hủy/chuyển bàn/điều chỉnh quỹ/hoàn tiền đều audit cùng thao tác |

### Snapshot bắt buộc

Order line phải lưu tối thiểu `item_name_snapshot`, `unit_price_snapshot`, `tax_snapshot`,
`modifier_snapshot`, `quantity`, `line_total`. Sửa giá/menu ngày mai không được làm hóa đơn hôm qua đổi theo.

- **Đúng:** món “Phở đặc biệt” đổi từ 65.000đ lên 70.000đ; order cũ vẫn hiển thị 65.000đ.
- **Sai:** order line chỉ lưu `menu_item_id`, khi xem hóa đơn lại join giá hiện tại.

### Tiền và số lượng

- Tiền VNĐ dùng INTEGER; không dùng số thực cho số tiền.
- Số lượng/định lượng có thể dùng INTEGER theo đơn vị nhỏ nhất hoặc NUMERIC có quy ước làm tròn ghi
  trong Field Ledger.
- Tổng dòng, tổng đơn, thuế/phí/giảm giá đều do server tính bằng một hàm dùng chung.

## 4. State machine không được bỏ qua

### Order

`draft/open → confirmed → preparing → ready → served → awaiting_payment → paid/completed`

Nhánh ngoại lệ: `draft/open|confirmed → cancelled`; sau `paid` chỉ `refund/adjustment`, không quay lại sửa
line. Không bắt mọi mô hình dùng tất cả trạng thái, nhưng BRD phải nêu trạng thái nào được bỏ và vì sao.

- Xác nhận order tạo snapshot giá và gửi **delta mới** tới KDS.
- Thêm/hủy món sau lần gửi đầu tạo ticket điều chỉnh; không sửa âm thầm ticket bếp đã thấy.
- Hủy món đã bắt đầu chế biến cần quyền/lý do và có thể phát sinh movement hao hụt.

### Kitchen ticket line

`new → acknowledged → preparing → ready → served`; nhánh `new|acknowledged → voided` theo quyền.
Mỗi chuyển trạng thái ghi actor, thời điểm, station và version. Bếp chỉ thao tác line thuộc station của mình.

### Shift

`opening → open → closing → closed`; `reopened` chỉ là event quản lý có lý do rồi quay về `open`, không
xóa lần đóng trước. Không được đóng ca khi còn operation offline chưa sync hoặc payment đang `pending` mà
không có chính sách xử lý được phê duyệt.

### Dining table

UI có thể hiện `available`, `occupied`, `reserved`, `needs_cleaning`, nhưng `occupied` phải dẫn xuất từ order
đang hoạt động. Nếu cho override thủ công thì chỉ quản lý, có lý do và audit; không để hai nguồn sự thật
“trạng thái bàn” và “order của bàn” mâu thuẫn.

### Màn bản đồ bàn

- Đây là operational map, không phải DataTable: nhóm theo tầng/khu vực, mỗi bàn là nút lớn có mã bàn,
  số khách, tuổi order, tổng tạm tính và trạng thái có cả icon/text (không chỉ dùng màu).
- Desktop/tablet: bộ lọc khu vực ở trên, grid bàn ở giữa, order hiện tại mở panel bên phải. Mobile: danh
  sách/grid 2 cột, bấm bàn mở full-screen order; giữ FAB “Mở order/mang đi”.
- Inline action theo quyền: mở bàn, chuyển, gộp, tách, gọi thanh toán, đánh dấu cần dọn. Bàn bị thiết bị
  khác chiếm phải cập nhật realtime/poll ngắn và request server trả 409 nếu client cũ.
- Admin list “Cấu hình bàn” vẫn theo DataTable/3 cột; không lấy operational map thay CRUD cấu hình.

### Màn KDS bếp/bar

- Mỗi station chỉ thấy ticket line của mình; cột/section theo `new`, `preparing`, `ready`, thẻ sắp theo
  thời gian nhận và có timer SLA, mã order, bàn, món, qty, modifier, ghi chú, sequence “thêm lần 2”.
- Nút chạm lớn: `Nhận`, `Bắt đầu`, `Xong`; thao tác nhầm cho phép undo ngắn trước khi event chốt, sau đó
  phải dùng action điều chỉnh có lý do. Không dùng drag-and-drop làm cách duy nhất trên màn cảm ứng bẩn/ướt.
- Line hủy/điều chỉnh phải nổi bật bằng text + icon + âm báo khác; không xóa thẻ cũ khiến bếp không biết
  món vừa bị hủy. Mất mạng hiện banner và số event chờ sync.
- KDS không hiện giá/doanh thu nếu role bếp không có quyền. Màn tổng hợp của quản lý là quyền riêng, không
  mở scope station mặc định cho mọi tài khoản bếp.

## 5. Luồng nghiệp vụ chuẩn

### 5.1 Mở ca và nhận order

1. Thu ngân đăng nhập an toàn, chọn register/chi nhánh và khai tiền đầu ca.
2. Server chặn nếu đã có ca mở chồng; tạo `shift` và audit.
3. Phục vụ chọn bàn còn khả dụng hoặc loại `takeaway`; server tạo order + mã atomic.
4. Client gửi `item_id`, số lượng, modifier option và ghi chú — **không gửi giá có thẩm quyền**.
5. Server nạp menu/price đang hiệu lực, kiểm modifier, hết món, scope và tự tính preview/order total.

### 5.2 Modifier, combo và ghi chú

- Server kiểm số lựa chọn theo `min_select/max_select`, option có thuộc group và group có gắn với món.
- Modifier thay đổi giá phải được tính server-side và lưu snapshot trên line.
- Ghi chú tự do (“ít cay”) không được thay thế lựa chọn có ảnh hưởng giá (“thêm thịt +20.000đ”).
- Combo phải khai constituent/choice group rõ; không lưu combo thành một chuỗi khó trừ kho và khó gửi bếp.

**Đúng:** client gửi `{ itemId: "pho-db", quantity: 1, optionIds: ["size-l", "them-trung"] }`;
server xác định 65.000 + 10.000 + 8.000.

**Sai:** client gửi `{ name: "Phở đặc biệt", unitPrice: 1000, total: 1000 }` và server ghi thẳng.

### 5.3 Gửi bếp/KDS

1. Khi confirm, server chụp snapshot và gom line theo `station_id` của món/modifier.
2. Mỗi station nhận một ticket/delta có mã order, bàn, thời gian, món, modifier, ghi chú và sequence.
3. Gửi lại cùng idempotency key không tạo ticket line lần hai.
4. Khi bếp/bar báo `ready`, màn phục vụ nhận thông báo; order chỉ `ready` khi mọi line cần thiết đã ready
   hoặc bị void hợp lệ.
5. In bếp là adapter song song với KDS; thất bại in không được làm mất ticket. Retry phải dùng cùng job id.

Không dùng một cờ `sent_to_kitchen=true` trên toàn order: cách đó không biểu diễn được lần thêm món thứ hai,
hủy một line hay nhiều trạm chế biến.

### 5.4 Chuyển, gộp và tách bàn/order

- **Chuyển bàn:** transaction khóa/version order nguồn, kiểm bàn đích, đổi liên kết; không đổi ticket đã gửi.
- **Gộp:** tạo quan hệ merge hoặc chuyển line có audit; giữ dấu vết mã order nguồn, không xóa order nguồn.
- **Tách món:** chọn line và quantity; server kiểm quantity không âm/không vượt; tạo order đích và snapshot
  tương ứng trong một transaction.
- **Tách hóa đơn:** có thể giữ một order và phân bổ line/amount sang nhiều payment; BRD phải chốt “tách
  order” khác “chia thanh toán”.

Hai thiết bị cùng chuyển một bàn phải dùng optimistic lock (`version`/`updated_at`); request thua trả 409
kèm trạng thái mới nhất, không “last write wins”.

### 5.5 Thanh toán và hoàn tiền

1. Server tính lại subtotal, giảm giá, phí, thuế và số còn phải thu từ dữ liệu snapshot/quy tắc hợp lệ.
2. Giảm giá bằng rule/promo; override cần permission, giới hạn, reason và audit. Không cho client gửi tổng cuối.
3. Một order có thể nhận nhiều payment; mỗi allocation có amount và tender.
4. Tiền mặt ghi `tendered_amount` và `change_amount`; tiền thừa không làm tăng doanh thu.
5. VietQR dùng reference duy nhất gắn order/payment intent. Chỉ webhook đã verify hoặc người có quyền đối
   soát mới xác nhận chuyển khoản.
6. Khi allocation đã đủ, server chuyển order `paid` trong cùng atomic unit và phát job in/gửi hóa đơn.
7. Hoàn tiền tạo transaction ngược + audit; không sửa payment cũ thành số thấp hơn.

**Bất biến:** `sum(successful allocations) - sum(refunds) = amount_paid`; `amount_paid` không vượt
`grand_total` trừ khi tender tiền mặt có phần tiền thối được tách riêng.

### 5.6 Webhook ngân hàng idempotent

Thứ tự an toàn:

1. Xác minh chữ ký/secret, parse bằng schema và chuẩn hóa `event_id`.
2. **Đăng ký event unique trước side effect** trong cùng chiến lược atomic; event đã có trả 200/no-op.
3. Khớp reference và amount; không khớp đưa vào queue đối soát.
4. Ghi payment/allocation, chuyển trạng thái order và audit đúng một lần.
5. Trả response chung, không lộ SQL/stack/raw secret.

- **Đúng:** hai callback cùng `event_id` chạy đồng thời → một callback sở hữu event, một callback no-op;
  order chỉ có một allocation.
- **Sai:** `SELECT event_id`; chưa thấy → update order paid → sau đó mới `INSERT event_id`. Hai request có
  thể cùng update trước khi một insert thất bại.

### 5.7 Công thức, tồn kho và hao hụt

- Recipe là versioned BOM: một phần món → nhiều ingredient + quantity + unit.
- BRD chốt duy nhất một trigger trừ kho (`confirmed`, `served` hoặc `completed`) và reversal khi void/refund.
- Mọi thay đổi tồn tạo `stock_movement` tham chiếu order/line/waste/adjustment; không cập nhật con số tồn
  không có nguồn.
- Hết nguyên liệu có thể đánh `sold_out` món theo rule; server kiểm lại khi confirm, không tin cache client.
- Thay thế nguyên liệu, món tặng, suất nhân viên và đồ hủy phải là nghiệp vụ có reason, không nhét vào note.

### 5.8 Đóng ca và đối chiếu quỹ

Số tiền mặt kỳ vọng:

`expected_cash = opening_float + cash_sales + cash_paid_in - cash_refunds - cash_paid_out`

Thu ngân chỉ nhập `counted_cash`; server tính `variance = counted_cash - expected_cash`. Lệch vượt ngưỡng
Settings cần reason + quản lý duyệt. Ca đã đóng là bất biến; sửa bằng event mở lại/điều chỉnh, không update
âm thầm.

## 6. Ma trận API tối thiểu

Endpoint là ví dụ REST hẹp; app có thể đổi tên nhưng không gom thành một route `POST /api/action` nhận chuỗi
action tùy ý.

| Endpoint | Phục vụ | Bếp/Bar | Thu ngân | Quản lý/Owner | Kiểm tra server bắt buộc |
|---|---:|---:|---:|---:|---|
| `POST /api/orders` | ✓ | — | ✓ | ✓ | ca mở, branch/area scope, bàn khả dụng |
| `POST /api/orders/:id/lines` | ✓ | — | ✓ | ✓ | order còn sửa được; server price + modifier rule |
| `POST /api/orders/:id/confirm` | ✓ | — | ✓ | ✓ | version, sold-out, ticket idempotency |
| `POST /api/orders/:id/move-table` | Theo policy | — | ✓ | ✓ | bàn đích, optimistic lock, audit |
| `POST /api/orders/:id/split` | Theo policy | — | ✓ | ✓ | line/quantity hợp lệ, transaction |
| `POST /api/kitchen/tickets/:id/start` | — | đúng station | — | ✓ | station scope + state machine |
| `POST /api/kitchen/tickets/:id/ready` | — | đúng station | — | ✓ | station scope + state machine |
| `POST /api/orders/:id/discount` | — | — | Trong ngưỡng | ✓ | rule/ceiling/reason + audit |
| `POST /api/orders/:id/payments` | — | — | ✓ | ✓ | server total, shift open, tender rules |
| `POST /api/payments/:id/refund` | — | — | Theo policy | ✓ | permission, reason, immutable reverse entry |
| `POST /api/shifts/open` | — | — | ✓ | ✓ | không chồng ca/register |
| `POST /api/shifts/:id/close` | — | — | đề nghị | ✓/duyệt lệch | pending sync/payment, server variance |
| `POST /api/webhooks/bank` | — | — | — | — | provider signature + event unique; không dựa session user |

## 7. Offline-first có giới hạn rõ

Offline không có nghĩa là đổi nguồn sự thật sang localStorage. Client giữ một queue cục bộ có schema/version;
server vẫn là nguồn sự thật và quyết định giá, quyền, tồn, trạng thái.

- Mỗi operation có `client_op_id` UUID, `device_id`, `created_at`, `entity_version` và payload tối thiểu.
- Retry cùng `client_op_id` phải nhận cùng kết quả; không tạo thêm order/line/payment.
- Cho phép khi offline tùy BRD: mở order tạm, thêm line, ghi nhận tender tiền mặt `pending_sync`.
- Mặc định không cho offline: xác nhận chuyển khoản, hoàn tiền, override giá, đóng ca cuối cùng, thay Settings.
- Sau reconnect, sync theo thứ tự; conflict `price_changed`, `sold_out`, `table_taken`, `version_conflict`,
  `permission_changed` phải hiện hàng đợi xử lý, không âm thầm bỏ hoặc ghi đè.
- UI luôn hiển thị `Đang offline`, số thao tác chờ và trạng thái từng operation. Không báo “đã thanh toán” khi
  server chưa xác nhận.

**Đúng:** thiết bị retry thao tác thêm món sau reconnect; server thấy `client_op_id` đã xử lý và trả lại line cũ.

**Sai:** khi D1 lỗi thì app tự chuyển toàn bộ sang localStorage, hiện thành công, rồi không có giao thức sync.

## 8. Anti-pattern phải chặn khi review

| Anti-pattern | Vì sao nguy hiểm | Cách đúng |
|---|---|---|
| PIN cố định mẫu; pepper/secret nằm trong bundle client | Dễ dò và lộ secret | Auth/session theo RULES; rate limit; credential hash server; buộc đổi thông tin khởi tạo |
| Client gửi `name`, `price`, `total` và server tin | Người dùng sửa request để bán sai giá | Client gửi ID/qty/options; server resolve catalog, quyền và tính lại |
| Một route action-dispatch khổng lồ | Khó Zod, permission và audit từng hành động | Endpoint hẹp, schema và permission riêng |
| `Date.now()`/6 số cuối làm mã order | Trùng khi đồng thời/chu kỳ | Counter atomic; client UUID chỉ dùng idempotency |
| Tự `CREATE TABLE/ALTER TABLE` ở request đầu | Không có version, backup, rollback | Migration D1 có phiên bản, chạy ở release |
| Check webhook rồi side effect rồi mới insert unique | Race callback kép | Claim event unique trước side effect/atomic |
| Một boolean `sent_to_kitchen` | Mất delta thêm/hủy món và multi-station | Ticket + ticket line + sequence/event append-only |
| Sửa `stock_on_hand` trực tiếp | Không truy được nguồn chênh lệch | Stock movement + recipe/reversal |
| Public toàn bộ bucket ảnh/file | Lộ hóa đơn/chứng từ | Route permission hoặc signed URL TTL ngắn |
| Mutable request env ở global | Request khác có thể dùng nhầm context | Env/context theo request |
| Staff được discount/cancel/pay chỉ vì UI có nút | Bypass API phá kiểm soát | Server permission + ceiling + reason + audit |
| Offline fallback không queue/reconcile | Hai nguồn sự thật, mất đơn/tiền | Operation log idempotent + conflict UI |

## 9. Ví dụ thiết kế dở và bản sửa

### Sai

> `POST /api/cafe { action: "pay", order, employeePin: "9999" }`. Server lấy `order.total` từ client,
> set order paid, sau đó mới insert webhook ref. Khi DB lỗi, frontend lưu order vào localStorage và báo xong.

### Đúng

> `POST /api/orders/:id/payments` dùng session httpOnly, Zod schema `{tender, amount, clientOpId,
> expectedVersion}`; server scope ca/chi nhánh, tính lại số còn phải thu, claim idempotency key, ghi payment +
> allocation + state transition + audit trong atomic unit. VietQR được xác nhận qua webhook đã verify. Offline chỉ
> xếp operation `pending_sync`, UI không tuyên bố chuyển khoản thành công trước server.

## 10. Checklist cổng PHA 2–3

- [ ] Đã chốt mô hình phục vụ, khu vực/bàn, station bếp/bar, thiết bị và điều kiện mạng.
- [ ] Actor + permission matrix có endpoint hẹp, branch/area/station/shift scope.
- [ ] Field Ledger bao phủ menu price version, modifier constraint/snapshot, recipe version/movement.
- [ ] State machine order, ticket line, shift, payment và table được ghi rõ cả transition lỗi.
- [ ] Chốt trigger trừ kho và quy tắc reversal/hao hụt.
- [ ] Thiết kế server-price; payload client không có giá có thẩm quyền.
- [ ] Thiết kế split/move/merge với optimistic lock và audit.
- [ ] Thiết kế KDS delta/multi-station/idempotency; retry in không nhân đôi.
- [ ] Thiết kế nhiều tender, split payment, VietQR, refund và webhook claim-first.
- [ ] Công thức expected cash/variance + ngưỡng duyệt ca đã có trong BRD/Settings.
- [ ] Nếu offline: ma trận thao tác được/cấm, queue, conflict và `client_op_id` đã rõ.
- [ ] Migration có phiên bản; không runtime schema mutation; secret không nằm client/config công khai.

## 11. Test bắt buộc bổ sung cho POS/F&B

Ngoài `testing-contract.md`, phải có test tích hợp D1 thật cho:

1. Sửa `unitPrice` trong request thành 1đ → server vẫn dùng giá hiệu lực; option không thuộc món → 422.
2. Hai thiết bị cùng confirm một order/version → một thành công, một 409; KDS không nhân đôi line.
3. Thêm món lần hai sau confirm → chỉ delta mới đến đúng station; ticket cũ không bị tạo lại.
4. Chuyển/gộp/tách bàn đồng thời → không mất line, không âm quantity, audit giữ order nguồn.
5. KDS role bar không đổi line thuộc bếp → 403; phục vụ gọi payment/refund trực tiếp → 403.
6. Hai webhook cùng `event_id` chạy song song → một allocation, một state transition, một audit payment.
7. Chia tiền mặt + VietQR → tổng allocation đúng; tiền thối không vào doanh thu; refund tạo reverse entry.
8. Trừ recipe rồi void theo policy → stock movement đảo đúng; không sửa số tồn trực tiếp.
9. Đóng ca với cash đúng và lệch ngưỡng; role thấp không tự duyệt variance.
10. Retry cùng `client_op_id` → kết quả y hệt; conflict giá/bàn/hết món hiện rõ, không silently overwrite.
11. Order cũ giữ snapshot sau khi đổi tên/giá/modifier/menu recipe.
12. Test máy in/KDS adapter lỗi và retry cùng job id → không mất ticket, không in nhân đôi ngoài policy.

PR phải ghi bằng chứng từng test; chỉ test regex/tìm chuỗi trong source không được tính là integration test.
