# Form & Workflow Contract — AppWeb

Áp dụng cho mọi form tạo/sửa/xem chi tiết: CRUD, đặt lịch, đơn hàng, khách hàng, hợp đồng, thanh toán, nhập kho, nhân sự, settings. Form phải giúp người dùng đi nhanh tới bước tiếp theo, không chỉ lưu bản ghi rồi bỏ mặc.

## Kích cỡ và layout FormDrawer

Mobile dưới `sm`:

- Full-screen `inset-0`, trượt từ dưới lên.
- Header cao 56-64px, có title, subtitle/mã bản ghi nếu sửa, nút đóng.
- Body là vùng duy nhất cuộn: `min-h-0 flex-1 overflow-y-auto`.
- Footer cố định bằng flex child, không dùng `fixed`; có nút Hủy và nút chính.
- Padding 16px, input cao tối thiểu 40px, khoảng cách field 12-16px.

Desktop `sm:` trở lên:

- Drawer bên phải: `sm:w-[680px] sm:max-w-[94vw]`, form nhiều field dùng `lg:w-[880px]`, nghiệp vụ phức tạp có preview/summary dùng `xl:w-[1040px]`.
- Không dùng modal giữa màn hình cho form CRUD chính.
- Form rất ngắn dưới 4 field có thể dùng Dialog, nhưng nếu có liên kết/ảnh/trạng thái/section thì dùng Drawer.

## Cấu trúc form chuẩn

1. Header: Tạo/Sửa/Xem + entity, mã hoặc tên bản ghi.
2. Alert/context nếu có cảnh báo trạng thái, quyền, dữ liệu khóa.
3. Section chính: field bắt buộc nhất.
4. Section phụ gập/mở: thông tin bổ sung, địa chỉ, ghi chú, cấu hình nâng cao.
5. Ảnh/tệp đính kèm nếu entity cần.
6. Timeline/audit ngắn nếu đang xem/sửa bản ghi đã tồn tại và app có audit.
7. Footer:
   - Hủy/Đóng.
   - Lưu nháp nếu nghiệp vụ có draft.
   - Lưu.
   - Lưu & tạo tiếp nếu nhập liệu hàng loạt.
   - Nút bước tiếp theo theo workflow.

## Field grid

- Mặc định: `grid grid-cols-1 gap-3 sm:grid-cols-2`.
- Field dài như địa chỉ, ghi chú, mô tả, upload, bảng con: `sm:col-span-2`.
- Không để `grid-cols-2` cố định trên mobile.
- Label trên input, không dùng placeholder thay label.
- Field bắt buộc có dấu `*` hoặc text rõ, nhưng không làm UI rối.
- Error hiển thị dưới field bằng tiếng Việt.

## Trường liên kết kiểu ERPNext/Frappe

Áp dụng cho field liên kết record khác: khách hàng, nhà cung cấp, phòng, sản phẩm, nhân sự, dịch vụ, hợp đồng, khu vực, người phụ trách.

Hành vi bắt buộc:

- Dùng Combobox/Command searchable, không dùng select dài cứng.
- Gõ để tìm theo các trường chính: tên, mã, SĐT/email nếu có.
- Kết quả hiển thị title + subtitle + badge trạng thái nếu hữu ích.
- Có dòng cuối: `+ Thêm <entity> mới` khi user có quyền tạo.
- Nếu không có kết quả: hiện "Không tìm thấy" + `Thêm mới`.
- Khi bấm `Thêm mới`: mở form đích dạng nested drawer/modal trên form hiện tại, không mất dữ liệu form hiện tại.
- Lưu form đích thành công: đóng form đích, quay lại form hiện tại, tự động điền record vừa tạo vào field liên kết, refetch options.
- Hủy form đích: quay lại form hiện tại, giữ nguyên dữ liệu đã nhập.
- Nếu record liên kết bị inactive/archived: vẫn hiển thị nếu đang được chọn, nhưng cảnh báo và không cho chọn mới tùy rule.

Kỹ thuật:

- Dùng state stack hoặc nested drawer manager, không điều hướng route làm mất form hiện tại trừ khi app đã có cơ chế preserve draft.
- Server vẫn validate foreign key tồn tại và user có quyền liên kết.
- Không cho client gửi text tự do thay id đối với field link.

## Bảng con trong form

