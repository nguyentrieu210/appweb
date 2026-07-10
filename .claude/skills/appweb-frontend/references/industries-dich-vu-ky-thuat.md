# Preset ngành — Họ DỊCH VỤ & KỸ THUẬT

> Đọc kèm sổ cái `industry-design-registry.md`. Ảnh chụp 2026-07.
> Đặc điểm họ này: người dùng cuối hay là THỢ/TÀI XẾ dùng điện thoại ngoài hiện trường —
> nút to hơn, chữ to hơn, thao tác 1 tay, chịu được mạng yếu (PWA offline banner bắt buộc).

### Garage / sửa xe (`garage`)
- Cảm xúc đích: chắc tay — minh bạch — xe được chăm đúng
- Màu: primary than thép `#27272A`, secondary zinc, **accent cam an toàn `#EA580C`** (nút phụ + trạng thái, AA chữ trắng); nền sáng xám; CẤM pastel
- Logo: cờ lê chéo/piston 1 nét trong khiên than + wordmark in hoa chắc
- Chữ & icon: sans đậm; biển số xe hiển thị monospace trong khung
- BottomNav: Phiếu sửa · Xe & khách · [FAB: Tiếp nhận xe] · Phụ tùng · Thu ngân
- Dashboard 4 card: Xe đang sửa / Chờ phụ tùng / Doanh thu ngày / Xe đến hẹn bảo dưỡng tuần này
- Màn đặc thù: **phiếu tiếp nhận có ảnh xe 4 góc** (bằng chứng trước sửa); tiến trình sửa từng hạng mục (chờ→làm→xong) khách xem được qua link; lịch sử sửa theo BIỂN SỐ; nhắc bảo dưỡng theo km/tháng
- Ngôn ngữ: "xe/biển số", "phiếu sửa", "hạng mục", "phụ tùng", "bảo dưỡng"; giọng thợ cả tin cậy
- Demo seed: 8 xe đang sửa (3 chờ phụ tùng) + 30 phụ tùng + 5 xe đến hẹn bảo dưỡng

### Giặt là / laundry (`giat-la`)
- Cảm xúc đích: sạch thơm — đúng hẹn — không thất lạc
- Màu: primary cyan `#0E7490`, secondary slate, accent bọt trắng/xanh nhạt; nền trắng sáng; CẤM màu bẩn tối
- Logo: bong bóng xà phòng/máy giặt cửa tròn 1 nét trong vòng tròn cyan + wordmark bo tròn
- Chữ & icon: sans sáng sủa; mã đơn to (khách đọc qua điện thoại)
- BottomNav: Đơn hàng · Nhận & trả · [FAB: Tạo đơn nhận đồ] · Khách · Báo cáo
- Dashboard 4 card: Đơn đang xử lý / Trả hôm nay / Quá hẹn / Doanh thu ngày
- Màn đặc thù: đơn theo **kg + món tính riêng** (vest/chăn); tem mã đơn in dán túi; pipeline nhận→giặt→sấy/ủi→sẵn sàng→đã trả (nhắn khách khi sẵn sàng); ghi chú vết bẩn/hư hại có ảnh lúc nhận
- Ngôn ngữ: "đơn", "kg/món", "trả đồ", "giao tận nơi"; giọng nhẹ nhàng đúng hẹn
- Demo seed: 15 đơn rải pipeline (2 quá hẹn) + bảng giá kg/món + 3 đơn giao tận nơi

### Vệ sinh / dịch vụ nhà (`ve-sinh-nha`)
- Cảm xúc đích: đáng tin vào nhà — làm sạch có checklist — đúng giờ
- Màu: primary sky `#0369A1`, secondary slate, accent xanh lá tươi (hoàn thành); nền trắng; CẤM tông u tối
- Logo: ngôi nhà + tia lấp lánh 1 nét trong vòng tròn sky + wordmark
- Chữ & icon: sans thân thiện; checklist là linh hồn — checkbox to
- BottomNav: Lịch việc · Đơn dịch vụ · [FAB: Tạo đơn] · Đội thợ · Thu ngân
- Dashboard 4 card: Ca hôm nay / Đang làm tại nhà khách / Đánh giá TB tuần / Doanh thu tuần
- Màn đặc thù: điều phối đội theo ca + khu vực; **checklist từng phòng có ảnh trước–sau**; khách đánh giá sao sau ca; gói định kỳ (tuần/tháng) tự sinh lịch
- Ngôn ngữ: "ca làm", "đội/thợ", "checklist", "định kỳ"; giọng đáng tin
- Demo seed: 4 đội + 10 ca hôm nay (3 đang làm) + 5 khách gói định kỳ + ảnh trước–sau mẫu

