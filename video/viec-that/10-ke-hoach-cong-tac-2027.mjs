// Clip 10 · Việc thật: cuối năm phải soạn kế hoạch công tác năm sau → mẫu có sẵn «Kế hoạch công tác» → gõ 3 ô → AI chia mục
// từng quý → tệp Word 3 trang. Khuôn MỚI của loạt (chủ dự án chốt 01/12/2026): 75–90 s, một việc, nhịp chậm, dừng trên kết quả.
// SOÁT (prod 01/12/2026, tài khoản demo-web-clip-4, quay bằng video/cong-cu/quay-web/quay-10.mjs → video/anh/viec-that/web-10*):
//  ✔ «Mẫu văn bản» (/mau): gõ «ke hoach cong tac» → 80 mẫu lọc còn 4, đầu danh sách «Kế hoạch công tác» (Kế hoạch · Hành chính).
//  ✔ Mẫu có sẵn chung:san-ke-hoach-cong-tac — «Nội dung mẫu»: I. MỤC ĐÍCH, YÊU CẦU · II. NỘI DUNG CÔNG VIỆC (mỗi việc «- Thời gian:
//    [thời gian] · - Đơn vị thực hiện: [đơn vị] · - Kết quả: [kết quả mong đợi]») · III. TỔ CHỨC THỰC HIỆN (ảnh khung 21,6 s).
//  ✔ «Soạn bằng AI theo mẫu» → form 6 ô: «Tên cơ quan/tổ chức» = «UBND xã A», «Người ký» = «Nguyễn Văn B», «Chức danh người ký» =
//    «Chủ tịch» ĐIỀN SẴN từ hồ sơ Cơ quan (SoanThao.tsx KHOA_CO_QUAN: org_name → ten_co_quan, signer_name → nguoi_ky, signer_title
//    → chuc_danh). Gõ 3 ô (đều ô một dòng): Kỳ báo cáo/kế hoạch «Năm 2027» · Mục tiêu «Hoàn thành các chỉ tiêu kinh tế - xã hội năm
//    2027» · Nhiệm vụ «Quý I cải cách hành chính; Quý II chuyển đổi số; Quý III phòng, chống thiên tai; Quý IV tổng kết năm».
//  ✔ «Soạn bằng AI · 5–20 credit» → «AI đang xử lý» 51,3 → 66,4 s = 15 s (lời «chừng mười lăm giây») → «Đã trừ 10 credit · còn 20».
//  ✔ Bản nháp (web-10.ket-qua.json): II. NỘI DUNG VÀ THỜI GIAN THỰC HIỆN chia 4 mục «1. Quý I: Thực hiện công tác cải cách hành
//    chính» … «4. Quý IV: Thực hiện tổng kết năm», MỖI mục có «- Nội dung» · «- Thời gian thực hiện: Quý I năm 2027 (hoàn thành
//    trước ngày [...])» · «- Đơn vị, cá nhân chịu trách nhiệm: …» → lời «nội dung, thời gian, người chịu trách nhiệm».
//  ✔ Hạn hoàn thành của cả 4 quý + hạn báo cáo + phân bổ kinh phí AI ĐỂ TRỐNG «[...]» → lời «AI để trống, anh chị tự điền».
//  ✔ Người chịu trách nhiệm («Công chức Văn phòng - Thống kê chủ trì…», «Chỉ huy trưởng Ban Chỉ huy Quân sự xã…») KHÔNG có trong ô
//    đã gõ → lời «AI đề xuất, soát lại». AI không tự thêm con số chỉ tiêu nào.
//  ✔ «Xem bố cục» → «Xuất Word» tải Ke-hoach-Cong-tac-nam-2027.docx (web-10-ke-hoach.docx) = 3 trang (LibreOffice → word-10-trang*.png):
//    I. MỤC ĐÍCH, YÊU CẦU · II. NỘI DUNG VÀ THỜI GIAN THỰC HIỆN · III. TỔ CHỨC THỰC HIỆN · IV. KINH PHÍ THỰC HIỆN · Nơi nhận · TM. UBND
//    → lời «đủ mục đích, việc từng quý, tổ chức thực hiện, kinh phí». Căn cứ «Luật Tổ chức chính quyền địa phương ngày 16 tháng 6
//    năm 2025», nơi nhận «UBND tỉnh B» — đúng chính quyền hai cấp. Lời KHÔNG nói «đúng thể thức».
//  ✔ Khác clip 07 (kế hoạch MỘT sự kiện, chương trình theo giờ): đây là kế hoạch CẢ NĂM, việc theo quý; không lặp câu nào của 07.
//  · Ô một dòng không hiện hết chữ «Nhiệm vụ» → thẻ nổi ghi đủ 4 việc đã gõ (đúng nguyên văn ô).
import { canhKet, canhTomTat, lucNode, chipKhai, dtKhai, goiKhai, cuaSoKhai, cuaSoVideoKhai, videoKhai, mocKhai, lopKhai, hoiKhai, sangKhai, chamKhai } from "../kit.mjs";
import { NGU_CANH, CSS, WEB } from "./loat.mjs";

