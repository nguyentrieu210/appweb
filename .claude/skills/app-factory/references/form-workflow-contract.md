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

## Bắt buộc điền & validate — BRD phải kê rõ từng field, không để dev tự đoán

**BRD mỗi form kèm bảng field**: tên field · bắt buộc/tùy chọn · kiểu · rule validate · câu báo lỗi tiếng Việt. Thiếu bảng này = BRD chưa qua cổng 2.

Chọn field bắt buộc theo nguyên tắc: **chỉ bắt buộc thứ mà nghiệp vụ KHÔNG CHẠY ĐƯỢC nếu thiếu** (tên khách, số tiền, ngày chứng từ) — còn lại để tùy chọn. Form dài toàn dấu sao đỏ là người dùng bỏ form; muốn dữ liệu giàu thì dùng lớp tự động điền + nhắc bổ sung sau, không ép lúc tạo.

Hiển thị & thời điểm validate:

- Field bắt buộc: `*` đỏ cạnh label (đã chuẩn). Field hay bị hiểu nhầm là bắt buộc thì ghi chú "(không bắt buộc)".
- **Validate on-blur + on-submit** — KHÔNG đỏ lòe ngay từ ký tự đầu tiên khi người ta chưa gõ xong; đang sửa lại field lỗi thì lỗi tắt ngay khi hợp lệ.
- Lỗi hiển thị theo mục "Toast & báo lỗi" của `frontend-360-contract.md`: inline đỏ dưới field, submit thì scroll + focus field lỗi đầu, đếm tổng ở nút.
- **Check trùng on-blur** với khóa tự nhiên (SĐT/mã/email): cảnh báo vàng kèm link mở bản ghi trùng — chặn hay cho phép là rule nghiệp vụ ghi trong BRD.

Bộ validate chuẩn VN — dùng chung MỘT chỗ (`shared/validation.ts`), cấm mỗi form tự viết regex:

| Loại | Rule chuẩn | Câu báo lỗi mẫu |
|---|---|---|
| SĐT VN | 10 số, đầu 0, đầu số 03/05/07/08/09; tự normalize (+84→0, bỏ khoảng trắng/chấm) | "SĐT phải 10 số, bắt đầu 03/05/07/08/09" |
| Email | chuẩn email, lowercase hóa | "Email chưa đúng định dạng" |
| CCCD | 12 chữ số | "CCCD phải đủ 12 số" |
| Mã số thuế | 10 hoặc 13 số (10-3) | "MST phải 10 hoặc 13 số" |
| Tiền | số nguyên ≥ 0 (hoặc > 0 theo nghiệp vụ), có phân cách khi gõ | "Số tiền phải lớn hơn 0" |
| Ngày | giới hạn theo nghiệp vụ (ngày sinh không tương lai, ngày hẹn không quá khứ) | "Ngày hẹn không thể ở quá khứ" |
| Tên người/đơn vị | trim, gộp khoảng trắng thừa, viết hoa chữ cái đầu từng từ | — (normalize im lặng) |
| Số lượng/tồn | ≥ 0, cảnh báo khi xuất vượt tồn | "Xuất 15 nhưng tồn chỉ còn 8" |

- **Zod 2 phía dùng CHUNG một schema** (file share giữa frontend/worker): client validate để UX nhanh, **server validate là chốt** (backend-contract) — hai bên lệch nhau là bug.
- Normalize chạy TRƯỚC validate (trim/chuẩn hóa SĐT xong mới check) và trước khi lưu — DB không chứa "  Nguyễn   văn a ".

## Trường liên kết kiểu ERPNext/Frappe

Áp dụng cho field liên kết record khác: khách hàng, nhà cung cấp, phòng, sản phẩm, nhân sự, dịch vụ, hợp đồng, khu vực, người phụ trách. **Riêng field liên kết tới "danh mục"** (Phòng ban, Chức vụ, Chi nhánh, Lớp học, Nhóm khách…) — LUÔN dùng cơ chế này, không có ngoại lệ "danh mục nhỏ thì select thường"; xem `master-data-contract.md` để biết cách nhận diện field nào là danh mục và bảng D1 phải dựng ra sao.