### Vận tải / giao hàng (`van-tai`)
- Cảm xúc đích: bánh xe lăn — hàng nguyên vẹn — biết hàng đang ở đâu
- Màu: primary hổ phách đậm `#B45309`, secondary zinc đậm, accent xanh lá (đã giao); nền sáng; CẤM màu mờ nhạt khó nhìn ngoài nắng
- Logo: mũi tên + thùng hàng/bánh xe 1 nét trong khối vuông bo + wordmark đậm
- Chữ & icon: sans to đậm (tài xế nhìn khi chạy — chữ 1 nấc to hơn chuẩn); nút to 48px
- BottomNav: Chuyến hôm nay · Đơn hàng · [FAB: Tạo chuyến/đơn] · Xe & tài xế · Đối soát
- Dashboard 4 card: Chuyến đang chạy / Đơn chưa gán chuyến / Giao thành công hôm nay / COD chưa nộp
- Màn đặc thù: gán đơn vào chuyến theo tuyến; tài xế cập nhật trạng thái + **ảnh bằng chứng giao (POD)**; COD thu hộ — nộp két cuối ngày; chi phí xăng/phí cầu đường theo chuyến
- Ngôn ngữ: "chuyến", "tuyến", "POD", "COD", "đối soát"; giọng gọn như bộ đàm
- Demo seed: 3 xe + 5 tài xế + 4 chuyến hôm nay (25 đơn, 6 chưa gán) + COD 2 tài chưa nộp

### Kho vận / fulfillment (`kho-van`)
- Cảm xúc đích: chính xác từng thùng — truy được vết — nhịp nhàng
- Màu: primary indigo đậm `#3730A3`, secondary slate, accent vàng kệ hàng (nhãn vị trí, chữ đen); nền sáng; CẤM màu lẫn với nhãn an toàn kho (đỏ/vàng chỉ dành cảnh báo)
- Logo: thùng hàng đồng vị/mũi tên vào-ra trong khối vuông bo indigo + wordmark kỹ thuật
- Chữ & icon: sans; mã SKU/vị trí kệ monospace; máy quét là bạn — mọi màn có ô quét
- BottomNav: Nhập kho · Xuất kho · [FAB: Quét mã] · Tồn & kiểm kê · Báo cáo
- Dashboard 4 card: Lệnh nhập chờ / Lệnh xuất chờ soạn / SKU sắp hết / Chênh lệch kiểm kê mở
- Màn đặc thù: soạn hàng (picking) theo **lộ trình kệ tối ưu**; vị trí kệ dạng mã (A-01-03); kiểm kê cuốn chiếu theo khu; sổ kho bất biến (đã ghi không sửa — chỉ bút toán điều chỉnh)
- Ngôn ngữ: "lệnh nhập/xuất", "soạn hàng", "vị trí kệ", "kiểm kê"; giọng chuẩn xác
- Demo seed: 80 SKU trên 3 khu kệ + 4 lệnh xuất chờ soạn + 1 phiên kiểm kê dở

