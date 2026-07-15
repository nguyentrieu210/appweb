# Media & QR Contract — Ảnh chụp, chữ ký, mã QR

Đọc file này khi app có BẤT KỲ nghiệp vụ nào dính đến ảnh, file đính kèm, chữ ký, hoặc mã QR (sinh mã). Đây là hợp đồng: có nghiệp vụ tương ứng mà không làm đủ mục áp dụng thì chưa được coi là xong. Quét mã (QR camera + mã vạch 1D + súng quét) đã chuẩn hóa ở `appweb-ecosystem/references/frontend-ui.md` và mục Inventory của `screen-catalog-contract.md` — không lặp ở đây.

## Nguyên tắc chung cho mọi ảnh/file

- **Lưu trữ**: file lên R2 qua route/file service chung của app; DB chỉ lưu file key + metadata (ai upload, thời điểm, gắn bản ghi nào, loại ảnh gì). Key theo mẫu `<entity>/<record-id>/<uuid>.<ext>`. CẤM lưu base64 vào bảng nghiệp vụ.
- **Nén phía client trước khi upload**: resize cạnh dài ≤ 1600px, JPEG/WebP quality ~0.8, mục tiêu ≤ 500KB/ảnh (mạng VN yếu + quota R2). Chặn file gốc > 10MB trước khi nén. Đuôi cho phép: jpg/png/webp/heic (heic convert phía client nếu được).
- **Nguồn ảnh đủ 3 đường**: (1) camera — mobile dùng `capture="environment"` cho vật/chứng từ, `capture="user"` cho chân dung; (2) chọn file/thư viện; (3) desktop thêm kéo-thả và **paste từ clipboard (Ctrl+V)** vào vùng upload.
- **Riêng tư theo phân quyền**: ảnh đi qua API có kiểm role/row-level security hoặc signed URL TTL ngắn. KHÔNG bucket public — trừ ảnh cố ý công khai (menu QR bàn, trang truy xuất, landing).
- **Hiển thị**: thumbnail lazy-load; bấm mở lightbox xem to (zoom, swipe trên mobile, phím ←/→, đếm x/y); nhiều ảnh hiện gallery lưới. Placeholder khi chưa có ảnh: chữ cái đầu (người) / icon loại (vật) — không ảnh stock giả.
- **Xóa ảnh**: có confirm; ảnh gắn chứng từ ĐÃ CHỐT là **bất biến** — không xóa/không thay, chỉ thêm ghi chú; soft-delete bản ghi KHÔNG xóa ảnh bằng chứng (giữ cho audit).
- **Giới hạn**: mặc định ≤ 10 ảnh/bản ghi (cấu hình được); có trạng thái upload (progress/loading trên chính ô ảnh), lỗi mạng có retry.

## Điểm chụp ảnh BẮT BUỘC theo nghiệp vụ

App có nghiệp vụ ở cột trái thì ảnh ở cột giữa là bắt buộc trong BRD — không đợi khách yêu cầu:

| Nghiệp vụ | Ảnh bắt buộc | Dùng ở đâu |
|---|---|---|
| Sản phẩm / hàng hóa / món / dịch vụ | Ảnh đại diện + ảnh phụ; form tạo trên mobile chụp được ngay | Bảng (cột ảnh), POS/menu, tồn kho, tem in |
| Hồ sơ người (nhân viên, học viên, hội viên, cư dân, khách) | Chân dung, chụp tại chỗ lúc tạo hồ sơ | Avatar bảng/thẻ, chấm công đối chiếu mặt, cổng check-in |
| Phiếu thu/chi tiền mặt | Ảnh hóa đơn/biên nhận giấy đính kèm phiếu; **bắt buộc khi chi vượt ngưỡng cấu hình trong Settings** | Chi tiết phiếu, timeline, audit; bất biến sau chốt |
| Nhập kho | Ảnh hàng nhận + phiếu giấy của NCC | Phiếu nhập, đối chiếu công nợ NCC |
| Xuất kho / giao hàng | Ảnh kiện hàng lúc xuất; **proof-of-delivery**: ảnh hàng tại điểm giao | Phiếu xuất/đơn; xử tranh chấp "chưa nhận được hàng" |
| Dịch vụ có kết quả nhìn thấy (spa, sửa chữa, vệ sinh, thi công) | Cặp ảnh **trước/sau**, UI so sánh cạnh nhau hoặc slider kéo | Chi tiết ca dịch vụ, gửi khách, marketing (nếu khách đồng ý) |
| Tiếp nhận tài sản của khách (đồ giặt, máy sửa, xe, phòng bàn giao) | Ảnh tình trạng lúc nhận (vết bẩn/trầy/hư) + ghi chú | Đối chiếu lúc trả — chống đổ lỗi hai chiều |
| Sự cố / báo hỏng / vi phạm | ≥ 1 ảnh bắt buộc trong form báo cáo | Ticket sự cố, kanban việc sửa |
| Chấm công / điểm danh từ xa (làm việc hiện trường) | Selfie + tọa độ GPS đính bản ghi công | Bảng công, chống chấm hộ |
| Nghiệm thu việc được giao | Ảnh kết quả đính thẻ việc trước khi chuyển "Xong" (bật/tắt theo loại việc) | Kanban việc, duyệt nghiệm thu |

## Chữ ký điện tử (ký tay trên màn hình)

- Nghiệp vụ **bàn giao / nhận tiền / nhận hàng / nghiệm thu / hợp đồng nội bộ**: có signature pad (canvas vẽ bằng ngón tay/chuột) → xuất PNG nền trong suốt → lưu R2 gắn chứng từ, đối xử như ảnh bằng chứng (bất biến sau chốt).
- Bản in phiếu hiện chữ ký đã ký + tên người ký + thời điểm.
- Ký xong mới cho chốt chứng từ nếu BRD đánh dấu bước ký là bắt buộc.

