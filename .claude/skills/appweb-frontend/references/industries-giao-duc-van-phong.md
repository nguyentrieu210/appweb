# Preset ngành — Họ GIÁO DỤC & VĂN PHÒNG

> Đọc kèm sổ cái `industry-design-registry.md`. Ảnh chụp 2026-07.
> Họ này có 2 người dùng song song: người quản (desktop) và phụ huynh/học viên/nhân viên (mobile portal) —
> luôn hỏi BRD xem có cổng phụ (portal) không trước khi chốt BottomNav.

### Trung tâm ngoại ngữ (`trung-tam-ngoai-ngu`)
- Cảm xúc đích: tiến bộ thấy được — chuyên nghiệp — phụ huynh yên tâm
- Màu: primary xanh dương `#1D4ED8`, secondary slate, accent vàng nắng (badge sao/điểm, chữ đen); nền sáng; CẤM tông hàn lâm xám xịt (đây là dịch vụ, không phải trường công)
- Logo: quyển sách mở + bóng chat/ngôi sao 1 nét trong vòng tròn xanh + wordmark; tránh mũ cử nhân sáo mòn cho trung tâm trẻ em
- Chữ & icon: sans thân thiện; điểm số + tỷ lệ chuyên cần dạng badge màu
- BottomNav: Lớp học · Học viên · [FAB: Điểm danh hôm nay] · Học phí · Phụ huynh/Thông báo
- Dashboard 4 card: Lớp hôm nay / Học viên vắng hôm nay / Học phí quá hạn / Học viên sắp hết khóa (re-enroll)
- Màn đặc thù: điểm danh theo buổi (có lý do vắng, tự nhắn phụ huynh); học phí theo KHÓA (đóng trước N buổi, trừ dần, cảnh báo sắp hết); xếp lớp theo trình độ + giáo viên; portal phụ huynh xem điểm danh/nhận xét
- Ngôn ngữ: "học viên/con", "phụ huynh", "khóa/buổi", "điểm danh", "tái tục"; giọng nhà giáo dịch vụ
- Demo seed: 8 lớp + 60 học viên (5 sắp hết khóa, 3 nợ phí) + điểm danh 2 tuần + 10 nhận xét mẫu

### Trung tâm thể thao / năng khiếu (`trung-tam-nang-khieu`)
- Cảm xúc đích: khỏe — vui — chuyên cần được thưởng
- Màu: primary cam `#C2410C`, secondary slate, accent xanh lá (đạt chuẩn); nền sáng; CẤM tông nghiêm nghị
- Logo: hình người vươn tay/quả bóng theo bộ môn 1 nét trong vòng tròn cam + wordmark khỏe
- Chữ & icon: sans đậm vui; bảng xếp hạng chuyên cần có huy hiệu
- BottomNav: Check-in QR · Học viên · [FAB: Điểm danh/Check-in] · Bộ môn & lớp · Học phí
- Dashboard 4 card: Check-in hôm nay / HV active tháng / Thẻ sắp hết hạn / Xếp hạng chuyên cần tháng
- Màn đặc thù: **check-in QR tự phục vụ** (chặn trùng 1 lượt/ngày/bộ môn — mẫu thật: app NgocAnh); form tập thử cho khách mới; xếp hạng chuyên cần cuối tháng để khen thưởng
- Ngôn ngữ: "học viên/VĐV nhí", "bộ môn", "check-in", "thẻ tháng/quý"; giọng cổ vũ
- Demo seed: 3 cơ sở + 4 bộ môn + 80 HV + check-in 30 ngày + bảng xếp hạng tháng

### Mầm non / giữ trẻ (`mam-non`)
- Cảm xúc đích: an toàn tuyệt đối — ấm áp — ba mẹ nhìn thấy con
- Màu: primary xanh ngọc `#047857`, secondary stone ấm, accent vàng nắng + hồng đào (chỉ trang trí nền nhạt); nền kem; mọi khối bo tròn hết cỡ (ngoại lệ radius); CẤM đỏ cảnh báo tràn lan (gây lo lắng)
- Logo: mặt trời cười/khối xếp hình 1 nét trong vòng tròn xanh + wordmark bo tròn; linh vật đơn giản ĐƯỢC PHÉP (ngoại lệ duy nhất)
- Chữ & icon: sans tròn đầy; ảnh hoạt động của bé là nội dung chính portal
- BottomNav: Lớp & bé · Điểm danh đón-trả · [FAB: Gửi ảnh/nhận xét hôm nay] · Học phí & suất ăn · Phụ huynh
- Dashboard 4 card: Bé có mặt/tổng / Chưa ai đón (sau giờ) / Học phí tháng chưa đóng / Sự kiện tuần này
- Màn đặc thù: **điểm danh ĐÓN–TRẢ có ảnh người đón** (an toàn số 1 — chỉ trả bé cho người đăng ký); nhật ký ngày của bé (ăn/ngủ/hoạt động + ảnh) gửi phụ huynh; thực đơn tuần; thu học phí + tiền ăn theo ngày nghỉ
- Ngôn ngữ: "bé/con", "cô", "ba mẹ", "đón–trả", "nhật ký ngày"; giọng ấm như cô giáo
- Demo seed: 4 lớp + 45 bé + nhật ký 1 tuần có ảnh + danh sách người đón được phép + thực đơn tuần

