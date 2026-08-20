# Screen Catalog Contract — AppWeb

Đây là cookbook cho các màn hình thường gặp. Khi BRD hoặc build có màn nào dưới đây, phải dùng contract tương ứng.

## Login

Áp dụng cho mọi app có auth.

Layout:

- Card giữa màn hình, không split-screen trừ khi app public SaaS có yêu cầu marketing rõ.
- Card width: mobile full width trừ padding 16px; desktop `max-w-[400px]` hoặc `max-w-md`.
- Nền có gradient/họa tiết nhẹ dùng token, dark mode riêng. Không để nền trắng/xám trơn.
- Card có shadow/border/radius theo shadcn tokens.

Thành phần theo thứ tự:

1. Logo/badge app 48px, chữ viết tắt hoặc logo thật.
2. Tên app.
3. Subtitle: "Đăng nhập để tiếp tục" hoặc theo role.
4. Error alert nếu có.
5. Tài khoản/email/SĐT.
6. Mật khẩu + nút hiện/ẩn mật khẩu bằng icon Eye/EyeOff.
7. Hàng phụ: checkbox `Ghi nhớ đăng nhập` bên trái, link `Quên mật khẩu?` bên phải.
8. Nút submit full width.
9. Link/text `Đăng ký` hoặc `Liên hệ quản trị viên để được cấp tài khoản`.
10. Footer link `Điều khoản sử dụng` và `Chính sách bảo mật`.

Hành vi:

- Submit disabled/loading.
- `Ghi nhớ đăng nhập` gửi payload để backend kéo dài TTL session.
- `Quên mật khẩu?`: app admin-cấp-user chỉ mở dialog/toast "Liên hệ quản trị viên để được đặt lại mật khẩu"; không tự làm signup/reset email nếu BRD chưa chốt.
- Không hiển thị tài khoản/mật khẩu mặc định.
- Hết phiên từ màn khác: toast trước khi redirect về login.

## Landing/public homepage

Chỉ làm khi app có public marketing/bán ngoài/demo. App nội bộ/admin thì `/` redirect `/login` hoặc dashboard.

Thành phần bắt buộc nếu làm landing:

- Header: logo/tên app, CTA đăng nhập/dùng thử/liên hệ.
- Hero first viewport: tên app/sản phẩm là tín hiệu chính, value prop ở subtitle, CTA rõ. Không dùng hero gradient trống.
- 3-5 lợi ích theo nghiệp vụ thật.
- Demo/screenshot/video ngắn của app thật hoặc mockup sát UI thật.
- Các module/tính năng chính.
- Pricing/gói hoặc liên hệ nếu bán SaaS.
- FAQ ngắn.
- Footer: điều khoản, bảo mật, liên hệ.

Không đưa dashboard admin vào landing. Không dùng placeholder "ảnh minh họa".

## Dashboard

Mục tiêu: trả lời "hôm nay cần chú ý gì?" và dẫn tới hành động.

Desktop:

- Header: title + khoảng thời gian + action phụ.
- Stat cards 3-6 thẻ, mỗi thẻ bấm được để lọc tới danh sách liên quan.
- Khu cảnh báo/việc cần làm: đơn chờ, lịch hôm nay, tồn kho thấp, thanh toán quá hạn.
- Chart 1-3 biểu đồ, không quá nhiều.
- Bảng/list ngắn "gần đây" hoặc "cần xử lý".

Mobile:

- Stat cards dạng grid 2 cột hoặc horizontal scroll có kiểm soát.
- Việc cần làm ưu tiên trên chart.
- Chart thu gọn hoặc chuyển thành list nếu khó đọc.

Stat card bắt buộc có:

- Label, value, **delta so kỳ trước** (mũi tên màu theo chiều tốt — polish-contract).
- Icon.
- Click action (drill-down ra danh sách đã lọc — 100% số phải bấm được).
- Skeleton lúc loading.

**Ví dụ điền sẵn — dashboard app phòng khám/spa (học theo mẫu này, đổi theo ngành):**

- 4 stat card: `Doanh thu hôm nay 12,5tr (↑18% vs hôm qua)` → bấm ra sổ quỹ lọc hôm nay · `Lịch hẹn hôm nay 14 (3 chưa xác nhận)` → bảng lịch lọc hôm nay · `Khách mới tuần này 9 (↑2)` → bảng khách lọc tuần · `Công nợ quá hạn 8,2tr (3 khách)` → bảng nợ lọc quá hạn.
- Khối "Hôm nay": 14:00 Nguyễn A – triệt lông buổi 3/8 (KTV Lan) · Thẻ của Trần B hết hạn ngày mai [Gia hạn] · Tồn kem X dưới mức tối thiểu [Tạo phiếu nhập] — mỗi dòng có nút hành động ngay.
- 2 chart: cột doanh thu 30 ngày (bấm cột ra sổ quỹ ngày đó) + tròn doanh thu theo dịch vụ.
- Theo role: owner thấy tiền + so kỳ; lễ tân thấy lịch + khách, KHÔNG thấy tổng doanh thu (che theo ma trận quyền).

