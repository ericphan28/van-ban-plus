# Loạt «Việc thật» (video/viec-that/)

Chủ dự án chốt 22/11/2026: bỏ hướng mẹo NĐ 30 (loạt `the-thuc/` dừng ở clip 46), chuyển sang **trải nghiệm thật** —
AI Văn Bản làm được gì cho khách, quay cả **bản web** lẫn **app desktop**, xoáy vào **giá trị khách sẵn sàng trả tiền**.
Loạt này thay `lam-that/` và `huong-dan-web/` (dùng lại công cụ quay / chụp và ảnh đã có của hai loạt đó).

## Khuôn một clip (45–50 s)

1. **Móc (0–4 s):** một việc cụ thể đang đè lên cán bộ — có giờ, có hạn, có người chờ
   («Ba giờ chiều nhận công văn, năm giờ phải trả lời»). Không mở bằng điều luật.
2. **Làm thật:** quay chính phần mềm giải xong việc đó; AI chạy thật, đoạn chờ tua nhanh có nhãn «tua nhanh».
3. **Kết quả cầm về:** tệp Word, bản tóm tắt, sổ văn bản… đặt to trên hình, nói rõ dùng ngay được gì.
4. **Màn kết:** địa chỉ bản web + giá đọc từ prod ngay trước khi viết + «dùng thử miễn phí»
   (bản cài máy vẫn không nói giá — `NOI-DUNG.md` mục 5).

Luật giữ nguyên: xưng «anh chị», không đọc tên VanBanPlus, không chữ Latin trong lời đọc, không hứa «tiết kiệm X giờ»,
mỗi câu soát với mã / prod, ghi ✔ đầu tệp clip. NĐ 30 chỉ được nhắc như chi tiết phụ («ra đúng thể thức»).

## Bảng clip (ý — soát mã / prod trước khi viết lời)

| NN | Việc thật | Quay trên | Nguồn có sẵn |
|---|---|---|---|
| 01 | Nhận công văn lúc 15:00, cần văn bản trả lời trước giờ về → AI soạn → xuất Word | web | `huong-dan-web/02` (ảnh `video/anh/web-1/`) |
| 02 | Văn bản đến bản giấy dài → quét → AI tóm tắt để báo lãnh đạo | web + desktop | `lam-that` 03, 04; quét web đã sửa chiều 80b1cb0 |
| 03 | Trước khi trình ký, AI kiểm lỗi → bắt 4 lỗi cài sẵn, ra bản đã sửa | desktop | `lam-that/02` (quay lại bằng app ≥ 1.0.20) |
| 04 | Họp xong → xuất biên bản cuộc họp ra Word | desktop | `lam-that/05` |
| 05 | Tìm lại văn bản năm ngoái: gõ không dấu, Ctrl+K, ra ngay | web | `huong-dan-web/06` |
| 06 | Sổ văn bản đến tự đánh số, tự cảnh báo quá hạn | desktop | `lam-that/06` |
| 07 | Kế hoạch, báo cáo dài → AI dựng khung từ mẫu có sẵn | web | L5 mẫu `/soan-thao?mau=` |
| 08 | Lịch họp + album ảnh hoạt động lưu một chỗ | web | `huong-dan-web/05` |
| 09 | Cuối năm: báo cáo tổng kết năm từ số liệu rời rạc | web | mẫu L5 «Báo cáo tổng kết» (Hành chính) |
| 10 | Cuối năm: kế hoạch công tác năm 2027 chia theo quý | web | mẫu L5 «Kế hoạch công tác» |
| 11 | Cuối năm: giấy mời hội nghị tổng kết | web | Soạn thảo AI › Giấy mời |
| 12 | Cuối năm: tờ trình xin bổ sung kinh phí tổng kết, khen thưởng | web | Soạn thảo AI › Tờ trình |
| 13 | Cuối năm: quyết định khen thưởng tập thể, cá nhân | web | Soạn thảo AI › Quyết định › mẫu khen thưởng |
| 14 | Cuối năm: công văn đôn đốc nộp báo cáo năm | web | Soạn thảo AI › Công văn |
| 15 | Cuối năm: thông báo nghỉ Tết Dương lịch + phân công trực | web | Soạn thảo AI › Thông báo |

