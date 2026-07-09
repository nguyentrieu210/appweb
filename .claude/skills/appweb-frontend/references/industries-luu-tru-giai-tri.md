# Preset ngành — Họ LƯU TRÚ & GIẢI TRÍ

> Đọc kèm sổ cái `industry-design-registry.md`. Ảnh chụp 2026-07.
> Lưu ý pháp lý chung của họ này: app có dữ liệu LƯU TRÚ (khách ở qua đêm) dính nghiệp vụ khai báo
> tạm trú/lưu trú — bất biến "không xóa cứng" (RULES.md); karaoke tuân RANH GIỚI ĐẠO ĐỨC đã chốt
> (chỉ vận hành nội bộ hợp pháp).

### Nhà trọ / phòng cho thuê (`nha-tro`)
- Cảm xúc đích: rõ ràng — sòng phẳng — đâu ra đó
- Màu: primary indigo `#4338CA`, secondary slate, accent vàng nhấn (tiền); nền sáng; CẤM màu u ám (ngành hay bị nhìn "tối tăm" — app phải sáng sủa)
- Logo: ngôi nhà + cửa 1 nét trong khối tròn indigo + wordmark chắc
- Chữ & icon: sans rõ; SỐ TIỀN là nhân vật chính — tabular, to
- BottomNav: Phòng · Khách thuê · [FAB: Ghi điện nước / Lập hóa đơn] · Hóa đơn · Sự cố
- Dashboard 4 card: Phòng trống/tổng / Hóa đơn chưa thu / Điện nước chưa ghi tháng này / Sự cố đang mở
- Màn đặc thù: **lưới phòng theo tầng/dãy** (trống–ở–nợ–sửa); ghi chỉ số điện nước hàng loạt có ảnh công tơ; hóa đơn tự tính (tiền phòng + điện nước + phí); cổng khách thuê xem hóa đơn–báo sự cố
- Ngôn ngữ: "khách thuê", "phòng", "chốt điện nước", "tiền cọc"; giọng sòng phẳng thân thiện
- Demo seed: 2 dãy × 12 phòng (80% có khách, 3 nợ) + chỉ số tháng trước + 2 sự cố mở

### Căn hộ dịch vụ / cho thuê ngắn hạn (`can-ho-dv`)
- Cảm xúc đích: chỉn chu — tiện nghi — chuyên nghiệp
- Màu: primary xanh đêm `#1E3A8A`, secondary slate, accent đồng `#B08D57`; nền sáng lạnh; CẤM lòe loẹt
- Logo: tòa nhà + chìa khóa 1 nét trong khối vuông bo + wordmark thanh lịch
- Chữ & icon: sans thanh; ảnh căn hộ 16:9 đẹp
- BottomNav: Căn hộ · Booking · [FAB: Tạo booking] · Hợp đồng/HĐ điện nước · Vận hành
- Dashboard 4 card: Tỷ lệ lấp / Check-in–out hôm nay / Doanh thu tháng / Việc dọn-bảo trì hôm nay
- Màn đặc thù: lịch booking theo căn (tránh trùng); checklist dọn phòng giữa 2 khách; hợp đồng dài hạn + ngắn hạn song song; khai báo lưu trú khách
- Ngôn ngữ: "khách/cư dân", "booking", "check-in/out", "bàn giao căn"; giọng chuyên nghiệp
- Demo seed: 10 căn (7 đang ở/đặt) + lịch 2 tuần + 3 việc dọn hôm nay

### Khách sạn / homestay (`khach-san`)
- Cảm xúc đích: mến khách — đêm ngon giấc — đáng giá
- Màu: primary navy `#1E3A8A`, secondary stone, accent vàng đồng (sao/hạng phòng); nền kem sang; dark: navy trầm; CẤM màu văn phòng khô
- Logo: chìa khóa cổ điển/ngôi sao + mái nhà 1 nét trong khiên navy + wordmark có thể serif
- Chữ & icon: sans + serif điểm nhấn; hạng phòng có badge màu
- BottomNav: Sơ đồ phòng · Booking · [FAB: Đặt phòng/Walk-in] · Khách & lưu trú · Thu ngân
- Dashboard 4 card: Phòng trống đêm nay / Check-in–out hôm nay / Công suất tuần / Doanh thu ngày
- Màn đặc thù: **lịch phòng dạng timeline** (room-night, kéo để đổi phòng); giá theo mùa/cuối tuần; khai báo lưu trú (kết xuất theo mẫu); minibar + dịch vụ cộng vào phòng
- Ngôn ngữ: "quý khách", "hạng phòng", "đêm", "khai báo lưu trú"; giọng hiếu khách
- Demo seed: 16 phòng 3 hạng + booking 2 tuần (kín 65%) + 2 walk-in hôm nay

