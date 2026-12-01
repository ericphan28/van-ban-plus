// Clip 11 · Việc thật (cuối năm): hội nghị tổng kết đã chốt ngày, chiều nay cần giấy mời trình ký → Soạn thảo AI › Giấy mời
// → gõ 4 ô → AI viết → Xem bố cục → tải Word 1 trang. Khuôn mới chốt 01/12/2026: 75–90 s, MỘT việc, nhịp chậm.
// SOÁT (prod 01/12/2026, tài khoản demo-web-clip, quay bằng video/cong-cu/quay-web/quay-11.mjs 11 → video/anh/viec-that/web-11.*):
//  ✔ Chọn việc: soạn AI bản web chỉ có 8 loại (loai-soan.ts) + mẫu L5 — KHÔNG có «bản tự kiểm điểm / tự đánh giá cá nhân»
//    → làm giấy mời hội nghị tổng kết năm (loại «Giấy mời» có sẵn). Cùng mạch cuối năm với 09 (báo cáo tổng kết), 10 (kế hoạch 2027).
//  ✔ Soạn thảo AI › Bước 1/3 · Chọn loại › «Giấy mời — Mời họp, mời dự sự kiện» › Bước 2/3 bốn ô «Nội dung cuộc họp / sự kiện *»,
//    «Thời gian *», «Địa điểm *», «Kính mời» (loai-soan.ts GiayMoi: subject · time · location · to_org).
//  ✔ Gõ (hư cấu, UBND xã A): «Hội nghị tổng kết công tác năm 2026, triển khai nhiệm vụ năm 2027» · «8 giờ 00, thứ Năm, ngày
//    24/12/2026» (24/12/2026 là thứ Năm — kiểm bằng Date) · «Hội trường UBND xã A» · «Thường trực Đảng ủy xã; Thường trực HĐND xã;
//    Ủy ban MTTQ Việt Nam xã và các đoàn thể; Trưởng ấp các ấp 1, 2, 3, 4, 5» — 4 thành phần cách nhau dấu chấm phẩy.
//  ✔ «Soạn bằng AI · 5–19 credit» → «AI đang xử lý» ~10 s (30,2 → 40,2 s bản quay; tua nhanh) → «Đã trừ 5 credit · còn 9».
//  ✔ Bản nháp (web-11.ket-qua.json): ỦY BAN NHÂN DÂN XÃ A · Quốc hiệu · «Số: /GM-UBND» · «Xã A, ngày … tháng … năm 2026» ·
//    GIẤY MỜI «Về việc dự Hội nghị tổng kết công tác năm 2026, triển khai nhiệm vụ năm 2027» · 4 dòng «- Thường trực Đảng ủy xã;
//    - Thường trực Hội đồng nhân dân xã; - Ủy ban Mặt trận Tổ quốc Việt Nam xã và các đoàn thể xã; - Trưởng ấp các ấp: 1, 2, 3, 4, 5.»
//    · «1. Thời gian: Vào hồi 08 giờ 00 phút, thứ Năm, ngày 24 tháng 12 năm 2026.» · «2. Địa điểm: Hội trường Ủy ban nhân dân xã A.»
//    · Nơi nhận · «TM. ỦY BAN NHÂN DÂN / CHỦ TỊCH» · «[Họ và tên]».
//  ✔ «Xem bố cục» → trang giấy (web-11 ~55–64 s); «Xuất Word» tải .docx thật (web-11-giay-moi.docx), 1 trang; ảnh trang = tệp đó
//    dựng bằng LibreOffice (word-11-trang1.png).
//  · AI tự thêm câu «Thừa ủy quyền của Chủ tịch Ủy ban nhân dân xã, Văn phòng UBND xã kính mời…» — lệch với khối ký «TM. ỦY BAN
//    NHÂN DÂN / CHỦ TỊCH» → không phóng câu đó ở bố cục; trên tệp Word khoanh vàng + lời «câu chữ AI viết thêm, soát lại».
//  · Khối ký để «[Họ và tên]» (loại Giấy mời không có ô người ký, không lấy từ Cài đặt) → lời «điền tên người ký».
//  · Ghi chú «Khi xuất Word, … theo Nghị định 30/2020» có trên hình — lời KHÔNG nhắc. Không nói «đúng thể thức».
//  · Gạch đỏ kiểm chính tả của trình duyệt đã tắt khi quay (spellcheck của <html>, không phải của phần mềm).
import { canhKet, canhTomTat, lucNode, chipKhai, dtKhai, sangKhai, chamKhai, goiKhai, cuaSoKhai, cuaSoVideoKhai, videoKhai, mocKhai, lopKhai, hoiKhai } from "../kit.mjs";
import { NGU_CANH, CSS, WEB } from "./loat.mjs";

