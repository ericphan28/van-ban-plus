// ============================================================================
// THỂ THỨC 48 — «PL.(300)» CUỐI VĂN BẢN LÀ GÌ? KÝ HIỆU NGƯỜI SOẠN THẢO, SỐ LƯỢNG BẢN PHÁT HÀNH; ĐỊA CHỈ CƠ QUAN (NĐ 30/2020)
//
// Khuôn TRANH LUẬN (như clip 46): móc A/B + nhãn bình luận → đáp án + căn cứ → cảnh bản web (BẮT BUỘC) → thẻ kết + mời bình luận.
// Viết đêm 24/11/2026 (máy chủ).
//
// SOÁT với bản gốc van-ban-goc/30.2020.NĐ-CP (đọc 24/11/2026):
//   30_2020_ND_CP.md Điều 8 khoản 3: «Ngoài các thành phần quy định tại khoản 2 Điều này, văn bản có thể bổ sung các thành phần khác
//   … c) Ký hiệu người soạn thảo văn bản và số lượng bản phát hành. d) Địa chỉ cơ quan, tổ chức; thư điện tử; trang thông tin điện tử;
//   số điện thoại; số Fax.»
//   Phuluc1.docx Phần I mục III.3: «Ký hiệu người soạn thảo văn bản và số lượng bản phát hành — Được trình bày tại ô số 12 Mục IV Phần I
//   Phụ lục này, ký hiệu bằng chữ in hoa, số lượng bản bằng chữ số Ả Rập, cỡ chữ 11, kiểu chữ đứng.» Mục V (bảng mẫu chữ) ví dụ «PL.(300)»
//   (cột loại chữ của bảng ghi «In thường» — lệch với III.3; lời và thẻ theo III.3, không nhắc bảng).
//   Phuluc1 mục III.4: «Các thành phần này được trình bày tại ô số 13 … ở trang thứ nhất của văn bản, bằng chữ in thường, cỡ chữ từ 11 đến
//   12, kiểu chữ đứng, dưới một đường kẻ nét liền kéo dài hết chiều ngang của vùng trình bày văn bản.»
//   Phuluc3.docx Mẫu 1.1: dòng «- Lưu: VT, ...7. …8.» (một đoạn) · ghi chú 8: «Ký hiệu người soạn thảo văn bản và số lượng bản phát hành
//   (nếu cần).» → hình minh họa «- Lưu: VT, VP. PL.(300)» đúng dòng mẫu; lời KHÔNG nói vị trí ô 12 (sơ đồ là hình, chưa đối chiếu).
//   ✔ «có thể bổ sung» (Điều 8 khoản 3) + «(nếu cần)» (Mẫu) — không nói «cấm» hay «bắt buộc». «VP», «PL», «300» = ví dụ minh họa.
//   ✔ không trùng clip 09 (Nơi nhận, dòng Lưu), 30 (liệt kê 9 thành phần + 4 nhóm bổ sung, không đi vào cách ghi).
// ============================================================================
import { canhKet, lucNode, chipKhai, mocKhai } from "../kit.mjs";
import { CSS_CC, NGU_CANH, nguonCau, theNguon, the, dau, veCC, theWeb, CAU_WEB, binhLuanCau, theBinhLuan, nhanBinhLuan } from "./loat.mjs";

