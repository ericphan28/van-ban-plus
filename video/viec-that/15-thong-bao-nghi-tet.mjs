// Clip 15 · Việc thật (cuối năm): sắp nghỉ Tết Dương lịch 2027, cơ quan cần thông báo lịch nghỉ + phân công trực → Soạn thảo AI
// › Thông báo → gõ 3 ô (người ký lấy sẵn) → AI viết → Xem bố cục → tải Word. Khuôn 01/12/2026: 75–90 s, MỘT việc.
// SOÁT (prod 01/12/2026 11:31, SAU bản sửa API cf3f1ef + web 46be65f; tài khoản demo-web-clip-6; quay bằng
// video/cong-cu/quay-web/quay-15.mjs 15 → video/anh/viec-that/web-15.*):
//  ✔ Soạn thảo AI › Bước 1/3 · Chọn loại › thẻ «Thông báo — Thông báo, thông báo kết luận cuộc họp» › Bước 2/3 ô «Nội dung thông
//    báo *», «Tên cuộc họp», «Thời gian», «Địa điểm», «Thành phần», «Kết luận», «Nhiệm vụ giao», «Người ký», «Chức danh người ký»
//    (vanbanplus-web loai-soan.ts ThongBao + KY). Ô Nội dung / Nhiệm vụ giao là ô nhiều dòng tự giãn (web 46be65f).
//  ✔ «Người ký» = «Nguyễn Văn B», «Chức danh người ký» = «Chủ tịch» điền sẵn từ hồ sơ Cơ quan → lời «lấy sẵn từ phần cài đặt».
//  ✔ Gõ (hư cấu nội bộ UBND xã A, không văn bản cấp trên): «Lịch nghỉ Tết Dương lịch năm 2027 và phân công trực cơ quan; thứ Hai
//    04/01/2027 làm việc bình thường» · «Nghỉ từ 01/01 đến hết 03/01/2027» · «Trực cơ quan từ 7 giờ 30 đến 17 giờ: ngày 01/01 ông
//    Trần Văn C; ngày 02/01 bà Lê Thị D; ngày 03/01 ông Phạm Văn E. Người trực giữ điện thoại, báo ngay Chủ tịch khi có việc đột
//    xuất». 01/01/2027 là thứ Sáu. Lời KHÔNG nói số ngày nghỉ theo luật, KHÔNG nhắc văn bản Bộ / Chính phủ (NOI-DUNG mục 2.3).
//  ✔ «Soạn bằng AI · 6–21 credit» → «AI đang xử lý» 48,4 → 60,0 s bản quay (~12 s; tua nhanh) → «Đã trừ 6 credit · còn 18».
//  ✔ Bản nháp (web-15.ket-qua.json) / Word (web-15-thong-bao.docx; ảnh word-15-trang1/2.png dựng bằng LibreOffice):
//    ỦY BAN NHÂN DÂN XÃ A · Quốc hiệu · «Số: /TB-UBND» · «Xã A, ngày … tháng … năm 2026» · THÔNG BÁO «Về lịch nghỉ Tết Dương lịch năm
//    2027 và phân công trực cơ quan» · «Căn cứ [văn bản quy định về chế độ nghỉ lễ, tết] …» (AI ĐỂ TRỐNG — bản sửa cf3f1ef) ·
//    1. Lịch nghỉ «từ ngày 01/01/2027 đến hết ngày 03/01/2027», «Thứ Hai, ngày 04/01/2027, cơ quan làm việc bình thường» ·
//    2. Phân công trực «từ 07 giờ 30 phút đến 17 giờ 00 phút hằng ngày»: 01/01 Ông Trần Văn C · 02/01 Bà Lê Thị D · 03/01 Ông Phạm
//    Văn E · 3. Yêu cầu · Nơi nhận (Thường trực Đảng ủy · Thường trực HĐND · Chủ tịch, các Phó Chủ tịch UBND — đã tách) ·
//    «TM. ỦY BAN NHÂN DÂN / CHỦ TỊCH / Nguyễn Văn B».
//  · AI TỰ ĐỀ XUẤT: «Toàn thể cán bộ … dọn dẹp vệ sinh phòng làm việc, kiểm tra, tắt các thiết bị điện và khóa cửa …» → lời «AI tự
//    đề xuất, anh chị soát lại». Số / ngày để trống → lời «ghi số, ngày tháng».
//  · Ghi chú «Khi xuất Word, … theo Nghị định 30/2020» có trên hình — lời KHÔNG nhắc. Không nói «đúng thể thức».
//  · Gạch đỏ kiểm chính tả của trình duyệt đã tắt khi quay (spellcheck của <html>, không phải của phần mềm).
import { canhKet, canhTomTat, lucNode, chipKhai, dtKhai, sangKhai, chamKhai, goiKhai, cuaSoKhai, videoKhai, mocKhai, lopKhai, hoiKhai } from "../kit.mjs";
import { NGU_CANH, CSS, WEB } from "./loat.mjs";

