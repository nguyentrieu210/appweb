# Operator Convenience — 58 chi tiết nhỏ cho người VẬN HÀNH thuận tay

Người vận hành (thu ngân, lễ tân, quản lý ca) dùng app 8 tiếng/ngày — mỗi chi tiết nhỏ dưới đây tiết kiệm vài giây × trăm lần/ngày. App nào sinh ra từ công xưởng cũng phải rà đủ danh sách này ở PHA 5; mục nào không áp dụng ghi rõ lý do trong PR. (Những chuẩn lớn đã có contract riêng — toast, autofill, phím tắt, offline — không lặp lại ở đây.)

## A. Nhập liệu nhanh (1–12)

1. Enter ở field cuối = submit form; Ctrl+Enter = lưu khi đang ở textarea.
2. Nút **"Lưu & tạo tiếp"** cạnh "Lưu" — giữ nguyên các field lặp (ngày, chi nhánh, loại) để nhập batch liên tục.
3. Nút **"Nhân bản"** trên bản ghi — tạo mới từ bản cũ, chỉ đổi vài field.
4. Field đầu tiên auto-focus khi form mở; tab-order đúng thứ tự mắt nhìn.
5. Ô số: phím ↑↓ tăng giảm 1, Shift+↑↓ tăng giảm 10.
6. Ô tiền ở POS/thu ngân: hàng nút nhanh mệnh giá (100k/200k/500k) + bàn phím số to trên mobile.
7. Ô ngày: chip "Hôm nay / Hôm qua / Đầu tháng" 1 chạm; gõ `5/7` tự hiểu năm nay.
8. Select ≤ 5 lựa chọn → render thẳng radio/segmented, khỏi mở dropdown 2 chạm.
9. Bảng con (order items): **paste nhiều dòng từ Excel** vào là ra dòng hàng.
10. Ô quét mã global: đang ở màn nào bắn súng quét cũng nhận (listener toàn app), nhảy đúng ngữ cảnh (POS → thêm món; kho → mở thẻ hàng).
11. Kéo-thả file vào bất kỳ đâu trên form → tự đính vào field ảnh/file phù hợp đầu tiên.
12. Form dài: action bar Lưu/Hủy sticky đáy — không bao giờ phải cuộn tìm nút.

## B. Tìm & điều hướng (13–19)

13. Tìm gần đúng: gõ thiếu dấu/sai chính tả nhẹ vẫn ra (normalize + fuzzy nhẹ).
14. Tìm khách bằng **4 số cuối SĐT**.
15. "Vừa xem gần đây": 5 bản ghi mở lại 1 chạm (trong Ctrl+K và trang chủ).
16. Breadcrumb bấm được trên mọi trang chi tiết.
17. Mọi bản ghi có URL riêng — copy gửi Zalo đồng nghiệp là mở đúng chỗ (qua permission).
18. Từ danh sách mở chi tiết rồi quay lại: **đúng vị trí cuộn cũ**, filter còn nguyên.
19. Nút Back trình duyệt luôn hoạt động đúng (không kẹt trong modal/step).

## C. Hiển thị đọc nhanh (20–28)

20. Quy ước màu nhất quán toàn app: quá hạn/âm = đỏ, sắp tới hạn = vàng, ổn = xanh.
21. Ngày kèm tương đối: "05/07 (3 ngày trước)"; quá hạn ghi "(quá hạn 2 ngày)".
22. Dashboard rút gọn tiền thông minh (1,25 tr) — trong bảng/chứng từ luôn đầy đủ.
23. Tên dài: tối đa 2 dòng + tooltip full — không đẩy vỡ layout.
24. Badge đếm trên menu/tab: "Chờ duyệt (3)", "Đơn mới (5)".
25. **Dòng tổng ghim cuối bảng**: tổng tiền/SL của trang VÀ của toàn bộ kết quả lọc.
26. Cột tiền canh phải, font tabular-nums; cột ngày đều một format.
27. Hàng "hôm nay" tô nhẹ trong mọi bảng/lịch có chiều thời gian.
28. Hover row rõ (desktop) — mắt không lạc dòng khi bảng rộng.

## D. Thao tác đỡ tay (29–36)