Áp dụng cho order items, topping, recipe/BOM, điện nước, dòng thanh toán, danh sách cư dân trong hộ.

- Dùng table nhỏ desktop, card/accordion mobile.
- Có nút thêm dòng.
- Mỗi dòng có xóa, duplicate nếu hữu ích.
- Tính tổng/summary ngay khi nhập.
- Validate từng dòng và tổng thể.
- Không để bảng con tràn ngang trên mobile.

## Nút bước tiếp theo

Form phải gợi ý công đoạn tiếp theo theo trạng thái và nghiệp vụ. Đây là phần bắt buộc trong BRD màn hình.

Ví dụ:

- Sau tạo khách hàng: `Tạo lịch hẹn`, `Tạo đơn hàng`, `Thêm ghi chú`.
- Sau đặt lịch: `Tiếp nhận`, `Khách đã đến`, `Thu tiền cọc`, `Gửi nhắc lịch`.
- Sau hoàn thành dịch vụ: `Thu tiền`, `Tạo lịch tái khám/tái đặt`, `Gửi hóa đơn`.
- Sau tạo hợp đồng phòng: `Ghi điện nước đầu kỳ`, `Tạo phiếu thu`, `In hợp đồng`.
- Sau tạo sản phẩm F&B: `Thêm size`, `Thêm topping`, `Tạo công thức trừ kho`, `Upload ảnh`.
- Sau nhập kho: `In phiếu nhập`, `Xem tồn kho`, `Tạo điều chỉnh`.
- Sau tạo nhân sự: `Tạo ca làm`, `Cấp tài khoản`, `Gửi lời mời`.

Quy tắc:

- Nút bước tiếp theo chỉ hiện khi hợp lệ với trạng thái/quyền.
- Nếu thao tác mở form khác, dữ liệu form hiện tại phải đã lưu hoặc có confirm lưu trước.
- Action tiếp theo phải audit nếu đổi trạng thái/tiền/kho/quyền.

## Submit và lưu nháp

- Nút submit disabled khi invalid hoặc đang gửi.
- Bấm submit nhiều lần không tạo trùng.
- Nếu backend trả validation field-level, map về đúng field.
- Nếu form dài, có cảnh báo "Bạn có thay đổi chưa lưu" khi đóng.
- Draft autosave là nice-to-have cho form dài, nhưng không được tự bật nếu gây dữ liệu rác; ưu tiên local draft theo route/user.

## Upload file/ảnh trong form

- Cho kéo thả desktop và chọn/chụp mobile.
- Preview trước khi upload nếu file ảnh.
- Hiển thị tiến độ upload.
- Giới hạn loại/kích thước file rõ.
- Lưu metadata file vào bảng/files service, không nhét file vào JSON record.

## State theo trạng thái bản ghi

- Record locked/paid/completed: field không được sửa phải disabled và ghi lý do.
- Cancel/void phải yêu cầu lý do.
- Undo chỉ áp dụng thao tác có thể hoàn tác an toàn.
- Với tài chính/tồn kho/audit/cư dân: không xóa cứng, không sửa âm thầm; dùng adjustment/correction.

## Nice-to-have nên cân nhắc

- Command trong form: Ctrl+Enter lưu, Esc đóng nếu không dirty, Ctrl+S lưu.
- Save & create another cho nhập liệu hàng loạt.
- Duplicate record.
- Template record: lưu cấu hình làm mẫu.
- Inline help `?` cạnh field khó.
- Field history: xem lần sửa gần nhất.
- Smart defaults theo user/chi nhánh/ngày hiện tại.
- OCR/QR scanner nếu dữ liệu có CCCD, hóa đơn, mã sản phẩm.
- Autosuggest dữ liệu từ record gần nhất.

## Checklist form

- [ ] Dùng FormDrawer đúng kích cỡ mobile/desktop.
- [ ] Field grid responsive.
- [ ] Có section rõ, field bắt buộc rõ.
- [ ] Link field theo cơ chế ERPNext/Frappe.
- [ ] Có nút bước tiếp theo.
- [ ] Submit chống bấm 2 lần.
- [ ] Dirty close warning nếu cần.
- [ ] Upload/ảnh đúng R2/files service.
- [ ] Server validate lại toàn bộ.
- [ ] Audit thao tác nhạy cảm.