## QR — SINH mã (không chỉ quét)

Dùng MỘT helper sinh QR chung toàn app (lib nhẹ vd `qrcode`, ảnh chụp 2026-07) + component `QrCard` chuẩn: QR + tiêu đề + nút In / Tải PNG / Copy link.

1. **VietQR thanh toán — BẮT BUỘC khi app có thu tiền**: nút "QR chuyển khoản" ở hóa đơn/POS/nhắc nợ, sinh QR chuẩn VietQR (EMVCo/NAPAS): BIN + số tài khoản lấy từ Settings, **số tiền và nội dung tự điền** (nội dung = mã đơn/mã KH để đối soát khớp tự động). QR hiện to (màn quay về khách ở POS) + có trên bản in hóa đơn. PHA 5 dùng builder + vector CRC đã test trong `C:\AppWeb\templates\domain-kits\pos-payments-printing\CONTRACT.md`; dữ liệu tài khoản vẫn lấy từ Settings/secret layer của app, không hardcode vào kit/source.
2. **QR check-in/điểm danh**: QR của cơ sở/lớp/sự kiện in ra dán cửa (chặn quét trùng 1 lượt/ngày — mẫu thật: app NgocAnh, ảnh chụp 2026-07); QR cá nhân trên thẻ hội viên/nhân viên.
3. **QR trên MỌI phiếu in** (phiếu thu/chi, phiếu nhập/xuất, tem đơn, tem sản phẩm): quét là mở đúng bản ghi số — đối chiếu giấy ↔ hệ thống. Route mở từ QR dùng token ngẫu nhiên, không dùng id đếm được.
4. **QR chia sẻ công khai**: menu bàn cho quán (mỗi bàn 1 QR kèm mã bàn), link khách tự tra cứu đơn/lịch hẹn, form đăng ký/tập thử.
5. **QR truy xuất nguồn gốc**: tem lô/sản phẩm mở trang công khai lịch sử (nông trại VietGAP, thực phẩm).

## OCR & Parse tập tin — gợi ý điền (AI intake, nối mục Tích hợp AI của screen-catalog)

Luật chung: **mọi form nhập liệu có nguồn gốc giấy tờ/file thật phải có nút "Điền từ ảnh/tệp"** — chụp/kéo-thả/paste vào là ra bản nháp đã điền sẵn; ô do AI điền đánh dấu nhìn thấy được (nền nhạt/icon ✨) chờ người kiểm rồi lưu. Trường AI không chắc (confidence thấp/ảnh mờ) → ĐỂ TRỐNG, không đoán bừa.

Nguồn phải hỗ trợ:

| Nguồn | Parse ra gì |
|---|---|
| Ảnh CCCD | Hồ sơ người: họ tên, ngày sinh, địa chỉ… (chuẩn jsqr có sẵn) |
| Ảnh hóa đơn/biên nhận giấy | Phiếu chi: số tiền, ngày, tên NCC, hạng mục gợi ý |
| Ảnh danh thiếp | Khách hàng mới: tên, SĐT, email, công ty |
| Ảnh/PDF bảng kê NCC | Dòng hàng phiếu nhập kho: tên hàng, SL, đơn giá |
| **Text dán từ Zalo/Messenger** | Khách nhắn "danh sách 20 bạn lớp A: Lan 09xx, Minh 09xx…" → parse thành 20 bản ghi nháp (tên + SĐT), duyệt hàng loạt rồi lưu |
| Excel/CSV | Đi qua wizard nhập của `data-table-contract.md` (AI hỗ trợ map cột lạ) |
| Ảnh đồng hồ điện/nước | Chỉ số kỳ này (app lưu trú/căn hộ) — kèm ảnh làm bằng chứng |

- Điểm áp dụng BẮT BUỘC khi app có nghiệp vụ tương ứng: tạo khách nhanh từ danh thiếp/tin nhắn dán; phiếu chi từ ảnh hóa đơn; nhập kho từ bảng kê; hồ sơ từ CCCD; chỉ số điện nước từ ảnh.
- Kỹ thuật: Workers AI (vision/OCR) qua AI Gateway; mọi kết quả là bản nháp theo luật AI; log các ca parse sai để chỉnh prompt.

## Nice-to-have media

- Watermark thời gian + tên app lên ảnh bằng chứng khi xuất/in.
- Chế độ "kiểm kê liên tục": quét mã → chụp ảnh → tự nhảy dòng tiếp theo, một tay làm hết.
- Xuất zip toàn bộ ảnh của một bản ghi/chứng từ.
- Video ngắn ≤ 30s cho báo sự cố (nén client, trần 20MB) — chỉ khi nghiệp vụ thật cần, không mặc định.

## Checklist BRD (điền khi viết BRD)

- [ ] Rà bảng "Điểm chụp bắt buộc": nghiệp vụ nào của app dính → liệt kê từng điểm chụp, ảnh bắt buộc hay tùy chọn.
- [ ] Ngưỡng tiền bắt buộc đính ảnh chứng từ (Settings, có default).
- [ ] Có bước ký tay không? Ở chứng từ nào?
- [ ] QR nào áp dụng: VietQR (BIN/STK trong Settings)? check-in? phiếu in? chia sẻ? truy xuất?
- [ ] Ma trận quyền xem/sửa/xóa ảnh theo role (viewer chỉ xem).
- [ ] Ước dung lượng R2/tháng với số ảnh dự kiến sau nén.