### Xưởng sản xuất nhỏ (`san-xuat`)
- Cảm xúc đích: ra hàng đúng hẹn — vật tư không hụt — lỗi bắt sớm
- Màu: primary thép `#334155`, secondary slate, **accent vàng an toàn `#EAB308` (chữ ĐEN)**; nền sáng; CẤM dùng vàng/đỏ trang trí (dành cho cảnh báo an toàn)
- Logo: bánh răng/khối lập phương 1 nét trong khiên thép + wordmark in hoa
- Chữ & icon: sans kỹ thuật; tiến độ % và deadline nổi bật
- BottomNav: Lệnh sản xuất · Vật tư (BOM) · [FAB: Tạo lệnh SX] · Công đoạn/QC · Giao hàng
- Dashboard 4 card: Lệnh đang chạy / Trễ hẹn / Vật tư thiếu cho lệnh tuần này / Lỗi QC tuần
- Màn đặc thù: lệnh SX theo **công đoạn có trạng thái + người phụ trách**; BOM trừ vật tư khi phát lệnh; QC chặn công đoạn (fail → quay lại); tính giá thành thực tế vs dự toán
- Ngôn ngữ: "lệnh SX", "BOM/định mức", "công đoạn", "QC"; giọng kỷ luật
- Demo seed: 5 lệnh SX (1 trễ, 1 kẹt vật tư) + BOM 3 sản phẩm + 2 lỗi QC tuần

### Nhà máy nhựa / ép nhựa (`san-xuat-nhua`)
- Cảm xúc đích: máy chạy đều — hạn giao trong tầm mắt — giá thành thật
- Màu: primary thép `#334155` (slate-700), secondary slate, **accent vàng an toàn `#EAB308` (chữ ĐEN)**; nền sáng trung tính lạnh; dark-mode: primary slate-400, sidebar tối cả 2 mode; CẤM vàng/đỏ trang trí (đỏ = quá hạn/NG, vàng = sắp chạm ngưỡng — chỉ dành cảnh báo)
- Logo: khuôn 2 nửa mở + hạt nhựa rơi (1 nét, ≤3 nét chính) trong khiên thép + wordmark in hoa; phẳng 2 màu; CẤM biểu tượng tái chế ♻ 3 mũi tên (nhầm ngành môi trường)
- Chữ & icon: sans kỹ thuật; số shot/kg/% monospace; icon outline 1.5px; deadline + tiến độ % nổi bật
- BottomNav: Ca máy · Lệnh SX · [FAB: Ghi ca] · Kho/Phế · Báo cáo
- Dashboard 4 card: Lệnh đang chạy / Đơn sắp trễ (≤3 ngày, đỏ) / Phế hôm nay (kg, % trên liệu) / Khuôn đến kỳ bảo trì
- Màn đặc thù: Báo cáo ca ≤90 giây mobile (numpad to, chip lỗi/dừng máy); lý lịch khuôn (progress shot tới mốc + timeline sự kiện); Phế→Xay→Regrind thế hệ F+1 chặn %; Lịch máy tuần kéo-thả validate lực kẹp
- Ngôn ngữ: "lệnh SX/LSX", "khuôn (alias: cối)", "liệu (alias: keo)", "shot", "phế/xay/regrind", "ca 1/ca 2"; gọi khách đặt hàng là "khách"; giọng kỷ luật xưởng, ngắn gọn
- Demo seed: 8 máy (2 chuyền) + 12 khuôn (2 sắp chạm 90% mốc) + 15 SP + BOM 2 công thức/SP chủ lực + 20 NVL (3 regrind F1/F2) + 6 đơn (1 quá hạn, 2 ≤3 ngày) + 5 LSX (2 đang chạy) + 30 báo cáo ca/7 ngày + tồn 3 kho + 2 ticket bảo trì

### Xây dựng / thi công (`xay-dung`)
- Cảm xúc đích: công trình chạy — tiền vật tư khớp — an toàn
- Màu: primary than `#1E293B`, secondary stone, **accent vàng công trường `#EAB308` (chữ đen)**; nền sáng; CẤM tông mềm yếu
- Logo: mũ bảo hộ/cần cẩu 1 nét trong khối vuông vàng-than + wordmark đậm
- Chữ & icon: sans đậm; ảnh hiện trường là bằng chứng — mọi báo cáo kèm ảnh
- BottomNav: Công trình · Nhật ký thi công · [FAB: Ghi nhật ký hôm nay] · Vật tư & chi phí · Nhân công
- Dashboard 4 card: Công trình đang chạy / Hạng mục trễ / Chi phí tháng vs dự toán / Công nợ chủ đầu tư
- Màn đặc thù: **nhật ký thi công hằng ngày có ảnh + thời tiết + nhân công**; hạng mục theo tiến độ % + nghiệm thu từng đợt; vật tư về công trình (phiếu + ảnh); tạm ứng–hoàn ứng đội
- Ngôn ngữ: "công trình", "hạng mục", "nghiệm thu", "tạm ứng", "nhật ký"; giọng công trường
- Demo seed: 3 công trình + nhật ký 2 tuần có ảnh + 2 hạng mục trễ + bảng vật tư về

