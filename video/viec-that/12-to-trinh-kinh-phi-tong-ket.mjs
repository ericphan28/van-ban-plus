// Clip 12 · Việc thật (cuối năm): dự toán thiếu tiền khen thưởng → làm tờ trình xin bổ sung kinh phí hội nghị tổng kết +
// khen thưởng → Soạn thảo AI › Tờ trình → gõ 4 ô → AI viết → Xem bố cục → tải Word. Khuôn 75–90 s, MỘT việc (chốt 01/12/2026).
// SOÁT (prod 01/12/2026, tài khoản demo-web-clip-5, quay bằng video/cong-cu/quay-web/quay-12.mjs 12 → video/anh/viec-that/web-12.*):
//  ✔ Soạn thảo AI › Bước 1/3 · Chọn loại › «Tờ trình — Trình cấp trên xem xét, phê duyệt» (loai-soan.ts ToTrinh).
//  ✔ Bước 2/3: «Cơ quan ban hành *» tự điền «UBND xã A», «Người ký» «Nguyễn Văn B», «Chức danh người ký» «Chủ tịch» — lấy từ
//    Cài đặt › Cơ quan (tuCoQuan; quay-12 in «tự điền: UBND xã A · Nguyễn Văn B · Chủ tịch»).
//  ✔ Gõ (hư cấu): «Kính gửi (cấp trình) *» «Thường trực Hội đồng nhân dân xã A» · «Vấn đề trình *» «Bổ sung kinh phí tổ chức Hội nghị
//    tổng kết năm 2026 và khen thưởng cuối năm» · «Lý do» «Dự toán đầu năm chưa bố trí đủ; năm 2026 có 6 tập thể, 15 cá nhân được đề
//    nghị khen thưởng» · «Kinh phí» «42.500.000 đồng (hội nghị 12.500.000 đồng; khen thưởng 30.000.000 đồng)» (12,5 + 30 = 42,5).
//  ✔ «Soạn bằng AI · 5–20 credit» → «AI đang xử lý» 30,1 → 43,7 s (13,6 s; lời «chừng mười lăm giây», tua nhanh có nhãn)
//    → «Đã trừ 7 credit · còn 23».
//  ✔ Bản nháp (web-12.ket-qua.json) + Word (web-12-to-trinh.docx, LibreOffice ra 3 trang → word-12-trang1..3.png):
//    «II. NỘI DUNG ĐỀ XUẤT · 1. Tổng kinh phí đề xuất bổ sung: 42.500.000 đồng (Bằng chữ: Bốn mươi hai triệu năm trăm nghìn đồng).»
//    · «2. Chi tiết các khoản chi: - Kinh phí tổ chức Hội nghị tổng kết năm 2026: 12.500.000 đồng (Mười hai triệu năm trăm nghìn
//    đồng)… - Kinh phí khen thưởng cuối năm: 30.000.000 đồng (Ba mươi triệu đồng)…» — bằng chữ đúng cả 3 số.
//    Khối ký trang 3: «TM. ỦY BAN NHÂN DÂN / CHỦ TỊCH / Nguyễn Văn B» → lời «tên người ký đã điền sẵn».
//  · AI TỰ THÊM (không có trong 4 ô): 3 căn cứ luật (TCCQĐP 72/2025/QH15, NSNN 89/2025/QH15, Thi đua khen thưởng 2022) + căn cứ
//    nghị quyết dự toán để trống số; «3. Nguồn kinh phí thực hiện: Sử dụng từ nguồn dự phòng ngân sách xã A năm 2026»; phần «III. TỔ
//    CHỨC THỰC HIỆN» → lời «AI tự thêm, anh chị soát lại», KHÔNG khen phần căn cứ, không nói căn cứ đúng hay sai.
//  · Lỗi nhỏ của bản AI: «12.500.000 đồng (…). bao gồm» (chữ thường sau dấu chấm), «Chi ma-két» — không phóng chỗ đó.
//  · Word: «Căn cứ Nghị quyết số» xuống dòng trước «/NQ-HĐND» (trang 1) — không phóng dòng đó riêng; trang 3 chỉ có câu cuối +
//    khối ký → lời KHÔNG nói số trang (Word thật có thể dàn trang khác LibreOffice).
//  · Ghi chú «Khi xuất Word, … theo Nghị định 30/2020» có trên hình — lời KHÔNG nhắc. Không nói «đúng thể thức».
//  · Gạch đỏ kiểm chính tả của trình duyệt đã tắt khi quay (spellcheck của <html>, không phải của phần mềm).
import { canhKet, canhTomTat, lucNode, chipKhai, dtKhai, sangKhai, chamKhai, goiKhai, cuaSoKhai, cuaSoVideoKhai, videoKhai, mocKhai, lopKhai, hoiKhai } from "../kit.mjs";
import { NGU_CANH, CSS, WEB } from "./loat.mjs";