29. **Queue mode duyệt**: duyệt xong 1 phiếu hỏi "Duyệt tiếp phiếu kế?" — không quay ra danh sách từng lần (khớp layout 3 cột).
30. Right-click trên dòng (desktop) = menu action của dòng đó.
31. Double-click dòng = mở chi tiết (desktop); long-press = chọn nhiều (mobile).
32. Esc đóng đúng lớp trên cùng, draft không mất.
33. Nút gọi điện/Zalo ngay trên row/card; bấm gọi tự ghi log "đã gọi lúc 14:32" vào timeline khách.
34. Hành động nguy hiểm đặt XA hành động thường bấm (không để "Xóa" cạnh "Lưu").
35. Sau thao tác thành công, dòng liên quan tự scroll-vào-view + highlight.
36. Bulk đã chọn hiển thị đếm sống "Đã chọn 12/48" + chọn cả trang / bỏ cả trang.

## E. Trạng thái & nhắc việc (37–43)

37. Panel **"Hôm nay"** khi mở app: lịch hẹn, việc, nợ đến hạn, ca đang mở — 1 chỗ, bấm đi thẳng.
38. Form chọn đối tượng: bản ghi "đụng tay gần nhất" nổi lên đầu danh sách gợi ý.
39. Cảnh báo tồn thấp/nợ quá hạn kèm **nút hành động ngay trong cảnh báo** ("Tạo phiếu nhập", "Gửi nhắc nợ").
40. Cảnh báo trước hậu quả, có số cụ thể: hủy đơn có cọc → "sẽ hoàn cọc 500.000đ, tiếp tục?".
41. Ca/kỳ đang mở hiện đếm thời gian trên topbar ("Ca tối — mở 6h32'").
42. Job nền (import, gửi tin hàng loạt, export lớn) có progress, rời trang vẫn chạy, xong báo qua chuông.
43. Bản ghi đang được người khác mở/sửa: hiện avatar nhỏ "B đang xem" (khi app có realtime).

## F. Settings cho chủ tự chỉnh (44–50)

44. **MỌI ngưỡng nghiệp vụ chỉnh được trong Settings** (ngưỡng nợ cảnh báo, ngưỡng bắt ảnh chứng từ, giờ gửi nhắc, phút grace hủy đơn) — cấm hardcode.
45. **Từ điển nhãn theo ngành**: chủ đổi được chữ hiển thị ("tiếp viên"→"nhân viên phục vụ", "học viên"→"hội viên") không cần dev.
46. Bật/tắt module không dùng — menu gọn theo thực tế từng quán.
47. Chuyển chi nhánh 1 chạm trên topbar, nhớ chi nhánh lần trước theo user.
48. Giờ mở cửa khai trong Settings → màn đặt lịch chỉ hiện khung giờ mở, khỏi chọn nhầm 3h sáng.
49. Nút "In thử phiếu mẫu" ngay trong Settings in ấn — chỉnh khổ xong thử liền.
50. Trang Settings có ô tìm kiếm cài đặt (nhiều mục thì phải tìm được).

## G. Chịu lỗi người dùng (51–55)

51. Thùng rác có **khôi phục hàng loạt**.
52. Nhập trùng khách: nút **"Gộp khách"** (merge) — dồn lịch sử giao dịch/hẹn về một, giữ đủ audit.
53. Grace period: đơn/lịch vừa tạo nhầm hủy được trong X phút không cần lý do (X trong Settings).
54. Sai giá sau khi bán: có luồng **điều chỉnh có lý do** (không cấm cứng, không sửa lén — ra chứng từ điều chỉnh).
55. Đóng tab/refresh khi form đang dirty: hỏi trước (beforeunload) — kết hợp autosave draft.

## H. Trợ giúp & đa thiết bị (56–58)

56. Mỗi màn chính có nút `?`: hướng dẫn 30 giây (3 bước + ảnh) — chủ tự đào tạo nhân viên mới, không gọi dev.
57. Tooltip công thức ở số liệu phái sinh: hoa hồng/lương/giá vốn bấm vào thấy cách tính.
58. Cỡ chữ chỉnh được (Settings, 3 mức) cho người lớn tuổi — độc lập với density bảng.

## Cách dùng

- PHA 5: rà từ 1→58, mục áp dụng thì làm; PR ghi "convenience: x/58, bỏ qua #… vì …".
- Mục nào lặp lại ở 3 app liên tiếp dưới dạng code giống nhau → đề xuất rút vào `templates/frontend-kit` (đúng luật không-tự-chế).