### Bất động sản / môi giới (`bds`)
- Cảm xúc đích: cơ hội — chốt deal — dữ liệu là vàng
- Màu: primary xanh lục bảo đậm `#065F46`, secondary stone, accent vàng đồng (giá/hoa hồng); nền sáng sang; CẤM màu chợ
- Logo: mái nhà + chìa khóa/định vị 1 nét trong khiên xanh + wordmark tin cậy
- Chữ & icon: sans + số giá to; ảnh BĐS 16:9 chất lượng là mặt tiền
- BottomNav: Quỹ hàng (BĐS) · Khách mua/thuê · [FAB: Thêm BĐS/Khách] · Lịch dẫn xem · Deal & hoa hồng
- Dashboard 4 card: BĐS đang bán/cho thuê / Khách đang chăm / Lịch dẫn xem tuần / Deal chờ chốt–hoa hồng dự kiến
- Màn đặc thù: **matching khách ↔ BĐS** theo nhu cầu (giá/khu/loại); pipeline deal (tiếp cận→dẫn xem→đàm phán→cọc→công chứng); chia hoa hồng theo vai (đầu chủ/đầu khách)
- Ngôn ngữ: "quỹ hàng/căn", "dẫn xem", "cọc", "chốt", "hoa hồng"; giọng săn deal chuyên nghiệp
- Demo seed: 20 BĐS + 12 khách nhu cầu + 4 lịch dẫn xem tuần + 2 deal đang cọc

### Nông trại / trang trại (`nong-trai`)
- Cảm xúc đích: mùa vụ — organic — nhật ký minh bạch
- Màu: primary xanh đất `#166534`, secondary stone, accent nâu đất/vàng rơm; nền kem; CẤM màu công nghiệp lạnh
- Logo: mầm cây/lá 2 nhánh 1 nét trong vòng tròn xanh + wordmark mộc
- Chữ & icon: sans mộc mạc rõ ràng; icon thời tiết + lịch âm hữu dụng
- BottomNav: Lô/vụ nuôi trồng · Nhật ký chăm sóc · [FAB: Ghi nhật ký] · Vật tư đầu vào · Thu hoạch & bán
- Dashboard 4 card: Lô đang canh tác / Việc chăm hôm nay / Chi phí vụ này / Dự kiến thu hoạch 30 ngày
- Màn đặc thù: **nhật ký canh tác theo lô có ảnh** (truy xuất nguồn gốc — in QR cho khách quét); lịch chăm (bón/phun/tưới) tự nhắc theo giai đoạn; giá thành mỗi kg khi thu hoạch
- Ngôn ngữ: "lô/vụ", "nhật ký", "đầu vào", "thu hoạch", "truy xuất"; giọng chân chất chính xác
- Demo seed: 6 lô 2 vụ + nhật ký 3 tuần + QR truy xuất mẫu + bảng đầu vào

---

## Research pack theo ngành (từ khóa research + nỗi đau phải xoáy + soi file khách)

> Dùng ở PHA 1 app-factory cùng `nghiep-vu-research-pack.md` (phương pháp chung, 5 lớp từ khóa + mổ Excel 7 lát).

