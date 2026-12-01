// ============================================================================
// THỂ THỨC 47 — SAU DẤU HAI CHẤM VIẾT HOA HAY VIẾT THƯỜNG? VIẾT HOA VÌ PHÉP ĐẶT CÂU THEO NĐ 30/2020 (Phụ lục II mục I)
//
// Khuôn TRANH LUẬN (như clip 35, 46): móc A/B + nhãn bình luận → quy định + chính Nghị định viết hai kiểu → cảnh bản web
// (BẮT BUỘC) → thẻ kết + mời bình luận. Viết đêm 24/11/2026 (máy chủ).
//
// SOÁT với bản gốc van-ban-goc/30.2020.NĐ-CP/Phuluc2.docx (đọc XML, 24/11/2026):
//   Mục I «VIẾT HOA VÌ PHÉP ĐẶT CÂU»: «Viết hoa chữ cái đầu âm tiết thứ nhất của một câu hoàn chỉnh: Sau dấu chấm câu (.); sau dấu
//   chấm hỏi (?); sau dấu chấm than (!) và khi xuống dòng.»  → chính câu này: sau dấu hai chấm viết HOA «Sau».
//   Mục V.5: «… Ví dụ: ngày Quốc khánh 2-9, ngày Tổng tuyển cử đầu tiên, …»  → sau dấu hai chấm viết THƯỜNG «ngày».
//   ✔ «chỉ bắt viết hoa» bốn chỗ = đúng danh sách mục I; dấu hai chấm không có trong danh sách (đọc nguyên văn).
//   ✔ không nói kiểu nào sai; «chọn một kiểu, thống nhất» là lời khuyên (cùng câu clip 35). Không đụng tên riêng sau dấu hai chấm.
//   ✔ «Thời gian: Từ / từ 8 giờ» = ví dụ minh họa trên hình. Không trùng clip 13, 22, 35, 36, 41–45 (các trường hợp viết hoa khác).
// ============================================================================
import { canhKet, lucNode, chipKhai, mocKhai } from "../kit.mjs";
import { CSS_CC, NGU_CANH, nguonCau, theNguon, the, dau, veCC, theWeb, CAU_WEB, binhLuanCau, theBinhLuan, nhanBinhLuan } from "./loat.mjs";