const A = (ten) => `viec-that/${ten}`;
const V = A("web-11.mp4");
const DT = { rong: 500, trai: 470, tren: 200, xoay: 0 };   // điện thoại lệch phải (chừa nhãn cảnh), cao ≈ 1104 → đáy 1304
const TRANG = [1241, 1756];

/** điện thoại chạy bản quay theo `khoa` (+ phu thêm, toạ độ % của khung quay) */
const dtVideo = (id, khoa, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A("web-11-dau.png") }],
  phu: videoKhai(u(V), { id: `${id}-v`, khoa }) + phu }, u);
const zoom = (id, u, vung, tren, hien, an, khoa, phu = "") => cuaSoVideoKhai(id, u(V), WEB, vung, { trai: 65, tren, rong: 950 }, hien, an, { khoa }, phu);

// mốc bản quay web-11.mp4 (web-11.moc.json): chạm Giấy mời 4,96 · gõ ô 1 8,46 · ô 2 12,77 · ô 3 16,20 · ô 4 18,82 (gõ xong ~24,6)
// · chạm AI 30,17 · AI xong 40,23 (hiện bản nháp ~41,5) · chạm Xem bố cục 53,20 · trang giấy 55,09 · chạm Xuất Word 64,51
const K_CHON = [["s", 1.4], ["c0k2", 4.3], ["c0k2w2", 4.96], ["c0e", 6.9]];
const K_DIEN = [["s", 7.4], ["c0k1", 8.46], ["c0e", 12.6], ["c1", 12.7], ["c1e", 16.0], ["c2", 16.15], ["c2e", 18.7], ["c3", 18.8], ["c3e", 25.0], ["e", 26.0]];
const K_AI = [["s", 29.4], ["c0k0w2", 30.17], ["c0k1", 30.6], ["c0e", 40.6], ["c1", 43.2], ["e", 44.5]];
const K_BO_CUC = [["s", 52.5], ["c0k0w2", 53.2], ["c0k1", 55.1], ["e", 58.2]];   // trang đứng yên 55,1–58,6 (sau đó lăn chuột làm lệch khung)
const K_WORD = [["s", 63.8], ["c0k0w2", 64.51], ["e", 67.8]];   // «Chạm nút Xuất» — w2 = «Xuất»

/** tờ giấy mời trống của cảnh móc (vẽ bằng HTML) */
const GIAY_TRONG = `<div class="vt-giay g11-giay">
  <div class="g11-dau"><span>ỦY BAN NHÂN DÂN<br>XÃ A</span><span>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</span></div>
  <div class="g11-ten">GIẤY MỜI</div><div class="g11-trich">Dự Hội nghị tổng kết năm 2026</div>
  <div class="g11-dong">Kính mời: <i></i></div><i class="g11-vach"></i><i class="g11-vach g11-ngan"></i>
  <div class="g11-dong">Thời gian: <i></i></div><div class="g11-dong">Địa điểm: <i></i></div>
</div>`;