### Luyện thi / gia sư (`luyen-thi`)
- Cảm xúc đích: điểm số tăng — lộ trình rõ — kỷ luật
- Màu: primary indigo đậm `#3730A3`, secondary slate, accent xanh lá (đạt mục tiêu); nền sáng; CẤM màu mè trẻ con (học sinh cấp 2-3 muốn được coi là lớn)
- Logo: mũi tên đi lên xuyên qua bia mục tiêu/đỉnh núi 1 nét trong khối vuông bo + wordmark quyết đoán
- Chữ & icon: sans; đồ thị điểm qua từng bài test là linh hồn
- BottomNav: Lớp/Ca kèm · Học sinh · [FAB: Nhập điểm bài test] · Lộ trình & đề · Học phí
- Dashboard 4 card: Ca hôm nay / Điểm TB tiến bộ tháng / HS chững lại (điểm giảm 2 bài liên tiếp) / Học phí quá hạn
- Màn đặc thù: **đồ thị điểm từng học sinh theo thời gian** vs mục tiêu (đỗ trường X cần Y điểm); kho đề + giao bài về nhà có hạn nộp; báo cáo tháng gửi phụ huynh tự sinh
- Ngôn ngữ: "học sinh", "bài test", "lộ trình", "mục tiêu", "ca kèm"; giọng huấn luyện viên
- Demo seed: 25 HS + 6 bài test/HS (vài em đang tụt) + 3 lộ trình mục tiêu + kho 20 đề

### Kế toán / dịch vụ thuế (`ke-toan-dich-vu`)
- Cảm xúc đích: đúng hạn — không sai số — bảo mật
- Màu: primary xanh két `#1E40AF`, secondary slate, accent vàng đồng (deadline); nền trắng lạnh; CẤM màu vui nhộn
- Logo: lá chắn + dấu check/sổ cái 1 nét trong khiên xanh + wordmark nghiêm chỉnh
- Chữ & icon: sans; số tabular; deadline đếm ngược đỏ dần khi cận
- BottomNav: Khách hàng (DN) · Deadline tờ khai · [FAB: Tạo việc/tờ khai] · Chứng từ · Phí dịch vụ
- Dashboard 4 card: Tờ khai đến hạn 7 ngày / Chứng từ khách chưa nộp / Việc đang trễ / Phí dịch vụ chưa thu
- Màn đặc thù: **lịch deadline thuế tự sinh theo loại hình DN** (tháng/quý/năm — GTGT, TNCN, BHXH…); theo dõi chứng từ khách nộp thiếu (nhắc qua Zalo); mỗi khách 1 hồ sơ số (giấy phép, chữ ký số, tài khoản thuế)
- Ngôn ngữ: "khách/DN", "tờ khai", "kỳ", "chứng từ", "hạn nộp"; giọng chuẩn xác đáng tin
- Demo seed: 18 DN khách (3 loại hình) + lịch deadline quý này + 4 khách thiếu chứng từ

### Văn phòng luật / công chứng (`van-phong-luat`)
- Cảm xúc đích: uy nghiêm — kín kẽ — theo vụ đến cùng
- Màu: primary than `#0F172A`, secondary stone, accent vàng đồng `#A16207`; nền trắng ngà; CẤM màu tươi
- Logo: cán cân/cột trụ 1 nét màu vàng đồng trên nền than + wordmark serif
- Chữ & icon: sans + serif tiêu đề; timeline vụ việc trang trọng
- BottomNav: Vụ việc · Khách hàng · [FAB: Tạo vụ việc] · Lịch hẹn & phiên · Phí & tạm ứng
- Dashboard 4 card: Vụ đang xử lý / Phiên/hẹn tuần này / Hạn tố tụng 14 ngày tới / Phí chưa thu
- Màn đặc thù: hồ sơ VỤ VIỆC theo timeline (mốc tố tụng có nhắc HẠN — lỡ hạn là thảm họa nghề); kho tài liệu theo vụ (phân quyền chặt); tính phí theo giờ hoặc trọn vụ + tạm ứng
- Ngôn ngữ: "vụ việc", "thân chủ", "mốc tố tụng", "tạm ứng"; giọng pháp lý trang trọng
- Demo seed: 10 vụ (2 có hạn trong 14 ngày) + timeline mẫu + bảng phí giờ