export default {
  ten: "47-sau-dau-hai-cham-viet-hoa",
  tieuDe: "Thể thức 47 · Sau dấu hai chấm viết hoa hay viết thường? Viết hoa vì phép đặt câu theo NĐ 30/2020",
  bia: { dong: ["Sau dấu hai chấm:", "Hoa hay thường?"], vai: "Nghị định 30 · Phụ lục II" },
  ket: {
    the: [
      "«Viết hoa chữ cái đầu âm tiết thứ nhất của *một câu hoàn chỉnh*: Sau dấu chấm câu (.); sau dấu chấm hỏi (?); sau dấu chấm than (!) và *khi xuống dòng*.»",
      theNguon("Phụ lục II · mục I"),
      theBinhLuan("Sau dấu hai chấm, anh chị viết hoa hay thường? *Bình luận bên dưới*"),
    ],
  },

  kichBan: [
    { canh: "moc", cau: [
      { loi: "Sau dấu hai chấm, chữ tiếp theo viết hoa, hay viết thường?", chu: "Sau dấu hai chấm — *viết hoa hay viết thường?*" },
      { loi: "Anh chị chọn bên nào, bình luận trước, rồi xem tiếp.", chu: "Chọn *A hay B?* → *bình luận trước* rồi xem tiếp", nghiSau: 0.2 },
    ]},
    { canh: "dc", cau: [
      { loi: "Phụ lục hai, chỉ bắt viết hoa sau dấu chấm, dấu chấm hỏi, dấu chấm than, và khi xuống dòng.", chu: "Phụ lục II: viết hoa sau *dấu chấm · chấm hỏi · chấm than* · *khi xuống dòng*" },
      { loi: "Không có dấu hai chấm.", chu: "*Không có* dấu hai chấm" },
      { loi: "Ngay câu quy định đó, chữ sau dấu hai chấm lại viết hoa.", chu: "Ngay câu quy định: «…hoàn chỉnh: *Sau*…» — *viết hoa*" },
      { loi: "Còn phần ví dụ, ngày Quốc khánh, sau dấu hai chấm viết thường.", chu: "Còn «Ví dụ: *ngày* Quốc khánh 2-9» — *viết thường*" },
      { loi: "Lời khuyên, chọn một kiểu, và dùng thống nhất trong cả văn bản.", chu: "Lời khuyên: *chọn một kiểu* · *thống nhất* cả văn bản", nghiSau: 0.3 },
    ]},
    { canh: "app", cau: [CAU_WEB] },
    canhKet([
      { loi: "Viết hoa chữ cái đầu, âm tiết thứ nhất, của một câu hoàn chỉnh.", chu: "Viết hoa chữ đầu *một câu hoàn chỉnh*" },
      nguonCau("Phụ lục hai", "Phụ lục II · mục I"),
      binhLuanCau("Anh chị quen viết kiểu nào, bình luận cho mọi người cùng biết.", "Anh chị quen viết kiểu nào? *Bình luận bên dưới*"),
    ]),
  ],

  css: CSS_CC + `
.x-ab{position:absolute;left:70px;top:640px;width:940px;display:flex;flex-direction:column;gap:26px}
.x-ab .o{display:flex;align-items:center;gap:26px;background:#fff;border-radius:30px;box-shadow:0 18px 34px rgba(15,23,42,.16);padding:26px 30px}
.x-ab .o b{flex:none;display:inline-flex;align-items:center;justify-content:center;width:92px;height:92px;border-radius:50%;color:#fff;font-size:56px;font-weight:900}
.x-ab .a b{background:#1d4ed8}.x-ab .b b{background:#d97706}
.x-ab .o p{margin:0;font-family:"Times New Roman",serif;font-size:62px;color:#0f172a}
.x-ab .o p i{font-style:normal;font-weight:700;background:#fef3c7;border-radius:8px;padding:0 6px}
.x-dau{display:flex;gap:18px;justify-content:center;align-items:center;padding:30px 24px 26px;flex-wrap:wrap}
.x-dau span{font-size:44px;font-weight:800;color:#15803d;background:#dcfce7;border-radius:14px;padding:8px 22px}
.x-dau span b{font-family:"Times New Roman",serif;font-size:60px;line-height:1}
.x-dau .khong{color:#b91c1c;background:#fee2e2}
.x-dau .khong b{text-decoration:line-through;text-decoration-thickness:5px}
.x-trich{padding:24px 34px 26px;font-family:"Times New Roman",serif;font-size:46px;line-height:1.4;color:#0f172a}
.x-trich small{display:block;font-family:system-ui,sans-serif;font-size:28px;font-weight:800;color:#64748b;margin-bottom:6px}
.x-trich i{font-style:normal;font-weight:700;color:#1d4ed8;background:#fef3c7;border-radius:6px;padding:0 2px}
.x-trich em{float:right;font-family:system-ui,sans-serif;font-style:normal;font-size:30px;font-weight:900;color:#fff;border-radius:12px;padding:4px 14px;margin-top:4px}
.x-trich em.hoa{background:#1d4ed8}.x-trich em.thuong{background:#d97706}
`,

  canh: {
    "moc": {
      khai: true,
      html: () => `
  ${mocKhai(`${NGU_CANH}Sau dấu hai chấm —<br>*viết hoa hay thường?*`, { tren: 262, co: 72, gach: "c0k1" })}
  <div class="x-ab">
    <div class="o a"><b>A</b><p>Thời gian: <i>T</i>ừ 8 giờ 00</p></div>
    <div class="o b"><b>B</b><p>Thời gian: <i>t</i>ừ 8 giờ 00</p></div>
  </div>
  ${nhanBinhLuan("c1k0", 1060)}`,
      ve: veCC,
    },

    "dc": {
      khai: true,
      html: () => `
  ${chipKhai("📜 Phụ lục II · mục I · viết hoa vì đặt câu")}
  ${the(`<div class="x-dau"><span><b>.</b> chấm</span><span><b>?</b> chấm hỏi</span><span><b>!</b> chấm than</span><span>↵ xuống dòng</span></div>
    <div class="x-dau" style="padding-top:0;opacity:0" data-k="lop" data-hien="c1k0"><span class="khong"><b>:</b> hai chấm — không có</span></div>`, { tren: 320, hien: "c0k1" })}
  ${the(`<div class="x-trich"><small>Phụ lục II · mục I — câu quy định</small>«…một câu hoàn chỉnh: <i>S</i>au dấu chấm câu…» <em class="hoa">HOA</em></div>`, { tren: 690, hien: "c2k0" })}
  ${the(`<div class="x-trich"><small>Phụ lục II · mục V.5 — phần ví dụ</small>«Ví dụ: <i>n</i>gày Quốc khánh 2-9…» <em class="thuong">thường</em></div>`, { tren: 930, hien: "c3k0" })}
  ${dau("CHỌN MỘT KIỂU", "c4k1", { tren: 1160, co: 70, lop: "xanh" })}`,
    },

    "app": {
      khai: true,
      html: () => `
  ${chipKhai("🤖 Phần mềm soạn văn bản")}
  ${theWeb("c0k0")}`,
    },
  },

  mocThu: (tatCa) => [
    ["01a-0.4s", 0.4],
    ["01b-bl", lucNode(tatCa, "moc", "c1k1")],
    ["02a-dau", lucNode(tatCa, "dc", "c1e+0.2")],
    ["02b-hai", lucNode(tatCa, "dc", "c3e+0.2")],
    ["02c-ket", lucNode(tatCa, "dc", "c4e+0.2")],
  ],

  anhBia: (tatCa) => lucNode(tatCa, "moc", "c0k1"),
};