**Khuôn từ clip 09 (chủ dự án chốt 01/12/2026, sau nhận xét 27/11 «quá nhanh, quá ngắn»):** 75–90 s, MỘT việc, 2–3 thao tác,
mỗi kết quả dừng ≥ 2 s + phóng chỗ bấm, đoạn AI chờ tua nhanh có nhãn; chủ đề mở đầu = việc cuối năm. Khuôn tệp gần nhất: clip 11.
Tài khoản demo web: mỗi clip một tài khoản `VBP_TK=N` (3–6 đăng ký 01/12/2026, 30 credit/tháng; `quay.mjs dang-ky`).
**Bẫy dựng (01/12/2026):** trang dựng nhiều thẻ video (12–20 thẻ cùng chạy bản quay 1170×2532) cho cả cảnh đen hoặc treo khi PC
thiếu RAM — `--thu` và `soat-mp4` KHÔNG lộ. Chỗ hình đứng yên dùng ảnh tĩnh trích đúng giây (`web-NN-<giây>.png`), giữ ≤ 4 thẻ
video; soát MP4 bằng quét độ sáng vùng điện thoại mỗi 0,25 s (`crop=iw*0.5:ih*0.5:iw*0.25:ih*0.2,fps=4,signalstats`, Y < 30 = tối).
Dựng nhiều clip trên PC thì khóa `video/.tam/khoa-dung` (ghi `ai-giu.txt`), từng clip một.

**Trạng thái:** 01 dựng PC 22/11/2026, 47,8 s — hẹn 26/11 10:00 · 02 dựng PC 22/11/2026, 50,5 s — hẹn 26/11 17:00
· 03 dựng PC 22/11/2026, 48,1 s — hẹn 27/11 05:00 (YouTube + Facebook + TikTok; lệnh: máy chủ `~/tam-vb/dang-viec-that.sh`).
03: AI có thẻ riêng cho 3/4 lỗi cài (lỗi «Kính gửi» chỉ sửa trong bản đã sửa) → lời không nói «AI bắt 4 lỗi»; bản đã sửa tự thêm ý
không có trong bản gốc → không phóng phần thân; «Xuất Word» của hộp AI Kiểm tra bọc nhầm vào khuôn BÁO CÁO → không quay.
04 dựng PC 23/11/2026, 49,9 s — hẹn 27/11 10:00 (lệnh: máy chủ `~/tam-vb/dang-viec-that-04.sh`). Xuất thử bằng bản 1.0.21 thấy sai thể thức (tên cơ quan dưới Quốc hiệu, không số/ký hiệu,
địa danh «.........», tên người ký rơi sang trang sau, không đặt khổ A4) → đã sửa `MeetingWordExportService` + bộ kiểm
`MeetingWordExportTests`, quay bằng app dựng từ mã đã sửa. Đã phát hành bản cài 1.0.22 (26/11/2026) có bản sửa này. Lời không nói
«đúng thể thức» (lề trang bản xuất chưa theo NĐ 30). Cuộc họp hư cấu «Họp giao ban tháng 11 năm 2026» (UBND xã A) tạo qua giao diện.

05–08 dựng PC 26/11/2026 bằng bốn agent con song song, hẹn 05 27/11 17:00 · 06 28/11 05:00 · 07 28/11 10:00 · 08 28/11 17:00 (lệnh: máy chủ `~/tam-vb/dang-viec-that-05-08.sh`):
- 05 «Tìm văn bản năm ngoái», 50,1 s — quay KHUNG MÁY TÍNH (Ctrl+K là phím tắt; điện thoại chỉ mở qua menu tài khoản),
  `quay-web/quay-05.mjs`. Gõ «to cong nghe so» ra 2 văn bản sau 0,84 s; 5 văn bản hư cấu năm 2025 tạo qua giao diện
  (86/QĐ-UBND + ảnh bản gốc), tài khoản 1, không AI. Chưa nghe Whisper.
