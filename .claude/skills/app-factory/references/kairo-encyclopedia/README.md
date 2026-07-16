# Kairo encyclopedia — kho tri thức nghiệp vụ tham chiếu (PILOT)

> **Trạng thái:** PILOT thêm 2026-07-16. Thuần dữ liệu tham chiếu + 1 loader. Chưa wiring vào quy trình
> app-factory (đề xuất wiring ở cuối file, CHỜ DUYỆT). Đã chứng minh **gate-neutral**: không thêm FAIL nào
> cho `check-canon.mjs` (đặt trong `references/` nên không mirror ra `~/.claude`, không phải thư mục app gốc).

## Đây là gì
Ảnh chụp **phần source nhỏ** (~192KB) của "encyclopedia" từ bộ skill Kairo deterministic pipeline
(`Kairo_skill/00-05-...`). Là **nguyên liệu tri thức**, KHÔNG phải runtime — app-factory vẫn là xương sống,
Kairo chỉ đóng góp DỮ LIỆU. KHÔNG lấy 85MB compiled packs (không cần cho vai trò tham chiếu).

| File | Nội dung |
|---|---|
| `family-templates.json` | **Lõi giá trị.** 15 họ ngành, mỗi họ 1 khung operating-model: actors / value_chain / processes / rules / kpis / controls / exceptions / scope_out. Dùng làm checklist chống-bỏ-sót khi research. |
| `operating-model-catalog.json` | Map 95 scenario → họ ngành + capability seeds. |
| `scenario-catalog.json` | 95 scenario: `match_terms` + `critical_questions`. |
| `decision-registry.json` | Câu chữ thật của các `critical_questions`. |
| `industry-taxonomy.json` | Cây họ ngành → domain (English). |
| `vi-family-hints.json` | Chỉ mục GỢI Ý tiếng Việt → họ ngành (do AppWeb thêm) — dùng khi free-text OUT_OF_CATALOG. Mở rộng tự do. |

## Dùng thế nào
```bash
node scripts/kairo-lookup.mjs "phần mềm quản lý cửa hàng bán đồ điện gia dụng"   # tra tự do
node scripts/kairo-lookup.mjs --scenario general_retail_pos                      # tra 1 scenario
node scripts/kairo-lookup.mjs --family retail_and_distribution                   # khung 1 họ ngành
node scripts/kairo-lookup.mjs "<...>" --json                                     # cho agent đọc máy
```

## NGUYÊN TẮC (rút từ bug "bếp từ→nhà hàng")
Loader này **SURFACE, KHÔNG QUYẾT**. Nó liệt kê MỌI candidate + khung nghiệp vụ + câu hỏi mở, rồi để agent
research / người CHỌN. **Không fuzzy token-overlap** (thứ gây bug phân loại sai): chỉ khớp cụm từ nguyên
vẹn; không khớp scenario nào thì nói thẳng OUT_OF_CATALOG + gợi ý YẾU họ ngành, **tuyệt đối không bịa** một
scenario tự tin-nhưng-sai. Ngành chưa có scenario (vd điện-máy-bán-lẻ) → dùng khung họ ngành gần nhất, đẩy
câu hỏi phân định lên Cổng 1.

## Đề xuất wiring vào PHA 1 (CHƯA áp — chờ duyệt)
Thêm vào `app-factory/SKILL.md` PHA 1 (Intake & Nghiên cứu), mục "Khảo sát cục bộ", 1 câu:

> - **Tra kho tri thức ngành (bước khởi động research, KHÔNG thay research):** chạy
>   `node scripts/kairo-lookup.mjs "<mô tả yêu cầu khách>"` để lấy khung operating-model chuẩn ngành
>   (actors/value_chain/processes/rules/kpis/controls/exceptions) + câu hỏi mở làm **checklist chống-bỏ-sót**.
>   Đây là TÀI LIỆU THAM KHẢO — agent research vẫn tự web-research + mổ file khách + quyết; công cụ chỉ
>   surface, không chọn ngành thay. OUT_OF_CATALOG là kết quả hợp lệ (ngành chưa có mẫu), không phải lỗi.

Lý do chưa áp thẳng: SKILL.md là file canonical đang phục vụ app thật (TuyenDung) — chờ user duyệt mới sửa.
