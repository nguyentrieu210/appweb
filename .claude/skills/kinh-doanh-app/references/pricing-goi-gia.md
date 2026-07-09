# Khung định giá & bảng giá dòng — AppWeb

> Dùng ở Mảng A/B của skill `kinh-doanh-app`. Mọi con số là **ảnh chụp (2026-07)** — user (chủ xưởng)
> là người chốt giá cuối; sửa giá = sửa file này TRƯỚC rồi mới báo khách. Đơn vị: VND.

## 1. Triết lý giá (bất biến)

1. **Ba tầng, mọi báo giá đều đủ ba dòng**: (a) **Setup một lần** — công triển khai instance riêng + đào tạo;
   (b) **Thuê bao vận hành** tháng/năm — hosting Cloudflare + backup + hỗ trợ + bản vá chung;
   (c) **Tùy chỉnh riêng** — theo module, báo giá riêng qua app-factory. Không gộp (c) vào (a).
2. **Thuê bao là mạch máu.** Giảm setup để lấy khách thì được; giảm thuê bao dưới sàn thì không —
   thuê bao trả tiền cho hạ tầng + nghĩa vụ hỗ trợ dài hạn.
3. **Giá neo theo GIÁ TRỊ ngành** (khách tiết kiệm bao nhiêu giờ công/tháng, thay phần mềm ngoại giá bao nhiêu),
   không neo theo giờ công của mình. Tham chiếu thị trường VN 2026: phần mềm quản lý ngành (gym/spa/nhà trọ/kho)
   phổ biến 200k–600k/th/cơ sở; kế toán SME 200k–2tr/th. Mình bán instance RIÊNG (dữ liệu riêng, domain riêng,
   tùy biến được) → đứng được ở cận trên của dải.
4. **Trả năm = tặng 2 tháng** (thu trước 12 tháng, ghi hạn 14 tháng). Ưu tiên kéo khách sang chu kỳ năm.
5. **Mua đứt**: chỉ khi ≥ 24× thuê bao tháng + ghi rõ không kèm bảo trì/cập nhật (bán license, hết nghĩa vụ vá).

## 2. Bảng giá dòng theo sản phẩm (ảnh chụp 2026-07 — user chỉnh trước khi dùng lần đầu)

| Sản phẩm (app) | Setup một lần | Thuê bao/tháng | Ghi chú |
|---|---|---|---|
| QuanLyGym (phòng gym) | 8–15tr | 500k–800k /cơ sở | đông khách tiềm năng, demo dễ |
| SpaGo (spa on-demand) | 15–25tr | 800k–1,5tr | có dispatch + DO, giá trị cao hơn |
| 3B (nhà trọ) | 5–10tr | 300k–500k /tòa | volume play — nhiều chủ trọ, giá mềm |
| QuanLyKho (kho SME) | 10–20tr | 500k–1tr | bán kèm đào tạo nghiệp vụ NXT |
| NgocAnh (điểm danh QR TT thể thao) | 8–15tr | 400k–700k /cơ sở | nhân bản chuỗi = nhân theo cơ sở |
| GiaoViecPhongKham (phòng khám) | 12–20tr | 700k–1,2tr | ngành chi trả tốt |
| TuiLy (F&B/POS) | 10–18tr | 500k–900k /điểm bán | chờ deploy xong mới chào rộng |
| KeToan (kế toán TT99) | 25–60tr | 1–2tr /pháp nhân | sản phẩm đầu bảng, bán như "MISA riêng của anh/chị" |
| CSDB / QuanLyLuuTru (công an, dữ liệu cư dân) | — dự án đặc thù | — | KHÔNG bán lặp tự do; theo kênh riêng, tuân RULES.md |

Quy tắc dùng bảng: báo giá lấy **điểm giữa dải**; xuống cận dưới khi khách chuỗi ≥ 3 cơ sở hoặc
nhận làm case study; lên cận trên khi cần migrate dữ liệu cũ/đào tạo nhiều buổi. Ra ngoài dải = sửa bảng trước.

## 3. Toán tiền tỷ (để biết mình đang ở đâu — cập nhật số thật vào SO_GIA_HAN.md)

Mục tiêu **1 tỷ/năm ≈ 84tr/tháng**. Ba đường cộng dồn:

| Kịch bản | Cấu phần | Doanh thu/năm |
|---|---|---|
| **Nền** (chuẩn hóa cái đã có) | 8 app LIVE hiện tại × thuê bao TB 700k/th | ~67tr/năm — hôm nay gần như CHƯA THU |
| **Nhân bản** (động cơ chính) | 2 khách mới/tháng × (setup TB 12tr + thuê bao 700k) → cuối năm ~24 khách trả thuê bao | 24×12tr + thuê bao lũy kế ~100tr ≈ **~390tr/năm** |
| **Đầu bảng** (KeToan) | 6 deal/năm × (setup 40tr + 1,5tr/th) | 240tr + ~65tr ≈ **~305tr/năm** |

Nền + Nhân bản + Đầu bảng ≈ **760tr năm đầu**, và vì thuê bao lũy kế, **năm 2 vượt 1 tỷ với cùng nhịp bán**
(MRR cuối năm 1 ≈ 30–40tr/tháng chưa tính khách mới năm 2). Nhịp cần giữ: **2 nhân bản/tháng + 1 deal KeToan/2 tháng**.
Đây là toán minh họa — con số thật nằm ở dòng MRR đầu `SO_GIA_HAN.md`, nhìn nó mỗi tuần.

## 4. Sàn không phá

- Sàn thuê bao: **300k/th/instance** (dưới mức này lỗ nghĩa vụ hỗ trợ — thà tặng 2 tháng còn hơn hạ đơn giá).
- Sàn setup: **5tr** (dưới mức này chỉ khi khách chuỗi ký ≥ 3 instance một lượt).
- Không làm miễn phí "để lấy quan hệ" quá 1 khách/vertical (case study đầu tiên được phép ưu đãi sâu, có hạn dùng).
