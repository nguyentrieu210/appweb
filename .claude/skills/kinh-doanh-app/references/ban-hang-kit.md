# Kit bán hàng — báo giá, demo, case study, hợp đồng mini

> Dùng ở Mảng B của skill `kinh-doanh-app`. Khuôn ở đây là khuôn RỖNG — tên khách/giá chốt thật
> chỉ ghi vào `_BanGiao\` (ngoài git), không ghi vào file này.

## 1. Khuôn báo giá (điền 10–15 phút, gửi PDF/ảnh hoặc tin nhắn)

```markdown
# BÁO GIÁ — <Tên App> cho <Tên khách/cơ sở>
Ngày: <YYYY-MM-DD> · Hiệu lực: 14 ngày · Người báo: <tên>

## Phần mềm
<1 câu: app giải quyết nỗi đau gì cho ngành của khách>. Khách dùng hệ thống RIÊNG:
tên miền riêng, dữ liệu riêng (không chung với ai), truy cập mọi thiết bị, không cần cài đặt.

## Chi phí
| Hạng mục | Nội dung | Giá |
|---|---|---|
| Triển khai (1 lần) | Dựng hệ thống riêng + nhập cấu hình ban đầu + đào tạo <N> buổi | <X> đ |
| Thuê bao vận hành | Máy chủ + sao lưu hằng ngày + hỗ trợ + cập nhật bản vá | <Y> đ/tháng (trả năm tặng 2 tháng) |
| Tùy chỉnh riêng (nếu cần) | <liệt kê yêu cầu riêng khách đã nêu, nếu có> | báo giá riêng sau khảo sát |

## Bao gồm / Không bao gồm
- Bao gồm: <số người dùng/cơ sở>, đào tạo, hỗ trợ qua <kênh> giờ hành chính, sao lưu hằng ngày.
- KHÔNG bao gồm: nhập liệu hộ dữ liệu cũ (trừ khi ghi ở Tùy chỉnh), tính năng ngoài danh sách hiện có, chi phí tên miền riêng của khách (nếu dùng).

## Bước tiếp theo
Đồng ý báo giá → cọc <50%> phí triển khai → hệ thống chạy trong <N> ngày làm việc → nghiệm thu → thanh toán phần còn lại + bắt đầu thuê bao.
```

Quy tắc: giá lấy từ `pricing-goi-gia.md` (điểm giữa dải). Mọi thứ khách xin thêm ngoài app hiện có → dòng "Tùy chỉnh riêng", KHÔNG gật đầu miệng.

## 2. Kịch bản demo 20 phút (đi theo nỗi đau, không tour tính năng)

1. **(3′) Hỏi trước**: hiện anh/chị quản lý <nghiệp vụ> bằng gì? Khổ nhất chỗ nào? → chọn 2 nỗi đau.
2. **(10′) Diễn đúng 2 nỗi đau đó** trên instance demo (data ngành trông như thật): làm thao tác khách
   đang làm tay → cho thấy app làm trong 30 giây. Mỗi nỗi đau kết bằng 1 câu: "chỗ này anh/chị đang mất
   <X phút/ngày>, hệ thống làm tự động."
3. **(3′) Cho khách tự bấm** trên điện thoại của họ (mobile là mặt tiền — BottomNav/FAB phải mượt).
4. **(3′) Giá + bước tiếp theo**: nói đúng 3 dòng của bảng báo giá, hỏi "anh/chị muốn hệ thống chạy trước ngày nào?".
- KHÔNG demo màn hình trống, KHÔNG demo tính năng đang lỗi, KHÔNG hứa "cái này em sửa được ngay".

## 3. Khuôn case study (nửa trang, xin phép khách trước)

```markdown
## <Ngành> — <Tên cơ sở hoặc "Một chuỗi X tại Y"> (từ <tháng/năm>)
- Trước: <cách làm cũ + con số khổ: giờ công, thất thoát, sổ sách>
- Sau: <app> chạy tại <domain hoặc "hệ thống riêng">: <2–3 con số sau khi dùng>
- Khách nói: "<1 câu trích, xin phép>"
```

## 4. Trả lời 4 từ chối thường gặp

| Khách nói | Trả lời (ý, nói tự nhiên) |
|---|---|
| "Đắt hơn phần mềm X" | X là tài khoản chung trên hệ của họ; đây là hệ thống RIÊNG của anh/chị — dữ liệu riêng, tùy biến được, không bị tăng giá theo chính sách hãng. So đúng phải so với chi phí thuê người làm sổ tay. |
| "Để suy nghĩ thêm" | Báo giá hiệu lực 14 ngày; em giữ giá này + tặng <1 buổi đào tạo thêm> nếu chốt trong tuần. Anh/chị còn lấn cấn đúng chỗ nào để em trả lời luôn? |
| "Có cam kết dữ liệu không?" | Dữ liệu là CỦA anh/chị: sao lưu hằng ngày, muốn xuất toàn bộ lúc nào cũng được (file Excel/SQL); nghỉ dịch vụ em bàn giao toàn bộ dữ liệu. |
| "Xài thử miễn phí được không?" | Có bản demo dùng thử thoải mái (data mẫu). Bản riêng của anh/chị thì tính từ ngày triển khai — vì dựng riêng là có chi phí thật. |

## 5. Hợp đồng mini — checklist (không phải tư vấn pháp lý)

Chốt kèo tối thiểu phải có VĂN BẢN (hợp đồng in hoặc chốt qua tin nhắn/email có xác nhận) ghi rõ:
- [ ] Các bên + liên hệ; app + domain sẽ dùng.
- [ ] 3 dòng tiền (setup / thuê bao / tùy chỉnh nếu có) + lịch thanh toán (cọc trước khi triển khai).
- [ ] Phạm vi = tính năng hiện có của app (đính kèm 1-pager); ngoài phạm vi = báo giá riêng.
- [ ] Dữ liệu thuộc về khách; chính sách sao lưu + bàn giao dữ liệu khi kết thúc.
- [ ] Hạn nghiệm thu + điều kiện nghiệm thu (luồng chính chạy trên domain khách).
- [ ] Điều khoản ngừng dịch vụ khi không gia hạn (báo trước, xuất dữ liệu, không xóa ngay).
- Ký/xác nhận xong → mới chạy runbook nhân bản. Ghi bản chụp/toàn văn vào `_BanGiao\` cạnh sổ.