## CRUD list page

Dùng `data-table-contract.md`.

Page phải có:

- Header.
- Toolbar search/filter.
- DataView desktop/mobile.
- FormDrawer tạo/sửa.
- Bulk action.
- Inline workflow action.

## Detail page/drawer

Khi cần xem sâu một record:

- Header: tên/mã, badge trạng thái, action chính.
- Summary fields.
- Tabs/sections: Thông tin, **Lịch sử** (khuôn chuẩn — xem mục Lịch sử & vòng đời entity bên dưới), Tệp/Ảnh, Liên quan.
- Timeline trạng thái nếu entity có workflow.
- Nút bước tiếp theo.

Nếu record chỉ cần sửa nhanh, dùng drawer thay page.

## Lịch sử & vòng đời entity (History & Lifecycle)

**Bắt buộc** cho mọi entity nghiệp vụ chính có Detail page VÀ có trạng thái/giai đoạn — khách hàng, ứng viên, học viên/hội viên, sản phẩm, hợp đồng, deal, đơn hàng… Tab "Lịch sử" KHÔNG chỉ là audit log chay (ai sửa field gì, lúc nào) — phải kể được câu chuyện vòng đời bản ghi, gộp 3 nguồn vào 1 timeline theo thời gian, mới nhất trên cùng:

1. **Mốc trạng thái/giai đoạn**: mỗi lần đổi status/stage (kể cả qua Kanban — kèm chip lý do + ghi chú theo luật mục Kanban/Pipeline), hiện dạng "14:32 20/07 — Nguyễn A chuyển từ `Đang tư vấn` → `Đã chốt` — Lý do: khách đồng ý báo giá".
2. **Sự kiện nghiệp vụ gắn với bản ghi**: đơn hàng/hẹn/thanh toán/liên hệ (gọi điện, nhắn Zalo) — mỗi sự kiện 1 dòng, bấm vào mở đúng bản ghi gốc.
3. **Audit trail field-level khi cần**: giá trị trước→sau của các field nhạy cảm (giá, hạn mức, phân công) — tái dùng dữ liệu từ mục Audit log, lọc theo bản ghi đang xem.

**Ví dụ theo domain (đổi tên field/mốc theo ngành, giữ pattern):**

- **Khách hàng (customer lifecycle)**: `Lead mới` → `Đang tư vấn` → `Đã chốt`/`Đã mất` → `Đang hoạt động` → `Có nguy cơ rời` → `Đã rời`. Kèm mọi lần liên hệ/mua hàng/thanh toán.
- **Ứng viên (candidate/tuyển dụng)**: `Nộp hồ sơ` → `Sàng lọc` → `Phỏng vấn` → `Offer` → `Đã nhận việc`/`Từ chối` (lý do từ chối bắt buộc). Kèm CV/hồ sơ đính kèm, lịch phỏng vấn.
- **Học viên/hội viên**: `Đăng ký` → `Đang học/Đang hoạt động` → `Hoàn thành`/`Nghỉ ngang` (lý do nghỉ). Kèm lịch sử điểm danh/thanh toán học phí.
- **Sản phẩm**: ngày tạo → mỗi lần đổi giá (giá cũ→mới, người đổi) → ngừng bán (lý do).

**Component**: dùng 1 component timeline chuẩn tái sử dụng across entity (không tự chế mỗi entity 1 kiểu khác nhau) — đặt ở tab "Lịch sử" trong Detail page, HOẶC ở cột phải của layout 3 cột (mục Layout 3 cột) khi không đủ chỗ cho tab riêng. Empty state khi bản ghi mới chưa có lịch sử: "Chưa có lịch sử — lịch sử sẽ xuất hiện khi có thay đổi đầu tiên."

## Settings

Không dồn thành một trang dài.

Nhóm chuẩn — đây là NƠI GOM mọi thứ các contract khác bắt phải cấu hình được; mỗi nhóm kèm ví dụ mục cụ thể:

- **Tổ chức**: tên, logo (kèm bản in đen trắng), địa chỉ 2 cấp, SĐT, MST, chi nhánh + giờ mở cửa từng chi nhánh (lịch chỉ hiện khung giờ mở).
- **Nghiệp vụ & ngưỡng**: mọi ngưỡng chỉnh được — vd `Bắt buộc đính ảnh khi chi > 500.000đ`, `Cảnh báo nợ quá hạn sau 3 ngày`, `Hủy đơn không cần lý do trong 10 phút`, `Tồn tối thiểu từng kho`.
- **Mã & đánh số**: prefix từng loại (`PT-`, `KH-`), độ dài số, reset theo năm — kèm preview "Mã kế tiếp: PT-2026-0124".
- **In ấn**: khổ hóa đơn 58/80mm/A5, logo in, dòng cảm ơn, in tự động sau thanh toán, nút "In thử phiếu mẫu".
- **Thông báo & Zalo**: mục "Kết nối Zalo OA" (trạng thái + kiểm tra kết nối), công tắc TỪNG loại tin tự động (nhắc hẹn trước 24h: BẬT, chúc sinh nhật: TẮT), sửa template có biến + preview với 1 khách mẫu, giờ gửi báo cáo cuối ngày.
- **Từ điển nhãn**: đổi chữ hiển thị theo ngành — vd "tiếp viên" → "nhân viên phục vụ", "học viên" → "hội viên".
- **Người dùng & phân quyền**: users, roles, ma trận (mục Users & Roles).
- **Bảo mật**: phiên đăng nhập từng thiết bị + đăng xuất từ xa, 2FA owner, dòng "Sao lưu tự động hằng ngày, bản gần nhất: 02:00 hôm nay".
- **Dữ liệu của bạn**: nút xuất TOÀN BỘ dữ liệu, tạo/xóa dữ liệu mẫu (`is_demo`), thùng rác.
- **Cá nhân**: hồ sơ, đổi mật khẩu, theme 3 chế độ, cỡ chữ, tắt âm/rung quét.

Bắt buộc: ô tìm kiếm cài đặt (gõ "hóa đơn" ra mục in ấn + ngưỡng liên quan). Mobile: list + route con, không form khổng lồ. Mọi thay đổi Settings ghi audit (ai đổi ngưỡng nào, trước→sau).

## Danh mục (Master Data) — BẮT BUỘC, luôn trên sidebar

**Luật cứng — ƯU TIÊN HÀNG ĐẦU cho MỌI app**: mọi field "chọn 1 trong danh sách admin tự cấu hình được"
(Phòng ban, Chức vụ, Chi nhánh, Lớp học, Nhóm khách, Nguồn khách, Loại/nhóm sản phẩm…) BẮT BUỘC có bảng
D1 riêng + màn quản lý CRUD — không hardcode giá trị vào code/dropdown. Chi tiết đầy đủ (nhận diện field
nào là danh mục, cấu trúc bảng, khai báo BRD): `master-data-contract.md`.

- **Sidebar**: mục **"Danh mục"** RIÊNG, độc lập với Settings (khác nhóm "Nghiệp vụ & ngưỡng" — đó là
  tham số/ngưỡng, không phải danh sách giá trị). Không được gộp chìm 2 tầng khiến khó tìm.
- **Màn quản lý**: bảng phẳng (code, tên, mô tả, trạng thái, thứ tự) + Thêm/Sửa/Ẩn, kéo-thả đổi thứ tự
  hiển thị; xóa cứng CHẶN nếu đã có bản ghi tham chiếu ("Đang dùng ở N bản ghi"). Không cần layout 3
  cột trừ khi danh mục có cấu trúc cha-con phức tạp.
- **Form dùng danh mục**: PHẢI là Link Field (mục Trường liên kết ERPNext ở `form-workflow-contract.md`)
  có "+ Thêm mới" ngay tại chỗ — không dùng select cứng kể cả danh mục chỉ vài giá trị lúc demo.

## Nhập liệu / Import / Migrate

Bắt buộc với app nghiệp vụ.

Thành phần:

- Lịch sử nhập: ai, lúc nào, file, loại dữ liệu, số dòng OK/lỗi, trạng thái.
- Nút tải template Excel.
- Upload file mới.
- Mapping cột nếu file không đúng template.
- Preview trước khi ghi.
- Validate từng dòng, hiển thị lỗi theo dòng/cột.
- Chế độ: thêm mới, cập nhật theo khóa, ghi đè/migrate nếu BRD cho phép.
- Confirm trước khi ghi đè/cập nhật hàng loạt.
- Progress khi xử lý.
- Tải file lỗi.

Không ghi dữ liệu ngay sau upload nếu chưa preview/confirm.

## Users & Roles

Users table:

- Checkbox, STT, avatar, tên/email/SĐT, role, trạng thái, lần đăng nhập cuối, action.
- Action: mời user, khóa/mở, đổi role, reset mật khẩu bằng link/token/mật khẩu tạm ngẫu nhiên, xem phiên.
- Không bao giờ hiện mật khẩu.

Roles:

- Matrix permission theo module/action.
- Preset role theo app.
- Server enforce.

**Preset 6 role mẫu (ví dụ cụ thể để AI học — đổi tên theo ngành, giữ logic):**