export default {
  ten: "11-giay-moi-hoi-nghi-tong-ket",
  tieuDe: "Việc thật · 11 · Giấy mời hội nghị tổng kết năm",
  bia: { dong: ["Giấy mời", "tổng kết năm"], cat: [0.08, 0.55] },
  kichBan: [
    { canh: "moc", cau: [
      { loi: "Hội nghị tổng kết năm đã chốt ngày, chiều nay phải có giấy mời trình ký.", chu: "Hội nghị tổng kết đã chốt — *chiều nay cần giấy mời*", nghiSau: 0.3 },
      { loi: "Bốn nhóm đại biểu, giờ họp, nơi họp, viết sao cho kịp?", chu: "4 nhóm đại biểu · giờ · nơi họp — *viết sao cho kịp?*", nghiSau: 0.3 },
    ]},
    { canh: "chon", cau: [
      { loi: "Trên trình duyệt, mở Soạn thảo, chọn Giấy mời.", chu: "Soạn thảo AI → *Giấy mời*", nghiSau: 0.5 },
    ]},
    { canh: "dien", cau: [
      { loi: "Ô đầu, gõ tên hội nghị.", chu: "Ô 1 — *tên hội nghị*" },
      { loi: "Ô thời gian, ghi giờ, thứ, ngày.", chu: "Thời gian — *giờ · thứ · ngày*" },
      { loi: "Ô địa điểm, hội trường xã.", chu: "Địa điểm — *hội trường xã*" },
      { loi: "Ô kính mời, liệt kê các thành phần, cách nhau bằng dấu chấm phẩy.", chu: "Kính mời — *các thành phần, cách nhau dấu «;»*", nghiSau: 0.8 },
    ]},
    { canh: "ai", cau: [
      { loi: "Chạm Soạn bằng AI, chờ chừng mười giây.", chu: "*Soạn bằng AI* · chờ ~10 giây" },
      { loi: "Viết xong, số đã trừ hiện ngay trên đầu.", chu: "Xong — *Đã trừ 5 credit*", nghiSau: 1.0 },
    ]},
    { canh: "bo-cuc", cau: [
      { loi: "Chạm Xem bố cục, ra trang giấy mời.", chu: "*Xem bố cục* → trang giấy mời", nghiSau: 0.4 },
      { loi: "Có tên cơ quan, quốc hiệu, tiêu đề giấy mời.", chu: "Tên cơ quan · quốc hiệu · *tiêu đề giấy mời*", nghiSau: 1.3 },
      { loi: "Bốn nhóm đại biểu, tách thành từng dòng.", chu: "*4 nhóm đại biểu* — mỗi nhóm một dòng", nghiSau: 1.3 },
      { loi: "Giờ, thứ, ngày, địa điểm, viết đầy đủ.", chu: "Giờ · thứ · ngày · địa điểm — *viết đầy đủ*", nghiSau: 1.3 },
    ]},
    { canh: "word", cau: [
      { loi: "Chạm nút Xuất, tệp văn bản tải về máy.", chu: "*Xuất Word* → tải về máy", nghiSau: 0.3 },
    ]},
    { canh: "cam-ve", cau: [
      { loi: "Tệp một trang, mở ra là sửa được.", chu: "Tệp Word *1 trang* — sửa được ngay", nghiSau: 1.0 },
      { loi: "Câu chữ AI viết thêm, anh chị soát lại.", chu: "Câu AI viết thêm — *soát lại*", nghiSau: 0.4 },
      { loi: "Điền tên người ký, rồi trình ký.", chu: "Điền *tên người ký* → trình ký", nghiSau: 0.5 },
    ]},
    canhTomTat("Giấy mời hội nghị", [
      ["Chọn Giấy mời gõ bốn ô", "Chọn Giấy mời · gõ 4 ô"],
      ["AI viết đủ khung giấy mời", "AI viết đủ khung"],
      ["Tải tệp điền tên rồi ký", "Tải Word · điền tên · ký"],
    ]),
    canhKet(),
  ],
  css: CSS + `
.g11-giay{position:absolute;inset:0;box-sizing:border-box;padding:34px 40px;font-family:"Times New Roman",serif;color:#111}
.g11-dau{display:flex;justify-content:space-between;font-size:15px;font-weight:700;text-align:center;line-height:1.35}
.g11-ten{text-align:center;font-weight:700;font-size:32px;margin-top:40px}
.g11-trich{text-align:center;font-weight:700;font-size:20px;margin:6px 0 30px}
.g11-dong{display:flex;align-items:center;gap:14px;font-size:24px;margin-top:22px}
.g11-dong i{flex:1;height:16px;border-radius:8px;background:#e2e8f0}
.g11-vach{display:block;height:13px;border-radius:7px;background:#eef2f7;margin:12px 0 0 110px}
.g11-ngan{width:55%}
`,
  canh: {
    "moc": { khai: true, html: () => `
      ${mocKhai(`${NGU_CANH()}Hội nghị tổng kết đã chốt,<br>*chiều nay cần giấy mời*`, { tren: 250, co: 68, gach: "c0k1w3" })}
      ${lopKhai(GIAY_TRONG, "s-2", null, "left:150px;top:560px;width:780px;height:600px")}
      ${hoiKhai(820, 980, "c1k3")}
      ${goiKhai("📅 Họp: thứ Năm 24/12", { trai: 60, tren: 1215, hien: "c0k0", tu: "trai" })}
      ${goiKhai("⏰ Chiều nay · trình ký", { trai: 540, tren: 1215, hien: "c0k1", tu: "phai" })}` },

    "chon": { khai: true, html: ({ u }) => `
      ${chipKhai("① Chọn Giấy mời")}
      ${dtVideo("dt-chon", K_CHON, u, sangKhai([4, 63, 49, 79], "c0k2", "e") + chamKhai(26, 71, "c0k2w2"))}
      ${cuaSoVideoKhai("cs-loai", u(V), WEB, [0.02, 0.62, 0.52, 0.80], { trai: 40, tren: 560, rong: 420 }, "c0k2-0.1", "e", { khoa: K_CHON })}` },

    "dien": { khai: true, html: ({ u }) => `
      ${chipKhai("② Gõ 4 ô")}
      ${dtVideo("dt-dien", K_DIEN, u)}
      ${zoom("cs-o", u, [0.03, 0.19, 0.97, 0.59], 290, "c0k0+0.2", "e", K_DIEN,
        sangKhai([2, 8, 98, 25], "c0k1", "c1") + sangKhai([2, 33, 98, 49], "c1", "c2") + sangKhai([2, 57, 98, 73], "c2", "c3") + sangKhai([2, 82, 98, 98], "c3", "e"))}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 1175, hien: "c0k1", an: "c3e", tu: "trai", lop: "vt-tua" })}` },

    "ai": { khai: true, html: ({ u }) => `
      ${chipKhai("③ AI viết giấy mời")}
      ${dtVideo("dt-ai", K_AI, u)}
      ${goiKhai("⏩ tua nhanh · AI đang viết", { trai: 40, tren: 300, hien: "c0k1", an: "c0e+0.3", tu: "trai", lop: "vt-tua" })}
      ${zoom("cs-tru", u, [0.02, 0.085, 0.62, 0.125], 1000, "c1k0", "e", K_AI)}` },

    "bo-cuc": { khai: true, html: ({ u }) => `
      ${chipKhai("④ Xem bố cục")}
      ${dtVideo("dt-bo-cuc", K_BO_CUC, u, sangKhai([4, 18.8, 35.6, 24.1], "c0k0", "c0k1") + chamKhai(20, 21.5, "c0k0w2"))}
      ${zoom("cs-trang", u, [0.03, 0.19, 0.97, 0.655], 265, "c1k0-0.1", "e", K_BO_CUC,
        sangKhai([1, 1, 99, 37], "c1k0+0.2", "c2") + sangKhai([1, 38, 99, 68], "c2", "c3") + sangKhai([1, 82, 99, 99], "c3", "e"))}` },

    "word": { khai: true, html: ({ u }) => `
      ${chipKhai("⑤ Xuất Word")}
      ${dtVideo("dt-word", K_WORD, u, sangKhai([4, 25, 34, 30.2], "c0k0", "e") + chamKhai(19, 27.6, "c0k0w2"))}` },

    "cam-ve": { khai: true, html: ({ u }) => `
      ${chipKhai("📄 Cầm về: tệp Word 1 trang")}
      ${lopKhai(`<img class="vt-giay" src="${u(A("word-11-trang1.png"))}" style="left:190px;top:285px;width:700px;transform:rotate(-1.5deg)">`, "s", null, "left:0;top:0;width:100%;height:100%")}
      ${goiKhai("✓ 1 trang · sửa được ngay", { trai: 560, tren: 1140, hien: "c0k1", an: "c1", tu: "phai" })}
      ${cuaSoKhai("cs-ai-them", u(A("word-11-trang1.png")), TRANG, [0.12, 0.42, 0.95, 0.50], { trai: 65, tren: 760, rong: 950 }, "c1k0", "c2",
        sangKhai([1, 4, 99, 96], "c1k0+0.2", "c2"))}
      ${cuaSoKhai("cs-ky", u(A("word-11-trang1.png")), TRANG, [0.50, 0.62, 0.86, 0.79], { trai: 300, tren: 760, rong: 560 }, "c2k0", "e",
        sangKhai([34, 74, 72, 92], "c2k0+0.2", "e"))}` },
  },
  mocThu: (tatCa) => [
    ["02-chon", lucNode(tatCa, "chon", "c0k2w2")], ["03-o1", lucNode(tatCa, "dien", "c0e-0.2")], ["03-o4", lucNode(tatCa, "dien", "c3e-0.2")],
    ["04-tru", lucNode(tatCa, "ai", "c1e")],
    ["05-dau", lucNode(tatCa, "bo-cuc", "c1e")], ["05-ds", lucNode(tatCa, "bo-cuc", "c2e")], ["05-gio", lucNode(tatCa, "bo-cuc", "c3e")],
    ["06-word", lucNode(tatCa, "word", "c0e")], ["07-ai-them", lucNode(tatCa, "cam-ve", "c1e")], ["07-ky", lucNode(tatCa, "cam-ve", "c2e")],
  ],
  anhBia: (tatCa) => lucNode(tatCa, "moc", "c1e-0.3"),
};