const A = (ten) => `viec-that/${ten}`;
const V = A("web-15.mp4");
const DT = { rong: 500, trai: 470, tren: 200, xoay: 0 };   // điện thoại lệch phải (chừa nhãn cảnh), cao ≈ 1104 → đáy 1304
const TRANG = [1241, 1754];

/** điện thoại chạy bản quay theo `khoa` (+ phu thêm, toạ độ % của khung quay) */
const dtVideo = (id, khoa, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A("web-15-chon-b.png") }],
  phu: videoKhai(u(V), { id: `${id}-v`, khoa }) + phu }, u);
// Chỗ hình đứng yên dùng ẢNH TĨNH trích đúng giây của web-15.mp4 (bẫy nhiều thẻ video → cảnh đen, KE-HOACH «Bẫy dựng»).
// Chỉ 2 thẻ video: dt-dien, dt-ai. web-15-chon-a 3,5 s · chon-b 7,5 · o1 23,7 · o2 29,6 · ky 44,0 · nhap 61,5 · bc-a 75,0 ·
// bc-b 80,0 · bc-c 88,5 · word-b 92,4
const T = (ten) => A(`web-15-${ten}.png`);
const zoomAnh = (id, u, ten, vung, vi, hien, an, phu = "") => cuaSoKhai(id, u(T(ten)), WEB, vung, vi, hien, an, phu);
/** điện thoại bằng ảnh tĩnh: lop = [[tên, hien?], …] */
const dtAnh = (id, lop, u, phu = "") => dtKhai(id, { ...DT, lop: lop.map(([ten, hien]) => (hien ? { anh: T(ten), hien } : { anh: T(ten) })), phu }, u);

// mốc bản quay web-15.mp4 (web-15.moc.json): chạm Thông báo 4,87 · form 6,78 · gõ ô 1 8,15 → 23,9 · ô 2 23,96 → 29,6 · ô 3 29,82
// → 39,6 · ô người ký 40,03 · chạm AI 48,38 · AI xong 60,02 · bản nháp 62,45 (cuộn xuống tới 73,5) · chạm Xem bố cục 75,34 ·
// trang giấy 78,05 · cuộn 83–88 · chạm Xuất Word 90,85 · hết 92,43
const K_DIEN = [["s", 6.9], ["c0k1", 8.15], ["c0e", 23.9], ["c1", 23.96], ["c1e", 29.6], ["c2", 29.82], ["c2e", 39.6], ["c3", 40.03], ["c3e", 44.0], ["e", 46.0]];
const K_AI = [["s", 46.8], ["c0k0w1", 48.38], ["c0k1", 48.9], ["c0e", 60.0], ["c1", 61.0], ["e", 66.0]];

/** tờ thông báo trống của cảnh móc (vẽ bằng HTML) */
const GIAY_TRONG = `<div class="vt-giay g15-giay">
  <div class="g15-dau"><span>ỦY BAN NHÂN DÂN<br>XÃ A</span><span>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</span></div>
  <div class="g15-ten">THÔNG BÁO</div><div class="g15-trich">Lịch nghỉ Tết Dương lịch 2027</div>
  <div class="g15-dong">📅 01/01 — trực: <i></i></div><div class="g15-dong">📅 02/01 — trực: <i></i></div><div class="g15-dong">📅 03/01 — trực: <i></i></div>
  <i class="g15-vach"></i><i class="g15-vach g15-ngan"></i>
</div>`;

