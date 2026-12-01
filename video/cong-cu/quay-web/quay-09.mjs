// Quay THẬT bản web VanBanPlus (prod) cho clip viec-that/09 — cuối năm làm báo cáo tổng kết: số liệu rời rạc → mẫu «Báo cáo
// tổng kết» → gõ vài dòng số liệu → AI soạn theo mẫu → Xem bố cục → Word.
//   VBP_TK=3 node video/cong-cu/quay-web/quay-09.mjs thu   → chạy tới nút «Soạn bằng AI» (KHÔNG bấm, không tốn credit),
//                                                           chụp ảnh từng bước vào video/.tam/quay-09/ + in nhãn ô + ước tính credit
//   VBP_TK=3 node video/cong-cu/quay-web/quay-09.mjs 09    → quay thật (AI TRỪ CREDIT THẬT)
// Ra: video/anh/viec-that/web-09.mp4 (30 fps, GOP 15, 1170×2532) + web-09.moc.json + web-09.ket-qua.json + web-09-bao-cao.docx.
// Khuôn chép từ quay-07.mjs (đăng nhập, máy quay, cuộn). Không in mật khẩu / token.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const { chromium } = createRequire("D:/AIVanBanCaNhan/vanbanplus-web/package.json")("playwright");
const WEB = "https://app.vanbanplus.giakiemso.com";
const RA = "D:/AIVanBanCaNhan/video/anh/viec-that";
const THU = "D:/AIVanBanCaNhan/video/.tam/quay-09";
const SO_TK = process.env.VBP_TK && process.env.VBP_TK !== "1" ? `-${process.env.VBP_TK}` : "";
const TEP_TK = `C:/Users/PC/.gikidi/vanbanplus-demo-web-clip${SO_TK}.txt`;
const W = 390, H = 844;
const che = process.argv[2];
const MAU = "Báo cáo tổng kết";   // mẫu có sẵn (CreateBaoCaoTongKetTemplate, nhóm Hành chính), loại BaoCao
// Số liệu HƯ CẤU của UBND xã A / tỉnh B — ghi chép rời rạc, gõ như cán bộ ghi nhanh. Nhãn ô: nhan-truong.ts (bỏ emoji).
const O = [
  [/Kỳ báo cáo/, "Năm 2026", 70],
  [/Kết quả đạt được/, "Thu ngân sách đạt 108% dự toán; giải quyết 1.245 hồ sơ thủ tục hành chính, 97% đúng hạn; làm mới 3,2 km đường giao thông nông thôn; 93% người dân tham gia bảo hiểm y tế", 28],
  [/Tồn tại, hạn chế/, "Còn 38 hồ sơ trễ hạn; chuyển đổi số chưa đều giữa các thôn", 32],
  [/Phương hướng tiếp theo/, "Năm 2027: 100% hồ sơ đúng hạn; làm thêm 2 km đường; mở rộng thanh toán không dùng tiền mặt", 30],
];
// Tên cơ quan «UBND xã A», Người ký «Nguyễn Văn B», Chức danh «Chủ tịch» tự điền từ Cài đặt › Cơ quan (thu 01/12/2026) → không gõ.
const HO_SO = "D:/AIVanBanCaNhan/video/.tam/quay-09-ho-so";
mkdirSync(RA, { recursive: true }); mkdirSync(THU, { recursive: true });
const cho = (ms) => new Promise((r) => setTimeout(r, ms));

function taiKhoan() {
  const t = readFileSync(TEP_TK, "utf8");
  const g = (k) => (t.match(new RegExp(`^${k}=\\s*(.*)$`, "m")) || [])[1]?.trim();
  return { email: g("email"), matKhau: g("matkhau") };
}

async function moTrang() {
  const ctx = await chromium.launchPersistentContext(HO_SO, { channel: "msedge", viewport: { width: W, height: H }, deviceScaleFactor: 3,
    isMobile: true, hasTouch: true, colorScheme: "light", locale: "vi-VN", timezoneId: "Asia/Ho_Chi_Minh", acceptDownloads: true });
  const p = ctx.pages()[0] ?? await ctx.newPage();
  p.setDefaultTimeout(30_000);
  return { tr: ctx, ctx, p };
}

