# Research nghiệp vụ chuẩn ngành — phương pháp PHA 1 (không nông cạn)

> Dùng ở PHA 1 của `app-factory` (và PHA 1 `saas-platform` khi hợp). Mục tiêu: sau research phải nói được
> **nghiệp vụ chuẩn của ngành + nỗi đau xếp hạng + mô hình dữ liệu ngầm trong file khách** — không phải
> một bản tóm tắt Wikipedia. Từ khóa CỤ THỂ theo ngành: xem bảng "Research pack" cuối mỗi file
> `industries-*.md` trong `appweb-frontend/references/` — file này là PHƯƠNG PHÁP chung.

## 1. Công thức từ khóa (chạy đủ 5 lớp, VN trước EN sau)

Vì sao 5 lớp: mỗi lớp trả về một LOẠI sự thật khác nhau — thiếu lớp nào thì BRD hổng đúng chỗ đó.

| Lớp | Khuôn từ khóa | Trả về sự thật gì |
|---|---|---|
| 1. Nghiệp vụ bản địa | "`<ngành>` quy trình vận hành", "`<ngành>` file excel quản lý mẫu", "mẫu sổ `<nghiệp vụ>`" | Cách người VN đang LÀM THẬT (mẫu sổ, thói quen, thuật ngữ) |
| 2. Pháp lý & chuẩn | "thông tư/nghị định `<ngành>` `<năm hiện tại>`", "quy định `<nghiệp vụ>` mới nhất" | Ràng buộc bắt buộc (hạn nộp, mẫu biểu, dữ liệu phải lưu) — sai là app vô dụng |
| 3. Đối thủ | "phần mềm `<ngành>` tốt nhất", "so sánh `<đối thủ A>` vs `<đối thủ B>`", "review `<đối thủ>` chê" | Chuẩn tính năng thị trường + CHỖ ĐỐI THỦ BỊ CHÊ (mỏ vàng khác biệt hóa) |
| 4. Tiếng người dùng | site:facebook.com groups / forum "`<ngành>` khổ nhất", "`<ngành>` mất tiền vì" | Nỗi đau bằng ngôn ngữ thật của chủ cơ sở (dùng lại nguyên văn khi viết BRD/bán hàng) |
| 5. Best practice quốc tế | EN: "`<industry>` management software workflow", "`<industry>` SOP best practices", "`<industry>` KPI dashboard" | Mô hình dữ liệu + màn hình chuẩn quốc tế để đối chiếu (đừng bê nguyên — lọc qua lớp 1-2) |

Kỷ luật: đủ chỉ tiêu 10 nguồn của PHA 1, nhưng **10 nguồn rải trên 5 lớp** (mỗi lớp ≥ 1) mới đạt —
10 bài "top phần mềm" cùng một lớp là research rởm. Ghi Nhật ký tra cứu: nguồn nào → rút ra sự thật gì.

Lưu ý về bảng "Research pack" trong `industries-*.md`: đó là **hạt giống gợi ý, KHÔNG chắc phủ đủ 5 lớp**
(nhiều dòng thiếu lớp 4 tiếng-người-dùng, lớp 2 không ghi số hiệu văn bản). Kế hoạch research của bạn vẫn
phải TỰ phủ đủ 5 lớp theo khuôn trên — dòng nào bảng thiếu thì sinh từ khuôn (lớp 2 phải tra số hiệu +
năm văn bản hiện hành, đừng tin số cũ; lớp 4 ghép "`<ngành>` + khổ nhất / mất tiền / group Facebook nghề").

## 2. Xoáy nỗi đau (pain-drill) — biến lời than thành spec

Khi phỏng vấn user/khách, mỗi lời than phải đào qua 4 nấc trước khi ghi vào BRD:

1. **Việc thật**: "Kể em nghe lần gần nhất chị gặp chuyện đó — hôm ấy chị làm gì từng bước?" (lấy LUỒNG thật, không lấy ý kiến)
2. **Tần suất & giá**: "Bao lâu bị một lần? Mỗi lần mất bao nhiêu tiền/giờ?" (→ xếp hạng nỗi đau bằng SỐ; cái đau nhất = màn hình chính)
3. **Cách chống chế hiện tại**: "Giờ chị đang chống bằng cách nào?" (sổ tay/excel/zalo → chính là mô hình dữ liệu ngầm, xin file luôn)
4. **Điều kiện tin dùng**: "App phải làm được gì thì chị BỎ được cách cũ?" (→ tiêu chí nghiệm thu thật, ghi nguyên văn vào BRD mục Goal)

Hai đường đào bổ sung khi khách kể chung chung: **đi theo dòng tiền** (tiền vào từ đâu → qua tay ai → thất thoát ở khâu nào?)
và **đi theo một ngày** (mở cửa → đóng cửa, việc gì lặp mỗi ngày?). Nỗi đau nằm ở khâu tiền đổi tay và việc lặp nhàm.