Hành vi bắt buộc:

- Dùng Combobox/Command searchable, không dùng select dài cứng.
- Gõ để tìm theo các trường chính: tên, mã, SĐT/email nếu có.
- Kết quả hiển thị title + subtitle + badge trạng thái nếu hữu ích.
- Có dòng cuối: `+ Thêm <entity> mới` khi user có quyền tạo.
- Nếu không có kết quả: hiện `+ Thêm mới "<text đang gõ>"` — bấm là tạo, không bắt gõ lại tên.
- Khi bấm `Thêm mới`: mở **CHÍNH FORM GỐC đầy đủ của entity đó** (đúng FormDrawer chuẩn của màn quản lý entity — KHÔNG tự chế form rút gọn riêng, hai form là mầm lệch validation) dạng nested drawer/modal ĐÈ LÊN form hiện tại; **prefill text đang gõ** vào trường tên; form hiện tại và mọi dữ liệu đã nhập giữ nguyên bên dưới.
- Lưu form gốc thành công: đóng form gốc, **quay về đúng form đang nhập** — record vừa tạo đã được chọn sẵn trong link field, options đã refetch, **focus tự nhảy sang field kế tiếp** (người dùng gõ tiếp không phải bấm chuột).
- **Nested nhiều cấp phải chạy**: trong form gốc lại có link field thiếu (tạo Khách trong Đơn → trong form Khách thiếu Nhóm khách) → mở tiếp một lớp nữa, lưu xong về đúng từng lớp theo stack. Breadcrumb nhỏ trên header modal cho biết đang ở lớp nào.
- Hủy form gốc: quay lại form hiện tại, giữ nguyên dữ liệu đã nhập.
- Nếu record liên kết bị inactive/archived: vẫn hiển thị nếu đang được chọn, nhưng cảnh báo và không cho chọn mới tùy rule.

Kỹ thuật:

- Dùng state stack/nested drawer manager (mảng modal, push/pop theo lớp), không điều hướng route làm mất form hiện tại trừ khi app đã có cơ chế preserve draft.
- Server vẫn validate foreign key tồn tại và user có quyền liên kết.
- Không cho client gửi text tự do thay id đối với field link.

## Lớp tự động điền (smart defaults) — người dùng chỉ điền cái máy KHÔNG đoán được

Mỗi form trong BRD phải kèm **bảng autofill**: field nào ← nguồn nào ← rule gì. Nguyên tắc vàng: **autofill chỉ điền vào ô user CHƯA sửa tay** (dirty-tracking từng field) — user đã gõ đè thì đổi nguồn cũng không ghi đè lại; ô do máy điền đánh dấu nhẹ tới khi user chạm vào.

Pattern chuẩn (app có nghiệp vụ nào thì áp pattern đó):

| Khi chọn/nhập | Tự động điền |
|---|---|
| **Đối tượng** (khách/NCC/nhân viên) trên chứng từ | **Diễn giải** theo template có biến ("Thu tiền {dịch_vụ} {kỳ} — {tên_khách}"), **tài khoản đích/đối ứng mặc định theo loại đối tượng** (kế toán: khách → 131, NCC → 331, nhân viên → 334 — map khai báo trong Settings), giá/chiết khấu riêng của đối tượng, địa chỉ giao mặc định |
| Sản phẩm/dịch vụ vào dòng chứng từ | Đơn giá (theo bảng giá + loại khách), thuế suất, đơn vị tính, kho mặc định; SL mặc định 1 |
| Hóa đơn/khoản nợ ở phiếu thu | Số tiền = **số còn nợ** của chứng từ đó (không phải tổng gốc); phân bổ nhiều hóa đơn từ cũ tới mới |
| Khoản mục chi | Tài khoản chi phí tương ứng (map trong Settings) |
| Gói/liệu trình/thẻ | Số buổi, thời hạn, giá gói; ngày hết hạn = ngày mua + hạn |
| Mọi chứng từ mở ra | Ngày = hôm nay, kỳ = kỳ hiện tại, người lập = user đang đăng nhập, chi nhánh = chi nhánh session, mã = mã tự sinh (mục Mã & đánh số) |
| Lần dùng trước của chính user | Nhớ lựa chọn lặp lại theo user (kho hay xuất, phòng hay đặt, phương thức thanh toán) — lần sau default sẵn |

