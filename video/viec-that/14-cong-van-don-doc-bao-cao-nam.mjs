// Clip 14 · Việc thật (cuối năm): còn 4 ấp + 2 bộ phận chưa nộp báo cáo tổng kết → Soạn thảo AI › Công văn → gõ 3 ô (cơ quan,
// người ký lấy sẵn) → AI viết → Xem bố cục → tải Word 1 trang. Khuôn 01/12/2026: 75–90 s, MỘT việc.
// SOÁT (prod 01/12/2026 11:29, SAU bản sửa API cf3f1ef + web 46be65f; tài khoản demo-web-clip-5; quay bằng
// video/cong-cu/quay-web/quay-14.mjs 14 → video/anh/viec-that/web-14.*):
//  ✔ Soạn thảo AI › Bước 1/3 · Chọn loại › thẻ «Công văn — Gửi, trả lời, đề nghị giữa các cơ quan» › Bước 2/3 ô «Cơ quan ban hành *»
//    (điền sẵn «UBND xã A» từ hồ sơ Cơ quan), «Kính gửi (nơi nhận chính) *», «Trích yếu (V/v) *», «Nội dung chính *», «Trả lời công
//    văn số…», «Đề xuất, kiến nghị», «Người ký», «Chức danh người ký» (loai-soan.ts CongVan + KY).
//  ✔ «Người ký» = «Nguyễn Văn B», «Chức danh người ký» = «Chủ tịch» điền sẵn từ Cài đặt → lời «cũng đã điền sẵn».
//  ✔ Gõ (hư cấu, UBND xã A): «Trưởng các ấp; các bộ phận chuyên môn thuộc UBND xã» · «đôn đốc nộp báo cáo tổng kết năm 2026» ·
//    «Đến nay còn 4 ấp và 2 bộ phận chưa nộp báo cáo tổng kết năm 2026. Đề nghị hoàn thành, gửi về Văn phòng UBND xã trước 17 giờ
//    ngày 15/12/2026 để kịp tổng hợp.» (hạn 15/12 là ví dụ nội bộ, không phải quy định).
//  ✔ «Soạn bằng AI · 5–20 credit» → «AI đang xử lý» 32,4 → 44,5 s bản quay (~12 s; tua nhanh) → «Đã trừ 7 credit · còn 16».
//  ✔ Bản nháp (web-14.ket-qua.json) / Word (web-14-cong-van.docx, 1 trang, ảnh word-14-trang1.png dựng bằng LibreOffice):
//    ỦY BAN NHÂN DÂN XÃ A · Quốc hiệu · «Số: /UBND-VP» · «V/v đôn đốc nộp báo cáo tổng kết năm 2026» dưới số · «Xã A, ngày … tháng …
//    năm 2026» · «Kính gửi: - Trưởng các ấp trên địa bàn xã A; - Các bộ phận chuyên môn thuộc Ủy ban nhân dân xã A.» · ý 2 «… trước
//    17 giờ 00 phút, ngày 15 tháng 12 năm 2026 …» · Nơi nhận (Thường trực HĐND xã tách dòng Chủ tịch, các PCT UBND xã) · «CHỦ TỊCH» ·
//    «Nguyễn Văn B».
//  ✔ Sau bản sửa API: KHÔNG còn căn cứ luật tự thêm. AI VẪN TỰ VIẾT câu mở «Thực hiện Kế hoạch công tác năm 2026 của Ủy ban nhân dân
//    xã A …» và ý 3 «… chịu trách nhiệm trực tiếp trước Chủ tịch …» → khoanh trên tệp Word + lời «AI viết thêm, anh chị soát lại».
//  · Không nói «đúng thể thức», «đúng luật». Số / ngày để trống → lời «ghi số, ngày tháng».
//  · Gạch đỏ kiểm chính tả của trình duyệt đã tắt khi quay (spellcheck của <html>, không phải của phần mềm).
import { canhKet, canhTomTat, lucNode, chipKhai, dtKhai, sangKhai, chamKhai, goiKhai, cuaSoKhai, cuaSoVideoKhai, videoKhai, mocKhai, lopKhai } from "../kit.mjs";
import { NGU_CANH, CSS, WEB } from "./loat.mjs";

