// Clip 09 · Việc thật: cuối năm làm báo cáo tổng kết, số liệu rời rạc → mẫu «Báo cáo tổng kết» → gõ số liệu vào ô → AI viết
// thành báo cáo ba phần → soát → tệp Word 3 trang. Clip dài 75–90 s, nhịp chậm (chủ dự án chốt 01/12/2026, sau góp ý 27/11).
// SOÁT (prod 01/12/2026, tài khoản demo-web-clip-3, quay bằng video/cong-cu/quay-web/quay-09.mjs → video/anh/viec-that/web-09*):
//  ✔ «Mẫu văn bản» (/mau), gõ «tong ket» → 80 mẫu lọc còn 3: «Báo cáo tổng kết năm 2025» (Tổng hợp), «Báo cáo tổng kết»
//    (Hành chính), «Biên bản họp UBND». Chọn «Báo cáo tổng kết» (Hành chính) — mẫu «năm 2025» ghi khung năm 2025 và Nơi nhận
//    «UBND huyện/quận» nên KHÔNG dùng.
//  ✔ Mẫu «Báo cáo tổng kết» (CreateBaoCaoTongKetTemplate, mau-cai-san.json): «Nội dung mẫu» khung I. KẾT QUẢ ĐẠT ĐƯỢC ·
//    II. TỒN TẠI, HẠN CHẾ · III. NGUYÊN NHÂN · IV. PHƯƠNG HƯỚNG, NHIỆM VỤ TIẾP THEO (4 phần — lời «khung có sẵn bốn phần»).
//  ✔ «Soạn bằng AI theo mẫu» → «Soạn theo mẫu: Báo cáo tổng kết»; ô Tên cơ quan «UBND xã A», Người ký «Nguyễn Văn B», Chức danh
//    «Chủ tịch» TỰ ĐIỀN từ Cài đặt › Cơ quan (SoanThao.tsx org_name → ten_co_quan) — lời «tên xã, người ký đã điền sẵn».
//  ✔ Chỉ gõ 4 ô (số liệu HƯ CẤU, ghi «Số liệu ví dụ» trên hình móc): Kỳ báo cáo «Năm 2026» · Kết quả «Thu ngân sách đạt 108% dự
//    toán; giải quyết 1.245 hồ sơ thủ tục hành chính, 97% đúng hạn; làm mới 3,2 km đường giao thông nông thôn; 93% người dân tham
//    gia bảo hiểm y tế» · Tồn tại «Còn 38 hồ sơ trễ hạn; chuyển đổi số chưa đều giữa các thôn» · Phương hướng «Năm 2027: 100% hồ
//    sơ đúng hạn; làm thêm 2 km đường; mở rộng thanh toán không dùng tiền mặt».
//  ✔ «Soạn bằng AI · 5–20 credit» → «AI đang xử lý» 15,0 s (tua nhanh; lời «chờ chưa tới nửa phút») → «Đã trừ 9 credit · còn 21».
//  ✔ Bản nháp (web-09.ket-qua.json): PHẦN I KẾT QUẢ (108%, 1.245, 97%, 3,2 km, 93% — đúng số đã gõ, không số mới) · PHẦN II TỒN
//    TẠI, HẠN CHẾ VÀ NGUYÊN NHÂN (38 hồ sơ; «- [bổ sung nguyên nhân khách quan].» để trống) · PHẦN III PHƯƠNG HƯỚNG NĂM 2027 (100%,
//    2 km, thanh toán không dùng tiền mặt) → lời «đủ ba phần», «số liệu lấy đúng chỗ anh chị đã gõ», «chỗ còn thiếu, AI để trống».
//    Prompt BaoCao (vanbanplus-api prompt.ts baoCao): «Số liệu chỉ lấy từ THÔNG TIN, không tự đặt số; chỗ thiếu để "[...]"».
//  ✔ «Nguyên nhân chủ quan» (2 ý) và «III. KIẾN NGHỊ» KHÔNG có trong ô đã gõ → lời «là AI tự đề xuất, anh chị soát lại».
//  ✔ Kính gửi «Ủy ban nhân dân tỉnh B», căn cứ «Luật Tổ chức chính quyền địa phương số 72/2025/QH15» (chính quyền hai cấp) — không
//    phóng, lời không nhắc căn cứ.
//  ✔ «Xem bố cục» → «Xuất Word» tải .docx thật (web-09-bao-cao.docx), 3 trang (LibreOffice → PDF → word-09-trang1..3.png 220 dpi):
//    trang 1 quốc hiệu, tên cơ quan, số, BÁO CÁO, Kính gửi; trang 3 Nơi nhận + CHỦ TỊCH + Nguyễn Văn B → lời «có quốc hiệu, kính
//    gửi, nơi nhận, chỗ ký». Lời KHÔNG nói «đúng thể thức».
//  · Ô mẫu là ô một dòng: chữ dài trôi ngang, chỉ thấy đuôi khi gõ → cửa sổ phóng nhãn ô + phụ đề, không cần đọc hết chữ trong ô.
//  · Lần quay đầu ghép MP4 hỏng (PC thiếu bộ nhớ) → ghép lại tay từ khung; web-09.moc.json chép từ log (không có hộp chạm).
import { canhKet, canhTomTat, lucNode, chipKhai, dtKhai, goiKhai, cuaSoKhai, cuaSoVideoKhai, videoKhai, mocKhai, lopKhai, hoiKhai, sangKhai } from "../kit.mjs";
import { NGU_CANH, CSS, WEB } from "./loat.mjs";