| Role | Thấy | KHÔNG thấy | Làm được | KHÔNG được |
|---|---|---|---|---|
| Owner | tất cả, mọi chi nhánh | — | tất cả + Settings + xuất toàn bộ data | — |
| Quản lý chi nhánh | mọi thứ TRONG chi nhánh mình | doanh thu chi nhánh khác, lương người khác | duyệt phiếu, sửa giá có lý do, quản ca | đổi Settings hệ thống, xóa cứng |
| Thu ngân/Lễ tân | khách, lịch, đơn, phiếu thu trong ca/chi nhánh | tổng doanh thu (che ••••), giá vốn, lương | tạo đơn/phiếu thu, thu tiền, in hóa đơn | void phiếu đã ghi sổ, sửa giá, xem báo cáo |
| Nhân viên kỹ thuật/phục vụ | lịch + việc CỦA MÌNH, hồ sơ khách mình phục vụ | tiền, khách người khác | check-in ca, cập nhật trạng thái việc, chụp ảnh nghiệm thu | tạo/sửa chứng từ tiền |
| Kế toán | mọi chứng từ, sổ quỹ, công nợ, báo cáo | thao tác vận hành (tạo lịch, đơn) | ghi sổ, void có lý do, đối soát, xuất báo cáo | sửa hồ sơ khách, Settings |
| Viewer (kiểm toán/đối tác) | báo cáo + danh sách được cấp | số nhạy cảm theo cờ che | chỉ xem + xuất được cấp phép | mọi thao tác ghi |

Ví dụ enforce đúng: lễ tân gọi thẳng `GET /api/reports/revenue` (bypass UI) → server trả 403 "Bạn không có quyền xem báo cáo doanh thu" — không phải chỉ ẩn menu.

## Đặt hàng public / Menu / Checkout

Áp dụng cho F&B, dịch vụ đặt lịch, bán hàng online.

Menu mobile:

- Header sticky có tên app, giỏ hàng, search.
- Category chips sticky hoặc section rõ.
- Product/service card có ảnh, tên, mô tả ngắn, giá, nút thêm.
- Bấm card mở option sheet: size/variant, topping/add-on, ghi chú, số lượng.
- Sticky cart CTA dưới cùng khi giỏ có hàng.

Menu desktop:

- Grid/list sản phẩm bên trái.
- Cart sticky bên phải rộng 360-420px.
- Category/search ở trên.

Checkout:

- Danh sách item, tăng/giảm/xóa.
- Thông tin khách: SĐT bắt buộc nếu cần định danh, tên tùy app, ghi chú.
- Mã khuyến mãi.
- Phương thức nhận/thanh toán.
- Tổng tiền: tạm tính, giảm giá, phí, tổng.
- Server luôn tính lại giá; client chỉ preview.
- Sau đặt thành công: trang tracking/confirmation có mã đơn, trạng thái, hướng dẫn tiếp theo.

## POS / Staff order

Nếu là POS quán ăn/cà phê/nhà hàng, **bắt buộc đọc thêm** `pos-fnb-contract.md` trước khi viết BRD/Field
Ledger/code. Mục này chỉ định bố cục màn hình; contract dọc ngành mới là nguồn cho bàn, KDS đa trạm,
modifier, recipe/tồn, ca–quỹ, tách/gộp/chuyển, server-price, webhook/offline và test nghiệp vụ.

Desktop/tablet:

- Layout 2 cột: menu/grid bên trái, đơn hiện tại bên phải 360-420px.
- Category/search nhanh.
- Nút món lớn dễ bấm, có giá.
- Panel đơn hiện tại sticky/fixed trong shell, có item, qty stepper, discount, payment, total.
- Thanh toán là action cuối, disabled khi giỏ trống.

Mobile POS:

- Ưu tiên tablet; nếu mobile nhỏ, dùng tabs `Món` / `Đơn`.
- Cart CTA sticky.
- Stepper lớn 36-40px.

Workflow order:

- Draft/open -> confirmed -> preparing -> ready -> paid/completed hoặc cancelled.
- Mỗi trạng thái có action inline rõ trong bảng đơn HOẶC view Kanban/KDS (bàn/bếp) — cả 2 cách đều đổi cùng 1 status.
- **Mọi lần đổi trạng thái đơn — kể cả bàn/bếp tần suất cao — đi theo đúng luật dialog chip lý do ở mục Kanban/Pipeline** (không ngoại lệ cho POS): bước tiến thuận dùng chip nhanh kiểu "Bình thường"/"Hết nguyên liệu"/"Khách đổi ý" (bấm 1 chạm, không gõ chữ, mở/đóng dưới 1 giây); riêng hủy/void bắt buộc chọn chip lý do + có thể thêm ghi chú tự do.
- Đơn đã paid không sửa item trực tiếp; dùng refund/adjustment nếu có.

## Đặt lịch / Appointment

List:

- Filter hôm nay, tuần này, trạng thái, nhân viên, dịch vụ.
- Inline action: Tiếp nhận, Khách đã đến, Bắt đầu, Hoàn thành, Thu tiền, Hủy.

Form:

- Khách hàng link field có thêm nhanh.
- Dịch vụ link/multi-select.
- Nhân viên/phòng/nguồn khách.
- Ngày giờ, thời lượng.
- Ghi chú.
- Sau lưu: nút `Tiếp nhận`, `Gửi nhắc lịch`, `Tạo thanh toán`.

