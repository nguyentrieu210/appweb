# Fixture: bộ file "khách phòng khám đưa" (dữ liệu GIẢ LẬP để test skill — không phải khách thật)

Mô phỏng đúng kiểu file thật khách hay gửi: xuất CSV từ file Excel `QUAN LY PHONG KHAM 2026.xlsx` của
"phòng khám đa khoa tư nhân". Vì CSV mất màu tô + công thức, chủ phòng khám nhắn kèm (mô phỏng tin nhắn Zalo):

> "File gốc em tô **vàng** là ca CHƯA THU TIỀN, tô **xám** là khách hủy hẹn. Cột THANH TOÁN bên sheet
> THU TIEN có công thức `=GIA*SO LUONG-GIAM` nhưng nhiều ca chị gõ tay đè lên. Sheet HEN chị bỏ
> không dùng nữa từ tháng 3, giờ hẹn chị ghi luôn vào cột GHI CHU sheet SO KHAM. À với mấy khách
> quen chị cho nợ, chị ghi chữ 'nợ' hoặc 'thiếu' trong ghi chú, cuối tháng mới đòi."

File:
- `phong-kham-so-kham.csv` — sheet SO KHAM (sổ khám chính, 1 dòng = 1 lượt khám)
- `phong-kham-thu-tien.csv` — sheet THU TIEN (sổ thu, chị kế toán ghi riêng, KHÔNG khớp 1-1 với sổ khám)

Bẫy cài sẵn (để chấm độ sâu phân tích): ngày 3 định dạng lẫn lộn; bệnh nhân trùng tên khác SĐT và
trùng SĐT khác tên; dịch vụ cùng tên khác giá theo thời điểm; "nợ" nằm trong text ghi chú; giờ hẹn
tương lai trộn trong ghi chú; sổ thu có ca không tồn tại bên sổ khám (thu trước) và ngược lại (chưa thu);
số tiền có ô ghi "500" (nghìn) lẫn "500000".
