# Sổ thiết kế ngành (Industry Design Registry) — sổ cái

> **⚠️ CẬP NHẬT 2026-07 — MÀU KHÔNG CÒN CHỌN THEO NGÀNH:** mọi app mới (tier `shared`) dùng **palette CHUNG
> KeToan/Toka** (primary `#1B4DFF`, đủ light/dark — nguồn DUY NHẤT: `C:\AppWeb\templates\frontend-kit\rules\design-tokens-contract.md`
> mục "Kairo shared palette"). Sổ này CHỈ CÒN quyết phần **được khác theo ngành**: **icon/logo, 4 tab BottomNav + FAB,
> 4 card Dashboard, màn đặc thù, thuật ngữ, seed demo** — hai app khác nhau chỉ ở **icon + tên**, KHÔNG khác màu.
> Dòng "Màu:" trong mỗi entry ngành = **LEGACY** (chỉ còn giá trị cho app tier `isolated` hoặc đã build trước 2026-07).
>
> **Mục đích: khi build UI cho một ngành thì KHÔNG PHẢI ĐOÁN** — icon/logo, giọng chữ,
> 4 tab BottomNav + FAB, 4 card Dashboard, màn đặc thù, thuật ngữ, seed demo… đều tra ra ngay.
> Đây là **nơi DUY NHẤT** ghi preset thiết kế theo ngành (luật "mỗi sự thật một nơi" — CANON §3.2).
> Preset chỉ điền vào các **nút vặn được phép** của `C:\AppWeb\templates\frontend-kit\rules\design-tokens-contract.md`:
> logo/icon + ảnh + nhãn chữ + cấu hình workflow (**KHÔNG còn `primary`/`secondary`/`accent`** — màu dùng chung). **Xương UI KHÔNG đổi**
> (shell, bảng, FormDrawer, spacing, radius, state block — theo contract sẵn có).

## 1. Tra cứu: ngành → file preset

| Họ ngành | File | Gồm |
|---|---|---|
| Sức khỏe & Làm đẹp | `industries-suc-khoe-lam-dep.md` | phòng khám, nha khoa, thẩm mỹ, spa, nhà thuốc, thú y, gym, yoga, salon/nail |
| F&B & Bán lẻ | `industries-fnb-ban-le.md` | cà phê, trà sữa, nhà hàng, bếp online, tạp hóa/mini-mart, thời trang, điện máy, mẹ&bé, nội thất |
| Lưu trú & Giải trí | `industries-luu-tru-giai-tri.md` | nhà trọ, căn hộ DV, khách sạn/homestay, karaoke/lounge, bida/game, sự kiện/cưới, tour |
| Dịch vụ & Kỹ thuật | `industries-dich-vu-ky-thuat.md` | garage, giặt là, vệ sinh nhà, vận tải, kho vận, xưởng sản xuất, xây dựng, BĐS, nông trại |
| Giáo dục & Văn phòng | `industries-giao-duc-van-phong.md` | ngoại ngữ, thể thao năng khiếu, mầm non, luyện thi, kế toán/thuế, luật, điều hành nội bộ, CLB; đặc khu công quyền |

**Luật kiểm kê** (giống app-inventory): nhận app ngành CHƯA có trong sổ → **derive theo công thức §5
rồi THÊM entry vào file họ tương ứng CÙNG LƯỢT** với việc build. Không build xong rồi bỏ sổ trống.

Ngoài entry thiết kế, **cuối mỗi file họ có bảng "Research pack theo ngành"** (từ khóa research VN+EN,
nỗi đau phải xoáy, file khách thường đưa & soi gì) — dùng ở PHA 1 app-factory cùng phương pháp chung
`app-factory/references/nghiep-vu-research-pack.md`. Thêm ngành mới = thêm CẢ entry thiết kế + dòng research pack.

## 2. Cấu trúc 1 entry ngành (khuôn cố định — mọi entry phải đủ 9 dòng này)