## Payment / Invoice

- Tiền luôn format VNĐ.
- Không xóa cứng giao dịch đã ghi nhận.
- Void/refund/cancel phải có lý do.
- Table action: Thu tiền, In/tải hóa đơn, Gửi hóa đơn, Hoàn tiền nếu có.
- Server tính tổng, thuế/phí/giảm giá.

## Inventory

- Bảng có tồn hiện tại, ngưỡng thấp, trạng thái.
- Action: Nhập kho, Xuất kho, Kiểm kê, Điều chỉnh.
- Không sửa trực tiếp số tồn nếu đã có lịch sử; dùng phiếu điều chỉnh.
- Cảnh báo tồn thấp trên dashboard.
- **Mã vạch (BẮT BUỘC khi app có tồn kho/sản phẩm)**:
  - Sản phẩm có trường `barcode` (unique, nullable) + nút sinh mã nội bộ khi hàng không có mã in sẵn; hỗ trợ in tem mã vạch (khổ tem phổ biến 35×22).
  - Quét mã ở đủ 4 điểm chạm: Nhập kho, Xuất kho, Kiểm kê, và POS/bán hàng (quét là nhảy dòng, focus giữ ở ô quét để bắn liên tục bằng súng quét — súng quét = bàn phím, phải hoạt động không cần camera).
  - Quét bằng camera phải đọc được cả **QR lẫn mã vạch 1D** (EAN-13/Code128 trên hàng thật) — `jsqr` chỉ đọc QR, mã 1D dùng lib đọc 1D (vd `@zxing/browser`), lazy-load theo luật lib >100KB; chuẩn kỹ thuật scanner xem `appweb-ecosystem/references/frontend-ui.md`.
  - Tìm kiếm bảng sản phẩm/tồn kho phải match theo barcode (dán/quét vào ô tìm là ra ngay).

## Kanban / Pipeline (kéo-thả theo giai đoạn)

- **BẮT BUỘC** cho mọi dữ liệu chảy tuần tự qua giai đoạn: **khách hàng/lead (CRM pipeline)**, **công đoạn sản xuất/gia công**, đơn hàng chế biến-giao, việc giao nhân viên, deal/hợp đồng. Nếu entity có cột `status` dạng tiến trình (không phải chỉ on/off) thì phải có view kanban.
- Cột = giai đoạn; thẻ hiện thông tin quyết định (tên, giá trị tiền, hạn, người phụ trách, tuổi thẻ — quá hạn đổi màu).
- Kéo-thả đổi giai đoạn = đổi status thật (ghi audit log ai-lúc nào-từ đâu-sang đâu); chuyển lùi/nhảy cóc bị chặn theo luật nghiệp vụ (vd QC fail mới được quay lại).
- **Luật cứng, KHÔNG NGOẠI LỆ — kể cả board vận hành tần suất cao (bếp/bàn F&B, giao việc lặp)**: mọi lần đổi giai đoạn (kéo-thả HOẶC action sheet mobile HOẶC nút inline trong bảng) bắt buộc mở dialog xác nhận nhỏ trước khi commit; không có "kéo xong là xong" im lặng. Để không làm chậm board tần suất cao, dialog mặc định dạng **chip bấm nhanh** (không bắt gõ chữ — vd "Bình thường"/"Khách đổi ý"/"Hết nguyên liệu"/"Đối tác trễ hẹn", danh sách chip gợi ý theo giai đoạn đích) + 1 ô **ghi chú tự do** (optional, không bắt buộc gõ). Riêng bước LÙI/HỦY/TỪ CHỐI (vd `lost`, `cancelled`, `rejected`, QC fail) bắt buộc chọn 1 chip lý do, không được bỏ trống. Dialog có nút **"AI gợi ý lý do"** điền nháp theo ngữ cảnh thẻ (nguồn, tuổi thẻ, giá trị, lịch sử tương tác) — người dùng vẫn phải xác nhận/chạm vào trước khi lưu, đúng luật "output AI là bản nháp" ở mục Tích hợp AI. Lý do (chip) + ghi chú lưu CÙNG transaction với audit log, hiện lại trong khối Lịch sử của bản ghi (mục Lịch sử & vòng đời entity); hủy dialog → thẻ trả lại cột cũ, không đổi status. Mục tiêu UX: dialog mở/đóng dưới 1 giây bằng chip, không rơi vào việc gõ chữ trừ khi người dùng chủ động muốn ghi thêm.
- Đầu mỗi cột: đếm số thẻ + tổng giá trị (tiền/số lượng) của cột.
- Luôn có toggle **Bảng ↔ Kanban** dùng chung bộ lọc/tìm kiếm; kanban không thay thế bảng.
- Mobile: không kéo-thả — bấm thẻ mở action sheet "Chuyển sang giai đoạn…" → cùng dialog chip lý do + ghi chú như trên.