const A = (ten) => `viec-that/${ten}`;
const V = A("web-12.mp4");
const DT = { rong: 500, trai: 470, tren: 200, xoay: 0 };   // điện thoại lệch phải (chừa nhãn cảnh), cao ≈ 1104 → đáy 1304
const TRANG = [1241, 1754];

/** điện thoại chạy bản quay theo `khoa` (+ phu thêm, toạ độ % của khung quay) */
const dtVideo = (id, khoa, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A("web-12-dau.png") }],
  phu: videoKhai(u(V), { id: `${id}-v`, khoa }) + phu }, u);
const zoom = (id, u, vung, tren, hien, an, khoa, phu = "") => cuaSoVideoKhai(id, u(V), WEB, vung, { trai: 65, tren, rong: 950 }, hien, an, { khoa }, phu);
// Chỉ giữ 3 thẻ video (điện thoại cảnh gõ + cửa sổ gõ + điện thoại cảnh AI): lần dựng đầu 13 thẻ cùng chạy bản quay 1170×2532
// làm trang dựng treo (khung 1440 sau 707 s) — chỗ hình đứng yên dùng ẢNH TĨNH trích đúng giây của web-12.mp4 (như clip 10):
// chon 4,5 · form 7,5 · ky 26,0 · tru 46,5 · nut-bo-cuc 56,5 · bo-cuc 60,5 · de-xuat 64,2 · word 67,5 · tai 69,0.
const zoomAnh = (id, u, anh, vung, tren, hien, an, phu = "") => cuaSoKhai(id, u(A(anh)), WEB, vung, { trai: 65, tren, rong: 950 }, hien, an, phu);
const dtLop = (id, lop, u, phu = "") => dtKhai(id, { ...DT, lop: lop.map(([anh, hien]) => ({ anh: A(anh), ...(hien ? { hien } : {}) })), phu }, u);

// mốc bản quay web-12.mp4 (web-12.moc.json + freezedetect): chạm Tờ trình 4,88 · form 6,73 · gõ Kính gửi 8,32 · Vấn đề 11,26 ·
// Lý do 15,85 · (trang cuộn ~20,45) Kinh phí 20,83 (gõ xong ~24) · chạm AI 30,12 · AI xong 43,73 · «Đã trừ» đứng yên 45,2–48,5 ·
// chạm Xem bố cục 56,66 · trang đầu đứng yên 58,5–62,0 · cuộn tới «II. NỘI DUNG ĐỀ XUẤT» đứng yên 63,5–64,43 · chạm Xuất Word 67,88
const K_DIEN = [["s", 6.8], ["c0e", 8.2], ["c1", 8.3], ["c1e", 10.6], ["c2", 11.2], ["c2e", 15.3], ["c3", 15.8], ["c3e", 20.3],
  ["c4", 20.8], ["c4e", 24.4], ["c5", 24.6], ["e", 27.5]];
const K_AI = [["s", 29.4], ["c0k0w1", 30.12], ["c0k1", 30.6], ["c0e", 43.8], ["c1", 45.5], ["e", 48.4]];

/** tờ trình trống của cảnh móc (vẽ bằng HTML) */
const TO_TRONG = `<div class="vt-giay g12-giay">
  <div class="g12-dau"><span>ỦY BAN NHÂN DÂN<br>XÃ A</span><span>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</span></div>
  <div class="g12-ten">TỜ TRÌNH</div><div class="g12-trich">Về việc bổ sung kinh phí khen thưởng</div>
  <div class="g12-dong">Lý do: <i></i></div><i class="g12-vach"></i>
  <div class="g12-dong">Tổng kinh phí: <i></i></div><div class="g12-dong">Từng khoản chi: <i></i></div><i class="g12-vach g12-ngan"></i>
</div>`;

