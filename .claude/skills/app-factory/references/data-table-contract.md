# Data Table Contract — Bảng dữ liệu AppWeb

Áp dụng cho mọi bảng/danh sách dữ liệu chính: khách hàng, sản phẩm, đặt lịch, đơn hàng, nhân sự, phòng, hợp đồng, thanh toán, cư dân, lịch hẹn, tồn kho, audit log. Nếu dữ liệu có nhiều hơn 5 bản ghi hoặc cần tìm/lọc/sửa/xóa thì phải dùng contract này.

## Cấu trúc trang danh sách

Thứ tự từ trên xuống:

1. Page header: tên màn hình, mô tả 1 dòng, nút chính desktop.
2. Toolbar tìm kiếm/lọc.
3. Thanh bulk action chỉ hiện khi có dòng được chọn.
4. DataView desktop hoặc MobileRecordList mobile.
5. Pagination/footer.
6. FormDrawer/DetailDrawer nằm ngoài flow, mở khi tạo/sửa/xem.

## Toolbar bắt buộc

Desktop:

- Search input rộng 280-420px, placeholder nêu rõ trường tìm: "Tìm theo tên, SĐT, mã lịch hẹn...".
- Filter trạng thái tùy app: `Tất cả`, các trạng thái nghiệp vụ chính, ưu tiên dạng Tabs/Segmented nếu ít hơn 6 trạng thái; Select/Popover nếu nhiều.
- Filter thời gian nếu dữ liệu có ngày: hôm nay, 7 ngày, tháng này, tùy chọn khoảng ngày.
- Filter người phụ trách/chi nhánh/nhóm nếu app có scope.
- Nút Export Excel, Import Excel nếu là bảng nghiệp vụ chính.
- Nút quản lý cột/density nếu DataView đã hỗ trợ.
- Nút tạo mới chính ở bên phải, ẩn trên mobile nếu đã có trong FAB.

Mobile:

- Search chiếm full width ở đầu danh sách.
- Filter đặt trong bottom sheet hoặc horizontal chips.
- Toolbar chỉ giữ icon cho export/import/filter; chữ ẩn bằng `hidden sm:inline`.
- Không nhồi tất cả filter thành hàng dài gây cuộn ngang khó dùng.

## Cột bắt buộc trên desktop

Thứ tự chuẩn:

0. **Selection rail / checkbox chọn dòng**: nằm pin trái trước các cột dữ liệu, rộng 40-48px, có checkbox chọn tất cả ở header. Đây là vùng chọn hàng loạt, không tính là cột dữ liệu số 1. Bắt buộc để xóa hàng loạt/export theo lựa chọn/bulk status.
1. **STT**: cột dữ liệu đầu tiên, rộng 56-72px. Hiển thị số thứ tự theo vị trí hiện tại sau filter/sort/pagination, không lưu DB, không dùng làm id.
2. **Hình ảnh/Avatar**: cột dữ liệu thứ hai nếu entity có thể có ảnh hoặc liên quan người/vật/sản phẩm/phòng/dịch vụ. Rộng 64-88px.
3. **Thông tin chính**: tên/mã/title + subtitle quan trọng. Đây là cột đầu tiên người dùng đọc thật.
4. Các cột nghiệp vụ theo app: trạng thái, ngày, tiền, người phụ trách, chi nhánh, số lượng, hạn, ghi chú ngắn.
5. **Hành động nhanh**: cột cuối, sticky right nếu bảng rộng.

Nếu bảng không có ảnh thật sự cần thiết (vd audit log thuần hệ thống), cột ảnh có thể bỏ nhưng phải ghi lý do trong BRD/screen spec. Bảng entity người/sản phẩm/phòng/dịch vụ/khách hàng/nhân sự không được bỏ ảnh.

## Cột hình ảnh/avatar

Hiển thị:

- Ảnh vuông 40-48px, `object-cover`, bo `rounded-md` hoặc avatar tròn với người.
- Nếu chưa có ảnh: placeholder có initials/icon theo entity, không để ô trống.
- Có trạng thái upload loading trên chính ảnh.

Tương tác:

- Admin/role có quyền update ảnh: bấm ảnh mở menu `Chụp ảnh` và `Tải ảnh lên`.
- Mobile: `Chụp ảnh` dùng input file `accept="image/*" capture="environment"` nếu phù hợp; vẫn có lựa chọn thư viện ảnh.
- Desktop: `Tải ảnh lên` mở file picker; `Chụp ảnh` chỉ hiện nếu app đã có camera flow hoặc browser hỗ trợ.
- Sau khi chọn/chụp: preview, nén/resize hợp lý nếu app có helper, upload qua route/file service chung (R2), cập nhật record, toast kết quả.
- Không bắt người dùng mở form sửa chỉ để đổi ảnh.
- Không lưu base64 ảnh trực tiếp vào bảng nghiệp vụ; chỉ lưu file key/url metadata.

Phân quyền:

- Viewer/role không có quyền update chỉ được xem ảnh, không thấy menu sửa.
- Server phải chặn upload/update ảnh nếu không có quyền.

## Bulk action bắt buộc

Khi chọn >=1 dòng, hiện thanh bulk action ngay trên bảng:

- Text: "Đã chọn N".
- Bỏ chọn tất cả.
- Xóa hàng loạt nếu role có quyền delete/soft-delete.
- Xuất Excel theo lựa chọn.
- Đổi trạng thái hàng loạt nếu entity có status.
- Gán người phụ trách/chi nhánh/nhóm nếu nghiệp vụ có.

Xóa hàng loạt:

- Luôn có ConfirmDialog ghi rõ số dòng.
- Nếu dữ liệu tài chính/cư dân/audit/đơn đã thanh toán: không xóa cứng; dùng cancel/void/soft-delete theo nghiệp vụ.
- Sau khi xóa mềm: toast "Đã xóa N bản ghi" + nút "Hoàn tác" nếu có thể.
- Server kiểm quyền từng id, không tin list id client gửi.

## Hành động inline theo từng dòng

Mỗi dòng phải có các action theo trạng thái hiện tại. Không chỉ có "Sửa/Xóa" chung chung.

Mẫu action:

- Record thường: Xem, Sửa, Nhân bản, Xóa.
- Đặt lịch/lịch hẹn: Tiếp nhận, Khách đã đến, Bắt đầu dịch vụ, Thu tiền, Hoàn thành, Hủy lịch.
- Đơn hàng/POS: Xác nhận, Đang chuẩn bị, Sẵn sàng giao, Thanh toán, In hóa đơn, Hủy có lý do.
- Công việc: Nhận việc, Đang làm, Chờ duyệt, Hoàn tất, Mở lại.
- Hợp đồng/phòng: Tạo hợp đồng, Ghi điện nước, Tạo phiếu thu, Kết thúc hợp đồng.
- Tồn kho: Nhập kho, Xuất kho, Kiểm kê, Điều chỉnh.
- Nhân sự/ca: Check-in, Check-out, Duyệt ca, Tính lương.

Quy tắc:

- Chỉ hiện action hợp lệ với trạng thái và quyền của user.
- Action nguy hiểm dùng ConfirmDialog và yêu cầu lý do nếu ảnh hưởng tiền, lịch sử, tồn kho, cư dân.
- Sau action đổi trạng thái phải cập nhật UI ngay hoặc refetch; badge trạng thái đổi rõ.
- Mỗi action phải map với endpoint server riêng hoặc mutation rõ, có audit log.
- Cột action dùng icon+tooltip nếu chật, menu `MoreHorizontal` cho action phụ.

## Status badge

Mỗi trạng thái phải có:

- Label tiếng Việt.
- Tone màu ổn định: success/warning/danger/info/neutral.
- Mô tả ngắn trong tooltip nếu trạng thái khó hiểu.
- Bộ trạng thái được khai báo tập trung trong `shared/format.ts` hoặc config module, không rải rác.

## Mobile list/card

Không hiển thị bảng cuộn ngang trên mobile.

Mỗi card/list item:

- Checkbox chọn dòng ở góc trái hoặc long-press/selection mode; vẫn phải hỗ trợ bulk action.
- Avatar/ảnh 44-56px.
- Title chính, subtitle, badge trạng thái.
- 2-4 meta quan trọng nhất (ngày, tiền, người phụ trách, mã).
- 1 primary inline action rõ nhất theo trạng thái.
- Menu action phụ.

Bulk action mobile:

- Khi có chọn dòng, hiện bottom action bar hoặc top compact bar: N đã chọn, Xóa, Xuất, Đổi trạng thái, Bỏ chọn.
- Không để bulk action bị bottom nav che.

## Empty states

Phân biệt 3 trạng thái:

- Chưa có dữ liệu: icon, câu "Chưa có <entity> nào", nút "Thêm mới" nếu có quyền.
- Lọc không ra: câu "Không có kết quả phù hợp", nút "Xóa bộ lọc".
- Không có quyền: câu "Bạn không có quyền xem dữ liệu này", không hiện nút tạo.

## Loading/error

- Loading bảng dùng skeleton theo cấu trúc bảng/card, không spinner tròn đơn độc.
- Error có câu tiếng Việt, nút "Thử lại", không lộ stack/error code thô.
- Khi refetch nền, không xóa sạch bảng cũ; hiển thị trạng thái cập nhật nhẹ nếu cần.

## Pagination/sort

- Bảng lớn phải có pagination server-side hoặc client-side rõ.
- Footer ghi "Hiển thị X-Y / Z".
- Page size: 10, 20, 50, 100.
- Sort chỉ bật ở cột có ý nghĩa; ngày/tiền/số sort đúng kiểu dữ liệu.

## Checklist bảng

- [ ] Cột 1 checkbox.
- [ ] Có selection rail/checkbox pin trái trước cột dữ liệu.
- [ ] Cột dữ liệu 1 là STT.
- [ ] Cột dữ liệu 2 là ảnh/avatar nếu entity cần.
- [ ] Bấm ảnh admin có chụp/tải lên.
- [ ] Search theo trường rõ ràng.
- [ ] Filter trạng thái/ngày/scope theo app.
- [ ] Bulk action đầy đủ.
- [ ] Inline action theo trạng thái.
- [ ] Mobile card/list riêng.
- [ ] Empty/loading/error đủ.
- [ ] Permission chặn server.