async function dangNhap(p) {
  const { email, matKhau } = taiKhoan();
  await p.goto(`${WEB}/dang-nhap`, { waitUntil: "networkidle" }); await cho(1500);
  if (!new URL(p.url()).pathname.startsWith("/dang-nhap")) return;   // hồ sơ còn phiên
  await p.getByLabel("Email").first().fill(email);
  await p.getByLabel("Mật khẩu", { exact: true }).fill(matKhau);
  await p.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await p.waitForURL((u) => !u.pathname.startsWith("/dang-nhap"), { timeout: 30_000 });
  await cho(2000);
}

/** Máy quay giả (chế độ thu): chỉ ghi mốc + chụp ảnh ở các mốc. */
function mayChup(p) {
  const goc = Date.now() / 1000;
  let i = 0;
  const ghi = async (nhan) => { console.log(`⏱ ${(Date.now() / 1000 - goc).toFixed(2)} ${nhan}`); await p.screenshot({ path: `${THU}/${String(i++).padStart(2, "0")}-${nhan}.png` }); };
  return {
    moc: (nhan) => ghi(nhan),
    async cham(loc, nhan, { bam = true } = {}) { await loc.scrollIntoViewIfNeeded(); await cho(350); await ghi(nhan); if (bam) await loc.tap(); },
    async dung() { await ghi("het"); },
  };
}