const A = (ten) => `viec-that/${ten}`;
const V = A("web-14.mp4");
const DT = { rong: 500, trai: 470, tren: 200, xoay: 0 };   // điện thoại lệch phải (chừa nhãn cảnh), cao ≈ 1104 → đáy 1304
const TRANG = [1241, 1754];

/** điện thoại chạy bản quay theo `khoa` (+ phu thêm, toạ độ % của khung quay) */
const dtVideo = (id, khoa, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A("web-14-7.6.png") }],
  phu: videoKhai(u(V), { id: `${id}-v`, khoa }) + phu }, u);
const zoom = (id, u, vung, tren, hien, an, khoa, phu = "") => cuaSoVideoKhai(id, u(V), WEB, vung, { trai: 65, tren, rong: 950 }, hien, an, { khoa }, phu);
// Chỗ hình đứng yên dùng ẢNH TĨNH trích đúng giây của web-14.mp4 (bẫy nhiều thẻ video → cảnh đen / treo, KE-HOACH «Bẫy dựng»).
// Chỉ 2 thẻ video mỗi cảnh: dt-dien + cs-o (cảnh gõ), dt-ai (cảnh AI).
// web-14-3.5 chọn loại · 7.6 form trống · 31.0 ô người ký · 62.0 trang bố cục đầu · 66.6 trang bố cục cuộn xuống · 72.4 nút (Đã trừ
// 7 credit · Xem bố cục · Xuất Word) · 74.5 sau khi tải Word
const T = (giay) => A(`web-14-${giay}.png`);
const zoomAnh = (id, u, giay, vung, vi, hien, an, phu = "") => cuaSoKhai(id, u(T(giay)), WEB, vung, vi, hien, an, phu);
/** điện thoại bằng ảnh tĩnh: lop = [[giây, hien?], …] */
const dtAnh = (id, lop, u, phu = "") => dtKhai(id, { ...DT, lop: lop.map(([g, hien]) => (hien ? { anh: T(g), hien } : { anh: T(g) })), phu }, u);

// mốc bản quay web-14.mp4 (web-14.moc.json): chạm Công văn 4,98 · form 6,87 · gõ ô 1 8,46 · ô 2 13,30 · ô 3 16,29 · cuộn tới ô người
// ký 24,55 · chạm AI 32,36 · AI xong 44,46 · lướt bản nháp 46,4–56,0 · chạm Xem bố cục 57,59 · trang giấy 59,48 · chạm Xuất Word 72,31
// · hết 76,20
const K_DIEN = [["s", 7.4], ["c0k1", 8.46], ["c0e", 12.9], ["c1", 13.1], ["c1e", 16.0], ["c2", 16.2], ["c2e", 23.2], ["c3", 24.4], ["c3e", 29.0], ["e", 30.5]];
const K_AI = [["s", 30.6], ["c0k0w1", 32.36], ["c0k1", 32.8], ["c0e", 44.5], ["c1", 45.2], ["e", 47.0]];

/** tờ công văn trống của cảnh móc (vẽ bằng HTML) */
const GIAY_TRONG = `<div class="vt-giay g14-giay">
  <div class="g14-dau"><span>ỦY BAN NHÂN DÂN<br>XÃ A</span><span>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</span></div>
  <div class="g14-vv">V/v đôn đốc nộp báo cáo năm</div>
  <div class="g14-ds"><span>Ấp 1 ✓</span><span>Ấp 2 ✗</span><span>Ấp 3 ✗</span><span>Ấp 4 ✓</span><span>Ấp 5 ✗</span><span>Ấp 6 ✗</span></div>
  <i class="g14-vach"></i><i class="g14-vach g14-ngan"></i>
  <div class="g14-vd">ví dụ minh họa</div>
</div>`;

