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

- Label, value, delta hoặc mô tả.
- Icon.
- Click action.
- Skeleton lúc loading.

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
- Tabs/sections: Thông tin, Lịch sử/Audit, Tệp/Ảnh, Liên quan.
- Timeline trạng thái nếu entity có workflow.
- Nút bước tiếp theo.

Nếu record chỉ cần sửa nhanh, dùng drawer thay page.

## Settings

Không dồn thành một trang dài.

Nhóm chuẩn:

- Tổ chức: tên app, logo, màu, chi nhánh, thông tin hóa đơn.
- Cá nhân: hồ sơ, đổi mật khẩu, theme, ngôn ngữ.
- Người dùng & phân quyền: users, roles, permission matrix.
- Bảo mật: phiên đăng nhập, 2FA nếu có, brute-force, audit.
- Thông báo: in-app/email, digest.
- Tích hợp: email, payment, webhooks, import/export.
- PWA & thiết bị: cài app, cập nhật bản mới, cache/offline.

Mobile: dùng list settings + route con hoặc accordion rõ, không form khổng lồ.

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
- Mỗi trạng thái có action inline rõ trong bảng đơn.
- Hủy/void bắt buộc lý do.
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
