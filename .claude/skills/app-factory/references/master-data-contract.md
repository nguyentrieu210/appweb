# Master Data / Danh mục Contract — AppWeb

Áp dụng cho **MỌI app, không ngoại lệ**. "Danh mục" = bất kỳ field nào trên bất kỳ entity nào mà giá trị
là MỘT TRONG MỘT DANH SÁCH admin tự cấu hình được (không phải user gõ tự do, không phải hằng số cứng
trong code) — ví dụ: Phòng ban, Chức vụ, Chi nhánh, Lớp học, Loại/nhóm sản phẩm, Nhóm khách hàng,
Nguồn khách (lead source), Đơn vị tính, Phương thức thanh toán, Lý do hủy/từ chối, Nhãn/tag, Kho/địa điểm.

**Vì sao ưu tiên hàng đầu**: đây là loại bug ÂM THẦM nhất trong app nghiệp vụ — hardcode "Kinh doanh",
"Kỹ thuật", "Kế toán" thẳng vào code/dropdown thay vì bảng `departments` khiến khách KHÔNG BAO GIỜ tự
thêm phòng ban mới được, phải nhờ dev sửa code + deploy lại. Bug này không lộ ra lúc demo (data mẫu đủ
dùng) — chỉ lộ khi khách vận hành thật và cần thêm 1 giá trị mới, lúc đó sửa lại tốn công gấp nhiều lần
so với làm đúng ngay từ đầu. Đây là lý do bắt buộc rà NGAY lúc viết BRD, không đợi lúc build mới phát hiện.

## 1. Cách nhận diện 1 field là "danh mục"

Field là danh mục nếu ĐỦ CẢ 3:

1. Giá trị chọn từ 1 tập hữu hạn (không phải text tự do như "tên khách", "ghi chú").
2. Tập giá trị ĐẶC THÙ theo khách hàng/doanh nghiệp (không phải hằng số toàn cầu bất biến như "Nam/Nữ",
   "Có/Không") — nghĩa là 2 khách khác nhau dùng app này có thể có tập giá trị KHÁC NHAU, hoặc cùng 1
   khách có thể cần THÊM giá trị mới theo thời gian.
3. Được nhiều bản ghi/nhiều entity khác cùng tham chiếu tới (không phải field chỉ 1 entity dùng và đã có
   state machine riêng — vd trạng thái đơn hàng KHÔNG phải danh mục, đó là workflow status, xem
   `screen-catalog-contract.md` mục Kanban/Pipeline).

Field KHÔNG phải danh mục (giữ nguyên enum/CHECK trong code): trạng thái theo state machine
(`draft/posted/voided`), giới tính, loại tài khoản D1 hệ thống, các hằng số kỹ thuật không đổi theo
nghiệp vụ khách.

## 2. Bắt buộc ở tầng DỮ LIỆU

- MỌI danh mục PHẢI là 1 bảng D1 thật (`<app>_<ten_danh_muc>` số nhiều, vd `ketoan_departments`,
  `ketoan_positions`, `truonghoc_classes`) — CẤM hardcode mảng JS/TS hay CHECK constraint cho giá trị
  đặc thù theo khách.
- Cột tối thiểu: `id`, `code` (unique, dùng để tham chiếu ổn định), `name`, `description` (nullable),
  `is_active` (ẩn khỏi lựa chọn mới nhưng KHÔNG xóa cứng nếu đã có bản ghi tham chiếu), `sort_order`
  (thứ tự hiển thị), `created_at`/`updated_at`.
- Danh mục có cấu trúc cha-con (vd Loại sản phẩm → Nhóm sản phẩm) thêm `parent_id` tự tham chiếu.
- FK từ entity nghiệp vụ trỏ vào `id` (không trỏ vào `name` — đổi tên danh mục không vỡ dữ liệu cũ).
- Seed dữ liệu mẫu hợp lý theo ngành lúc scaffold (vd phòng ban mặc định: Kinh doanh/Kỹ thuật/Kế toán/
  Nhân sự) — nhưng KHÔNG khóa cứng, admin xóa/sửa/thêm tự do.

## 3. Bắt buộc ở tầng UI — sidebar "Danh mục" LUÔN CÓ, không tùy chọn

- App có ≥1 danh mục (hầu như MỌI app) BẮT BUỘC có mục **"Danh mục"** RIÊNG trên sidebar chính — KHÔNG
  được gộp chìm vào trong Settings/Cài đặt (khác nhóm "Nghiệp vụ & ngưỡng" trong `screen-catalog-contract.md`
  mục Settings — đó là ngưỡng/tham số, không phải danh sách giá trị). Icon gợi ý: `Layers`/`Tags`/`FolderTree`.
