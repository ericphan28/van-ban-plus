// Clip 13 · Việc thật (cuối năm): danh sách khen thưởng đã chốt, cần quyết định trình Chủ tịch ký → Soạn thảo AI › Quyết định
// › «Quyết định khen thưởng» → gõ 3 ô (người ký lấy sẵn) → AI viết → Xem bố cục → tải Word 2 trang. Khuôn 01/12/2026: 75–90 s, MỘT việc.
// SOÁT (prod 01/12/2026, tài khoản demo-web-clip-6, quay bằng video/cong-cu/quay-web/quay-13.mjs 13 → video/anh/viec-that/web-13.*):
//  ✔ Soạn thảo AI › Bước 1/3 · Chọn loại › thẻ «Quyết định — Khen thưởng, bổ nhiệm, thành lập, phê duyệt» › Bước 2/3 ô
//    «Loại quyết định *» (select 4 mẫu, FormSoan.tsx) › «Quyết định khen thưởng» → ô «Tập thể / cá nhân được khen *», «Thành tích *»,
//    «Hình thức khen thưởng», «Ngày hiệu lực», «Người ký», «Chức danh người ký» (loai-soan.ts QuyetDinh mẫu + KY).
//  ✔ «Người ký» = «Nguyễn Văn B», «Chức danh người ký» = «Chủ tịch» điền sẵn từ hồ sơ Cơ quan (tuCoQuan nguoi_ky / chuc_danh,
//    SoanThao.tsx gia(); đặt ở Cài đặt khi đăng ký tài khoản demo) → lời «lấy sẵn từ phần cài đặt».
//  ✔ Gõ (hư cấu, UBND xã A): «Tập thể Ấp 3; ông Trần Văn C, Trưởng ấp 1; bà Lê Thị D, công chức Văn phòng - Thống kê» ·
//    «Hoàn thành xuất sắc nhiệm vụ năm 2026» · «Giấy khen của Chủ tịch UBND xã». «Ngày hiệu lực» để trống.
//  ✔ «Soạn bằng AI · 5–20 credit» → «AI đang xử lý» 30,2 → 41,6 s bản quay (~11 s; tua nhanh) → «Đã trừ 6 credit · còn 24».
//  ✔ Bản nháp (web-13.ket-qua.json) / Word (web-13-quyet-dinh.docx, 2 trang, ảnh word-13-trang1/2.png dựng bằng LibreOffice):
//    ỦY BAN NHÂN DÂN XÃ A · Quốc hiệu · «Số: /QĐ-UBND» · «Xã A, ngày … tháng … năm 2026» · QUYẾT ĐỊNH «Về việc tặng Giấy khen của
//    Chủ tịch Ủy ban nhân dân xã A cho các tập thể và cá nhân có thành tích hoàn thành xuất sắc nhiệm vụ năm 2026» · CHỦ TỊCH ỦY BAN
//    NHÂN DÂN XÃ A · Căn cứ … · QUYẾT ĐỊNH: Điều 1 «I. Tập thể: 1. Tập thể Ấp 3, xã A. II. Cá nhân: 1. Ông Trần Văn C, Trưởng ấp 1, xã A;
//    2. Bà Lê Thị D, công chức Văn phòng - Thống kê xã A.» · Điều 2 tiền thưởng · Điều 3 hiệu lực từ ngày ký · Điều 4 thi hành ·
//    Nơi nhận · «CHỦ TỊCH» · «Nguyễn Văn B» (trang 2).
//  · AI TỰ THÊM: ba dòng «Căn cứ» (Luật Tổ chức chính quyền địa phương 72/2025/QH15 — prompt máy chủ bắt buộc; Luật Thi đua,
//    khen thưởng 06/2022/QH15; Nghị định 98/2023/NĐ-CP), «Xét đề nghị của công chức Văn phòng - Thống kê», Điều 2 «Tiền thưởng … chi từ
//    Quỹ thi đua, khen thưởng». KHÔNG có nguyên văn trong docs/van-ban-phap-quy → lời KHÔNG khen căn cứ, KHÔNG đọc tên luật; khoanh
//    vàng hai chỗ trên tệp Word + lời «AI viết thêm, anh chị soát lại». Không nói «đúng thể thức», «đúng luật».
//  · Ghi chú «Khi xuất Word, … theo Nghị định 30/2020» có trên hình — lời KHÔNG nhắc. Số / ngày để trống → lời «ghi số, ngày tháng».
//  · Gạch đỏ kiểm chính tả của trình duyệt đã tắt khi quay (spellcheck của <html>, không phải của phần mềm).
import { canhKet, canhTomTat, lucNode, chipKhai, dtKhai, sangKhai, chamKhai, goiKhai, cuaSoKhai, cuaSoVideoKhai, videoKhai, mocKhai, lopKhai, hoiKhai } from "../kit.mjs";
import { NGU_CANH, CSS, WEB } from "./loat.mjs";