## 3. Mổ xẻ file Excel / tài liệu khách đưa (phân tích đa chiều — 7 lát cắt)

File excel khách đang dùng là **BRD viết bằng đời thật** — mổ đủ 7 lát, đừng chỉ liếc tên cột.

**Bước 0 — đòi đúng định dạng gốc trước khi mổ.** Nếu khách đưa CSV/ảnh chụp/bản dán Zalo thì 3 lát
(công thức, màu tô, pivot) bị MÙ — xin ngay file `.xlsx` gốc. Không xin được thì chạy checklist phỏng vấn
thay thế (và ghi vào BRD là dữ liệu suy từ lời kể, cần xác nhận): (a) "File gốc chị có tô màu ô nào
không — mỗi màu nghĩa là gì?"; (b) "Cột nào máy tự tính, cột nào chị gõ tay? Có ô nào chị gõ đè lên
công thức không?"; (c) "Chị có sheet/bảng tổng cuối tháng không — nhìn số nào?"; (d) "Có sheet nào bỏ
không dùng nữa không — giờ việc đó ghi ở đâu?"; (e) "Số tiền chị ghi tắt kiểu gì (500 = 500 nghìn?)".

1. **Sheet = thực thể**: mỗi sheet/vùng bảng thường là 1 entity (DS khách, sổ thu, điểm danh…). Vẽ sơ đồ sheet → entity + quan hệ (cột nào tham chiếu sheet nào).
2. **Cột = field + kiểu**: đọc TỪNG cột: kiểu dữ liệu thật (ngày ghi kiểu gì, tiền có chấm phẩy lẫn lộn?), cột bỏ trống nhiều (field không ai dùng — đừng bê vào app), cột "Ghi chú" (chứa cả một nghiệp vụ chưa có chỗ ghi — mỏ vàng).
3. **Công thức = business rule**: mọi công thức (SUMIF, VLOOKUP, IF lồng nhau) là quy tắc nghiệp vụ đang chạy — dịch từng cái ra lời ("phí = số buổi × đơn giá − ưu đãi nếu…"). Đối chiếu với lời khách kể, lệch thì hỏi lại.
4. **Màu tô & định dạng tay = trạng thái ngầm**: ô tô vàng/đỏ, chữ gạch, in đậm — là máy trạng thái không ai viết ra (vàng = nợ, gạch = nghỉ…). Hỏi khách nghĩa từng màu, biến thành field trạng thái.
5. **Pivot/biểu đồ/sheet tổng = báo cáo cần có**: khách đã tự làm báo cáo nào thì app PHẢI có báo cáo đó ngày một — đây là danh sách dashboard card không phải đoán.
6. **Dữ liệu bẩn = validation cần làm**: trùng tên, sai ngày, số âm bất thường — liệt kê ra: vừa là rule validate của app, vừa là kịch bản màn Nhập liệu/migrate (import phải xử được chính file này).
7. **Chỗ Excel bó tay = lý do khách trả tiền**: việc khách làm NGOÀI excel (nhắn Zalo từng người, đếm tay, đối chiếu 2 sheet) — đó là tính năng đinh để bán, đưa lên đầu BRD.

Tài liệu khác cùng tinh thần: ảnh sổ tay giấy (chụp lại cấu trúc cột kẻ tay), file Word hợp đồng/biểu mẫu
(→ template in ấn app phải sinh được), tin nhắn Zalo mẫu (→ nội dung thông báo tự động).

**Đầu ra bắt buộc của lát mổ**: 1 bảng "Sheet/cột → Entity/field đề xuất → Rule rút được → Câu hỏi còn mở"
đính vào BRD phần Entities. File khách 1 sheet 10 cột cũng phải có bảng này — không có = chưa mổ.

## 4. Cổng chất lượng research (tự chấm trước khi xin qua Cổng 1)

- [ ] Đủ 5 lớp từ khóa, ≥ 10 nguồn, có Nhật ký tra cứu nguồn → sự thật.
- [ ] Nỗi đau xếp hạng bằng con số (tần suất × chi phí), ít nhất 3 nỗi đau, cái #1 chỉ định màn hình chính.
- [ ] Nếu khách đưa file: bảng mổ xẻ 7 lát đã lập, mọi công thức/màu tô đã dịch nghĩa hoặc nằm ở "câu hỏi còn mở".
- [ ] Thuật ngữ ngành chốt theo cách khách gọi (đối chiếu preset ngành trong `appweb-frontend/references/industries-*.md`).
- [ ] Đã đọc entry preset ngành tương ứng (hoặc derive entry mới theo sổ cái registry §5) — UI sẽ không phải đoán.