export default {
  ten: "48-pl-300-nguoi-soan-thao-so-ban",
  tieuDe: "Thể thức 48 · «PL.(300)» cuối văn bản là gì? Ký hiệu người soạn thảo, số lượng bản phát hành theo NĐ 30/2020",
  bia: { dong: ["«PL.(300)» cuối", "văn bản là gì?"], vai: "Nghị định 30 · Phụ lục I" },
  ket: {
    the: [
      "«…ký hiệu bằng *chữ in hoa*, số lượng bản bằng *chữ số Ả Rập*, cỡ chữ *11*, kiểu chữ đứng.»",
      theNguon("Phụ lục I · Phần I · mục III.3"),
      theBinhLuan("Văn bản cơ quan anh chị có ghi dòng này? *Bình luận bên dưới*"),
    ],
  },

  kichBan: [
    { canh: "moc", cau: [
      { loi: "Cuối văn bản có dòng nhỏ, hai chữ in hoa, và một con số trong ngoặc, là gì?", chu: "«PL.(300)» cuối văn bản — *là gì?*" },
      { loi: "Anh chị chọn bên nào, bình luận trước, rồi xem tiếp.", chu: "Chọn *A hay B?* → *bình luận trước* rồi xem tiếp", nghiSau: 0.2 },
    ]},
    { canh: "pl", cau: [
      { loi: "Đó là ký hiệu người soạn thảo văn bản, và số lượng bản phát hành.", chu: "*Ký hiệu người soạn thảo* · *số lượng bản phát hành*" },
      { loi: "Điều tám ghi, văn bản có thể bổ sung thành phần này, mẫu ghi rõ, nếu cần.", chu: "Điều 8: *có thể bổ sung* · Mẫu Phụ lục III: *(nếu cần)*" },
      { loi: "Địa chỉ, điện thoại, thư điện tử, nếu có, đặt ở trang đầu, dưới đường kẻ nét liền.", chu: "Địa chỉ · điện thoại · thư điện tử → *trang đầu* · *dưới đường kẻ nét liền*", nghiSau: 0.3 },
    ]},
    { canh: "app", cau: [CAU_WEB] },
    canhKet([
      { loi: "Ký hiệu bằng chữ in hoa, số lượng bản bằng chữ số Ả Rập, cỡ chữ mười một, kiểu chữ đứng.", chu: "Ký hiệu *in hoa* · số bản *chữ số Ả Rập* · cỡ *11* · *đứng*" },
      nguonCau("Phụ lục một", "Phụ lục I · Phần I · mục III.3"),
      binhLuanCau("Văn bản ở cơ quan anh chị có ghi dòng này không, bình luận cho mọi người cùng biết.", "Cơ quan anh chị có ghi dòng này? *Bình luận bên dưới*"),
    ]),
  ],

  css: CSS_CC + `
.x-ab{position:absolute;left:70px;top:830px;width:940px;display:flex;flex-direction:column;gap:26px}
.x-ab .o{display:flex;align-items:center;gap:26px;background:#fff;border-radius:30px;box-shadow:0 18px 34px rgba(15,23,42,.16);padding:22px 30px}
.x-ab .o b{flex:none;display:inline-flex;align-items:center;justify-content:center;width:92px;height:92px;border-radius:50%;color:#fff;font-size:56px;font-weight:900}
.x-ab .a b{background:#1d4ed8}.x-ab .b b{background:#d97706}
.x-ab .o p{margin:0;font-size:52px;font-weight:800;color:#0f172a}
.x-ab .o p small{font-size:40px;font-weight:700;color:#64748b}
.x-moc{position:absolute;left:70px;top:560px;width:940px;box-sizing:border-box;background:#fff;border-radius:8px;box-shadow:0 18px 34px rgba(15,23,42,.18);padding:22px 40px;font-family:"Times New Roman",serif;font-size:46px;line-height:1.35;color:#0f172a}
.x-moc b{font-style:italic}
.x-moc .pl{font-weight:700;background:#fef3c7;border-radius:6px;padding:0 6px;outline:4px solid #f59e0b}
.x-trang{padding:26px 40px 24px;font-family:"Times New Roman",serif;font-size:42px;line-height:1.4;color:#0f172a}
.x-trang .nn{font-style:italic;font-weight:700}
.x-trang .pl{font-weight:700;background:#fef3c7;border-radius:6px;padding:0 6px}
.x-trang .giai{display:flex;gap:18px;margin-top:16px;font-family:system-ui,sans-serif;font-size:32px;font-weight:800}
.x-trang .giai span{border-radius:12px;padding:6px 16px;background:#dbeafe;color:#1d4ed8}
.x-trang .giai span+span{background:#dcfce7;color:#15803d}
.x-trang small,.x-can small,.x-chan small{display:block;margin-top:12px;font-family:system-ui,sans-serif;font-size:26px;font-weight:800;color:#94a3b8}
.x-can{padding:24px 36px;font-size:40px;font-weight:700;line-height:1.35;color:#0f172a}
.x-can i{font-style:normal;color:#1d4ed8;background:#dbeafe;border-radius:8px;padding:0 8px}
.x-chan{padding:22px 40px 22px;font-family:"Times New Roman",serif;font-size:38px;line-height:1.45;color:#334155}
.x-chan .ke{height:0;border-top:4px solid #0f172a;margin:0 0 14px}
`,

  canh: {
    "moc": {
      khai: true,
      html: () => `
  ${mocKhai(`${NGU_CANH}Dòng nhỏ cuối văn bản —<br>*«PL.(300)» là gì?*`, { tren: 262, co: 72, gach: "c0k1" })}
  <div class="x-moc"><b>Nơi nhận:</b><br>- Như trên;<br>- Lưu: VT, VP. <span class="pl">PL.(300)</span></div>
  <div class="x-ab">
    <div class="o a"><b>A</b><p>Phụ lục <small>·</small> 300 trang</p></div>
    <div class="o b"><b>B</b><p>Người soạn <small>·</small> 300 bản</p></div>
  </div>
  ${nhanBinhLuan("c1k0", 1200)}`,
      ve: veCC,
    },

    "pl": {
      khai: true,
      html: () => `
  ${chipKhai("📜 Phụ lục I · mục III.3 · Điều 8")}
  ${the(`<div class="x-trang"><span class="nn">Nơi nhận:</span><br>- Như trên;<br>- Lưu: VT, VP. <span class="pl">PL.(300)</span>
    <div class="giai" data-k="lop" data-hien="c0k0w4" style="opacity:0"><span>PL = người soạn thảo</span><span>300 = số bản phát hành</span></div>
    <small>ví dụ minh họa · theo dòng «Lưu» của Mẫu 1.1 Phụ lục III</small></div>`, { tren: 320 })}
  ${the(`<div class="x-can">Điều 8 khoản 3: văn bản <i>có thể bổ sung</i><br>Mẫu Phụ lục III: <i>(nếu cần)</i></div>`, { tren: 720, hien: "c1k0" })}
  ${the(`<div class="x-chan"><div class="ke"></div>Số …, đường …, xã A · ĐT: … · E-Mail: …<small>trang thứ nhất · ví dụ minh họa · cỡ chữ 11–12</small></div>`, { tren: 930, hien: "c2k0" })}
  ${dau("B ĐÚNG", "c0e-0.1", { tren: 1150, co: 72, lop: "xanh" })}`,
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
    ["02a-pl", lucNode(tatCa, "pl", "c0e+0.2")],
    ["02b-can", lucNode(tatCa, "pl", "c1e+0.2")],
    ["02c-chan", lucNode(tatCa, "pl", "c2e+0.2")],
  ],

  anhBia: (tatCa) => lucNode(tatCa, "moc", "c0k1"),
};