const A = (ten) => `viec-that/${ten}`;
const V = A("web-13.mp4");
const DT = { rong: 500, trai: 470, tren: 200, xoay: 0 };   // điện thoại lệch phải (chừa nhãn cảnh), cao ≈ 1104 → đáy 1304
const TRANG = [1241, 1754];

/** điện thoại chạy bản quay theo `khoa` (+ phu thêm, toạ độ % của khung quay) */
const dtVideo = (id, khoa, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A("web-13-dau.png") }],
  phu: videoKhai(u(V), { id: `${id}-v`, khoa }) + phu }, u);
const zoom = (id, u, vung, tren, hien, an, khoa, phu = "") => cuaSoVideoKhai(id, u(V), WEB, vung, { trai: 65, tren, rong: 950 }, hien, an, { khoa }, phu);
// Chỗ hình đứng yên dùng ẢNH TĨNH trích đúng giây của web-13.mp4 (bản MP4 đầu: 14 thẻ video mỗi trang → trình duyệt dựng bị đóng
// giữa chừng lúc PC thiếu RAM; clip 10 gặp cảnh đen cùng nguyên nhân). Chỉ còn 3 thẻ video: dt-dien, cs-o, dt-ai.
// web-13-chon-a 2,5 s · chon-b 6,0 · chon-c 9,0 · ky 24,5 · tru 44,5 · bc-a 54,4 · bc-b 58,0 · bc-c 63,0 · word-a 68,9 · word-b 70,2
const T = (ten) => A(`web-13-${ten}.png`);
const zoomAnh = (id, u, ten, vung, vi, hien, an, phu = "") => cuaSoKhai(id, u(T(ten)), WEB, vung, vi, hien, an, phu);
/** điện thoại bằng ảnh tĩnh: lop = [[tên, hien?], …] */
const dtAnh = (id, lop, u, phu = "") => dtKhai(id, { ...DT, lop: lop.map(([ten, hien]) => (hien ? { anh: T(ten), hien } : { anh: T(ten) })), phu }, u);

// mốc bản quay web-13.mp4 (web-13.moc.json): chạm Quyết định 4,89 · màn Loại quyết định 6,43 · chạm ô loại 7,62 · đã chọn 8,03 ·
// gõ ô 1 11,23 · ô 2 15,91 · ô 3 19,09 · cuộn tới ô người ký 22,90 · chạm AI 30,17 · AI xong 41,61 · chạm Xem bố cục 54,52 ·
// trang giấy 56,35 (đầu trang đứng yên tới 59,85; cuộn 59,85–60,2 xuống Điều 1 → khối ký, đứng yên 60,2–66,6) · chạm Xuất Word 69,13
// · hết 70,57
const K_DIEN = [["s", 9.9], ["c0k1", 11.23], ["c0e", 15.5], ["c1", 15.9], ["c1e", 18.9], ["c2", 19.09], ["c2e", 21.3], ["c3", 22.6], ["c3e", 27.0], ["e", 28.5]];
const K_AI = [["s", 29.4], ["c0k0w2", 30.17], ["c0k1", 30.6], ["c0e", 41.6], ["c1", 43.6], ["e", 45.5]];

/** tờ quyết định trống của cảnh móc (vẽ bằng HTML) */
const GIAY_TRONG = `<div class="vt-giay g13-giay">
  <div class="g13-dau"><span>ỦY BAN NHÂN DÂN<br>XÃ A</span><span>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</span></div>
  <div class="g13-ten">QUYẾT ĐỊNH</div><div class="g13-trich">Về việc khen thưởng năm 2026</div>
  <div class="g13-dong">🏅 Tập thể: <i></i></div><div class="g13-dong">🏅 Cá nhân: <i></i></div><div class="g13-dong">🏅 Cá nhân: <i></i></div>
  <i class="g13-vach"></i><i class="g13-vach g13-ngan"></i>
</div>`;