const A = (ten) => `viec-that/${ten}`;
const V = A("web-09.mp4");
const DT = { rong: 500, trai: 470, tren: 200, xoay: 0 };   // điện thoại lệch phải (chừa nhãn cảnh), cao ≈ 1098 → đáy ≈ 1298
const TRANG = [1819, 2573];                                // word-09-trang*.png (220 dpi)

/** điện thoại chạy bản quay theo `khoa` (+ phu thêm) */
const dtVideo = (id, khoa, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A("web-09-dau.png") }],
  phu: videoKhai(u(V), { id: `${id}-v`, khoa }) + phu }, u);
/** cửa sổ phóng một vùng bản quay; `o` = { trai, rong } (mặc định 65 · 950) */
const zoom = (id, u, vung, tren, hien, an, khoa, phu = "", o = {}) =>
  cuaSoVideoKhai(id, u(V), WEB, vung, { trai: o.trai ?? 65, tren, rong: o.rong ?? 950 }, hien, an, { khoa }, phu);
/** cửa sổ phóng một KHUNG ĐỨNG YÊN (ảnh web-09-<giây>.png cắt từ bản quay) — bớt thẻ video: 20 thẻ cùng nạp bản quay
 *  100 s thì trang dựng quá 60 s chưa nạp xong (lỗi 01/12/2026) */
const anhCs = (id, u, giay, vung, tren, hien, an, phu = "", o = {}) =>
  cuaSoKhai(id, u(A(`web-09-${giay}.png`)), WEB, vung, { trai: o.trai ?? 65, tren, rong: o.rong ?? 950 }, hien, an, phu);

// Khóa thời gian bản quay theo mốc lời (giây trong web-09.mp4 — web-09.moc.json).
// danh sách đứng tới hết cụm «Chọn mẫu báo cáo tổng kết», chạm ở cuối cụm (7,32), lúc trang tải (7,3–9,0) lướt qua trong khoảng lặng dấu phẩy
const K_MAU = [["s", 1.2], ["c0k1", 1.93], ["c0k2", 4.6], ["c0e", 5.9], ["c1k0e-0.3", 7.1], ["c1k0e-0.05", 7.32], ["c1k1", 9.3], ["c1k1e", 15.8], ["c2", 17.2], ["e", 17.4]];
const K_DIEN = [["s", 22.4], ["c0k0w0+0.15", 23.13], ["c0k1", 27.6], ["c0e+0.2", 28.6], ["c1", 29.4], ["c1k1", 31.1], ["c1k2", 39.0], ["c1k3", 42.8], ["c1e", 47.5], ["c2", 48.0], ["e", 48.6]];
const K_AI = [["s", 51.9], ["c0k0w0+0.15", 52.72], ["c0k1", 53.6], ["c0e", 67.6], ["c1", 69.8], ["e", 75.0]];
const K_DOC = [["s", 75.0], ["c0k1", 76.0], ["c0k2", 77.0], ["c0e", 77.0], ["c1", 77.6], ["c1k1", 78.7], ["c1e", 78.7], ["c2", 79.4], ["c2k1", 81.0], ["e", 81.0]];
const K_SOAT = [["s", 81.0], ["c0k0e", 81.0], ["c0k1", 84.2], ["e", 84.2]];
// Cảnh Xuất Word: điện thoại dùng ảnh tĩnh web-09-88.5 → web-09-96.0 (bản dựng 06:35 có thẻ video cảnh này ra màn đen).