| Ngành | Từ khóa research (VN + EN) | Nỗi đau phải xoáy khi phỏng vấn | Khách thường đưa file gì — soi gì |
|---|---|---|---|
| Garage | "quy trình tiếp nhận xe sửa chữa", "phần mềm quản lý garage ô tô"; EN: "auto repair order workflow parts markup" | Khách nghi bị vẽ bệnh (thiếu ảnh bằng chứng); phụ tùng đặt về để quên; xe xong không gọi khách | Sổ sửa chữa + excel phụ tùng: soi cách ghi biển số-hạng mục, tiền công/tiền đồ tách riêng |
| Giặt là | "quản lý tiệm giặt là excel", "phần mềm giặt sấy"; EN: "laundry POS piece tracking" | Thất lạc đồ khách (đền gấp nhiều lần công giặt); khách quên lấy đồ tồn đống | Sổ nhận đồ: soi mã đơn viết tay, ký hiệu loại đồ, cột đã gọi khách |
| Vệ sinh nhà | "quản lý dịch vụ vệ sinh theo ca", "điều phối tạp vụ"; EN: "cleaning service scheduling recurring jobs" | Thợ đến trễ/không đến khách hủy luôn gói; chất lượng mỗi ca mỗi khác | Excel lịch ca theo đội: soi ca định kỳ lặp ghi tay, cột đánh giá/complaint |
| Vận tải | "quản lý đội xe giao hàng", "đối soát COD"; EN: "fleet delivery POD COD reconciliation" | COD tài xế giữ quá ngày; hàng hư không ảnh bằng chứng; xăng dầu khai khống | Excel chuyến + COD: soi cột thu hộ-đã nộp lệch ngày, định mức xăng theo tuyến |
| Kho vận | "quy trình xuất nhập kho", "sơ đồ vị trí kệ kho"; EN: "warehouse picking route bin location" | Soạn hàng chậm sai; kiểm kê lệch không truy được ai; hàng để đâu không nhớ | Excel NXT: soi mã vị trí tự chế, sheet kiểm kê chênh lệch, phiếu xuất viết tay |
| Sản xuất | "quản lý lệnh sản xuất định mức", "tính giá thành xưởng nhỏ"; EN: "small manufacturing BOM work order costing" | Vật tư hụt giữa lệnh; giá thành thật cao hơn báo giá (lỗ ngầm); QC lỗi phát hiện muộn | Excel định mức + theo dõi lệnh: soi BOM cột hao hụt %, công đoạn ghi tay ai làm |
| Xây dựng | "nhật ký thi công mẫu", "quản lý vật tư công trình", "tạm ứng hoàn ứng"; EN: "construction daily log material tracking" | Vật tư về công trình thất thoát; nhật ký ghi bù cuối tuần (mất bằng chứng); tạm ứng đội không hoàn | Excel vật tư + chấm công: soi phiếu nhập vs hóa đơn NCC, bảng công theo ngày mưa nắng |
| BĐS | "quản lý quỹ căn môi giới", "chia hoa hồng bất động sản"; EN: "real estate CRM matching commission split" | Khách trùng giữa 2 môi giới cãi hoa hồng; quỹ hàng hết hạn ký gửi không biết | Excel quỹ hàng + khách: soi cột nguồn (chính chủ/ký gửi), ngày hết hạn, ai giữ khách |
| Nông trại | "nhật ký canh tác VietGAP", "truy xuất nguồn gốc QR"; EN: "farm record keeping traceability" | Chứng nhận đòi nhật ký đầy đủ (ghi bù là rớt); giá thành mỗi vụ không bóc được | Sổ nhật ký giấy + excel chi phí: soi ngày phun-cách ly, đầu vào mua chịu đại lý |
| Nhà máy nhựa | "quản lý xưởng ép nhựa", "định mức nguyên liệu nhựa", "bảo dưỡng khuôn theo shot", "nhựa tái sinh regrind", "giá thành ép nhựa TT99"; EN: "plastics injection ERP", "mold shot counter maintenance", "regrind traceability", "OEE injection molding" | Giá thành thật từng SP (78% không biết — ITG); hạn giao bôi đỏ ≤3 ngày; phế/regrind thất thoát; khuôn hỏng vì không đếm shot; số ca về muộn cãi lương | Excel lệnh sản xuất + bảng chấm sản lượng ca + sổ kho liệu: soi định mức g/pcs + % hao hụt, cột phế 3 loại, ai đứng máy ca nào |