```markdown
### <Tên ngành> (`slug`)
- Cảm xúc đích: <3 từ — người dùng phải CẢM thấy gì khi mở app>
- Màu (⚠️ LEGACY — chỉ app `isolated`): primary <hex + tên>, secondary <hex>, accent <hex>; nền <ấm/lạnh/trung tính>; dark-mode note; CẤM <màu kỵ + lý do>. **App `shared` (mặc định) BỎ dòng này — dùng palette chung KeToan/Toka.**
- Logo: <danh từ biểu tượng> + <khối chứa> + <màu>; phong cách phẳng 1–2 màu; CẤM <cliché/pháp lý nếu có>
- Chữ & icon: <sans hình học/humanist/serif điểm nhấn>; icon outline 1.5px trừ khi ghi khác
- BottomNav: <Tab1 · Tab2 · [FAB: hành động tạo nhanh #1 của ngành] · Tab3 · Tab4>
- Dashboard 4 card: <4 con số chủ cơ sở nhìn mỗi sáng>
- Màn đặc thù: <1–3 màn ngành này BẮT BUỘC có mà ngành khác không có>
- Ngôn ngữ: <gọi khách là gì, 3–5 thuật ngữ ngành chuẩn, giọng trang trọng/thân mật>
- Demo seed: <data mẫu trông như thật: bao nhiêu bản ghi gì>
```

## 3. Công thức màu — ⚠️ LEGACY (chỉ áp cho app `isolated` hoặc build trước 2026-07)

> App `shared` (mặc định — MỌI app mới) **KHÔNG dùng mục này**: màu lấy nguyên từ "Kairo shared palette"
> (KeToan/Toka) trong `design-tokens-contract.md`. Mục dưới chỉ để bảo trì app cũ / app `isolated`.

1. **`primary`** = màu cảm xúc ngành ở **mức đậm đạt AA với chữ trắng** (tương phản ≥ 4.5:1 — thực tế:
   dùng mức ~700 của thang Tailwind trở lên là an toàn). Primary dùng cho: nút chính, FAB, tab active,
   link, focus ring, sidebar-accent. **Một app một primary** — không 2 màu cạnh tranh.
2. **`secondary`** = trung tính cùng nhiệt độ với primary (xám lạnh đi với xanh; xám ấm/stone đi với nâu/cam).
3. **`accent`** = màu nhấn nhỏ (badge, highlight, sparkline) — chọn lệch tông primary, KHÔNG dùng làm nền chữ trắng
   trừ khi entry ghi rõ đạt AA. `success/warning/danger` + toàn bộ trung tính + sidebar: **KHÔNG tự chọn hex** —
   lấy từ "Bảng hex baseline" trong `C:\AppWeb\templates\frontend-kit\rules\design-tokens-contract.md`
   (chọn bộ lạnh/ấm theo nhiệt độ preset). Preset chỉ quyết primary + accent; baseline quyết phần còn lại.
4. **Dark mode**: suy theo quy tắc trong bảng baseline (primary dark = shade 400 cùng họ, đảo foreground
   nếu rớt AA; sidebar tối cả 2 mode); ngành "dark-first" (karaoke, game, gym) thì dark là mặc định,
   light vẫn phải đủ dùng.
5. **Kiểm 3 điểm trước khi chốt**: nút primary chữ trắng đọc rõ · badge accent trên nền card đọc rõ ·
   sidebar tối + sidebar-accent nhìn rõ mục active.

## 4. Văn phạm logo (để agent TỰ SINH logo đúng ngành, không chờ designer)

- **Cấu tạo**: 1 **danh từ ngành** đơn giản hóa (≤ 3 nét chính) đặt trong 1 **khối chứa**
  (vòng tròn / khiên / vuông bo 8px / không khối) + **wordmark** tên cơ sở (sans đậm, tracking hơi rộng).
- **Màu logo**: đúng primary của ngành trên nền trắng, và bản đảo (trắng trên primary). Tối đa 2 màu phẳng,
  không gradient, không bóng đổ — phải sắc nét ở 24px.