- 06 «Sổ văn bản đến», 49,7 s — bản cài dựng từ main 1.0.22, cửa sổ ngoài màn + UIA + PrintWindow
  (`quay-app/quay-viec-that-06.ps1`; PC có người dùng nên không dùng gdigrab + chuột thật). Dữ liệu demo tạo lại qua giao diện,
  quay xong chép trả `documents.db` gốc. Lỗi gặp: đổi Loại trong hộp Sửa sinh lại ô Số; nút lọc «Quá hạn» không khớp con số
  thông báo; cột Hạn xử lý cắt chữ; Thêm VB đến điền sẵn số/cơ quan/người ký của VB đi.
- 07 «Kế hoạch theo mẫu», 50,5 s — web, tài khoản 2: AI soạn thật trừ 11 credit, còn 8 (không đủ cho lượt AI nữa). Mẫu
  «Kế hoạch tổ chức sự kiện», chỉ gõ 4 ô (đủ 7 ô ước tính 5–20 > số dư 19 → bị chặn); Word 4 trang. Lời nói «chỗ AI đề xuất,
  soát lại» (AI tự thêm 120 đại biểu, mốc giờ, chia kinh phí); né dòng «Hường trực» + địa danh thiếu «Xã». Lỗi: nhiều mẫu L5
  (KH/BC UBND xã, mẫu cửa hàng) dùng khóa ô mà prompt KeHoach/BaoCao không đọc → AI không nhận nội dung đã điền. Ảnh bìa
  còn bóng nhãn «① Chọn mẫu». `quay-web/quay-07.mjs`.
- 08 «Lịch họp + album», 50,3 s — web, tài khoản 1, không AI. Cuộc họp hư cấu «Ra quân trồng cây xanh tuyến đường liên ấp» +
  3 album tạo qua giao diện; ảnh CC0 Wikimedia Commons, không mặt người (`web-08-anh/nguon.json`). Trình duyệt đặt vi-VN để ô
  ngày ra 26/11/2026. «Tải ảnh gốc» mở tab mới nên chỉ quay cảnh chạm nút. `quay-web/quay-08.mjs`.

09–13 dựng PC 01/12/2026 bằng năm agent con song song, hẹn 09 01/12 17:00 · 10 02/12 05:00 · 11 02/12 10:00 · 12 02/12 17:00 ·
13 03/12 05:00 (lệnh: máy chủ `~/tam-vb/dang-viec-that-NN.sh`; `.mjs` đã chép tay lên máy chủ, chưa track — xoá trước `git pull`):
- 09 «Báo cáo tổng kết năm», 79,7 s — tài khoản 3, `quay-web/quay-09.mjs`. Mẫu «Báo cáo tổng kết» (Hành chính); KHÔNG dùng «Báo cáo
  tổng kết năm 2025» (khung năm 2025, Nơi nhận «UBND huyện/quận» — lỗi mẫu cần sửa, mẫu này ra đầu khi tìm «tong ket»). Gõ 4 ô số
  liệu hư cấu → AI 15 s, 9 credit → Word 3 trang; nguyên nhân chủ quan + kiến nghị AI đề xuất → lời «soát lại». Nghe lại «AI».
- 10 «Kế hoạch công tác năm 2027», 79,6 s — tài khoản 4, `quay-10.mjs`. Gõ 3 ô (năm · mục tiêu · việc 4 quý) → AI 15 s, 10 credit →
  Word 3 trang; hạn để «[...]» → lời «AI để trống». Lỗi: ô «Mục tiêu», «Nhiệm vụ» của mẫu L5 là ô một dòng. Nghe lại «hai không hai bảy».
- 11 «Giấy mời hội nghị tổng kết năm», 78,3 s — tài khoản 1, `quay-11.mjs`. Gõ 4 ô → AI 10 s, 5 credit → Word 1 trang. Không làm
  «bản tự kiểm điểm» (web không có loại / mẫu). Lỗi: Giấy mời không có ô người ký (Word để «[Họ và tên]»); AI thêm «Thừa ủy quyền…
  Văn phòng UBND xã kính mời» trái khối ký TM. UBND → clip khoanh + «soát lại».
