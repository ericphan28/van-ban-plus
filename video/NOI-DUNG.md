# Nội dung clip — VanBanPlus («AI Tạo Văn Bản Hành Chính [GIKIDI]»)

> Phần RIÊNG của dự án cho skill `tao-clip-quang-ba`. Đọc hết tệp này trước khi viết lời một clip.
> Chốt với chủ dự án 08/11/2026.

## 1. Sản phẩm và người xem

- **Sản phẩm:** VanBanPlus — phần mềm Windows soạn văn bản hành chính bằng AI cho cá nhân cán bộ, công chức (sổ tay công
  việc: soạn nháp, kiểm tra, tóm tắt, quản lý văn bản đến/đi, xuất Word thể thức NĐ 30/2020). Tải miễn phí:
  vanbanplus.giakiemso.com (thanh toán gói chưa mở — không nói giá).
- **Người xem:** cán bộ, công chức, viên chức, văn thư ở xã, phường, trường học, bệnh viện, cơ quan.
- **Xưng hô cả loạt:** «anh chị».
- **Giọng:** Minh Quân PRO (Vbee `hn_male_minhquan_yt_24k-pre`) tốc độ 0.95.
- **Nơi đăng:** YouTube @gikidi.vanban, Trang Facebook «AI Tạo Văn Bản Hành Chính Gikidi», TikTok @gikidi.vanban.
  Lịch 2 clip/ngày 05:00 + 18:00 (`clip-dang`, khoá `AIVanBanCaNhan`).

## 2. Luật riêng của dự án

1. Kênh của Công ty Gia Kiệm Số, KHÔNG phải kênh cơ quan nhà nước — câu này có trong mô tả mọi bài đăng.
2. Không dùng hình Quốc huy (có trong `AIVanBan.Desktop/Assets/app.ico`) trên clip / kênh. Không tên cơ quan thật.
3. Quy định pháp luật: chỉ nói điều có trong nguyên văn `docs/van-ban-phap-quy/`, chép nguyên văn vào khối SOÁT đầu tệp clip.
4. Không đọc tên «VanBanPlus» (chỉ trên hình) — tránh phải duyệt cách đọc tên riêng.

5. **Clip hướng dẫn phần mềm (chủ dự án 27/11/2026, sau loạt «Việc thật» 01–08):** không hút người có nhu cầu thật vì
   hướng dẫn quá nhanh, clip quá ngắn (48–50 s), nội dung thiếu thực tế và hấp dẫn. Loạt sau: KHÔNG theo trần 30–52 s
   của kit; ít thao tác hơn mỗi clip, nhịp đủ chậm để làm theo (dừng trên kết quả, phóng chỗ bấm); mở bằng tình huống
   thật cụ thể của một vai, dữ liệu trông như thật; hỏi chủ dự án độ dài / định dạng trước khi lên kế hoạch loạt mới.
   **Đã chốt 01/12/2026:** viec-that 09+ dài 75–90 s, MỘT việc, 2–3 thao tác; chủ đề mở đầu = việc cuối năm
   (`viec-that/KE-HOACH.md`, khuôn tệp gần nhất: clip 11).

## 3. Tên riêng và chữ viết phòng thủ

| Trên hình | Lời đọc viết | Ghi chú |
|---|---|---|
| NĐ 30/2020/NĐ-CP | «Nghị định ba mươi» | |
| mm, cm | «mi li mét», «xen ti mét» | |
| A4 | «A bốn» | đã nghe ổn 08/11/2026 (clip 02) |
| Times New Roman, Word | không đọc — chỉ trên hình | |

## 4. Được nói (sự thật đã soát — PROJECT_STATUS.md mục A, 08/11/2026)

- AI soạn bản nháp văn bản hành chính · AI kiểm tra lỗi chính tả, thể thức (`DocumentReviewService`) · AI tóm tắt văn bản
- Scan ảnh / PDF lấy chữ (OCR) · 41 mẫu văn bản · xuất Word thể thức NĐ 30/2020 · tải miễn phí cho Windows

## 5. Không được nói

- Giá, gói trả phí, «hỗ trợ 24/7», «sao lưu tự động», «chia sẻ nhóm» (chưa kiểm chứng) · «tiết kiệm 3–5 giờ/ngày»
- Phần mềm tự làm đúng một quy định cụ thể (tự ghi ngày 05, tự căn lề…) khi chưa soát mã · «tốt nhất», «chuẩn 100%»

## 6. Chữ cần che trên ảnh

- Chưa có ảnh chụp màn hình app. Khi chụp: chỉ dữ liệu demo (`SeedDataService`), che khoá API, tên người thật.

## 8. Loạt

- **`viec-that/` — loạt chính từ 22/11/2026**: trải nghiệm thật web + desktop, giá trị khách trả tiền
  (kế hoạch: `viec-that/KE-HOACH.md`). Thay `lam-that/` và `huong-dan-web/`.
- `the-thuc/` — mẹo thể thức NĐ 30, **dừng ở clip 46** (chủ dự án 22/11/2026: không phải hướng hay).
- `lam-that/` — quay bản cài máy giải việc thật (kế hoạch: `lam-that/KE-HOACH.md`).
- `huong-dan-web/` — hướng dẫn bản web (kế hoạch: `huong-dan-web/KE-HOACH.md`).

## 9. Bản web (mở bán 18/11/2026) — được nói

- Địa chỉ app.vanbanplus.giakiemso.com, dùng trên trình duyệt, không cần cài. Mua gói / credit / dung lượng trong web bằng
  chuyển khoản VietQR, kích hoạt tự động 1–2 phút, «Không lưu thẻ, không tự động trừ tiền» (nguyên văn trên web).
- Giá đọc từ prod `/api/plans`, `/api/goi-nap`, `/api/v2/goi-dung-luong` ngay trước khi viết (18/11: Khởi đầu 99.000đ/tháng,
  nạp 160/350/750 credit = 49/99/199 nghìn, dùng 90 ngày). Mục 5 «không nói giá» chỉ áp cho bản cài máy.
- Chưa có — không nói: đồng bộ với bản cài máy, app điện thoại, tổ chức nhiều người dùng chung kho.
