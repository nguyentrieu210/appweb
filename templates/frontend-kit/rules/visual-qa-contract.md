# AppWeb Visual QA Contract

Mục tiêu: 100 app nhìn như 1 bằng ảnh chụp thật, không chỉ build xanh.

## Viewport bắt buộc

- Mobile: 390x844.
- Mobile rộng: 412x915.
- Tablet: 768x1024.
- Desktop: 1280x800.
- Desktop rộng: 1440x900.

## Screenshots bắt buộc cho app mới

1. Login.
2. Dashboard.
3. Data list desktop.
4. Data list mobile card.
5. FormDrawer desktop.
6. FormDrawer mobile.
7. BottomNav + FAB sheet.
8. Command palette Ctrl+K.
9. Settings.
10. PWA install banner.
11. PWA update banner nếu có SW.
12. Empty state.
13. Error state.
14. Permission denied state.

## Pixel/visual checks

Chặn nếu:

- FAB lệch khỏi tâm bottom nav.
- Bottom nav che nội dung.
- Sidebar collapse làm text/icons chồng lên nhau.
- Command palette bị nhỏ/tràn.
- Form footer bị keyboard/mobile che.
- Table desktop có text tràn nút/card.
- Mobile còn table cuộn ngang cho màn chính.
- Login thiếu gradient/nền hoặc thiếu footer pháp lý.
- PWA banner che action chính.
- Dark mode không đọc được.

## Manual QA checklist

- [ ] Toggle sidebar bằng nút và Ctrl+B.
- [ ] Mở Ctrl+K bằng bàn phím, tìm được màn hình.
- [ ] Tạo mới từ FAB không quá 2 lần chạm.
- [ ] Link field thêm mới nested form, lưu xong tự điền.
- [ ] Bấm ảnh admin mở chụp/tải ảnh.
- [ ] Bulk select xóa/export/status hoạt động.
- [ ] Inline workflow action đổi trạng thái đúng.
- [ ] Hết phiên báo rồi mới redirect login.
- [ ] Offline banner hiện khi mất mạng.