## Tích hợp AI trong app

Hai chỉ tiêu cứng, BRD phải kê bảng chứng minh:

- **Hỏi đáp AI phủ ≥ 80% nghiệp vụ app**: bộ tool query phải phủ tối thiểu 80% nghiệp vụ chính — mỗi module (khách, đơn/lịch, thu chi, tồn kho, công nợ, nhân sự, báo cáo…) có đủ tool: đếm/tổng theo kỳ, danh sách theo trạng thái, tra cứu 1 bản ghi, so sánh kỳ trước. BRD kèm **danh mục câu hỏi mẫu ≥5 câu/module** và test trả lời đúng trước khi coi là xong; câu ngoài phạm vi → AI nói thẳng "chưa hỗ trợ", không đoán.
- **≥ 80% form và bảng nghiệp vụ chính có ít nhất 1 điểm AI nhúng** — chọn đích danh từ 2 danh mục "AI trong form" / "AI trong bảng" bên dưới; BRD kê bảng "màn hình × điểm AI" cho từng form/bảng.

3 dạng AI nền tảng:
  1. **Trợ lý hỏi đáp dữ liệu — AI PHẢI QUERY DATABASE THẬT để trả lời, và ĐÚNG PHÂN QUYỀN người hỏi**: hỏi bằng tiếng Việt ("tháng này lãi bao nhiêu", "khách nào sắp hết hạn") → AI truy vấn D1 lấy số thật rồi trả lời, kèm nguồn (kỳ, bộ lọc). Cấm trả lời chay từ trí nhớ model, cấm số ước đoán. Cách query an toàn (chọn 1, ghi rõ trong BRD):
     - **Tool-calling (mặc định)**: AI gọi bộ query/tool đã định nghĩa sẵn (doanh thu theo kỳ, tồn theo kho, công nợ theo khách…), mọi tool chạy DƯỚI SESSION CỦA NGƯỜI HỎI — role + row-level security áp y hệt như người đó tự bấm màn hình (staff chỉ hỏi được chi nhánh mình, không bao giờ thấy lương người khác).
     - **AI sinh SQL (chỉ khi tool không phủ hết)**: bắt buộc connection read-only, whitelist bảng/cột được phép, server TỰ chèn điều kiện scope (tenant/chi nhánh/role) vào mọi query — không nhờ model tự giác, giới hạn số dòng + timeout.
     - Câu hỏi chạm dữ liệu ngoài quyền → trả lời thẳng "bạn không có quyền xem dữ liệu này", không lộ một phần.
  2. **Soạn thảo/tóm tắt**: nháp tin nhắn nhắc nợ/nhắc lịch cho khách, mô tả sản phẩm, tóm tắt lịch sử khách trước khi gọi — dữ liệu nền cũng lấy từ DB theo đúng phân quyền như trên.
  3. **Gợi ý theo ngữ cảnh**: gợi ý bước tiếp theo, phát hiện bất thường (tồn lệch, doanh thu tụt) đẩy lên dashboard/notification.
### AI trong FORM — danh mục điểm đặt cụ thể (chọn theo form app có)

| Form | Điểm AI nhúng |
|---|---|
| Tạo khách hàng | Nút "Điền từ ảnh/tin nhắn": danh thiếp/CCCD/text dán từ Zalo → parse prefill (xem `media-capture-contract.md`); cảnh báo trùng khách (SĐT/tên gần giống) |
| Phiếu chi | Chụp hóa đơn giấy → OCR prefill số tiền/ngày/NCC; gợi ý hạng mục chi theo lịch sử NCC đó |
| Phiếu nhập kho | Parse bảng kê NCC (ảnh/PDF/Excel) → prefill dòng hàng; gợi ý giá nhập từ lần trước + cảnh báo giá lệch bất thường |
| Sản phẩm/dịch vụ | Gợi ý mô tả bán hàng từ tên + ảnh; gợi ý danh mục; gợi ý giá bán từ giá vốn + biên lãi quen dùng |
| Đặt lịch/hẹn | Gợi ý khung giờ trống hợp lý (nhân viên rảnh + thói quen khách); phát hiện trùng lịch ngay khi chọn |
| Đơn hàng | Gợi ý sản phẩm theo lịch sử mua của khách đang chọn |
| Tin nhắn/nhắc nợ/nhắc lịch | AI soạn nháp theo template + ngữ cảnh khách (nợ bao nhiêu, hẹn khi nào) — người bấm gửi |
| Giao việc | Gợi ý người nhận phù hợp (đang ít việc, đúng kỹ năng/ca) |
| Hồ sơ ứng viên (tuyển dụng) | Nút "Điền từ CV": upload PDF/ảnh CV → parse họ tên/SĐT/email/học vấn/kinh nghiệm/kỹ năng → prefill form ứng viên (bản nháp); cảnh báo ứng viên trùng (SĐT/email/tên gần giống) |
| Tin tuyển dụng (JD) | Nút "AI viết mô tả công việc": nhập vị trí + yêu cầu chính + mức lương → AI sinh JD đầy đủ (mô tả công việc, yêu cầu, quyền lợi) theo giọng văn công ty — bản nháp, người tuyển dụng sửa/đăng |
| Mọi ô mô tả/ghi chú dài | Nút "Viết giúp" / "Tóm tắt lại" |

