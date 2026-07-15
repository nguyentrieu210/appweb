# Print Contract — In ấn AppWeb

Đọc khi app có BẤT KỲ thứ gì cần in: hóa đơn POS, phiếu thu/chi/nhập/xuất, hợp đồng, báo giá, tem mã vạch. In là điểm chạm giấy tờ duy nhất giữa app và khách của khách — in xấu/lệch khổ là mất mặt chủ tiệm ngay ngày đầu.

## Nguyên tắc chung

- In qua trình duyệt: route in riêng `/print/<loại>/<id>` render đúng bản in rồi tự `window.print()`; không đòi driver/phần mềm cài thêm. Nút In mở tab/iframe ẩn, không phá trang đang làm việc.
- CSS in dùng `@page { size: <khổ>; margin: <lề> }` + `@media print`; mọi phần tử ngoài bản in (nav, nút, toast) phải `print:hidden`. Không đem màu nền đậm vào bản in — mặc định đen trắng an toàn (máy in nhiệt và laser đen trắng là đa số).
- Thông tin tổ chức (logo, tên, địa chỉ, SĐT, mã số thuế nếu có) lấy từ Settings — không hardcode.
- Mọi phiếu in có **QR mở bản ghi số** + **số chứng từ tự sinh** (theo chuẩn `screen-catalog-contract.md` mục Mã & đánh số) + tiền có dòng **đọc số thành chữ** ("Bằng chữ: Một triệu hai trăm nghìn đồng").
- Test bắt buộc bằng print preview đúng khổ trước khi coi là xong; chữ không bị cắt mép, không tràn dòng.
- Nếu khách cần printer bridge/in tự động ngoài `window.print()`, dùng DTO + transport trong `C:\AppWeb\templates\domain-kits\pos-payments-printing\CONTRACT.md`: job có `idempotencyKey`, timeout, kiểm `response.ok`; không tự retry mù vì có thể in trùng. Secret/địa chỉ máy in ở provider layer, không nằm trong job hay bundle công khai.

## 1. Hóa đơn máy in nhiệt 58mm / 80mm (POS bắt buộc)

- Khổ chọn trong Settings (58 hoặc 80mm); CSS `@page { size: 80mm auto; margin: 0 }`, width container đúng mm.
- Bố cục từ trên xuống: logo đen trắng (tùy chọn) → tên cửa hàng + địa chỉ + SĐT → tiêu đề "HÓA ĐƠN" + số HĐ + ngày giờ + thu ngân → bảng món (Tên / SL / Đ.giá / T.tiền — tên dài xuống dòng, không cắt) → Tạm tính / Giảm / **TỔNG (to, đậm)** / Khách đưa / Tiền thừa → **VietQR chuyển khoản** (theo `media-capture-contract.md`) → dòng cảm ơn tùy chỉnh từ Settings → khoảng trắng 8-10mm cuối để xé/cắt giấy.
- Font: đơn sắc, 12-13px, số tiền tabular; không icon màu, không ảnh nền.
- Settings POS: bật/tắt **in tự động ngay sau thanh toán**; số liên in (1-2).

## 2. Phiếu A4 / A5 (chứng từ, hợp đồng, báo giá)

- Khổ A5 ngang/dọc cho phiếu thu-chi-nhập-xuất (tiết kiệm giấy, quen mắt kế toán); A4 cho hợp đồng/báo giá/báo cáo.
- Bố cục: header (logo trái, thông tin tổ chức, số phiếu + QR phải) → tiêu đề phiếu (PHIẾU THU / PHIẾU NHẬP KHO…) → nội dung dạng bảng hoặc trường: đối tượng (khách/NCC), lý do, bảng hàng hóa nếu có, tổng tiền + bằng chữ → khu **chữ ký 2-3 bên** (Người lập / Người nhận / Thủ trưởng — in kèm chữ ký điện tử đã ký theo `media-capture-contract.md`) → footer: trang X/Y, thời điểm in, người in.
- Báo cáo/bảng dài: lặp lại header bảng mỗi trang (`thead { display: table-header-group }`), không cắt ngang một dòng.

## 3. Tem mã vạch / tem QR

- Khổ mặc định 35×22mm (cuộn tem phổ biến), cấu hình được khổ khác trong Settings; nội dung tem: tên SP (1-2 dòng, tự co chữ), giá bán, barcode 1D hoặc QR (chọn theo loại máy quét khách dùng).
- **In hàng loạt**: từ bảng sản phẩm chọn nhiều dòng (bulk) → "In tem" → hỏi số tem mỗi SP → render lưới tem đúng khổ, mỗi tem một ô, ngắt trang đúng vị trí cắt.
- Tem đơn hàng (giao/giặt là/F&B): mã đơn + tên khách + QR mở đơn — in ngay khi tạo đơn nếu bật.

## Checklist BRD in ấn

- [ ] App có POS/thu tiền → hóa đơn nhiệt (khổ nào?) + in tự động sau thanh toán?
- [ ] Chứng từ nào cần bản in A4/A5? Ai ký?
- [ ] Có hàng hóa/tem? Khổ tem? In hàng loạt từ đâu?
- [ ] Settings: logo in, dòng cảm ơn, khổ giấy, số liên.
- [ ] Mọi bản in có số chứng từ + QR + tiền bằng chữ.