export default {
  ten: "12-to-trinh-kinh-phi-tong-ket",
  tieuDe: "Việc thật · 12 · Tờ trình xin kinh phí tổng kết, khen thưởng cuối năm",
  bia: { dong: ["Tờ trình xin", "tiền khen thưởng"], cat: [0.08, 0.55] },
  kichBan: [
    { canh: "moc", cau: [
      { loi: "Cuối năm, dự toán thiếu tiền khen thưởng, phải làm tờ trình xin bổ sung.", chu: "Dự toán thiếu tiền khen thưởng — *phải làm tờ trình*", nghiSau: 0.3 },
      { loi: "Lý do, số tiền, từng khoản chi, viết sao cho kịp?", chu: "Lý do · số tiền · từng khoản chi — *viết sao cho kịp?*", nghiSau: 0.3 },
    ]},
    { canh: "chon", cau: [
      { loi: "Trên trình duyệt, mở Soạn thảo, chọn Tờ trình.", chu: "Soạn thảo AI → *Tờ trình*", nghiSau: 0.5 },
    ]},
    { canh: "dien", cau: [
      { loi: "Tên cơ quan, đã điền sẵn.", chu: "Cơ quan ban hành — *điền sẵn*" },
      { loi: "Ô kính gửi, cấp trình.", chu: "Kính gửi — *cấp trình*" },
      { loi: "Ô vấn đề trình, bổ sung kinh phí tổng kết, khen thưởng.", chu: "Vấn đề trình — *kinh phí tổng kết, khen thưởng*" },
      { loi: "Ô lý do, dự toán thiếu, sáu tập thể, mười lăm cá nhân được đề nghị khen.", chu: "Lý do — *dự toán thiếu · 6 tập thể · 15 cá nhân*" },
      { loi: "Ô kinh phí, tổng số, và từng khoản.", chu: "Kinh phí — *tổng số · từng khoản*" },
      { loi: "Người ký, chức danh, cũng đã điền sẵn.", chu: "Người ký · chức danh — *điền sẵn*", nghiSau: 0.8 },
    ]},
    { canh: "ai", cau: [
      { loi: "Chạm Soạn bằng AI, chờ chừng mười lăm giây.", chu: "*Soạn bằng AI* · chờ ~15 giây" },
      { loi: "Viết xong, số đã trừ hiện ngay trên đầu.", chu: "Xong — *Đã trừ 7 credit*", nghiSau: 1.0 },
    ]},
    { canh: "bo-cuc", cau: [
      { loi: "Chạm Xem bố cục, ra trang tờ trình.", chu: "*Xem bố cục* → trang tờ trình", nghiSau: 0.4 },
      { loi: "Đủ tên cơ quan, quốc hiệu, tên loại, trích yếu.", chu: "Tên cơ quan · quốc hiệu · *tên loại · trích yếu*", nghiSau: 1.2 },
      { loi: "Phần đề xuất, tổng kinh phí, có cả số tiền bằng chữ.", chu: "Tổng kinh phí — *kèm số tiền bằng chữ*", nghiSau: 1.3 },
      { loi: "Từng khoản chi, tách riêng hội nghị, khen thưởng.", chu: "*Từng khoản chi* — hội nghị · khen thưởng", nghiSau: 1.3 },
    ]},
    { canh: "word", cau: [
      { loi: "Chạm nút Xuất, tệp văn bản tải về máy.", chu: "*Xuất Word* → tải về máy", nghiSau: 0.3 },
    ]},
    { canh: "cam-ve", cau: [
      { loi: "Tệp tải về, mở ra là sửa được.", chu: "Tệp Word — *sửa được ngay*", nghiSau: 0.8 },
      { loi: "Khối ký, tên người ký, đã điền sẵn.", chu: "Khối ký — *tên người ký điền sẵn*", nghiSau: 0.8 },
      { loi: "Căn cứ pháp lý, nguồn kinh phí, AI tự thêm, anh chị soát lại.", chu: "Căn cứ · nguồn kinh phí AI tự thêm — *soát lại*", nghiSau: 0.6 },
    ]},
    canhTomTat("Tờ trình xin kinh phí", [
      ["Chọn Tờ trình gõ bốn ô", "Chọn Tờ trình · gõ 4 ô"],
      ["AI viết lý do và từng khoản chi", "AI viết lý do · từng khoản"],
      ["Soát căn cứ rồi trình ký", "Soát căn cứ · trình ký"],
    ]),
    canhKet(),
  ],
  css: CSS + `
.g12-giay{position:absolute;inset:0;box-sizing:border-box;padding:34px 40px;font-family:"Times New Roman",serif;color:#111}
.g12-dau{display:flex;justify-content:space-between;font-size:15px;font-weight:700;text-align:center;line-height:1.35}
.g12-ten{text-align:center;font-weight:700;font-size:32px;margin-top:40px}
.g12-trich{text-align:center;font-weight:700;font-size:20px;margin:6px 0 30px}
.g12-dong{display:flex;align-items:center;gap:14px;font-size:24px;margin-top:22px}
.g12-dong i{flex:1;height:16px;border-radius:8px;background:#e2e8f0}
.g12-vach{display:block;height:13px;border-radius:7px;background:#eef2f7;margin:12px 0 0 110px}
.g12-ngan{width:55%}
.g12-trang{position:absolute;width:520px}
`,
  canh: {
    "moc": { khai: true, html: () => `
      ${mocKhai(`${NGU_CANH()}Thiếu tiền khen thưởng,<br>*phải làm tờ trình*`, { tren: 250, co: 68, gach: "c0k2w1" })}
      ${lopKhai(TO_TRONG, "s-2", null, "left:150px;top:560px;width:780px;height:600px")}
      ${hoiKhai(820, 980, "c1k3")}
      ${goiKhai("🏆 6 tập thể · 15 cá nhân", { trai: 60, tren: 1215, hien: "c0k1", tu: "trai" })}
      ${goiKhai("💰 Cần thêm 42,5 triệu", { trai: 560, tren: 1215, hien: "c0k2", tu: "phai" })}` },

    "chon": { khai: true, html: ({ u }) => `
      ${chipKhai("① Chọn Tờ trình")}
      ${dtLop("dt-chon", [["web-12-chon.png"], ["web-12-form.png", "c0k2w1+0.5"]], u, sangKhai([4, 30.5, 49, 46], "c0k2", "c0k2w1+0.5") + chamKhai(26, 38, "c0k2w1"))}
      ${cuaSoKhai("cs-loai", u(A("web-12-chon.png")), WEB, [0.02, 0.29, 0.52, 0.47], { trai: 40, tren: 560, rong: 420 }, "c0k2-0.1", "c0k2w1+0.6")}` },

    "dien": { khai: true, html: ({ u }) => `
      ${chipKhai("② Gõ 4 ô")}
      ${dtVideo("dt-dien", K_DIEN, u)}
      ${zoomAnh("cs-cq", u, "web-12-form.png", [0.03, 0.185, 0.97, 0.31], 290, "c0k0+0.2", "c1", sangKhai([2, 12, 98, 92], "c0k0+0.3", "c1"))}
      ${zoom("cs-o", u, [0.03, 0.32, 0.97, 0.70], 290, "c1", "c4", K_DIEN,
        sangKhai([2, 4, 98, 25], "c1k0", "c2") + sangKhai([2, 37, 98, 58], "c2", "c3") + sangKhai([2, 63, 98, 97], "c3", "c4"))}
      ${zoomAnh("cs-ky", u, "web-12-ky.png", [0.03, 0.455, 0.97, 0.765], 290, "c4", "e",
        sangKhai([2, 4, 98, 31], "c4k0", "c5") + sangKhai([2, 35, 98, 93], "c5", "e"))}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 1175, hien: "c1k0", an: "c4e", tu: "trai", lop: "vt-tua" })}` },

    "ai": { khai: true, html: ({ u }) => `
      ${chipKhai("③ AI viết tờ trình")}
      ${dtVideo("dt-ai", K_AI, u, sangKhai([8.5, 78.5, 67, 83.7], "s", "c0k1") + chamKhai(37, 81, "c0k0w1"))}
      ${goiKhai("⏩ tua nhanh · AI đang viết", { trai: 40, tren: 300, hien: "c0k1", an: "c0e+0.3", tu: "trai", lop: "vt-tua" })}
      ${zoomAnh("cs-tru", u, "web-12-tru.png", [0.02, 0.085, 0.62, 0.125], 1000, "c1k0", "e")}` },

    "bo-cuc": { khai: true, html: ({ u }) => `
      ${chipKhai("④ Xem bố cục")}
      ${dtLop("dt-bo-cuc", [["web-12-nut-bo-cuc.png"], ["web-12-bo-cuc.png", "c0k1"], ["web-12-de-xuat.png", "c2k1-0.2"]], u,
        sangKhai([4, 18.8, 35.6, 24.1], "c0k0", "c0k1") + chamKhai(20, 21.5, "c0k0w1"))}
      ${zoomAnh("cs-dau", u, "web-12-bo-cuc.png", [0.03, 0.10, 0.97, 0.325], 300, "c1k0-0.1", "c2",
        sangKhai([1, 3, 99, 47], "c1k0+0.2", "c1k2") + sangKhai([1, 50, 99, 84], "c1k2", "c2"))}
      ${zoomAnh("cs-de-xuat", u, "web-12-de-xuat.png", [0.03, 0.42, 0.97, 0.75], 300, "c2k1-0.1", "e",
        sangKhai([1, 10, 99, 25], "c2k1+0.1", "c3") + sangKhai([1, 26, 99, 84], "c3", "e"))}` },

    "word": { khai: true, html: ({ u }) => `
      ${chipKhai("⑤ Xuất Word")}
      ${dtLop("dt-word", [["web-12-word.png"], ["web-12-tai.png", "c0k0w2+0.4"]], u, sangKhai([4, 25, 34, 30.2], "c0k0", "e") + chamKhai(19, 27.6, "c0k0w2"))}` },

    "cam-ve": { khai: true, html: ({ u }) => `
      ${chipKhai("📄 Cầm về: tệp Word")}
      ${lopKhai(`<img class="vt-giay g12-trang" src="${u(A("word-12-trang3.png"))}" style="left:500px;top:330px;transform:rotate(4deg)">
        <img class="vt-giay g12-trang" src="${u(A("word-12-trang2.png"))}" style="left:330px;top:300px;transform:rotate(1.5deg)">
        <img class="vt-giay g12-trang" src="${u(A("word-12-trang1.png"))}" style="left:120px;top:275px;transform:rotate(-2deg)">`, "s", null, "left:0;top:0;width:100%;height:100%")}
      ${goiKhai("✓ Word · sửa được ngay", { trai: 560, tren: 1140, hien: "c0k1", an: "c1", tu: "phai" })}
      ${cuaSoKhai("cs-ky-ten", u(A("word-12-trang3.png")), TRANG, [0.50, 0.115, 0.88, 0.295], { trai: 240, tren: 700, rong: 600 }, "c1k0", "c2",
        sangKhai([3, 60, 97, 97], "c1k1", "c2"))}
      ${cuaSoKhai("cs-can-cu", u(A("word-12-trang1.png")), TRANG, [0.12, 0.31, 0.94, 0.525], { trai: 65, tren: 640, rong: 950 }, "c2k0", "e",
        sangKhai([1, 2, 99, 98], "c2k0+0.2", "e"))}
      ${goiKhai("⚠ AI tự ghi: «nguồn dự phòng ngân sách xã»", { trai: 60, tren: 1030, hien: "c2k1", an: "e", tu: "duoi", rong: 950 })}` },
  },
  mocThu: (tatCa) => [
    ["02-chon", lucNode(tatCa, "chon", "c0k2w1")], ["03-cq", lucNode(tatCa, "dien", "c0e-0.2")], ["03-o3", lucNode(tatCa, "dien", "c3e-0.2")],
    ["03-ky", lucNode(tatCa, "dien", "c5e-0.2")], ["04-tru", lucNode(tatCa, "ai", "c1e")],
    ["05-dau", lucNode(tatCa, "bo-cuc", "c1e")], ["05-tong", lucNode(tatCa, "bo-cuc", "c2e")], ["05-khoan", lucNode(tatCa, "bo-cuc", "c3e")],
    ["06-word", lucNode(tatCa, "word", "c0e")], ["07-ky", lucNode(tatCa, "cam-ve", "c1e")], ["07-can-cu", lucNode(tatCa, "cam-ve", "c2e")],
  ],
  anhBia: (tatCa) => lucNode(tatCa, "moc", "c1e-0.3"),
};