### Karaoke / lounge (`karaoke`)
- Cảm xúc đích: đêm — sôi động — kiểm soát tốt
- Màu: primary tím đêm `#5B21B6`, secondary zinc đậm, accent hồng neon `#F0ABFC` (chỉ badge/viền, chữ đen); **dark-first** (môi trường tối); light vẫn đủ dùng cho văn phòng; CẤM pastel ban ngày
- Logo: micro + nốt nhạc 1 nét phát sáng nhẹ trong khối tròn tím + wordmark đậm
- Chữ & icon: sans đậm; đồng hồ giờ hát to; trạng thái phòng màu rõ trong bóng tối
- BottomNav: Sơ đồ phòng · Order đồ · [FAB: Mở phòng] · Nhân sự ca · Thu ngân
- Dashboard 4 card: Phòng đang hát/tổng / Doanh thu ca / Giờ hát TB / Đồ uống bán chạy
- Màn đặc thù: sơ đồ phòng **tính giờ realtime** (mở/tạm dừng/chuyển phòng); order đồ về phòng; tính tiền giờ + phụ thu khung giờ; chia ca két
- Ngôn ngữ: "phòng", "giờ hát", "order", "ca"; giọng nhanh gọn. **Chỉ nghiệp vụ vận hành hợp pháp** — không tính năng liên quan tiếp viên
- Demo seed: 12 phòng (5 đang hát kèm đồng hồ chạy) + menu đồ 20 món + ca tối đang mở

### Bida / game / giải trí tính giờ (`bida-game`)
- Cảm xúc đích: chill có nhịp — công bằng giờ giấc
- Màu: primary xanh nỉ `#047857`, secondary zinc, accent vàng bi; dark-first nhẹ; CẤM hồng/pastel
- Logo: bi số 8 / tay cầm game 1 nét trong vòng tròn xanh + wordmark
- Chữ & icon: sans; đồng hồ bàn to như karaoke
- BottomNav: Sơ đồ bàn/máy · Order · [FAB: Mở bàn/máy] · Khách quen · Thu ngân
- Dashboard 4 card: Bàn/máy đang chạy / Doanh thu ca / Giờ chơi TB / Đồ nước bán kèm
- Màn đặc thù: tính giờ theo bàn/máy + giá khung giờ; gộp order đồ vào bill giờ; khách quen nạp giờ trước
- Ngôn ngữ: "bàn/máy", "giờ chơi", "nạp giờ"; giọng thoải mái
- Demo seed: 10 bàn + 6 máy (nửa đang chạy) + 5 khách nạp giờ

### Sự kiện / tiệc cưới (`su-kien`)
- Cảm xúc đích: trọng đại — không sai sót — lộng lẫy có kiểm soát
- Màu: primary đỏ rượu vang `#9F1239`, secondary stone, accent champagne `#EFE1C6`; nền kem; CẤM màu neon
- Logo: nhẫn đôi/ly chạm 1 nét trong vòng tròn vang + wordmark serif mảnh
- Chữ & icon: sans + serif tiêu đề; timeline là linh hồn
- BottomNav: Sự kiện · Báo giá · [FAB: Tạo sự kiện] · Nhà cung cấp · Thu chi
- Dashboard 4 card: Sự kiện 30 ngày tới / Báo giá chờ chốt / Công nợ khách / Việc quá hạn chuẩn bị
- Màn đặc thù: **timeline chuẩn bị ngược từ ngày G** (checklist theo mốc); báo giá gói (menu/trang trí/âm thanh); phân công đội + NCC từng hạng mục
- Ngôn ngữ: "sự kiện/tiệc", "ngày G", "hạng mục", "NCC"; giọng trang trọng chu đáo
- Demo seed: 3 sự kiện sắp tới (1 cái còn 12 ngày, 4 việc trễ) + 2 báo giá chờ + 6 NCC