export default {
  ten: "14-cong-van-don-doc-bao-cao-nam",
  tieuDe: "Việc thật · 14 · Công văn đôn đốc nộp báo cáo năm",
  bia: { dong: ["Công văn", "đôn đốc báo cáo"], cat: [0.08, 0.55] },
  kichBan: [
    { canh: "moc", cau: [
      { loi: "Cuối năm, còn bốn ấp và hai bộ phận, chưa nộp báo cáo tổng kết.", chu: "Còn *4 ấp · 2 bộ phận* chưa nộp báo cáo năm", nghiSau: 0.3 },
      { loi: "Cần một công văn đôn đốc, gửi ngay trong hôm nay.", chu: "Cần *công văn đôn đốc* — gửi ngay hôm nay", nghiSau: 0.3 },
    ]},
    { canh: "chon", cau: [
      { loi: "Trên trình duyệt, mở Soạn thảo, chọn Công văn.", chu: "Soạn thảo AI → *Công văn*", nghiSau: 0.2 },
      { loi: "Tên cơ quan, đã có sẵn từ phần cài đặt.", chu: "Cơ quan ban hành — *lấy sẵn từ Cài đặt*", nghiSau: 0.5 },
    ]},
    { canh: "dien", cau: [
      { loi: "Ô kính gửi, trưởng các ấp, và các bộ phận chuyên môn.", chu: "Kính gửi — *trưởng các ấp · các bộ phận*" },
      { loi: "Trích yếu, đôn đốc nộp báo cáo tổng kết năm.", chu: "Trích yếu — *đôn đốc nộp báo cáo năm*" },
      { loi: "Nội dung chính, gõ ngắn, còn ai chưa nộp, hạn cuối khi nào.", chu: "Nội dung — *ai chưa nộp · hạn cuối*" },
      { loi: "Người ký, chức danh, cũng đã điền sẵn.", chu: "Người ký · chức danh — *điền sẵn*", nghiSau: 0.8 },
    ]},
    { canh: "ai", cau: [
      { loi: "Chạm Soạn bằng AI, chờ chừng mười giây.", chu: "*Soạn bằng AI* · chờ ~10 giây" },
      { loi: "Viết xong, số đã trừ hiện ngay trên đầu.", chu: "Xong — *Đã trừ 7 credit*", nghiSau: 1.0 },
    ]},
    { canh: "bo-cuc", cau: [
      { loi: "Chạm Xem bố cục, ra trang công văn.", chu: "*Xem bố cục* → trang công văn", nghiSau: 0.4 },
      { loi: "Dưới số ký hiệu, có dòng về việc, đôn đốc nộp báo cáo.", chu: "Dưới số ký hiệu — *V/v đôn đốc nộp báo cáo*", nghiSau: 1.2 },
      { loi: "Kính gửi, đủ trưởng các ấp, và các bộ phận.", chu: "Kính gửi — *các ấp · các bộ phận*", nghiSau: 1.0 },
      { loi: "Hạn nộp, mười bảy giờ ngày mười lăm tháng mười hai, ghi rõ.", chu: "Hạn — *17 giờ · 15/12/2026* ghi rõ", nghiSau: 1.0 },
      { loi: "Cuối trang, chức danh, tên người ký, đã điền sẵn.", chu: "Cuối trang — *Chủ tịch · Nguyễn Văn B* đã điền", nghiSau: 1.2 },
    ]},
    { canh: "word", cau: [
      { loi: "Chạm nút Xuất, tệp văn bản tải về máy.", chu: "*Xuất Word* → tải về máy", nghiSau: 0.3 },
    ]},
    { canh: "cam-ve", cau: [
      { loi: "Tệp một trang, mở ra là sửa được.", chu: "Tệp Word *1 trang* — sửa được ngay", nghiSau: 1.0 },
      { loi: "Câu mở đầu, và ý thứ ba, AI viết thêm, anh chị soát lại.", chu: "Câu mở đầu · ý 3 — AI viết thêm, *soát lại*", nghiSau: 0.6 },
      { loi: "Ghi số, ngày tháng, trình ký, rồi gửi các ấp.", chu: "Ghi *số · ngày* → trình ký → gửi các ấp", nghiSau: 0.5 },
    ]},
    canhTomTat("Công văn đôn đốc", [
      ["Chọn Công văn gõ ba ô", "Chọn Công văn · gõ 3 ô"],
      ["AI viết đủ khung công văn", "AI viết đủ khung"],
      ["Soát rồi trình ký gửi đi", "Soát · trình ký · gửi"],
    ]),
    canhKet(),
  ],
  css: CSS + `
.g14-giay{position:absolute;inset:0;box-sizing:border-box;padding:34px 40px;font-family:"Times New Roman",serif;color:#111}
.g14-dau{display:flex;justify-content:space-between;font-size:15px;font-weight:700;text-align:center;line-height:1.35}
.g14-vv{font-size:19px;margin:30px 0 26px 6px}
.g14-ds{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 18px;font-size:26px;font-family:"Segoe UI",Roboto,sans-serif}
.g14-ds span{background:#f1f5f9;border-radius:12px;padding:10px 14px;text-align:center}
.g14-vach{display:block;height:13px;border-radius:7px;background:#eef2f7;margin:30px 0 0 0}
.g14-ngan{width:55%;margin-top:12px}
.g14-vd{position:absolute;right:24px;bottom:16px;font:italic 16px "Segoe UI",Roboto,sans-serif;color:#94a3b8}
`,
  canh: {
    "moc": { khai: true, html: () => `
      ${mocKhai(`${NGU_CANH()}Còn 4 ấp chưa nộp báo cáo,<br>*cần công văn đôn đốc*`, { tren: 250, co: 66, gach: "c1k0w2" })}
      ${lopKhai(GIAY_TRONG, "s-2", null, "left:150px;top:560px;width:780px;height:560px")}
      ${goiKhai("📋 4 ấp · 2 bộ phận chưa nộp", { trai: 60, tren: 1150, hien: "c0k1", tu: "trai" })}
      ${goiKhai("⏰ Gửi ngay hôm nay", { trai: 60, tren: 1240, hien: "c1k1", tu: "trai" })}` },

    "chon": { khai: true, html: ({ u }) => `
      ${chipKhai("① Chọn Công văn")}
      ${dtAnh("dt-chon", [["3.5"], ["7.6", "c0k2w2+0.3"]], u,
        sangKhai([4.1, 14, 48.7, 29.3], "c0k2", "c0k2w2+0.3") + chamKhai(26.4, 21.6, "c0k2w2")
        + sangKhai([8.5, 22.7, 91.5, 28], "c1k0", "e"))}
      ${zoomAnh("cs-loai", u, "3.5", [0.03, 0.135, 0.50, 0.30], { trai: 40, tren: 560, rong: 420 }, "c0k2-0.1", "c0e")}
      ${zoomAnh("cs-cq", u, "7.6", [0.03, 0.19, 0.97, 0.31], { trai: 65, tren: 1000, rong: 950 }, "c1k0", "e",
        sangKhai([2, 30, 98, 76], "c1k0+0.2", "e"))}` },

    "dien": { khai: true, html: ({ u }) => `
      ${chipKhai("② Gõ 3 ô")}
      ${dtVideo("dt-dien", K_DIEN, u)}
      ${zoom("cs-o", u, [0.03, 0.315, 0.97, 0.755], 250, "c0k0+0.2", "c3", K_DIEN,
        sangKhai([2, 7, 98, 22], "c0k1", "c1") + sangKhai([2, 43, 98, 58], "c1", "c2") + sangKhai([2, 72, 98, 99], "c2", "c3"))}
      ${zoomAnh("cs-ky", u, "31.0", [0.03, 0.545, 0.97, 0.75], { trai: 65, tren: 290, rong: 950 }, "c3", "e",
        sangKhai([2, 20, 98, 47], "c3k0+0.2", "e") + sangKhai([2, 69, 98, 96], "c3k1", "e"))}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 1226, hien: "c0k1", an: "c2e", tu: "trai", lop: "vt-tua" })}
      ${goiKhai("✓ Lấy sẵn từ Cài đặt", { trai: 520, tren: 800, hien: "c3k2", an: "e", tu: "phai" })}` },

    "ai": { khai: true, html: ({ u }) => `
      ${chipKhai("③ AI viết công văn")}
      ${dtVideo("dt-ai", K_AI, u)}
      ${goiKhai("⏩ tua nhanh · AI đang viết", { trai: 40, tren: 300, hien: "c0k1", an: "c0e+0.3", tu: "trai", lop: "vt-tua" })}
      ${zoomAnh("cs-tru", u, "72.4", [0.02, 0.145, 0.62, 0.178], { trai: 65, tren: 1000, rong: 950 }, "c1k0", "e")}` },

    "bo-cuc": { khai: true, html: ({ u }) => `
      ${chipKhai("④ Xem bố cục")}
      ${dtAnh("dt-bo-cuc", [["72.4"], ["62.0", "c0k1"], ["66.6", "c2e+0.3"]], u,
        sangKhai([4.1, 18.8, 35.6, 24.1], "c0k0", "c0k1") + chamKhai(20, 21.5, "c0k0w1"))}
      ${zoomAnh("cs-dau", u, "62.0", [0.03, 0.10, 0.97, 0.245], { trai: 65, tren: 265, rong: 950 }, "c1k0-0.1", "c2",
        sangKhai([1, 62, 45, 98], "c1k1", "c2"))}
      ${zoomAnh("cs-kg", u, "62.0", [0.03, 0.255, 0.97, 0.342], { trai: 65, tren: 265, rong: 950 }, "c2", "c3", sangKhai([1, 2, 99, 98], "c2k0+0.2", "c3"))}
      ${zoomAnh("cs-han", u, "66.6", [0.03, 0.528, 0.97, 0.592], { trai: 65, tren: 265, rong: 950 }, "c3", "c4", sangKhai([1, 2, 99, 98], "c3k0+0.2", "c4"))}
      ${zoomAnh("cs-ky-trang", u, "66.6", [0.03, 0.708, 0.97, 0.83], { trai: 65, tren: 265, rong: 950 }, "c4", "e", sangKhai([48, 2, 99, 98], "c4k1", "e"))}` },

    "word": { khai: true, html: ({ u }) => `
      ${chipKhai("⑤ Xuất Word")}
      ${dtAnh("dt-word", [["72.4"], ["74.5", "c0k0w2+0.2"]], u, sangKhai([4.1, 25, 33.8, 30.2], "c0k0", "e") + chamKhai(19, 27.6, "c0k0w2"))}` },

    "cam-ve": { khai: true, html: ({ u }) => `
      ${chipKhai("📄 Cầm về: tệp Word 1 trang")}
      ${lopKhai(`<img class="vt-giay" src="${u(A("word-14-trang1.png"))}" style="left:170px;top:260px;width:740px;transform:rotate(-1.5deg)">`, "s", null, "left:0;top:0;width:100%;height:100%")}
      ${goiKhai("✓ 1 trang · sửa được ngay", { trai: 560, tren: 1180, hien: "c0k1", an: "c1", tu: "phai" })}
      ${cuaSoKhai("cs-mo", u(A("word-14-trang1.png")), TRANG, [0.14, 0.283, 0.94, 0.352], { trai: 65, tren: 560, rong: 950 }, "c1k0", "c2",
        sangKhai([1, 3, 99, 97], "c1k0+0.2", "c1k1"))}
      ${cuaSoKhai("cs-y3", u(A("word-14-trang1.png")), TRANG, [0.14, 0.617, 0.94, 0.684], { trai: 65, tren: 860, rong: 950 }, "c1k1", "c2",
        sangKhai([1, 3, 99, 97], "c1k1+0.2", "c2"))}
      ${cuaSoKhai("cs-so", u(A("word-14-trang1.png")), TRANG, [0.15, 0.125, 0.88, 0.205], { trai: 65, tren: 760, rong: 950 }, "c2k0", "e",
        sangKhai([1, 8, 99, 92], "c2k0+0.2", "e"))}` },
  },
  mocThu: (tatCa) => [
    ["02-chon", lucNode(tatCa, "chon", "c0k2w2")], ["02-cq", lucNode(tatCa, "chon", "c1e")],
    ["03-o1", lucNode(tatCa, "dien", "c0e-0.2")], ["03-o3", lucNode(tatCa, "dien", "c2e-0.2")], ["03-ky", lucNode(tatCa, "dien", "c3e")],
    ["04-tru", lucNode(tatCa, "ai", "c1e")],
    ["05-dau", lucNode(tatCa, "bo-cuc", "c1e")], ["05-kg", lucNode(tatCa, "bo-cuc", "c2e")], ["05-han", lucNode(tatCa, "bo-cuc", "c3e")],
    ["05-ky", lucNode(tatCa, "bo-cuc", "c4e")],
    ["06-word", lucNode(tatCa, "word", "c0e")], ["07-mo", lucNode(tatCa, "cam-ve", "c1k0e")], ["07-y3", lucNode(tatCa, "cam-ve", "c1e")],
    ["07-so", lucNode(tatCa, "cam-ve", "c2e")],
  ],
  anhBia: (tatCa) => lucNode(tatCa, "moc", "c1e-0.3"),
};