- Diễn giải tự sinh phải là **text sửa được**, không phải label khóa cứng; template có biến khai báo trong Settings.
- Đổi đối tượng sau khi đã autofill: các ô chưa dirty được điền lại theo đối tượng mới; ô đã dirty giữ nguyên.
- Server không tin autofill của client: giá/thuế/tài khoản vẫn tính lại và validate ở server theo cùng rule.
- BRD từng form phải kê bảng autofill này — form nào không có dòng autofill nào phải ghi lý do.

## Bảng con trong form

Áp dụng cho order items, topping, recipe/BOM, điện nước, dòng thanh toán, danh sách cư dân trong hộ.

- Dùng table nhỏ desktop, card/accordion mobile.
- Có nút thêm dòng.
- Mỗi dòng có xóa, duplicate nếu hữu ích.
- Tính tổng/summary ngay khi nhập.
- Validate từng dòng và tổng thể.
- Không để bảng con tràn ngang trên mobile.

## Tiện ích đi tiếp các bước sau — form không được là ngõ cụt

Lưu xong mà chỉ đóng form = bắt người dùng tự mò đường. MỌI form phải có bộ tiện ích dẫn sang bước kế tiếp; BRD từng form kê bảng "sau khi lưu (theo từng trạng thái) → các nút tiếp".

1. **Combo nút Lưu (chọn hành vi sau lưu)**: nút chính "Lưu" + mũi tên dropdown: `Lưu & tạo tiếp` · `Lưu & in` · `Lưu & gửi Zalo` · `Lưu & thu tiền luôn` (tùy nghiệp vụ). Lựa chọn được NHỚ theo user — thu ngân hay "Lưu & in" thì lần sau mặc định luôn.
2. **Panel "Bước tiếp theo" sau khi lưu thành công**: thay vì đóng ngay, hiện 2–3 nút hành động đúng trạng thái + nút "Đóng"; toast thành công cũng kèm 1 nút tiếp quan trọng nhất.
3. **Nút tiếp MANG THEO NGỮ CẢNH (prefill chéo — bắt buộc)**: bấm "Tạo lịch hẹn" từ form khách → form lịch mở với khách ĐÃ CHỌN SẴN; "Thu tiền" từ đơn → phiếu thu prefill đơn + số còn nợ + diễn giải (nối Lớp tự động điền). Bấm nút tiếp mà phải chọn lại thứ vừa tạo = sai contract.
4. **Không rời mạch**: bước tiếp mở dạng nested drawer/stack (như link field) — làm xong quay về nơi đang đứng hoặc đi tiếp bước nữa; breadcrumb lớp rõ.
5. **Nút theo trạng thái** (khớp state machine trong Field Ledger): mỗi status một bộ nút riêng; nút vô nghĩa với trạng thái hiện tại KHÔNG hiện (không disable mờ gây rối).
6. **Chip "còn thiếu" sau lưu**: bản ghi lưu được nhưng thiếu dữ liệu nên có (khách chưa có SĐT/ảnh, SP chưa có giá vốn) → hiện chip nhắc bổ sung, bấm là focus đúng field — không chặn lưu, chỉ nhắc.

Ví dụ bộ nút tiếp theo nghiệp vụ:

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