### AI trong BẢNG — danh mục điểm đặt cụ thể (chọn theo bảng app có)

| Bảng/màn | Điểm AI nhúng |
|---|---|
| Mọi bảng nghiệp vụ chính | Ô **"Hỏi AI"** trên toolbar: gõ tự nhiên "khách 3 tháng chưa quay lại" → AI dịch thành bộ lọc áp luôn vào bảng + 1 câu trả lời tổng hợp |
| Bảng có dòng bất thường | Badge cảnh báo AI trên dòng: tồn lệch kiểm kê, nợ quá hạn lâu, giá bán dưới vốn, lịch chồng chéo |
| Cột giữa/phải layout 3 cột | "Tóm tắt bản ghi này": lịch sử mua/hẹn/nợ của khách thành 1 đoạn trước khi gọi/gặp |
| Bulk bar | Chọn N dòng → "Soạn tin hàng loạt": AI viết nháp cá nhân hóa từng khách, duyệt từng tin rồi gửi qua `notify-contract.md` |
| Import Excel (wizard bước map cột) | AI tự map khi tên cột lạ/viết tắt, kèm confidence |
| Dashboard KPI | Nút "Vì sao?" trên số liệu: AI giải thích tăng/giảm từ dữ liệu thật (đúng phân quyền) |

### Luật vận hành AI

- Chạy trên **Workers AI / AI Gateway** (rẻ, cùng hạ tầng Cloudflare); mặc định model nhỏ, chỉ nâng model khi nghiệp vụ cần.
- **Mọi output AI là bản nháp**: người dùng duyệt/sửa trước khi lưu hay gửi đi (đặc biệt tin nhắn cho khách, số liệu tài chính). AI không tự ghi DB, không tự gửi tin. Ô form do AI điền phải đánh dấu nhìn thấy được (nền nhạt/icon ✨) tới khi người dùng chạm vào.
- Dữ liệu AI đọc luôn đúng phân quyền người dùng đang hỏi (như mục 1); AI không thấy gì mà người đó không thấy.
- UI: entry point thống nhất — nút AI ở header (cạnh Ctrl+K) + panel ngữ cảnh ở cột phải layout 3 cột; điểm nhúng trong form/bảng theo đúng 2 danh mục trên, không rải nút AI lung tung mỗi màn một kiểu.

## Layout 3 cột kiểu Codex (list – detail – context) — 100% màn hình BẢNG trên desktop

- **Luật cứng**: **MỌI màn hình bảng/danh sách dữ liệu trên desktop dùng 3 cột, không ngoại lệ** — khách, sản phẩm, đơn hàng, phiếu thu/chi, hợp đồng, học viên/hội viên, tồn kho, công việc, ticket/hội thoại, hàng đợi duyệt, deal, audit log… Cứ là bảng thì bấm dòng phải ra 3 cột. Chỉ các màn KHÔNG PHẢI BẢNG mới đứng ngoài: Dashboard (grid số liệu), POS (2 vùng món–giỏ), Kanban (view cột riêng — nhưng bấm thẻ mở panel chi tiết phải), Calendar (toàn màn), Settings, Login/Landing, trang in.
- **Cách chạy với bảng CRUD** (kết hợp Data Table Contract): chưa chọn dòng → bảng full-width bình thường; **bấm 1 dòng → bảng co thành cột trái** (giữ các cột chính), **chi tiết mở ở cột giữa**, **ngữ cảnh + hành động ở cột phải** — xem chi tiết KHÔNG rời trang, không drawer che bảng. FormDrawer chỉ còn dùng cho TẠO MỚI / SỬA. Nút đóng (Esc) trả bảng về full-width.
- Cấu trúc: **trái** = danh sách hẹp (~280–360px) có tìm/lọc + trạng thái, chuyển bằng phím ↑↓; **giữa** = chi tiết bản ghi (thông tin, timeline, nội dung); **phải** (~280–320px) = ngữ cảnh & hành động: thông tin liên quan, audit trail, nút bước-tiếp-theo theo trạng thái, **panel trợ lý AI** (đúng chuẩn Tích hợp AI).
- Responsive: ≥1280px đủ 3 cột; 1024–1279px → cột phải thu thành drawer bật từ cạnh; <768px → 3 màn stack tiến/lùi theo luật tách desktop/mobile của `frontend-360-contract.md`.
- Luồng hàng đợi (duyệt chứng từ, CSKH, đối soát): xử lý xong một bản ghi tự nhảy bản ghi kế tiếp, giữ mạch làm việc.