- 12 «Tờ trình xin kinh phí tổng kết, khen thưởng», 88,9 s — tài khoản 5, `quay-12.mjs`. Gõ 4 ô (42,5 triệu) → AI 13,6 s, 7 credit →
  Word 3 trang. AI tự thêm căn cứ luật + «nguồn dự phòng ngân sách xã» → «soát lại». Lỗi: chữ thường sau dấu chấm, «Chi ma-két»,
  Word xuống dòng lệch ở «Căn cứ Nghị quyết số / /NQ-HĐND».
- 13 «Quyết định khen thưởng cuối năm», 84,4 s — tài khoản 6, `quay-13.mjs`. Gõ 3 ô, người ký lấy từ Cài đặt → AI 11 s, 6 credit →
  Word 2 trang. AI tự thêm căn cứ (không đọc tên luật), Điều 2 tiền thưởng → «AI viết thêm, soát lại». Lỗi: Nơi nhận trộn «Phó CTHĐND,
  Phó CTUBND». Nghe lại «trang», «tệp».

14–15 dựng PC 01/12/2026, quay SAU bản sửa API `cf3f1ef` (AI không tự điền căn cứ, Nơi nhận tách HĐND/UBND) + web `46be65f`
(ô người ký Giấy mời, ô nhiều dòng):
- 14 «Công văn đôn đốc nộp báo cáo năm», 89,8 s — tài khoản 5, `quay-14.mjs`. Gõ 3 ô (kính gửi · trích yếu · 4 ấp + 2 bộ phận chưa nộp,
  hạn 17 giờ 15/12/2026) → AI 12 s, 7 credit → Word 1 trang. AI vẫn tự viết câu mở «Thực hiện Kế hoạch…» + ý trách nhiệm → «soát lại».
  Khối ký chỉ «CHỦ TỊCH» (thiếu TM. UBND — đang sửa ở API). Hẹn 03/12 10:00.
- 15 «Thông báo nghỉ Tết Dương lịch + phân công trực», 88,3 s — tài khoản 6, `quay-15.mjs`. Gõ 3 ô → AI 12 s, 6 credit → Word 2 trang;
  AI để trống «Căn cứ […]»; tự thêm dặn dọn phòng, tắt điện → «soát lại». Không nói số ngày nghỉ theo luật. Hẹn 03/12 17:00.

**Công cụ quay của loạt (22/11/2026):**
- Web: `node video/cong-cu/quay-web/quay.mjs xem | dang-ky | 01 | 02` — CDP screencast khung 390×844 ×3 → `video/anh/viec-that/web-NN.mp4`
  + `.moc.json` (giây + hộp chạm). `VBP_TK=2` dùng tài khoản `demo-web-clip-2` (tài khoản 1 còn 18 credit tới 18/12).
- Giấy giả lập (cơ quan hư cấu tỉnh B / xã A, không con dấu): `node video/cong-cu/quay-web/giay.mjs`.
- Desktop: app dựng từ mã (`dotnet build … -o <scratchpad>`), ghi nền `quay-app/quay-nen.ps1` (MKV, dừng an toàn) + kịch bản
  `quay-viec-that-02a/b.ps1`. Hộp chọn tệp / hộp xác nhận chỉ lái được bằng `WScript.Shell.AppActivate` + `SendKeys`
  (`quay-app/chon-tep.ps1`). Bản quay dài phải cắt gọn trước khi đưa vào clip (tệp 556 s làm trang dựng ra khung đen).
- Tệp Word → ảnh trang: LibreOffice `--convert-to pdf` rồi PyMuPDF.
- Menu chuột phải / hộp báo tràn ra ngoài vùng ghi khi cửa sổ ở x 0 (màn 2560) → đặt cửa sổ app sát mép phải (`$X = 1120`,
  `quay-viec-that-04.ps1`). Đường dẫn không gõ bằng SendKeys (bộ gõ telex đổi «ys» → «ý») — dán qua bộ nhớ tạm hoặc dùng tên mặc định.
- gdigrab có lúc rớt khung (bản 04: 26 s ghi ra 17,6 s) → luôn dò mốc bằng tờ khung, tua bằng `khoa`.

Cách quay: desktop theo `video/lam-that/KE-HOACH.md` mục «Cách quay»; web theo `video/huong-dan-web/KE-HOACH.md` mục
«Cách chụp» (tài khoản demo web, QR thật luôn làm mờ).