- Trong mục "Danh mục": danh sách các loại danh mục app có (Phòng ban, Chức vụ, Chi nhánh…), mỗi loại
  1 màn quản lý riêng HOẶC gộp chung 1 màn dạng tab nếu app có nhiều danh mục nhỏ (≤5 dòng thường dùng).
- Màn quản lý 1 danh mục: bảng đơn giản (code, tên, mô tả, trạng thái, thứ tự) + kéo-thả đổi `sort_order`
  + Thêm/Sửa/Ẩn (không xóa cứng nếu đã có tham chiếu — báo rõ "Đang dùng ở N bản ghi, không thể xóa").
  KHÔNG cần layout 3 cột (danh mục thường phẳng, không cần drill-down sâu) trừ khi có cấu trúc cha-con
  phức tạp.
- Quyền: mặc định chỉ Owner/Admin sửa được danh mục (trừ khi nghiệp vụ cho phép role khác — ghi rõ BRD).

## 4. Bắt buộc ở tầng FORM — Link Field + "Thêm mới" ngay tại chỗ

Mọi field tham chiếu danh mục trên MỌI form PHẢI dùng **Link Field kiểu ERPNext/Frappe** đã định nghĩa
đủ ở `form-workflow-contract.md` mục "Trường liên kết kiểu ERPNext/Frappe" (combobox tìm được, dòng cuối
`+ Thêm <danh mục> mới`, mở nested form gốc, prefill, quay về đúng chỗ đang nhập) — không nhắc lại chi
tiết ở đây, chỉ nhấn mạnh: **không có ngoại lệ "danh mục nhỏ thì dùng select thường"**. Kể cả danh mục
chỉ có 3-4 giá trị lúc demo vẫn phải là Link Field có "+ Thêm mới", vì khách thật sẽ cần thêm giá trị
mới không báo trước dev — select cứng thì khách bị kẹt, phải chờ dev sửa code.

## 5. Bắt buộc khai báo khi viết BRD (PHA 2)

Thêm 1 bảng **"Danh mục dùng chung"** trong mục 4 (Thực thể dữ liệu) của BRD, liệt kê MỌI danh mục app
có, dù nhỏ tới đâu:

| Tên danh mục | Field nào ở entity nào dùng nó | Cấu trúc cha-con? | Seed mặc định | Ai được sửa |
|---|---|---|---|---|
| Phòng ban | `employees.department_id` | Không | Kinh doanh, Kỹ thuật, Kế toán, Nhân sự | Owner/Admin |
| Chi nhánh | `orders.branch_id`, `employees.branch_id`, … | Không | 1 chi nhánh mặc định (tên công ty) | Owner |

Rà nguyên tắc: mọi field trong bảng field-entity (BRD mục 4/5) có kiểu "chọn 1 trong danh sách" PHẢI
được đối chiếu bảng này — field nào chọn-từ-danh-sách mà KHÔNG có mặt ở bảng Danh mục dùng chung thì
hoặc (a) thêm vào bảng này, hoặc (b) ghi rõ lý do tại sao nó là enum cứng theo mục 1 ở trên trong BRD —
không được bỏ sót im lặng.

## 6. Ví dụ theo ngành (đổi tên, giữ pattern)

- **Trường học**: Lớp học, Khối/Cấp học, Môn học, Học kỳ.
- **F&B/bán lẻ**: Loại/nhóm sản phẩm, Đơn vị tính, Khu vực bàn.
- **Nhân sự/vận hành nội bộ**: Phòng ban, Chức vụ, Chi nhánh, Ca làm việc.
- **CRM/bán hàng**: Nguồn khách (Facebook/Zalo/Giới thiệu…), Nhóm khách hàng, Lý do mất deal (trùng
  luôn với chip lý do Kanban ở `screen-catalog-contract.md` mục Kanban/Pipeline — 1 nguồn dữ liệu, 2 nơi dùng).
- **Kho/tồn kho**: Kho/địa điểm lưu, Nhóm hàng, Đơn vị tính.

## 7. Checklist

- [ ] Bảng "Danh mục dùng chung" đã liệt kê đủ trong BRD mục 4, đối chiếu mọi field chọn-từ-danh-sách.
- [ ] Mỗi danh mục có bảng D1 riêng (không hardcode), cột tối thiểu đủ (id/code/name/is_active/sort_order).
- [ ] Sidebar có mục "Danh mục" riêng, không chìm trong Settings.
- [ ] Mỗi màn quản lý danh mục có Thêm/Sửa/Ẩn, chặn xóa cứng khi đã tham chiếu.
- [ ] Mọi field dùng danh mục trên form là Link Field có "+ Thêm mới" (không dùng select thường).
