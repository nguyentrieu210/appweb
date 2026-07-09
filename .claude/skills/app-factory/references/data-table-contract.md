# Data Table Contract — Bảng dữ liệu AppWeb

Áp dụng cho mọi bảng/danh sách dữ liệu chính: khách hàng, sản phẩm, đặt lịch, đơn hàng, nhân sự, phòng, hợp đồng, thanh toán, cư dân, lịch hẹn, tồn kho, audit log. Nếu dữ liệu có nhiều hơn 5 bản ghi hoặc cần tìm/lọc/sửa/xóa thì phải dùng contract này.

## Cấu trúc trang danh sách

Thứ tự từ trên xuống:

1. Page header: tên màn hình, mô tả 1 dòng, nút chính desktop.
2. Toolbar tìm kiếm/lọc.
3. Thanh bulk action chỉ hiện khi có dòng được chọn.
4. DataView desktop hoặc MobileRecordList mobile.
5. Pagination/footer.
6. FormDrawer nằm ngoài flow, chỉ dùng cho TẠO MỚI/SỬA. XEM chi tiết trên desktop đi theo layout 3 cột mặc định (`screen-catalog-contract.md`): bấm dòng → bảng co thành cột trái + chi tiết cột giữa + ngữ cảnh/hành động cột phải; mobile mở màn chi tiết dạng stack.
7. Toolbar bảng nghiệp vụ chính có ô **"Hỏi AI"** (dịch câu hỏi tự nhiên thành bộ lọc + câu trả lời) theo danh mục "AI trong bảng" của `screen-catalog-contract.md`.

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

Thứ tự chuẩn (đánh số theo cột NHÌN THẤY, từ trái sang):

1. **Cột 1 — Checkbox chọn hàng loạt (CỐ ĐỊNH)**: pin trái, rộng 40-48px, checkbox chọn-tất-cả ở header. Không resize, không ẩn được, không di chuyển. Phục vụ xóa hàng loạt/export theo lựa chọn/bulk status.
2. **Cột 2 — STT (CỐ ĐỊNH)**: pin trái cạnh checkbox, rộng 56-72px. Số thứ tự theo vị trí hiện tại sau filter/sort/pagination, không lưu DB, không dùng làm id. Không ẩn, không di chuyển.
3. **Cột 3 — Hình ảnh/Avatar**: nếu entity có ảnh hoặc liên quan người/vật/sản phẩm/phòng/dịch vụ. Rộng 64-88px.
4. **Thông tin chính**: tên/mã/title + subtitle quan trọng. Đây là cột đầu tiên người dùng đọc thật.
5. Các cột nghiệp vụ theo app: trạng thái, ngày, tiền, người phụ trách, chi nhánh, số lượng, hạn, ghi chú ngắn.
6. **Hành động nhanh**: cột cuối, sticky right nếu bảng rộng.

Nếu bảng không có ảnh thật sự cần thiết (vd audit log thuần hệ thống), cột ảnh có thể bỏ nhưng phải ghi lý do trong BRD/screen spec. Bảng entity người/sản phẩm/phòng/dịch vụ/khách hàng/nhân sự không được bỏ ảnh.

## Cột tự do: resize + chọn cột hiển thị (BẮT BUỘC)

Áp cho mọi cột TRỪ cột 1 (checkbox), cột 2 (STT) và cột action:

- **Resize theo ý người dùng**: kéo mép phải của header cột để đổi độ rộng (con trỏ `col-resize`, có vạch chỉ báo khi kéo); mỗi cột có `min-width` để không bóp nát nội dung; double-click mép header = auto-fit theo nội dung.
- **Chọn cột hiển thị**: nút "Cột" trên toolbar mở dropdown/popover liệt kê mọi cột kèm checkbox bật/tắt; cột bắt buộc (checkbox, STT, thông tin chính, action) bị khóa không cho tắt; có nút "Mặc định" để khôi phục.
- **Ghi nhớ theo người dùng**: độ rộng + tập cột hiển thị (+ thứ tự cột nếu có kéo-thả cột — nice-to-have) lưu `localStorage` theo key `<app>:<bảng>:<userId>`, tự áp lại lần sau; đúng phân tầng URL = nội dung lọc, localStorage = sở thích, D1 = saved view chia sẻ chung.
- Đổi cột hiển thị KHÔNG đổi dữ liệu export mặc định (xem mục Excel dưới) nhưng phải có lựa chọn "xuất theo cột đang hiển thị".

## Xuất / Nhập Excel — bảng nghiệp vụ chính LUÔN phải có

### Xuất Excel