const A = (ten) => `viec-that/${ten}`;
const V = A("web-10.mp4");
const DT = { rong: 500, trai: 470, tren: 200, xoay: 0 };   // điện thoại lệch phải (chừa nhãn cảnh), cao ≈ 1104 → đáy 1304
const TRANG = [1241, 1754];

/** điện thoại chạy bản quay theo `khoa` (+ phu thêm) */
const dtVideo = (id, dau, khoa, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A(dau) }],
  phu: videoKhai(u(V), { id: `${id}-v`, khoa }) + phu }, u);
const zoom = (id, u, vung, tren, hien, an, khoa, phu = "") => cuaSoVideoKhai(id, u(V), WEB, vung, { trai: 65, tren, rong: 950 }, hien, an, { khoa }, phu);
// Chỗ hình đứng yên dùng ẢNH TĨNH trích đúng giây của web-10.mp4 (bản MP4 đầu dựng với 12 thẻ video thì cả cảnh «AI soạn» ra đen
// lúc PC tải nặng) — web-10-ds.png = 8,0 s · web-10-khung.png = 22,0 s · web-10-quy.png = 80,0 s.
const zoomAnh = (id, u, anh, vung, tren, hien, an, phu = "") => cuaSoKhai(id, u(A(anh)), WEB, vung, { trai: 65, tren, rong: 950 }, hien, an, phu);
const dtAnh = (id, anh, u, phu = "") => dtKhai(id, { ...DT, lop: [{ anh: A(anh) }], phu }, u);

// khóa tua: [mốc trong cảnh, giây trong web-10.mp4] — hai mốc liền cùng giây = đứng hình (dừng trên kết quả)
const K_MAU = [["s", 1.2], ["c0k0w1", 1.9], ["c0k1", 4.6], ["c0k1w4", 7.3], ["c0e", 9.2], ["c1", 9.45], ["c1k0w1", 11.1], ["c1k1", 21.6], ["e", 26.3]];
const K_DIEN = [["s", 26.4], ["c0k0w2", 26.7], ["c0k1", 28.9], ["c0e", 30.3], ["c1k1", 31.8], ["c1k2", 34.8], ["c1k3", 39.3], ["c1e", 44.5], ["e", 45.0]];
const K_AI = [["s", 49.8], ["c0k0w1", 51.3], ["c0k1", 52.3], ["c0e", 66.4], ["c1", 71.0], ["c1k0w3", 71.0], ["c1k1", 80.0], ["e", 80.0]];

/** tờ kế hoạch trống của cảnh móc (vẽ bằng HTML): 4 quý, chưa có việc nào */
const GIAY_TRONG = `<div class="vt-giay k10-giay">
  <div class="k10-dau"><span>ỦY BAN NHÂN DÂN<br>XÃ A</span><span>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</span></div>
  <div class="k10-ten">KẾ HOẠCH</div><div class="k10-trich">Công tác năm 2027</div>
  ${["Quý I", "Quý II", "Quý III", "Quý IV"].map((q) => `<div class="k10-quy"><b>${q}</b><i></i></div><i class="k10-dong"></i>`).join("")}
</div>`;

/** thẻ 4 việc đã gõ vào ô «Nhiệm vụ» (ô một dòng không hiện hết) */
const THE_VIEC = `<div class="k10-viec" style="left:65px;top:940px;width:950px"><p>Ô «Nhiệm vụ» đã gõ</p>
  <div><b>Quý I</b>cải cách hành chính</div><div><b>Quý II</b>chuyển đổi số</div>
  <div><b>Quý III</b>phòng, chống thiên tai</div><div><b>Quý IV</b>tổng kết năm</div></div>`;