- **Sản phẩm phải sinh ra** (đặt tại `src/frontend/assets/brand/` của app): `logo.svg` (icon+wordmark),
  `icon.svg` (icon rời, vuông), favicon + **PWA maskable icon** (icon trên nền ĐẶC màu primary, không trong suốt).
- **Cấm & pháp lý** (điều hay bị đoán sai):
  - **CẤM chữ thập ĐỎ** trong mọi logo y tế — biểu tượng được bảo hộ theo Luật hoạt động chữ thập đỏ;
    y tế dùng **dấu cộng bo tròn màu xanh y tế (teal/cyan)** hoặc trái tim/lá chắn.
  - **Chữ thập XANH LÁ** là quy ước hợp lệ của **nhà thuốc** — dùng được.
  - Rắn quấn ly (Bowl of Hygieia) hợp cho dược; caduceus 2 rắn là sáo mòn thương mại — tránh.
  - Không nhại logo thương hiệu lớn cùng ngành (swoosh, siren xanh, chữ M vòm…).
  - Ngành trẻ em: hình bo tròn 100%, không góc nhọn; linh vật đơn giản được phép (ngoại lệ duy nhất của luật "không mascot").

## 5. Công thức derive ngành MỚI chưa có trong sổ (meta — dùng rồi ghi lại vào sổ)

1. **Chọn họ gần nhất** trong 5 họ (§1) → mở file họ, chọn entry gần nghiệp vụ nhất làm **archetype**.
2. **Đổi 3 trục**: (a) *màu cảm xúc* — hỏi "khách của ngành này cần CẢM thấy gì?" (tin cậy→xanh dương/teal;
   sạch→cyan; tươi/organic→xanh lá; năng lượng→cam/đỏ gạch; sang→navy/đen+vàng; dịu→tím nhạt/hồng đất;
   ấm bụng→đỏ ấm/nâu); (b) *danh từ logo* — vật đầu tiên người ngoài nghĩ đến khi nghe tên ngành, đơn giản hóa;
   (c) *4 tab + FAB* — 4 danh từ nghiệp vụ user thao tác NHIỀU NHẤT mỗi ngày (từ BRD), FAB = hành động tạo #1.
3. **Điền đủ khuôn 9 dòng** (§2) → **thêm entry vào file họ** + 1 dòng vào bảng §1 nếu mở họ mới. Xong mới code.

## 6. Nối vào quy trình xưởng

- `app-factory` PHA 3 (thiết kế UI) và `appweb-frontend` (mọi task UI app ngành): **tra sổ này TRƯỚC khi chọn màu/logo/tab** — có entry thì dùng nguyên, chưa có thì derive §5 rồi ghi sổ.
- `kinh-doanh-app` Mảng A (đóng gói): instance demo + seed data lấy đúng dòng "Demo seed" của entry ngành.
- Preset là **điểm khởi đầu chuẩn**, không phải xiềng — luật trọng tài khi xung đột:
  1. **Màu**: app `shared` (mặc định) dùng **palette chung KeToan/Toka** — KHÔNG đổi theo khách/ngành, kể cả khách có brand riêng (khách chỉ đổi được **logo/icon**, không đổi primary/neutral). Chỉ app `isolated` mới được brand màu riêng (qua kiểm AA §3.5 + map token, không hardcode).
  2. **Tab/FAB/dashboard card**: kết quả research THẮNG preset — nỗi đau #1 xếp hạng ở PHA 1 quyết màn hình
     chính và card đầu tiên (vd research phòng khám lộ công nợ ngầm là nỗi đau #1 → thêm/thay card "Công nợ
     bệnh nhân" dù entry không có). Lệch preset thì ghi 1 dòng trong BRD "lệch chuẩn ngành vì <bằng chứng>";
     lệch lặp lại ≥ 2 khách cùng ngành → tu chính entry preset luôn (sửa gốc, không treo ngoại lệ).
  3. Chưa có research/brand → dùng nguyên preset, không tự biến tấu.