### Điều hành nội bộ công ty (`dieu-hanh-noi-bo`)
- Cảm xúc đích: việc chạy — ai làm gì rõ — tiền vào ra minh bạch
- Màu: primary indigo `#4F46E5`, secondary slate, accent hổ phách (chờ duyệt); nền sáng; CẤM cá tính ngành (đây là công cụ đa ngành — trung tính)
- Logo: 3 khối vuông xếp/dấu check trong khối bo + wordmark gọn (thường lấy logo công ty khách — brand khách THẮNG)
- Chữ & icon: sans trung tính; kanban + bảng là chủ đạo
- BottomNav: Việc của tôi · Giao việc · [FAB: Giao việc mới] · Thu chi · Báo cáo
- Dashboard 4 card: Việc quá hạn / Việc chờ duyệt / Thu chi tháng / Công nợ mở
- Màn đặc thù: kanban việc theo người/phòng (mẫu thật: app DieuHanh, GiaoViecPhongKham); duyệt 2 cấp (đề xuất → duyệt); thu chi gắn việc/dự án
- Ngôn ngữ: "việc", "deadline", "người phụ trách", "đề xuất/duyệt"; giọng công sở gọn
- Demo seed: 20 việc 4 trạng thái + 3 phòng ban + sổ thu chi tháng

### Nhân sự – Chấm công – Tiền lương (`nhan-su`) — thêm 2026-07-10 (phân hệ Kairo Platform, derive theo §5)
- Cảm xúc đích: công bằng nhìn thấy được — riêng tư tuyệt đối với lương — đúng luật không phải nhớ
- Màu: primary teal `#0F766E` (tin cậy + nhân văn, không trùng xanh dương KeToan), secondary slate, accent amber (CHỈ cảnh báo hạn HĐ/trần OT); nền sáng; CẤM đỏ tràn lan trên màn lương (gây hoang mang)
- Logo: chữ K + icon người/đồng hồ 1 nét trong vòng tròn teal + wordmark
- Chữ & icon: sans gọn; số tiền lương luôn kèm nút mắt che/mở `••••`; ký hiệu công 1 chữ (X/P/K/O…) dạng chip màu
- BottomNav (employee PWA): Chấm công · Công của tôi · [FAB: Chấm công] · Đơn từ · Phiếu lương
- Dashboard 4 card (owner/hr desktop): Hôm nay đi làm/vắng/muộn / Đơn chờ duyệt / HĐ & thử việc sắp hết hạn / Kỳ lương hiện tại (đang ở bước nào)
- Màn đặc thù: bảng công LƯỚI NV×31 ô ký hiệu (sửa ô = form điều chỉnh có duyệt, không sửa thẳng); xếp ca kéo-thả 3 ca 4 kíp; kỳ lương 3 cột diễn giải 13 bước gross→net; timeline version tham số pháp lý (BHXH/TNCN/LTT); phiếu lương mobile che số đến khi chạm
- Ngôn ngữ: "công" (không "workday"), "kíp", "chốt công", "kỳ lương", "truy thu/truy lĩnh"; giọng C&B chuẩn xác
- Demo seed: 2 phòng + 2 tổ + 15 NV (3 thử việc, 1 sắp hết HĐ) + phân ca 1 tháng + log công 2 tuần + 1 kỳ lương nháp

### CLB / cộng đồng (`cau-lac-bo`)
- Cảm xúc đích: thuộc về — sinh hoạt đều — quỹ minh bạch
- Màu: primary đỏ hồng đậm `#BE123C`, secondary stone, accent vàng ấm; nền sáng; CẤM tông doanh nghiệp khô
- Logo: vòng người nắm tay/ngọn lửa 1 nét trong vòng tròn + wordmark thân thiện
- Chữ & icon: sans ấm; ảnh sinh hoạt là nội dung sống
- BottomNav: Thành viên · Sự kiện/Buổi sinh hoạt · [FAB: Tạo sự kiện/Điểm danh] · Quỹ · Thông báo
- Dashboard 4 card: Thành viên active / Sự kiện sắp tới / Quỹ hiện có / Hội phí chưa đóng
- Màn đặc thù: điểm danh buổi sinh hoạt; **sổ quỹ công khai cho thành viên xem** (thu hội phí — chi hoạt động); đăng ký tham gia sự kiện
- Ngôn ngữ: "thành viên/anh chị em", "buổi sinh hoạt", "quỹ", "hội phí"; giọng cộng đồng
- Demo seed: 40 thành viên + 3 sự kiện sắp tới + sổ quỹ 3 tháng minh bạch