export default {
  ten: "10-ke-hoach-cong-tac-2027",
  tieuDe: "Việc thật · 10 · Kế hoạch công tác năm 2027 — AI chia việc từng quý",
  bia: { dong: ["Kế hoạch 2027", "4 quý · ai làm?"], cat: [0.08, 0.55] },
  kichBan: [
    { canh: "moc", cau: [
      { loi: "Cuối năm, lãnh đạo giao soạn kế hoạch công tác năm hai không hai bảy.", chu: "Cuối năm — *soạn kế hoạch công tác 2027*" },
      { loi: "Cả năm, từng quý, việc gì, ai làm, xong khi nào?", chu: "Từng quý — *việc gì · ai làm · xong khi nào?*", nghiSau: 0.6 },
    ]},
    { canh: "mau", cau: [
      { loi: "Vào mẫu văn bản, tìm mẫu kế hoạch công tác.", chu: "Mẫu văn bản → tìm *Kế hoạch công tác*", nghiSau: 0.5 },
      { loi: "Khung mẫu, mỗi việc có thời gian, đơn vị thực hiện, kết quả.", chu: "Mỗi việc: *thời gian · đơn vị thực hiện · kết quả*", nghiSau: 1.5 },
    ]},
    { canh: "dien", cau: [
      { loi: "Soạn theo mẫu, tên xã và người ký, đã điền sẵn.", chu: "Tên xã · người ký — *đã điền sẵn*", nghiSau: 0.8 },
      { loi: "Anh chị chỉ gõ ba ô, kỳ kế hoạch, mục tiêu, việc chính từng quý.", chu: "Gõ 3 ô: *kỳ kế hoạch · mục tiêu · việc từng quý*", nghiSau: 1.3 },
    ]},
    { canh: "ai", cau: [
      { loi: "Chạm Soạn bằng AI, chờ chừng mười lăm giây.", chu: "Chạm *Soạn bằng AI* — chờ ~15 giây", nghiSau: 0.4 },
      { loi: "Mỗi quý thành một mục riêng, có nội dung, thời gian, người chịu trách nhiệm.", chu: "Mỗi quý một mục — *nội dung · thời gian · người chịu trách nhiệm*", nghiSau: 2.0 },
    ]},
    { canh: "soat", cau: [
      { loi: "Ngày hoàn thành, AI để trống, anh chị tự điền.", chu: "Hạn hoàn thành — *AI để trống* · anh chị điền", nghiSau: 1.0 },
      { loi: "Phân công từng công chức là AI đề xuất, soát lại cho đúng đơn vị mình.", chu: "Phân công — *AI đề xuất* · soát lại theo đơn vị", nghiSau: 1.5 },
    ]},
    { canh: "word", cau: [
      { loi: "Xem bố cục trang giấy, rồi tải tệp văn bản về máy.", chu: "Xem bố cục → *Xuất Word*", nghiSau: 1.0 },
    ]},
    { canh: "cam-ve", cau: [
      { loi: "Tệp ba trang, đủ mục đích, việc từng quý, tổ chức thực hiện, kinh phí.", chu: "Tệp Word 3 trang — *đủ 4 phần*", nghiSau: 1.0 },
      { loi: "Bổ sung chỗ để trống, rồi trình ký.", chu: "Bổ sung chỗ trống — *rồi trình ký*", nghiSau: 0.5 },
    ]},
    canhTomTat("Kế hoạch cả năm", [
      ["Mẫu kế hoạch công tác có sẵn", "Mẫu có sẵn"],
      ["Gõ việc chính từng quý", "Gõ việc từng quý"],
      ["AI chia mục rồi tải tệp", "AI chia mục · tải Word"],
    ]),
    canhKet(),
  ],
  css: CSS + `
.k10-giay{position:absolute;inset:0;box-sizing:border-box;padding:34px 40px;font-family:"Times New Roman",serif;color:#111}
.k10-dau{display:flex;justify-content:space-between;font-size:15px;font-weight:700;text-align:center;line-height:1.35}
.k10-ten{text-align:center;font-weight:700;font-size:30px;margin-top:36px}
.k10-trich{text-align:center;font-weight:700;font-size:21px;margin:6px 0 22px}
.k10-quy{display:flex;align-items:center;gap:16px;font-size:25px;margin-top:20px}
.k10-quy b{width:92px}
.k10-quy i{flex:1;height:16px;border-radius:8px;background:#e2e8f0}
.k10-dong{display:block;height:13px;border-radius:7px;background:#eef2f7;margin:12px 0 0 108px;width:60%}
.k10-viec{position:absolute;box-sizing:border-box;background:#fff;border-radius:26px;box-shadow:0 16px 36px rgba(15,23,42,.2);padding:24px 30px;font-size:40px;color:#0f172a;line-height:1.45}
.k10-viec p{margin:0 0 6px;font-size:30px;color:#64748b;font-weight:600}
.k10-viec b{display:inline-block;width:150px;color:var(--mau-chinh)}
`,
  canh: {
    "moc": { khai: true, html: () => `
      ${mocKhai(`${NGU_CANH()}Cuối năm,<br>*kế hoạch công tác 2027*`, { tren: 250, co: 70, gach: "c0k1w4" })}
      ${lopKhai(GIAY_TRONG, "s-2", null, "left:150px;top:560px;width:780px;height:640px")}
      ${goiKhai("Việc gì?", { trai: 60, tren: 1215, hien: "c1k2", tu: "trai" })}
      ${goiKhai("Ai làm?", { trai: 390, tren: 1215, hien: "c1k3", tu: "duoi" })}
      ${goiKhai("Xong khi nào?", { trai: 680, tren: 1215, hien: "c1k4", tu: "phai" })}
      ${hoiKhai(810, 980, "c1k4")}` },

    "mau": { khai: true, html: ({ u }) => `
      ${chipKhai("① Mẫu có sẵn")}
      ${dtVideo("dt-mau", "web-10-dau.png", K_MAU, u)}
      ${goiKhai("🔎 gõ không dấu", { trai: 40, tren: 300, hien: "c0k1", an: "c0e", tu: "trai" })}
      ${zoomAnh("cs-ds", u, "web-10-ds.png", [0.02, 0.33, 0.98, 0.52], 720, "c0k1w4", "c0e+0.2", sangKhai([1, 4, 99, 30], "c0k1w4", "c0e+0.2"))}
      ${zoomAnh("cs-khung", u, "web-10-khung.png", [0.06, 0.25, 0.56, 0.42], 300, "c1k1-0.2", "e",
        sangKhai([2, 51, 99, 67], "c1k1", "c1k2") + sangKhai([2, 67, 99, 83], "c1k2", "c1k3") + sangKhai([2, 83, 99, 99], "c1k3", "e"))}` },

    "dien": { khai: true, html: ({ u }) => `
      ${chipKhai("② Gõ 3 ô")}
      ${dtVideo("dt-dien", "web-10-dau.png", K_DIEN, u,
        sangKhai([7, 29, 93, 35.5], "c0k1", "c0e") + sangKhai([7, 68, 93, 84.5], "c0k1w3", "c0e"))}
      ${goiKhai("✓ điền sẵn", { trai: 40, tren: 330, hien: "c0k2", an: "c0e+0.2", tu: "trai" })}
      ${goiKhai("🏛 UBND xã A", { trai: 40, tren: 530, hien: "c0k1", an: "c0e+0.2", tu: "trai" })}
      ${goiKhai("✍ Nguyễn Văn B<br>· Chủ tịch", { trai: 40, tren: 950, hien: "c0k1w3", an: "c0e+0.2", tu: "trai", rong: 400 })}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 300, hien: "c1k1", an: "c1e", tu: "trai", lop: "vt-tua" })}
      ${zoom("cs-o", u, [0.03, 0.27, 0.97, 0.56], 280, "c1k1", "e", K_DIEN)}
      ${lopKhai(THE_VIEC, "c1k3", "e", "left:0;top:0;width:100%;height:100%")}` },

    "ai": { khai: true, html: ({ u }) => `
      ${chipKhai("③ AI soạn")}
      ${dtVideo("dt-ai", "web-10-dau.png", K_AI, u)}
      ${goiKhai("⏩ tua nhanh", { trai: 40, tren: 300, hien: "c0k1", an: "c0e+0.3", tu: "trai", lop: "vt-tua" })}
      ${goiKhai("Đã trừ 10 credit", { trai: 40, tren: 380, hien: "c1", an: "c1k1", tu: "trai" })}
      ${zoomAnh("cs-quy", u, "web-10-quy.png", [0.03, 0.08, 0.97, 0.44], 250, "c1k1-0.2", "e",
        sangKhai([1, 8, 99, 56], "c1k1", "c1k2") + sangKhai([1, 56, 99, 73], "c1k2", "c1k3") + sangKhai([1, 73, 99, 97], "c1k3", "e"))}
      ${goiKhai("Quý II · III · IV — cùng khuôn", { trai: 60, tren: 1070, hien: "c1k3+0.4", an: "e", tu: "duoi" })}` },

    "soat": { khai: true, html: ({ u }) => `
      ${chipKhai("④ Soát lại")}
      ${dtAnh("dt-soat", "web-10-quy.png", u)}
      ${zoomAnh("cs-han", u, "web-10-quy.png", [0.06, 0.28, 0.93, 0.345], 330, "s", "c1", sangKhai([34, 46, 47, 100], "c0k1", "c1"))}
      ${goiKhai("✍ AI để trống «[...]»", { trai: 60, tren: 530, hien: "c0k1", an: "c1", tu: "trai" })}
      ${zoomAnh("cs-phan-cong", u, "web-10-quy.png", [0.06, 0.34, 0.93, 0.43], 330, "c1", "e", sangKhai([1, 3, 99, 97], "c1k0w4", "e"))}
      ${goiKhai("⚠ AI đề xuất — soát lại", { trai: 60, tren: 590, hien: "c1k0w4", an: "e", tu: "trai" })}` },

    // ảnh tĩnh (bản MP4 thứ hai: thẻ video cảnh này ra đen) — word-b 88,2 s · word-c 92,0 s · word-e 97,0 s của web-10.mp4
    "word": { khai: true, html: ({ u }) => `
      ${chipKhai("⑤ Xuất Word")}
      ${dtKhai("dt-word", { ...DT, lop: [{ anh: A("web-10-word-b.png") }, { anh: A("web-10-word-c.png"), hien: "c0k0e+0.3" }, { anh: A("web-10-word-e.png"), hien: "c0k1-0.1" }],
        phu: sangKhai([3, 5.5, 35, 11.5], "c0k0w1", "c0k0e") + chamKhai(19, 8.3, "c0k0w2") + sangKhai([3, 25, 35, 30.5], "c0k1", "e") + chamKhai(18.5, 27.7, "c0k1w2") }, u)}
      ${zoomAnh("cs-bo-cuc", u, "web-10-word-b.png", [0.03, 0.38, 0.97, 0.80], 300, "c0k0e-0.3", "c0k1")}
      ${goiKhai("✓ Ke-hoach-Cong-tac-nam-2027.docx", { trai: 40, tren: 1180, hien: "c0k1w4", an: "e", tu: "trai", rong: 900 })}` },

    "cam-ve": { khai: true, html: ({ u }) => `
      ${chipKhai("📄 Cầm về: tệp Word 3 trang")}
      ${[3, 2, 1].map((n, i) => lopKhai(`<img class="vt-giay" src="${u(A(`word-10-trang${n}.png`))}" style="left:${450 - i * 130}px;top:${330 - i * 14}px;width:540px;transform:rotate(${5 - i * 4}deg)">`, `s+${i * 0.15}`, null, "left:0;top:0;width:100%;height:100%")).join("")}
      ${cuaSoKhai("cs-trang1", u(A("word-10-trang1.png")), TRANG, [0.06, 0.38, 0.94, 0.76], { trai: 65, tren: 330, rong: 950 }, "c0k1-0.1", "c0k2")}
      ${cuaSoKhai("cs-trang2", u(A("word-10-trang2.png")), TRANG, [0.06, 0.09, 0.94, 0.45], { trai: 65, tren: 330, rong: 950 }, "c0k2", "c0k3")}
      ${cuaSoKhai("cs-trang3", u(A("word-10-trang3.png")), TRANG, [0.06, 0.20, 0.94, 0.76], { trai: 65, tren: 330, rong: 950 }, "c0k3", "c1")}
      ${goiKhai("✓ 3 trang · sửa được ngay", { trai: 560, tren: 1150, hien: "c0k0", an: "c0k1", tu: "phai" })}
      ${goiKhai("✍ Điền hạn, kinh phí «[...]» → trình ký", { trai: 60, tren: 1150, hien: "c1k0", tu: "trai", rong: 900 })}` },
  },
  mocThu: (tatCa) => [
    ["02-ds", lucNode(tatCa, "mau", "c0k1w4+0.3")], ["02-khung", lucNode(tatCa, "mau", "c1k2+0.3")],
    ["03-san", lucNode(tatCa, "dien", "c0k2+0.3")], ["03-viec", lucNode(tatCa, "dien", "c1k3+0.8")],
    ["04-tua", lucNode(tatCa, "ai", "c0k1+0.4")], ["04-quy", lucNode(tatCa, "ai", "c1k2+0.3")],
    ["05-han", lucNode(tatCa, "soat", "c0k1+0.4")], ["05-phan-cong", lucNode(tatCa, "soat", "c1k1")],
    ["06-bo-cuc", lucNode(tatCa, "word", "c0k1")],
    ["07-trang2", lucNode(tatCa, "cam-ve", "c0k2+0.4")], ["07-trang3", lucNode(tatCa, "cam-ve", "c0k4")],
  ],
  anhBia: (tatCa) => lucNode(tatCa, "moc", "c1e-0.3"),
};