## Mã & đánh số tự động — KHÔNG bắt người dùng tự nghĩ mã

- Áp cho MỌI loại mã: mã khách, mã SP, mã đơn, số phiếu thu/chi/nhập/xuất, mã nhân viên, mã hợp đồng, mã lô, mã thẻ…
- Form tạo: ô mã **tự điền sẵn mã kế tiếp** (vd `KH-000123`) — người dùng không phải gõ, không phải nghĩ; chỉ cho sửa tay khi nghiệp vụ thật cần (nhập lại mã từ hệ thống cũ), sửa thì validate trùng ngay khi rời ô.
- Pattern cấu hình trong Settings theo từng loại: `<PREFIX>-<YYYY|YY>-<số chạy đệm 0>`, bật/tắt phần năm, độ dài số, reset theo năm.
- **Chứng từ tài chính**: số cấp lúc LƯU thật (không giữ chỗ lúc mở form — tránh lỗ số khi bỏ dở); phiếu hủy/void GIỮ NGUYÊN số, không tái sử dụng, không đánh lại — dãy số liên tục cho kế toán soi.
- Server là nơi cấp số duy nhất (atomic counter/transaction trong D1) + unique constraint; client chỉ hiển thị "mã dự kiến".
- Import Excel: dòng thiếu mã → tự sinh; dòng có mã → validate trùng trong wizard.

## Calendar view (Ngày / Tuần / Tháng)

- **Bắt buộc khi app có đặt lịch / phòng / ca / sự kiện**: 3 chế độ Ngày–Tuần–Tháng + nút "Hôm nay"; đồng bộ 2 chiều với danh sách (cùng data, cùng filter).
- Desktop: **kéo-thả dời hẹn** (confirm + audit log + tự hỏi có nhắn khách theo `notify-contract.md` không), kéo mép đổi thời lượng; bấm ô trống = tạo lịch mới prefill đúng giờ/nguồn lực.
- Màu theo trạng thái HOẶC theo nhân viên/phòng (toggle chế độ tô màu, chú giải rõ); filter theo nhân viên/phòng/chi nhánh.
- Cảnh báo trùng ngay khi kéo/tạo (nhân viên/phòng đã bận); hiện sức chứa nếu là lớp/phòng.
- Mobile: xem + bấm mở chi tiết, dời hẹn qua form (không kéo-thả); mặc định chế độ Ngày/agenda.
- Ngày lễ VN tô nhạt; nice-to-have: hiện âm lịch phụ dưới ngày dương.

## Tiện ích VN bắt buộc + niềm tin dữ liệu

- **SĐT ở mọi nơi** (bảng, chi tiết, card): bấm gọi được (`tel:`) + nút chat Zalo (`https://zalo.me/<sđt>`); desktop thêm copy 1 chạm.
- **Địa chỉ**: form nhập theo **địa giới 2 cấp mới** (tỉnh/thành → xã/phường, sau sáp nhập 2025) — dropdown dataset chuẩn + ô số nhà/đường, lưu kèm mã đơn vị; hiển thị bấm mở Google Maps.
- **Tìm không dấu**: gõ "nguyen van a" phải ra "Nguyễn Văn A" (normalize cả 2 phía); sort tên theo alphabet tiếng Việt.
- **Xuất TOÀN BỘ dữ liệu**: Settings có mục "Dữ liệu của bạn" — 1 nút xuất toàn bộ dữ liệu nghiệp vụ ra Excel nhiều sheet/zip, ghi audit. Chủ DN không sợ bị giữ data = dễ chốt hợp đồng.
- **Đối soát ngân hàng tự động [TÍCH HỢP]**: webhook tiền vào (SePay/Casso/API bank, ảnh chụp 2026-07) khớp nội dung chuyển khoản = mã đơn từ VietQR (`media-capture-contract.md`) → tự đánh dấu đã thanh toán; lệch số tiền → đưa vào hàng đợi đối soát (layout 3 cột) chờ người xác nhận.
- **Biểu đồ thống nhất**: một lib chart cho cả app (vd recharts, ảnh chụp 2026-07), màu lấy từ token, trục/tooltip format số VN qua `shared/format.ts`, có skeleton + empty state như mọi màn.

## Nice-to-have toàn app

- Saved views cho bảng.
- Density switch: Gọn/Thoải mái.
- Column visibility/pinning.
- Recent records trong Ctrl+K.
- Notifications bell.
- Activity timeline trên record.
- Comment/@mention nếu có cộng tác.
- Changelog "Có gì mới".
- Feedback/report bug widget.
- Help center và field-level help.
- First-run checklist cho admin.
- Tour coach-mark lần đầu.
- Audit log UI admin-only.
- Session management: xem thiết bị, đăng xuất phiên.
- Brute-force lockout.
- 2FA TOTP cho owner/admin.
- Export toàn bộ dữ liệu tổ chức.
- Backup/restore smoke test.