export default {
  ten: "15-thong-bao-nghi-tet",
  tieuDe: "Việc thật · 15 · Thông báo nghỉ Tết Dương lịch và phân công trực",
  bia: { dong: ["Lịch nghỉ Tết", "Ai trực ngày nào?"], cat: [0.08, 0.55] },
  kichBan: [
    { canh: "moc", cau: [
      { loi: "Cuối năm, sắp nghỉ Tết Dương lịch, cơ quan phải có thông báo lịch nghỉ, và phân công trực.", chu: "Sắp nghỉ Tết Dương lịch — *thông báo lịch nghỉ · phân công trực*", nghiSau: 0.3 },
      { loi: "Ai trực ngày nào, mấy giờ, viết sao cho rõ, kịp gửi các bộ phận?", chu: "Ai trực ngày nào, mấy giờ — *viết sao cho rõ?*", nghiSau: 0.3 },
    ]},
    { canh: "chon", cau: [
      { loi: "Trên trình duyệt, mở Soạn thảo, chạm vào Thông báo.", chu: "Soạn thảo AI → *Thông báo*", nghiSau: 0.9 },
    ]},
    { canh: "dien", cau: [
      { loi: "Ô nội dung, gõ lịch nghỉ Tết, và ngày đi làm lại.", chu: "Nội dung — *lịch nghỉ Tết · ngày làm lại*" },
      { loi: "Ô thời gian, nghỉ từ ngày một, đến hết ngày ba tháng một.", chu: "Thời gian — *01/01 → hết 03/01/2027*" },
      { loi: "Ô nhiệm vụ, ghi ai trực ngày nào, từ mấy giờ.", chu: "Nhiệm vụ giao — *ai trực · ngày nào · mấy giờ*" },
      { loi: "Tên người ký, chức danh, đã lấy sẵn từ phần cài đặt.", chu: "Người ký · chức danh — *lấy sẵn từ Cài đặt*", nghiSau: 0.8 },
    ]},
    { canh: "ai", cau: [
      { loi: "Chạm Soạn bằng AI, chờ chừng mười giây.", chu: "*Soạn bằng AI* · chờ ~10 giây" },
      { loi: "Bản nháp ra ngay, lịch trực xếp từng ngày, từng người.", chu: "Bản nháp — *lịch trực từng ngày · từng người*", nghiSau: 1.2 },
    ]},
    { canh: "bo-cuc", cau: [
      { loi: "Chạm Xem bố cục, ra trang thông báo.", chu: "*Xem bố cục* → trang thông báo", nghiSau: 0.4 },
      { loi: "Có tên cơ quan, quốc hiệu, và tiêu đề thông báo.", chu: "Tên cơ quan · quốc hiệu · *tiêu đề thông báo*", nghiSau: 1.3 },
      { loi: "Chỗ căn cứ, AI để trống, chờ anh chị ghi văn bản phù hợp.", chu: "Căn cứ — *AI để trống* · anh chị ghi văn bản phù hợp", nghiSau: 1.3 },
      { loi: "Cuối trang, chức danh, tên người ký, đã điền sẵn.", chu: "Cuối trang — *Chủ tịch · Nguyễn Văn B* đã điền", nghiSau: 1.3 },
    ]},
    { canh: "word", cau: [
      { loi: "Chạm nút Xuất, tệp văn bản tải về máy.", chu: "*Xuất Word* → tải về máy", nghiSau: 0.4 },
    ]},
    { canh: "cam-ve", cau: [
      { loi: "Tệp tải về, mở ra là sửa được.", chu: "Tệp Word — *sửa được ngay*", nghiSau: 1.0 },
      { loi: "Phần dặn dọn phòng, tắt điện, AI tự đề xuất, anh chị soát lại.", chu: "Dọn phòng · tắt điện — AI đề xuất, *soát lại*", nghiSau: 0.6 },
      { loi: "Ghi số, ngày tháng, rồi trình Chủ tịch ký.", chu: "Ghi *số · ngày tháng* → trình ký", nghiSau: 0.5 },
    ]},
    canhTomTat("Thông báo nghỉ Tết", [
      ["Chọn Thông báo gõ ba ô", "Chọn Thông báo · gõ 3 ô"],
      ["AI xếp lịch trực từng ngày", "AI xếp lịch trực từng ngày"],
      ["Ghi căn cứ rồi trình ký", "Ghi căn cứ · trình ký"],
    ]),
    canhKet(),
  ],
  css: CSS + `
.g15-giay{position:absolute;inset:0;box-sizing:border-box;padding:34px 40px;font-family:"Times New Roman",serif;color:#111}
.g15-dau{display:flex;justify-content:space-between;font-size:15px;font-weight:700;text-align:center;line-height:1.35}
.g15-ten{text-align:center;font-weight:700;font-size:32px;margin-top:36px}
.g15-trich{text-align:center;font-weight:700;font-size:20px;margin:6px 0 26px}
.g15-dong{display:flex;align-items:center;gap:14px;font-size:24px;margin-top:20px}
.g15-dong i{flex:1;height:16px;border-radius:8px;background:#e2e8f0}
.g15-vach{display:block;height:13px;border-radius:7px;background:#eef2f7;margin:22px 0 0 0}
.g15-ngan{width:55%;margin-top:12px}
`,
  canh: {
    "moc": { khai: true, html: () => `
      ${mocKhai(`${NGU_CANH()}Sắp nghỉ Tết Dương lịch,<br>*ai trực ngày nào?*`, { tren: 250, co: 68, gach: "c1k0w1" })}
      ${lopKhai(GIAY_TRONG, "s-2", null, "left:150px;top:560px;width:780px;height:600px")}
      ${hoiKhai(820, 1000, "c1k0")}
      ${goiKhai("📅 Nghỉ 01/01 → hết 03/01/2027", { trai: 60, tren: 1110, hien: "c0k1", tu: "trai" })}
      ${goiKhai("👥 Mỗi ngày một người trực", { trai: 60, tren: 1200, hien: "c1k1", tu: "trai" })}` },

    "chon": { khai: true, html: ({ u }) => `
      ${chipKhai("① Chọn loại")}
      ${dtAnh("dt-chon", [["chon-a"], ["chon-b", "c0k2w3+0.35"]], u,
        sangKhai([51.3, 47, 95.9, 62.3], "c0k2", "c0k2w3+0.35") + chamKhai(73.6, 54.6, "c0k2w2"))}
      ${zoomAnh("cs-loai", u, "chon-a", [0.50, 0.45, 0.97, 0.64], { trai: 40, tren: 560, rong: 420 }, "c0k1", "c0k2w3+0.35")}` },

    "dien": { khai: true, html: ({ u }) => `
      ${chipKhai("② Gõ 3 ô")}
      ${dtVideo("dt-dien", K_DIEN, u)}
      ${zoomAnh("cs-o1", u, "o1", [0.03, 0.195, 0.97, 0.345], { trai: 65, tren: 290, rong: 950 }, "c0k1+0.3", "c1",
        sangKhai([2, 20, 98, 95], "c0k1+0.5", "c1"))}
      ${zoomAnh("cs-o2", u, "o2", [0.03, 0.355, 0.97, 0.455], { trai: 65, tren: 290, rong: 950 }, "c1", "c2",
        sangKhai([2, 30, 98, 90], "c1k1", "c2"))}
      ${zoomAnh("cs-o3", u, "ky", [0.03, 0.345, 0.97, 0.55], { trai: 65, tren: 290, rong: 950 }, "c2", "c3",
        sangKhai([2, 14, 98, 98], "c2k1", "c3"))}
      ${zoomAnh("cs-ky", u, "ky", [0.03, 0.55, 0.97, 0.76], { trai: 65, tren: 290, rong: 950 }, "c3", "e",
        sangKhai([2, 17, 98, 43], "c3k0+0.2", "e") + sangKhai([2, 64, 98, 90], "c3k1", "e"))}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 1175, hien: "c0k1", an: "c2e", tu: "trai", lop: "vt-tua" })}
      ${goiKhai("✓ Lấy sẵn từ Cài đặt", { trai: 520, tren: 760, hien: "c3k2", an: "e", tu: "phai" })}` },

    "ai": { khai: true, html: ({ u }) => `
      ${chipKhai("③ AI soạn")}
      ${dtVideo("dt-ai", K_AI, u)}
      ${goiKhai("⏩ tua nhanh · AI đang viết", { trai: 40, tren: 300, hien: "c0k1", an: "c0e+0.3", tu: "trai", lop: "vt-tua" })}
      ${zoomAnh("cs-nhap", u, "nhap", [0.02, 0.62, 0.98, 0.885], { trai: 65, tren: 420, rong: 950 }, "c1k0", "e",
        sangKhai([1, 66, 99, 99], "c1k1", "e"))}` },

    "bo-cuc": { khai: true, html: ({ u }) => `
      ${chipKhai("④ Xem bố cục")}
      ${dtAnh("dt-bo-cuc", [["bc-a"], ["bc-b", "c0k1"], ["bc-c", "c3"]], u,
        sangKhai([4.1, 18.8, 35.6, 24.1], "c0k0", "c0k1") + chamKhai(20, 21.5, "c0k0w1"))}
      ${goiKhai("✓ Đã trừ 6 credit", { trai: 40, tren: 300, hien: "s+0.3", an: "c0k1+0.3", tu: "trai" })}
      ${zoomAnh("cs-dau", u, "bc-b", [0.03, 0.12, 0.97, 0.325], { trai: 65, tren: 265, rong: 950 }, "c1k0-0.1", "c2", sangKhai([1, 2, 99, 98], "c1k0+0.2", "c2"))}
      ${zoomAnh("cs-can-cu", u, "bc-b", [0.03, 0.31, 0.97, 0.41], { trai: 65, tren: 265, rong: 950 }, "c2", "c3", sangKhai([3, 8, 99, 34], "c2k1", "c3"))}
      ${zoomAnh("cs-ky-trang", u, "bc-c", [0.44, 0.68, 0.92, 0.83], { trai: 300, tren: 300, rong: 560 }, "c3", "e", sangKhai([5, 5, 95, 95], "c3k1", "e"))}` },

    "word": { khai: true, html: ({ u }) => `
      ${chipKhai("⑤ Xuất Word")}
      ${dtAnh("dt-word", [["word-b"]], u, sangKhai([4.1, 25, 33.8, 30.2], "c0k0", "e") + chamKhai(19, 27.6, "c0k0w2"))}
      ${goiKhai("⬇ Đã tải về máy", { trai: 40, tren: 760, hien: "c0k1+0.2", an: "e", tu: "trai" })}` },

    "cam-ve": { khai: true, html: ({ u }) => `
      ${chipKhai("📄 Tệp Word")}
      ${lopKhai(`<img class="vt-giay" src="${u(A("word-15-trang2.png"))}" style="left:300px;top:250px;width:640px;transform:rotate(2.5deg)">`, "s", null, "left:0;top:0;width:100%;height:100%")}
      ${lopKhai(`<img class="vt-giay" src="${u(A("word-15-trang1.png"))}" style="left:150px;top:300px;width:690px;transform:rotate(-1.5deg)">`, "s", null, "left:0;top:0;width:100%;height:100%")}
      ${goiKhai("✓ Sửa được ngay", { trai: 560, tren: 1160, hien: "c0k1", an: "c1", tu: "phai" })}
      ${cuaSoKhai("cs-don-phong", u(A("word-15-trang1.png")), TRANG, [0.10, 0.732, 0.95, 0.81], { trai: 65, tren: 820, rong: 950 }, "c1k0", "c2",
        sangKhai([1, 4, 99, 96], "c1k1", "c2"))}
      ${cuaSoKhai("cs-so", u(A("word-15-trang1.png")), TRANG, [0.10, 0.125, 0.90, 0.17], { trai: 65, tren: 760, rong: 950 }, "c2k0", "e",
        sangKhai([1, 8, 99, 92], "c2k0+0.2", "e"))}` },
  },
  mocThu: (tatCa) => [
    ["02-chon", lucNode(tatCa, "chon", "c0k2w2")], ["02-form", lucNode(tatCa, "chon", "c0e+0.6")],
    ["03-o1", lucNode(tatCa, "dien", "c0e-0.2")], ["03-o2", lucNode(tatCa, "dien", "c1e-0.2")], ["03-o3", lucNode(tatCa, "dien", "c2e-0.2")],
    ["03-ky", lucNode(tatCa, "dien", "c3e")],
    ["04-dang-viet", lucNode(tatCa, "ai", "c0k1+1")], ["04-nhap", lucNode(tatCa, "ai", "c1e")],
    ["05-cham", lucNode(tatCa, "bo-cuc", "c0k0w1")], ["05-dau", lucNode(tatCa, "bo-cuc", "c1e")], ["05-can-cu", lucNode(tatCa, "bo-cuc", "c2e")],
    ["05-ky", lucNode(tatCa, "bo-cuc", "c3e")],
    ["06-word", lucNode(tatCa, "word", "c0e")], ["07-don-phong", lucNode(tatCa, "cam-ve", "c1e")], ["07-so", lucNode(tatCa, "cam-ve", "c2e")],
  ],
  anhBia: (tatCa) => lucNode(tatCa, "moc", "c1e-0.3"),
};