/** tờ báo cáo trống + ghi chép số liệu rải rác của cảnh móc (vẽ bằng HTML; số liệu ví dụ) */
const GIAY_TRONG = `<div class="vt-giay b9-giay">
  <div class="b9-dau"><span>ỦY BAN NHÂN DÂN<br>XÃ A</span><span>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</span></div>
  <div class="b9-ten">BÁO CÁO</div><div class="b9-trich">Tổng kết công tác năm 2026</div>
  ${["I.", "II.", "III.", "IV."].map((m) => `<div class="b9-muc"><b>${m}</b><i></i></div><i class="b9-dong"></i><i class="b9-dong b9-ngan"></i>`).join("")}
</div>`;
const GHI = [
  ["Thu ngân sách", "108% dự toán", 70, 560, -6],
  ["Hồ sơ thủ tục", "1.245 · 97% đúng hạn", 600, 610, 5],
  ["Đường giao thông", "+3,2 km", 100, 860, 4],
  ["Bảo hiểm y tế", "93%", 640, 900, -4],
  ["Trễ hạn", "38 hồ sơ", 360, 1010, -2],
];

export default {
  ten: "09-bao-cao-tong-ket",
  tieuDe: "Việc thật · 9 · Báo cáo tổng kết năm — số liệu rời rạc thành báo cáo",
  bia: { dong: ["Báo cáo tổng kết", "viết từ đâu?"], cat: [0.08, 0.55] },
  kichBan: [
    { canh: "moc", cau: [
      { loi: "Cuối năm, văn phòng xã phải nộp báo cáo tổng kết cả năm.", chu: "Cuối năm — *báo cáo tổng kết cả năm*" },
      { loi: "Số liệu thì có, nhưng rải rác mấy tờ ghi chép, chưa biết viết từ đâu?", chu: "Số liệu rải rác — *viết từ đâu?*", nghiSau: 0.3 },
    ]},
    { canh: "mau", cau: [
      { loi: "Mở kho mẫu, gõ tổng kết, không cần dấu.", chu: "Mẫu văn bản → «tong ket» — *không cần dấu*" },
      { loi: "Chọn mẫu báo cáo tổng kết, khung có sẵn bốn phần.", chu: "*Báo cáo tổng kết* — khung có sẵn 4 phần" },
      { loi: "Kết quả, tồn tại, nguyên nhân, phương hướng.", chu: "Kết quả · Tồn tại · Nguyên nhân · *Phương hướng*", nghiSau: 0.4 },
    ]},
    { canh: "dien", cau: [
      { loi: "Chạm soạn theo mẫu, tên xã, người ký đã điền sẵn.", chu: "Soạn theo mẫu — *tên xã, người ký điền sẵn*" },
      { loi: "Anh chị gõ mấy con số đang có, vào ô kết quả, tồn tại, phương hướng.", chu: "Gõ số liệu đang có → *Kết quả · Tồn tại · Phương hướng*" },
      { loi: "Không cần câu chữ, ghi như ghi chép là được.", chu: "*Không cần câu chữ* — ghi như ghi chép", nghiSau: 0.3 },
    ]},
    { canh: "ai", cau: [
      { loi: "Chạm Soạn bằng AI, chờ chưa tới nửa phút.", chu: "Chạm *Soạn bằng AI* — chờ chưa tới nửa phút", nghiSau: 0.3 },
      { loi: "Bản nháp ra đủ ba phần.", chu: "Bản nháp — *đủ 3 phần*" },
    ]},
    { canh: "doc", cau: [
      { loi: "Phần một, kết quả, số liệu lấy đúng chỗ anh chị đã gõ.", chu: "Phần I · Kết quả — *số liệu đúng chỗ đã gõ*", nghiSau: 0.4 },
      { loi: "Phần hai, tồn tại và nguyên nhân, chỗ còn thiếu, AI để trống cho anh chị điền.", chu: "Phần II — *chỗ thiếu để trống* cho anh chị điền", nghiSau: 0.3 },
      { loi: "Phần ba, phương hướng năm tới.", chu: "Phần III · *Phương hướng năm 2027*", nghiSau: 0.4 },
    ]},
    { canh: "soat", cau: [
      { loi: "Nguyên nhân chủ quan, kiến nghị, là AI tự đề xuất, anh chị soát lại.", chu: "Nguyên nhân · kiến nghị: *AI đề xuất — soát lại*", nghiSau: 0.3 },
    ]},
    { canh: "word", cau: [
      { loi: "Xem bố cục trang giấy, rồi xuất ra tệp văn bản.", chu: "Xem bố cục → *Xuất Word*" },
    ]},
    { canh: "cam-ve", cau: [
      { loi: "Tệp ba trang, có quốc hiệu, kính gửi, nơi nhận, chỗ ký.", chu: "Tệp Word 3 trang — *quốc hiệu · kính gửi · nơi nhận · chỗ ký*" },
      { loi: "Điền nốt chỗ trống, rồi trình ký.", chu: "Điền chỗ trống → *trình ký*", nghiSau: 0.3 },
    ]},
    canhTomTat("Báo cáo tổng kết", [
      ["Chọn mẫu có sẵn", "Chọn mẫu có sẵn"],
      ["Gõ số liệu đang có", "Gõ số liệu đang có"],
      ["AI viết thành báo cáo", "AI viết · tải Word"],
    ]),
    canhKet(),
  ],
  css: CSS + `
.b9-giay{position:absolute;inset:0;box-sizing:border-box;padding:34px 40px;font-family:"Times New Roman",serif;color:#111}
.b9-dau{display:flex;justify-content:space-between;font-size:15px;font-weight:700;text-align:center;line-height:1.35}
.b9-ten{text-align:center;font-weight:700;font-size:30px;margin-top:40px}
.b9-trich{text-align:center;font-weight:700;font-size:20px;margin:6px 0 26px}
.b9-muc{display:flex;align-items:center;gap:14px;font-size:24px;margin-top:22px}
.b9-muc i{flex:1;height:16px;border-radius:8px;background:#e2e8f0}
.b9-dong{display:block;height:13px;border-radius:7px;background:#eef2f7;margin:12px 0 0 46px}
.b9-ngan{width:55%}
.b9-ghi{position:absolute;width:360px;box-sizing:border-box;padding:18px 22px;background:#fef08a;border-radius:6px;
  box-shadow:0 14px 30px rgba(15,23,42,.25);font-size:30px;line-height:1.25;color:#1e293b}
.b9-ghi b{display:block;font-size:26px;font-weight:600;color:#475569}
.b9-ghi span{font-weight:800}
.b9-vd{position:absolute;font-size:24px;font-weight:600;color:#64748b;background:#f1f5f9;border-radius:10px;padding:4px 12px}
`,
  canh: {
    "moc": { khai: true, html: () => `
      ${mocKhai(`${NGU_CANH()}Cuối năm —<br>*báo cáo tổng kết cả năm*`, { tren: 250, co: 70, gach: "c0k1w5" })}
      ${lopKhai(GIAY_TRONG, "s-2", null, "left:150px;top:540px;width:780px;height:640px")}
      ${GHI.map(([nhan, so, x, y, xoay], i) => lopKhai(`<div class="b9-ghi" style="left:${x}px;top:${y}px;transform:rotate(${xoay}deg)"><b>${nhan}</b><span>${so}</span></div>`,
        `c1k0+${(i * 0.18).toFixed(2)}`, null, "left:0;top:0;width:100%;height:100%")).join("")}
      ${lopKhai(`<div class="b9-vd" style="left:560px;top:1140px">Số liệu ví dụ</div>`, "c1k0", null, "left:0;top:0;width:100%;height:100%")}
      ${hoiKhai(885, 1090, "c1k2")}
      ${goiKhai("📅 Tháng 12 · tổng kết năm", { trai: 60, tren: 1205, hien: "c0k1", tu: "trai" })}` },

    "mau": { khai: true, html: ({ u }) => `
      ${chipKhai("① Chọn mẫu")}
      ${dtVideo("dt-mau", K_MAU, u)}
      ${goiKhai("🔎 gõ không dấu", { trai: 40, tren: 300, hien: "c0k1", an: "c0k2+0.6", tu: "trai" })}
      ${anhCs("cs-ds", u, "6.5", [0.02, 0.33, 0.98, 0.63], 640, "c0e", "c1k0e-0.3", sangKhai([1, 40, 99, 65], "c1", "c1k0e-0.3"))}
      ${anhCs("cs-khung", u, "17.4", [0.03, 0.30, 0.97, 0.81], 262, "c1k1-0.2", "e",
        sangKhai([4.5, 29, 48, 36.5], "c2k0", "c2k1") + sangKhai([4.5, 50, 46, 57], "c2k1", "c2k2")
        + sangKhai([4.5, 71, 41.5, 78], "c2k2", "c2k3") + sangKhai([4.5, 91.5, 85, 98.5], "c2k3", "e"), { trai: 110, rong: 860 })}` },

    "dien": { khai: true, html: ({ u }) => `
      ${chipKhai("② Gõ số liệu")}
      ${dtVideo("dt-dien", K_DIEN, u)}
      ${anhCs("cs-ten", u, "28.0", [0.03, 0.19, 0.97, 0.36], 280, "c0k1-0.1", "c0e+0.3", sangKhai([3, 60, 97, 96], "c0k1", "c0e+0.3"))}
      ${anhCs("cs-ky", u, "28.0", [0.03, 0.755, 0.97, 0.86], 700, "c0k2-0.1", "c0e+0.3", sangKhai([3, 28, 97, 86], "c0k2", "c0e+0.3"))}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 300, hien: "c1k0", an: "c1e", tu: "trai", lop: "vt-tua" })}
      ${zoom("cs-o", u, [0.03, 0.36, 0.97, 0.76], 400, "c0e+0.3", "e", K_DIEN,
        sangKhai([2, 7, 98, 23.5], "c1k0", "c1k1") + sangKhai([2, 32, 98, 48], "c1k1", "c1k2")
        + sangKhai([2, 56, 98, 72.5], "c1k2", "c1k3") + sangKhai([2, 80.5, 98, 97], "c1k3", "c2"))}
      ${goiKhai("✓ Ghi như ghi chép", { trai: 40, tren: 300, hien: "c2k0", tu: "trai" })}` },

    "ai": { khai: true, html: ({ u }) => `
      ${chipKhai("③ AI soạn")}
      ${dtVideo("dt-ai", K_AI, u)}
      ${zoom("cs-nut", u, [0.03, 0.74, 0.97, 0.88], 640, "s+0.1", "c1-0.1", K_AI, sangKhai([4, 32, 70, 71], "c0k0", "c0k1"))}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 300, hien: "c0k1", an: "c0e+0.3", tu: "trai", lop: "vt-tua" })}
      ${anhCs("cs-dau", u, "71.0", [0.03, 0.08, 0.97, 0.48], 300, "c1-0.1", "e")}` },

    "doc": { khai: true, html: ({ u }) => `
      ${chipKhai("④ Đọc bản nháp")}
      ${dtVideo("dt-doc", K_DOC, u)}
      ${zoom("cs-p1", u, [0.03, 0.08, 0.97, 0.66], 255, "s", "c1-0.1", K_DOC,
        sangKhai([1, 34, 99, 47.5], "c0k1", "c0k2") + sangKhai([4.5, 3.5, 95, 13.5], "c0k2", "c1-0.1")
        + sangKhai([4.5, 42.5, 95, 49], "c0k2+0.4", "c1-0.1") + sangKhai([4.5, 77, 95, 87.5], "c0k2+0.8", "c1-0.1")
        + sangKhai([4.5, 91.5, 80, 97.5], "c0k2+1.2", "c1-0.1"), { trai: 160, rong: 760 })}
      ${zoom("cs-p2", u, [0.03, 0.40, 0.97, 0.78], 260, "c1-0.1", "c2-0.1", K_DOC,
        sangKhai([1, 3, 99, 19.5], "c1k1", "c1k2") + sangKhai([5, 84, 73, 96.5], "c1k2", "c2-0.1"))}
      ${zoom("cs-p3", u, [0.03, 0.29, 0.97, 0.59], 300, "c2-0.1", "e", K_DOC,
        sangKhai([1, 2, 99, 24], "c2k1", "e") + sangKhai([1, 40, 99, 99], "c2k1+0.6", "e"))}` },

    "soat": { khai: true, html: ({ u }) => `
      ${chipKhai("⚠ Soát lại")}
      ${dtVideo("dt-soat", K_SOAT, u)}
      ${zoom("cs-soat", u, [0.03, 0.06, 0.97, 0.47], 260, "s", "e", K_SOAT,
        sangKhai([1, 3, 99, 53], "c0k0", "c0k1") + sangKhai([1, 57, 99, 99.5], "c0k1", "e"))}
      ${goiKhai("⚠ AI đề xuất — anh chị soát lại", { trai: 60, tren: 1190, hien: "c0k2", tu: "trai" })}` },

    "word": { khai: true, html: ({ u }) => `
      ${chipKhai("⑤ Xuất Word")}
      ${dtKhai("dt-word", { ...DT, lop: [{ anh: A("web-09-88.5.png") }, { anh: A("web-09-96.0.png"), hien: "c0k1" }] }, u)}
      ${anhCs("cs-bo-cuc", u, "88.5", [0.03, 0.09, 0.97, 0.48], 260, "c0k0+0.4", "c0k1")}
      ${anhCs("cs-nut-word", u, "96.0", [0.03, 0.17, 0.97, 0.31], 420, "c0k1", "e", sangKhai([2, 57, 32, 94], "c0k1w2", "e"))}` },

    "cam-ve": { khai: true, html: ({ u }) => `
      ${chipKhai("📄 Cầm về: tệp Word 3 trang")}
      ${[3, 2, 1].map((n, i) => lopKhai(`<img class="vt-giay" src="${u(A(`word-09-trang${n}.png`))}" style="left:${470 - i * 150}px;top:${330 - i * 16}px;width:520px;transform:rotate(${5 - i * 4}deg)">`, `s+${i * 0.15}`, null, "left:0;top:0;width:100%;height:100%")).join("")}
      ${goiKhai("✓ 3 trang · sửa được ngay", { trai: 560, tren: 1150, hien: "c0k0", an: "c0k1", tu: "phai" })}
      ${cuaSoKhai("cs-trang1", u(A("word-09-trang1.png")), TRANG, [0.06, 0.05, 0.94, 0.31], { trai: 65, tren: 380, rong: 950 }, "c0k1-0.1", "c0k3-0.1")}
      ${cuaSoKhai("cs-trang3", u(A("word-09-trang3.png")), TRANG, [0.06, 0.37, 0.94, 0.55], { trai: 65, tren: 420, rong: 950 }, "c0k3-0.1", "c1-0.1")}
      ${cuaSoKhai("cs-trang2", u(A("word-09-trang2.png")), TRANG, [0.10, 0.425, 0.62, 0.52], { trai: 65, tren: 450, rong: 950 }, "c1-0.1", "e",
        sangKhai([17, 62, 88, 95], "c1k0", "e"))}
      ${goiKhai("✍ Soát · điền · trình ký", { trai: 560, tren: 1150, hien: "c1k1", tu: "phai" })}` },
  },
  mocThu: (tatCa) => [
    ["01-ghi", lucNode(tatCa, "moc", "c1k2+0.3")],
    ["02-ds", lucNode(tatCa, "mau", "c1k0+0.3")], ["02-khung", lucNode(tatCa, "mau", "c2k3+0.2")],
    ["03-ten", lucNode(tatCa, "dien", "c0k2+0.3")], ["03-o", lucNode(tatCa, "dien", "c1k2+0.2")],
    ["04-nut", lucNode(tatCa, "ai", "c0k0+0.3")], ["04-tua", lucNode(tatCa, "ai", "c0k1+0.5")],
    ["05-p1", lucNode(tatCa, "doc", "c0k2+1.4")], ["05-p2", lucNode(tatCa, "doc", "c1k2+0.3")], ["05-p3", lucNode(tatCa, "doc", "c2k1+0.8")],
    ["06-soat", lucNode(tatCa, "soat", "c0k1+0.3")],
    ["07-bo-cuc", lucNode(tatCa, "word", "c0k0e")], ["07-word", lucNode(tatCa, "word", "c0k1w2+0.3")],
    ["08-trang1", lucNode(tatCa, "cam-ve", "c0k2")], ["08-trang3", lucNode(tatCa, "cam-ve", "c0k4")], ["08-trang2", lucNode(tatCa, "cam-ve", "c1k1")],
  ],
  anhBia: (tatCa) => lucNode(tatCa, "moc", "c1e-0.3"),
};