### ⚠️ Đặc khu: công quyền / công an (`cong-quyen`)
- KHÔNG phải preset bán lẻ — app công an/phường xã (CSDB, QuanLyLuuTru) theo kênh riêng, cấm bán lặp tự do, bất biến dữ liệu cư dân (RULES.md).
- Nếu buộc làm UI: primary navy đậm `#172554`, accent vàng huy hiệu `#A16207`, logo khiên + ngôi sao, giọng hành chính chuẩn mực, không icon vui.

---

## Research pack theo ngành (từ khóa research + nỗi đau phải xoáy + soi file khách)

> Dùng ở PHA 1 app-factory cùng `nghiep-vu-research-pack.md` (phương pháp chung). Từ khóa VN tìm nghiệp vụ
> bản địa (thông tư, mẫu sổ sách, group Facebook nghề); từ khóa EN tìm best practice phần mềm quốc tế.

| Ngành | Từ khóa research (VN + EN) | Nỗi đau phải xoáy khi phỏng vấn | Khách thường đưa file gì — soi gì |
|---|---|---|---|
| Ngoại ngữ | "quản lý trung tâm ngoại ngữ excel", "quy trình tái tục học viên", tên đối thủ (Mona, Faceworks); EN: "language center management workflow", "student retention LMS" | Rơi rớt học viên cuối khóa (tái tục); phụ huynh không thấy tiến bộ; thu học phí lệch buổi học bù | Excel DS học viên theo lớp + sổ thu học phí: soi cột "buổi còn lại" tính tay, ghi chú học bù, tô màu nợ phí |
| Năng khiếu/thể thao | "quản lý lớp năng khiếu", "điểm danh QR học viên"; EN: "class attendance QR kiosk", "membership check-in" | Điểm danh tay sai sót; cha mẹ nghi ngờ số buổi; thẻ hết hạn không ai nhắc | Excel điểm danh theo tháng (ma trận HV×ngày đánh X): soi quy tắc X/vắng/bù, cột thẻ hết hạn |
| Mầm non | "phần mềm quản lý mầm non", "sổ liên lạc điện tử", nghị định trường tư; EN: "childcare daily report app", "pickup authorization" | AN TOÀN đón-trả (ai được đón bé); ba mẹ muốn thấy con trong ngày; tính tiền ăn theo ngày nghỉ | Sổ điểm danh + sổ thu tiền ăn: soi cách trừ ngày nghỉ, danh sách người đón viết tay |
| Luyện thi | "quản lý lớp luyện thi excel", "theo dõi điểm học sinh"; EN: "tutoring progress tracking", "test score analytics" | Không chứng minh được tiến bộ → phụ huynh nghỉ; giáo viên quên giao/chấm bài | Excel bảng điểm các bài test: soi cách tính TB, cột mục tiêu trường, ghi chú "chững" |
| Kế toán DV | "lịch nộp tờ khai thuế 2026", "quản lý khách hàng đại lý thuế", thông tư 80/40; EN: "tax practice management deadlines" | LỠ HẠN tờ khai (phạt tiền, mất khách); đòi chứng từ khách mãi không nộp | Excel DS khách + sheet deadline: soi công thức ngày hạn theo loại hình, cột trạng thái chứng từ, ai phụ trách |
| Luật | "quản lý hồ sơ vụ việc luật sư", "thời hiệu tố tụng"; EN: "legal case management deadlines", "matter billing" | Lỡ mốc tố tụng; tài liệu vụ phân tán; phí giờ không ghi kịp | Word/Excel theo vụ: soi cấu trúc thư mục vụ việc, sheet chấm công giờ theo vụ |
| Điều hành nội bộ | "giao việc nội bộ excel", "quy trình duyệt chi"; EN: "task management approval workflow SME" | Việc giao miệng rồi quên; chi tiền không ai duyệt; sếp không thấy tổng thể | Excel giao việc + sổ thu chi: soi cột người làm/deadline/trạng thái, quy tắc duyệt ngầm (ai ký nháy) |
| CLB | "quản lý quỹ câu lạc bộ minh bạch", "điểm danh sinh hoạt"; EN: "club membership dues tracking" | Quỹ bị nghi ngờ; thành viên rơi rớt không ai biết | Excel quỹ thu chi + DS thành viên: soi kỳ thu hội phí, cách công khai số dư |