export default {
  ten: "13-quyet-dinh-khen-thuong",
  tieuDe: "Việc thật · 13 · Quyết định khen thưởng cuối năm",
  bia: { dong: ["Quyết định", "khen thưởng"], cat: [0.08, 0.55] },
  kichBan: [
    { canh: "moc", cau: [
      { loi: "Cuối năm, danh sách khen thưởng đã chốt, cần quyết định để Chủ tịch ký.", chu: "Danh sách khen đã chốt — *cần quyết định trình ký*", nghiSau: 0.3 },
      { loi: "Một tập thể, hai cá nhân, làm sao kịp trao ở hội nghị tổng kết?", chu: "1 tập thể · 2 cá nhân — *kịp trao ở hội nghị tổng kết?*", nghiSau: 0.3 },
    ]},
    { canh: "chon", cau: [
      { loi: "Trên trình duyệt, mở Soạn thảo, chọn Quyết định.", chu: "Soạn thảo AI → *Quyết định*", nghiSau: 0.2 },
      { loi: "Ô loại quyết định, chọn quyết định khen thưởng.", chu: "Loại quyết định → *Quyết định khen thưởng*", nghiSau: 0.5 },
    ]},
    { canh: "dien", cau: [
      { loi: "Ô đầu, gõ tên tập thể và từng cá nhân.", chu: "Ô 1 — *tập thể · từng cá nhân*" },
      { loi: "Ô thành tích, hoàn thành xuất sắc nhiệm vụ.", chu: "Thành tích — *hoàn thành xuất sắc nhiệm vụ*" },
      { loi: "Hình thức, giấy khen của Chủ tịch xã.", chu: "Hình thức — *Giấy khen của Chủ tịch xã*" },
      { loi: "Tên người ký, chức danh, đã lấy sẵn từ phần cài đặt.", chu: "Người ký · chức danh — *lấy sẵn từ Cài đặt*", nghiSau: 0.8 },
    ]},
    { canh: "ai", cau: [
      { loi: "Chạm Soạn bằng AI, chờ chừng mười giây.", chu: "*Soạn bằng AI* · chờ ~10 giây" },
      { loi: "Viết xong, số đã trừ hiện ngay trên đầu.", chu: "Xong — *Đã trừ 6 credit*", nghiSau: 1.0 },
    ]},
    { canh: "bo-cuc", cau: [
      { loi: "Chạm Xem bố cục, ra trang quyết định.", chu: "*Xem bố cục* → trang quyết định", nghiSau: 0.4 },
      { loi: "Có tên cơ quan, quốc hiệu, và tiêu đề quyết định.", chu: "Tên cơ quan · quốc hiệu · *tiêu đề quyết định*", nghiSau: 1.3 },
      { loi: "Điều một, tách riêng tập thể, và từng cá nhân.", chu: "Điều 1 — *tập thể · từng cá nhân* tách riêng", nghiSau: 1.3 },
      { loi: "Cuối trang, chức danh, tên người ký, đã điền sẵn.", chu: "Cuối trang — *Chủ tịch · Nguyễn Văn B* đã điền", nghiSau: 1.3 },
    ]},
    { canh: "word", cau: [
      { loi: "Chạm nút Xuất, tệp văn bản tải về máy.", chu: "*Xuất Word* → tải về máy", nghiSau: 0.3 },
    ]},
    { canh: "cam-ve", cau: [
      { loi: "Tệp hai trang, mở ra là sửa được.", chu: "Tệp Word *2 trang* — sửa được ngay", nghiSau: 1.0 },
      { loi: "Phần căn cứ, và điều về tiền thưởng, AI viết thêm, anh chị soát lại.", chu: "Căn cứ · tiền thưởng — AI viết thêm, *soát lại*", nghiSau: 0.6 },
      { loi: "Ghi số, ngày tháng, rồi trình Chủ tịch ký.", chu: "Ghi *số · ngày tháng* → trình ký", nghiSau: 0.5 },
    ]},
    canhTomTat("Quyết định khen thưởng", [
      ["Chọn mẫu khen thưởng gõ ba ô", "Chọn mẫu · gõ 3 ô"],
      ["AI viết đủ khung quyết định", "AI viết đủ khung"],
      ["Soát căn cứ rồi trình ký", "Soát căn cứ · trình ký"],
    ]),
    canhKet(),
  ],
  css: CSS + `
.g13-giay{position:absolute;inset:0;box-sizing:border-box;padding:34px 40px;font-family:"Times New Roman",serif;color:#111}
.g13-dau{display:flex;justify-content:space-between;font-size:15px;font-weight:700;text-align:center;line-height:1.35}
.g13-ten{text-align:center;font-weight:700;font-size:32px;margin-top:36px}
.g13-trich{text-align:center;font-weight:700;font-size:20px;margin:6px 0 26px}
.g13-dong{display:flex;align-items:center;gap:14px;font-size:24px;margin-top:20px}
.g13-dong i{flex:1;height:16px;border-radius:8px;background:#e2e8f0}
.g13-vach{display:block;height:13px;border-radius:7px;background:#eef2f7;margin:22px 0 0 0}
.g13-ngan{width:55%;margin-top:12px}
`,
  canh: {
    "moc": { khai: true, html: () => `
      ${mocKhai(`${NGU_CANH()}Danh sách khen đã chốt,<br>*cần quyết định trình ký*`, { tren: 250, co: 68, gach: "c0k2w1" })}
      ${lopKhai(GIAY_TRONG, "s-2", null, "left:150px;top:560px;width:780px;height:600px")}
      ${hoiKhai(820, 1000, "c1k2")}
      ${goiKhai("🏅 1 tập thể · 2 cá nhân", { trai: 60, tren: 1110, hien: "c1k0", tu: "trai" })}
      ${goiKhai("📅 Trao ở hội nghị tổng kết", { trai: 60, tren: 1200, hien: "c1k2", tu: "trai" })}` },

    "chon": { khai: true, html: ({ u }) => `
      ${chipKhai("① Chọn Quyết định")}
      ${dtAnh("dt-chon", [["chon-a"], ["chon-b", "c0k2w2+0.3"], ["chon-c", "c1k1w1+0.35"]], u,
        sangKhai([51.3, 14, 95.9, 29.3], "c0k2", "c0k2w2+0.3") + chamKhai(73.6, 21.6, "c0k2w2")
        + sangKhai([8.5, 22.6, 91.5, 28.3], "c1k0", "e") + chamKhai(50, 25.5, "c1k1w1"))}
      ${zoomAnh("cs-loai", u, "chon-a", [0.50, 0.135, 0.97, 0.30], { trai: 40, tren: 560, rong: 420 }, "c0k2-0.1", "c0e")}
      ${zoomAnh("cs-mau", u, "chon-c", [0.03, 0.19, 0.97, 0.31], { trai: 65, tren: 1000, rong: 950 }, "c1k1w1+0.35", "e")}` },

    "dien": { khai: true, html: ({ u }) => `
      ${chipKhai("② Gõ 3 ô")}
      ${dtVideo("dt-dien", K_DIEN, u)}
      ${zoom("cs-o", u, [0.03, 0.30, 0.97, 0.64], 290, "c0k0+0.2", "c3", K_DIEN,
        sangKhai([2, 7, 98, 24], "c0k1", "c1") + sangKhai([2, 36, 98, 67], "c1", "c2") + sangKhai([2, 79, 98, 96], "c2", "c3"))}
      ${zoomAnh("cs-ky", u, "ky", [0.03, 0.555, 0.97, 0.75], { trai: 65, tren: 290, rong: 950 }, "c3", "e",
        sangKhai([2, 16, 98, 45], "c3k0+0.2", "e") + sangKhai([2, 67, 98, 96], "c3k1", "e"))}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 1175, hien: "c0k1", an: "c2e", tu: "trai", lop: "vt-tua" })}
      ${goiKhai("✓ Lấy sẵn từ Cài đặt", { trai: 520, tren: 760, hien: "c3k2", an: "e", tu: "phai" })}` },

    "ai": { khai: true, html: ({ u }) => `
      ${chipKhai("③ AI viết quyết định")}
      ${dtVideo("dt-ai", K_AI, u)}
      ${goiKhai("⏩ tua nhanh · AI đang viết", { trai: 40, tren: 300, hien: "c0k1", an: "c0e+0.3", tu: "trai", lop: "vt-tua" })}
      ${zoomAnh("cs-tru", u, "tru", [0.02, 0.085, 0.62, 0.125], { trai: 65, tren: 1000, rong: 950 }, "c1k0", "e")}` },

    "bo-cuc": { khai: true, html: ({ u }) => `
      ${chipKhai("④ Xem bố cục")}
      ${dtAnh("dt-bo-cuc", [["bc-a"], ["bc-b", "c0k1"], ["bc-c", "c1e+0.3"]], u,
        sangKhai([4.1, 18.8, 35.6, 24.1], "c0k0", "c0k1") + chamKhai(20, 21.5, "c0k0w2"))}
      ${zoomAnh("cs-dau", u, "bc-b", [0.03, 0.10, 0.97, 0.335], { trai: 65, tren: 265, rong: 950 }, "c1k0-0.1", "c2", sangKhai([1, 2, 99, 98], "c1k0+0.2", "c2"))}
      ${zoomAnh("cs-dieu1", u, "bc-c", [0.03, 0.335, 0.97, 0.545], { trai: 65, tren: 265, rong: 950 }, "c2", "c3", sangKhai([1, 2, 99, 98], "c2k0+0.2", "c3"))}
      ${zoomAnh("cs-ky-trang", u, "bc-c", [0.48, 0.70, 0.92, 0.83], { trai: 300, tren: 300, rong: 560 }, "c3", "e", sangKhai([5, 5, 95, 95], "c3k1", "e"))}` },

    "word": { khai: true, html: ({ u }) => `
      ${chipKhai("⑤ Xuất Word")}
      ${dtAnh("dt-word", [["word-a"], ["word-b", "c0k0w2+0.2"]], u, sangKhai([4.1, 25, 33.8, 30.2], "c0k0", "e") + chamKhai(19, 27.6, "c0k0w2"))}` },

    "cam-ve": { khai: true, html: ({ u }) => `
      ${chipKhai("📄 Cầm về: tệp Word 2 trang")}
      ${lopKhai(`<img class="vt-giay" src="${u(A("word-13-trang2.png"))}" style="left:300px;top:250px;width:640px;transform:rotate(2.5deg)">`, "s", null, "left:0;top:0;width:100%;height:100%")}
      ${lopKhai(`<img class="vt-giay" src="${u(A("word-13-trang1.png"))}" style="left:150px;top:300px;width:690px;transform:rotate(-1.5deg)">`, "s", null, "left:0;top:0;width:100%;height:100%")}
      ${goiKhai("✓ 2 trang · sửa được ngay", { trai: 560, tren: 1160, hien: "c0k1", an: "c1", tu: "phai" })}
      ${cuaSoKhai("cs-can-cu", u(A("word-13-trang1.png")), TRANG, [0.12, 0.32, 0.95, 0.47], { trai: 65, tren: 560, rong: 950 }, "c1k0", "c2",
        sangKhai([1, 3, 99, 97], "c1k0+0.2", "c1k1"))}
      ${cuaSoKhai("cs-tien", u(A("word-13-trang1.png")), TRANG, [0.12, 0.70, 0.95, 0.78], { trai: 65, tren: 880, rong: 950 }, "c1k1", "c2",
        sangKhai([1, 4, 99, 96], "c1k1+0.2", "c2"))}
      ${cuaSoKhai("cs-so", u(A("word-13-trang1.png")), TRANG, [0.16, 0.12, 0.88, 0.19], { trai: 65, tren: 760, rong: 950 }, "c2k0", "e",
        sangKhai([1, 8, 99, 92], "c2k0+0.2", "e"))}` },
  },
  mocThu: (tatCa) => [
    ["02-chon", lucNode(tatCa, "chon", "c0k2w2")], ["02-mau", lucNode(tatCa, "chon", "c1e")],
    ["03-o1", lucNode(tatCa, "dien", "c0e-0.2")], ["03-o3", lucNode(tatCa, "dien", "c2e-0.2")], ["03-ky", lucNode(tatCa, "dien", "c3e")],
    ["04-tru", lucNode(tatCa, "ai", "c1e")],
    ["05-dau", lucNode(tatCa, "bo-cuc", "c1e")], ["05-dieu1", lucNode(tatCa, "bo-cuc", "c2e")], ["05-ky", lucNode(tatCa, "bo-cuc", "c3e")],
    ["06-word", lucNode(tatCa, "word", "c0e")], ["07-can-cu", lucNode(tatCa, "cam-ve", "c1k0e")], ["07-tien", lucNode(tatCa, "cam-ve", "c1e")],
    ["07-so", lucNode(tatCa, "cam-ve", "c2e")],
  ],
  anhBia: (tatCa) => lucNode(tatCa, "moc", "c1e-0.3"),
};