- Luôn có trên toolbar; xuất theo đúng **bộ lọc + sort hiện tại** (không phải chỉ trang đang xem); nếu có dòng đang chọn → bulk bar có "Xuất Excel đã chọn".
- Hộp thoại xuất cho chọn: phạm vi (tất cả theo lọc / trang hiện tại / đã chọn) và cột (tất cả cột nghiệp vụ / cột đang hiển thị).
- Format đúng chuẩn VN qua `shared/format.ts`: ngày `dd/MM/yyyy`, tiền số nguyên có phân cách, trạng thái xuất label tiếng Việt (không xuất mã enum thô). Header đậm, khóa dòng đầu (freeze), độ rộng cột hợp lý.
- Tên file: `<entity>_<dd-MM-yyyy_HHmm>.xlsx`. Lib `xlsx` lazy-load theo luật lib >100KB. Xuất xong toast + ghi audit log (ai xuất, bộ lọc gì, bao nhiêu dòng) với dữ liệu nhạy cảm.

### Nhập Excel — WIZARD 5 BƯỚC CHUẨN (không được làm tắt)

Bước nào cũng hiện thanh tiến trình wizard (1→5), có Quay lại, đóng giữa chừng phải confirm:

1. **Tải file mẫu**: nút tải `.xlsx` mẫu sinh đúng cột hệ thống + 2-3 dòng ví dụ hợp lệ + sheet "Hướng dẫn" ghi cột nào bắt buộc, kiểu dữ liệu, giá trị cho phép (vd trạng thái nhận `Đang học/Nghỉ`). Người dùng có thể bỏ qua bước này nếu đã có file.
2. **Upload file**: nhận `.xlsx`/`.csv`, kéo-thả hoặc chọn; chặn >5MB; đọc client bằng `xlsx` (lazy); nếu file nhiều sheet cho chọn sheet; hiện 5 dòng đầu để xác nhận đúng file.
3. **Map cột**: bảng 2 phía "Cột trong file ↔ Trường hệ thống", tự khớp trước theo tên gần đúng (không phân biệt hoa thường/dấu); cột bắt buộc chưa map thì báo đỏ và chặn Next; cột thừa trong file được đánh dấu "bỏ qua"; lựa chọn map được ghi nhớ cho lần nhập sau.
4. **Preview + validate TOÀN BỘ trước khi ghi**: bảng preview đánh dấu từng Ô lỗi (tooltip lý do tiếng Việt: sai kiểu, thiếu bắt buộc, SĐT sai định dạng, giá trị ngoài danh mục, ngày sai…); đếm rõ "X dòng hợp lệ / Y dòng lỗi"; **check trùng** theo khóa tự nhiên (SĐT/mã/email — khai báo trong BRD) với lựa chọn xử lý: Bỏ qua dòng trùng / Ghi đè bản ghi cũ / Vẫn tạo mới; radio "Chỉ nhập dòng hợp lệ" (mặc định) hoặc "Sửa file rồi thử lại".
5. **Import + kết quả**: chạy theo batch có progress; server validate LẠI từng dòng bằng Zod + kiểm quyền (không tin client); kết quả hiện "Đã nhập X, ghi đè Y, bỏ qua Z, lỗi W" + nút **tải file lỗi** (`.xlsx` chứa nguyên các dòng lỗi kèm cột "Lý do lỗi" để sửa xong nhập lại); ghi audit log (ai nhập, file gì, bao nhiêu dòng); refetch bảng ngay.

Quy tắc server cho import: endpoint riêng, batch transaction từng nhóm (lỗi nhóm nào rollback nhóm đó, không nhập nửa vời im lặng), rate-limit, và mọi dòng đi qua đúng validation/permission như tạo tay từng bản ghi.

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

- [ ] Cột 1 = checkbox chọn hàng loạt, pin trái, cố định.
- [ ] Cột 2 = STT, cố định.
- [ ] Cột 3 = ảnh/avatar nếu entity cần.
- [ ] Các cột còn lại resize được (kéo mép header, min-width, double-click auto-fit).
- [ ] Nút "Cột" chọn cột hiển thị (cột bắt buộc bị khóa, có nút Mặc định).
- [ ] Độ rộng + cột hiển thị lưu localStorage theo user, tự áp lại.
- [ ] Xuất Excel: theo lọc hiện tại / trang / đã chọn; format VN; audit log.
- [ ] Nhập Excel: đủ wizard 5 bước (file mẫu → upload → map cột → preview validate + xử lý trùng → kết quả + file lỗi tải về).
- [ ] Server validate lại từng dòng import bằng Zod + quyền.
- [ ] Bấm ảnh admin có chụp/tải lên.
- [ ] Search theo trường rõ ràng.
- [ ] Filter trạng thái/ngày/scope theo app.
- [ ] Bulk action đầy đủ.
- [ ] Inline action theo trạng thái.
- [ ] Mobile card/list riêng.
- [ ] Empty/loading/error đủ.
- [ ] Permission chặn server.