### Tour / du lịch (`du-lich`)
- Cảm xúc đích: háo hức — đáng tin — trọn gói
- Màu: primary xanh biển `#0369A1`, secondary slate, accent cam hoàng hôn `#EA580C` (nút phụ CTA, đạt AA chữ trắng); nền sáng; CẤM tông văn phòng xám xịt
- Logo: núi + mặt trời/la bàn 1 nét trong vòng tròn xanh + wordmark
- Chữ & icon: sans thân thiện; ảnh điểm đến 16:9
- BottomNav: Tour & lịch khởi hành · Booking · [FAB: Tạo booking] · Khách/Đoàn · Thu chi
- Dashboard 4 card: Khởi hành 7 ngày tới / Chỗ đã bán–còn / Công nợ khách / Lợi nhuận tour tháng
- Màn đặc thù: tour có **lịch khởi hành nhiều đợt + số chỗ**; danh sách đoàn (hộ chiếu/CCCD, ăn chay, phòng đôi); chi phí tour theo hạng mục → lãi từng đoàn
- Ngôn ngữ: "khách/đoàn", "khởi hành", "chỗ", "HDV (hướng dẫn viên)"; giọng nhiệt tình chắc chắn
- Demo seed: 5 tour + 8 đợt khởi hành (1 đợt còn 3 chỗ) + đoàn 22 khách mẫu

---

## Research pack theo ngành (từ khóa research + nỗi đau phải xoáy + soi file khách)

> Dùng ở PHA 1 app-factory cùng `nghiep-vu-research-pack.md` (phương pháp chung, 5 lớp từ khóa + mổ Excel 7 lát).

| Ngành | Từ khóa research (VN + EN) | Nỗi đau phải xoáy khi phỏng vấn | Khách thường đưa file gì — soi gì |
|---|---|---|---|
| Nhà trọ | "quản lý nhà trọ excel điện nước", "mẫu hợp đồng thuê trọ", quy định đăng ký tạm trú; EN: "rental property utility billing" | Chốt điện nước cả dãy mất buổi tối; khách nợ dây dưa; khai báo tạm trú bị nhắc | Excel theo tháng mỗi sheet: soi công thức tiền điện nước bậc thang, ô tô đỏ nợ, cột cọc |
| Căn hộ DV | "quản lý căn hộ dịch vụ booking", "hợp đồng thuê ngắn hạn"; EN: "serviced apartment channel calendar housekeeping" | Trùng booking 2 kênh; dọn không kịp giờ check-in; hợp đồng dài + ngắn lẫn lộn | Excel lịch theo căn: soi màu trạng thái tự chế, sheet OTA riêng lệch nhau |
| Khách sạn | "quản lý khách sạn mini excel", "khai báo lưu trú online", nghị định lưu trú; EN: "small hotel room rack rate seasonal" | Đêm trống không nhìn ra để bán; khai lưu trú tối muộn; minibar thất thoát | Sổ đặt phòng: soi rack phòng-đêm kẻ tay, giá cuối tuần ghi chú miệng, sổ khai lưu trú riêng |
| Karaoke | "quản lý karaoke tính giờ", "phần mềm karaoke tính tiền giờ phòng"; EN: "KTV room timer billing" | Gian lận giờ (tắt sớm ghi muộn); order phòng ghi sổ tay thất lạc; chia ca két lệch | Sổ ca giấy + excel doanh thu: soi cách ghi giờ vào-ra, phụ thu khung giờ, món hay quên tính |
| Bida/game | "quản lý quán bida tính giờ", "nạp giờ khách quen"; EN: "billiard club hourly billing prepaid" | Khách quen nợ giờ nhớ miệng; giờ vàng kín bàn khách bỏ về | Sổ tính giờ tay: soi đơn giá theo khung giờ, cột nạp trước trừ dần |
| Sự kiện | "checklist tổ chức tiệc cưới", "báo giá sự kiện mẫu"; EN: "event planning timeline vendor management" | Sót hạng mục sát ngày G; NCC báo giá mỗi lần một kiểu; công nợ khách sau tiệc | Excel checklist + báo giá: soi cột deadline ngược từ ngày G, NCC quen từng hạng mục |
| Du lịch | "điều hành tour mẫu excel", "tính giá tour", quy định lữ hành; EN: "tour operator manifest costing" | Chốt đoàn xong khách rớt (hoàn tiền); chi phí tour đội không biết lãi lỗ; danh sách hộ chiếu gấp | Excel manifest đoàn + costing: soi cột phòng đôi/đơn ghép, công thức giá theo số khách bậc thang |