/** Máy quay: CDP screencast → khung JPEG có mốc giờ; dung() ghép thành MP4 30 fps đều khung (chép từ quay-07.mjs). */
async function mayQuay(ctx, p, ten) {
  const thu = `${RA}/.khung-${ten}`;
  rmSync(thu, { recursive: true, force: true }); mkdirSync(thu, { recursive: true });
  const cdp = await ctx.newCDPSession(p);
  const khung = [];
  cdp.on("Page.screencastFrame", async (f) => {
    const tep = `${thu}/${String(khung.length).padStart(5, "0")}.jpg`;
    writeFileSync(tep, Buffer.from(f.data, "base64"));
    khung.push({ tep, ts: f.metadata.timestamp });
    try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch { /* đã dừng */ }
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W * 3, maxHeight: H * 3, everyNthFrame: 1 });
  const goc = Date.now() / 1000;
  const moc = [];
  const ghi = (nhan, them = {}) => { const s = +(Date.now() / 1000 - goc).toFixed(2); moc.push({ nhan, s, ...them }); console.log(`⏱ ${s.toFixed(2)} ${nhan}`); };
  return {
    moc: ghi,
    async cham(loc, nhan, { bam = true } = {}) {
      await loc.scrollIntoViewIfNeeded(); await cho(350);
      const b = await loc.boundingBox();
      const hop = b ? [b.x / W, b.y / H, (b.x + b.width) / W, (b.y + b.height) / H].map((v) => +(v * 100).toFixed(1)) : null;
      ghi(nhan, { hop });
      if (bam) await loc.tap();
    },
    async dung() {
      await cho(600);
      ghi("het");
      await cdp.send("Page.stopScreencast");
      await cho(300);
      const dong = [];
      for (let i = 0; i < khung.length; i++) {
        const sau = khung[i + 1]?.ts ?? khung[i].ts + 0.5;
        const tu = i === 0 ? goc : khung[i].ts;
        dong.push(`file '${khung[i].tep}'`, `duration ${Math.max(0.001, sau - tu).toFixed(4)}`);
      }
      dong.push(`file '${khung.at(-1).tep}'`);
      writeFileSync(`${thu}/ds.txt`, dong.join("\n"));
      const mp4 = `${RA}/web-${ten}.mp4`;
      const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", `${thu}/ds.txt`,
        "-vf", `fps=30,scale=${W * 3}:${H * 3}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "17", "-preset", "medium",
        "-g", "15", "-keyint_min", "15", "-sc_threshold", "0", "-movflags", "+faststart", mp4], { stdio: "inherit" });
      if (r.status !== 0) throw new Error("ffmpeg ghép hỏng");
      writeFileSync(`${RA}/web-${ten}.moc.json`, JSON.stringify({ _ghi_chu: "s = giây trong MP4; hop = [x0,y0,x1,y1] % khung 390×844", moc }, null, 1));
      rmSync(thu, { recursive: true, force: true });
      console.log(`✓ ${mp4} (${khung.length} khung)`);
    },
  };
}

/** cuộn mượt cả trang (khung cuộn của os-kit hoặc cửa sổ) tới phần tử, đặt phần tử cách đỉnh `tren` px (chép từ quay.mjs) */
async function cuonToi(p, loc, tren = 90, ms = 900) {
  await loc.evaluate(async (el, [tren, ms]) => {
    const cuon = (() => { for (let e = el.parentElement; e; e = e.parentElement) { const s = getComputedStyle(e).overflowY; if ((s === "auto" || s === "scroll") && e.scrollHeight > e.clientHeight) return e; } return document.scrollingElement; })();
    const tu = cuon.scrollTop, den = tu + el.getBoundingClientRect().top - tren - (cuon === document.scrollingElement ? 0 : cuon.getBoundingClientRect().top);
    const t0 = performance.now();
    await new Promise((xong) => { const b = (t) => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; cuon.scrollTop = tu + (den - tu) * e; k < 1 ? requestAnimationFrame(b) : xong(); }; requestAnimationFrame(b); });
  }, [tren, ms]);
  await cho(250);
}

/** kieu: "thu" (chụp ảnh, không quay, không bấm AI) · "09" (quay trọn, AI thật) */
async function q09(kieu) {
  const thu = kieu !== "09";
  const { tr, ctx, p } = await moTrang();
  const ketQua = {};
  try {
    await dangNhap(p);
    await p.goto(`${WEB}/mau`, { waitUntil: "networkidle" }); await cho(1500);
    const tong = p.locator(".mau__tong");
    for (let i = 0; i < 40 && !/\d+ mẫu/.test(await tong.innerText().catch(() => "")); i++) await cho(250);
    const tongDau = await tong.innerText();
    const mq = kieu === "thu" ? mayChup(p) : await mayQuay(ctx, p, kieu);
    await cho(1500); await mq.moc("mau");
    // ① tìm mẫu, gõ không dấu — chờ danh sách lọc xong thật
    const tim = p.getByRole("searchbox", { name: "Tìm mẫu" });
    await mq.cham(tim, "cham-tim");
    await tim.pressSequentially("tong ket", { delay: 120 });
    for (let i = 0; i < 60 && (await tong.innerText()) === tongDau; i++) await cho(250);
    ketQua.tong = `${tongDau} → ${await tong.innerText()}`;
    // «tong ket» ra 3 mẫu; mẫu đầu «Báo cáo tổng kết năm 2025» (khung năm 2025, Nơi nhận còn «UBND huyện/quận») → KHÔNG dùng.
    const muc = p.getByRole("link", { name: new RegExp(`^${MAU}(?! năm)`) }).first();
    await muc.waitFor({ timeout: 15_000 }); await cho(1800);
    ketQua.dsMau = (await p.getByRole("list", { name: "Mẫu" }).innerText()).split("\n").filter(Boolean).slice(0, 24);
    await mq.moc("ds-tong-ket"); await cho(1200);
    await mq.cham(muc, "cham-mau");
    const nutSoan = p.getByRole("link", { name: "Soạn bằng AI theo mẫu" });
    await nutSoan.waitFor({ timeout: 15_000 }); await cho(800);
    await mq.moc("chi-tiet"); await cho(2000);
    // lướt xem ô cần điền + khung mẫu
    const khung = p.getByRole("heading", { name: "Nội dung mẫu" });
    await cuonToi(p, p.getByRole("heading", { name: "Thông tin cần điền khi soạn" }), 80, 900); await mq.moc("o-can-dien"); await cho(2000);
    await cuonToi(p, khung, 70, 1100); await mq.moc("khung-mau"); await cho(1800);
    for (let i = 0; i < 3; i++) { await p.mouse.wheel(0, 260); await cho(800); }
    await mq.moc("khung-luot"); await cho(1200);
    await cuonToi(p, nutSoan, 200, 900); await cho(500);
    // ② soạn theo mẫu
    await mq.cham(nutSoan, "cham-soan-theo-mau");
    await p.getByText(`Soạn theo mẫu: ${MAU}`).waitFor({ timeout: 20_000 }); await cho(2500);
    ketQua.nhanO = await p.locator("form label, main label").evaluateAll((ds) => ds.map((l) => l.innerText.trim()).filter(Boolean));
    if (thu) { console.log(`ℹ nhãn ô: ${ketQua.nhanO.join(" | ")}`); await p.screenshot({ path: `${THU}/form.png`, fullPage: true }); }
    await p.getByLabel(O[0][0]).first().waitFor(); await cho(1500);
    ketQua.oSan = {};
    for (const nhan of ketQua.nhanO) {
      const v = await p.getByLabel(nhan, { exact: true }).first().inputValue().catch(() => null);
      if (v) ketQua.oSan[nhan] = v;
    }
    await mq.moc("form-mau"); await cho(1500);
    for (const [nhan, chu, tre] of O) {
      const o = p.getByLabel(nhan).first();
      await mq.cham(o, `go-${String(nhan).replace(/[^\p{L}\d]+/gu, "-")}`);
      if (await o.inputValue()) await o.fill("");   // bản nháp cũ còn lưu → xoá trước khi gõ
      await o.pressSequentially(chu, { delay: tre }); await cho(500);
    }
    const nut = p.getByRole("button", { name: /^Soạn bằng AI · \d+–\d+ credit$/ });
    await nut.waitFor({ timeout: 60_000 }); await cho(2500);   // ước tính gọi trễ sau lần gõ cuối
    ketQua.nut = await nut.innerText();
    ketQua.nutKhoa = await nut.isDisabled();
    if (!thu && ketQua.nutKhoa) throw new Error(`Nút AI bị khóa (${ketQua.nut}) — số dư không đủ, dừng trước khi bấm`);
    await cuonToi(p, nut, 420); await cho(900);
    if (thu) {
      await mq.moc("nut-ai"); await cho(1500);
      console.log(`ℹ ${ketQua.nut} · ${ketQua.tong}\nℹ nhãn ô: ${ketQua.nhanO.join(" | ")}\nℹ ô điền sẵn: ${JSON.stringify(ketQua.oSan)}`);
      writeFileSync(`${THU}/ket-qua-${kieu}.json`, JSON.stringify(ketQua, null, 1));
      return;
    }
    // ③ AI soạn (trừ credit thật)
    await mq.cham(nut, "cham-soan-ai");
    await p.getByText("AI đang xử lý").waitFor({ timeout: 15_000 }); mq.moc("ai-dang-xu-ly");
    const kq = p.getByLabel("Văn bản soạn");
    await kq.waitFor({ timeout: 330_000 }); mq.moc("ai-xong");
    await cho(800);
    ketQua.ketLuan = await p.locator(".ket-luan-ai").first().innerText().catch(() => "");
    await cuonToi(p, p.locator(".ket-luan-ai").first(), 80, 700); mq.moc("ket-qua-dau"); await cho(2800);
    ketQua.banNhap = await kq.inputValue().catch(async () => kq.innerText());
    writeFileSync(`${RA}/web-09.ket-qua.json`, JSON.stringify(ketQua, null, 1));   // giữ bản nháp ngay, phòng bước sau hỏng
    try {
      for (let i = 0; i < 9; i++) { await p.mouse.wheel(0, 300); await cho(1100); }
      mq.moc("luot-xong"); await cho(1000);
      // ④ Xem bố cục → Xuất Word
      await mq.cham(p.getByRole("button", { name: "Xem bố cục" }), "cham-bo-cuc");
      const boCuc = p.getByRole("article", { name: "Xem bố cục trang giấy" });
      await boCuc.waitFor({ timeout: 15_000 }); await cho(600);
      await cuonToi(p, boCuc, 70, 900); mq.moc("bo-cuc"); await cho(3000);
      for (let i = 0; i < 3; i++) { await p.mouse.wheel(0, 300); await cho(1000); }
      const word = p.getByRole("button", { name: "Xuất Word" });
      await cuonToi(p, word, 380, 800); await cho(600);
      const [tai] = await Promise.all([p.waitForEvent("download", { timeout: 60_000 }), mq.cham(word, "cham-xuat-word")]);
      await tai.saveAs(`${RA}/web-09-bao-cao.docx`);
      ketQua.tepWord = tai.suggestedFilename();
      mq.moc("da-tai-word"); await cho(2500);
    } catch (e) { console.error(`⚠ sau AI hỏng: ${e.message} — vẫn ghép phần đã quay`); }
    await mq.dung();
    writeFileSync(`${RA}/web-09.ket-qua.json`, JSON.stringify(ketQua, null, 1));
    console.log(`ℹ ${ketQua.nut} · ${ketQua.ketLuan} · Word: ${ketQua.tepWord}`);
  } finally { await tr.close(); }
}

if (["thu", "09"].includes(che)) await q09(che);
else { console.log("Dùng: quay-09.mjs thu | 09"); process.exit(1); }
console.log("✓ xong");
process.exit(0);
