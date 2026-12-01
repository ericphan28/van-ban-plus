// Quay THẬT bản web VanBanPlus (prod) cho loạt viec-that — khung điện thoại 390×844 ×3, ghi bằng CDP screencast (JPEG 92).
//   node video/cong-cu/quay-web/quay.mjs xem   → số dư credit tài khoản demo
//   node video/cong-cu/quay-web/quay.mjs 01    → soạn công văn trả lời bằng AI → Xem bố cục → Xuất Word
//   node video/cong-cu/quay-web/quay.mjs 02    → chụp văn bản giấy 2 trang → AI đọc → lưu văn bản đến → AI tóm tắt → ghi vào trường Tóm tắt
// Ra: video/anh/viec-that/web-NN.mp4 (30 fps, GOP 15, 1170×2532) + web-NN.moc.json (giây + hộp chạm % khung) + tệp kết quả.
// AI chạy thật, trừ credit thật của tài khoản demo-web-clip (gói Miễn phí). Không in mật khẩu / token.
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const { chromium } = createRequire("D:/AIVanBanCaNhan/vanbanplus-web/package.json")("playwright");
const WEB = "https://app.vanbanplus.giakiemso.com";
const RA = "D:/AIVanBanCaNhan/video/anh/viec-that";
// Tài khoản demo: mặc định demo-web-clip; VBP_TK=N (N ≥ 2) → demo-web-clip-N (2: 22/11/2026, 3–4: 01/12/2026 khi các tài khoản
// trước còn ít credit tháng). Tài khoản mới: `VBP_TK=N node video/cong-cu/quay-web/quay.mjs dang-ky`.
const SO_TK = process.env.VBP_TK && process.env.VBP_TK !== "1" ? `-${process.env.VBP_TK}` : "";
const TEP_TK = `C:/Users/PC/.gikidi/vanbanplus-demo-web-clip${SO_TK}.txt`;
const W = 390, H = 844;
const che = process.argv[2];
mkdirSync(RA, { recursive: true });
const cho = (ms) => new Promise((r) => setTimeout(r, ms));

function taiKhoan() {
  const t = readFileSync(TEP_TK, "utf8");
  const g = (k) => (t.match(new RegExp(`^${k}=\\s*(.*)$`, "m")) || [])[1]?.trim();
  return { email: g("email"), matKhau: g("matkhau") };
}

async function moTrang() {
  const tr = await chromium.launch({ channel: "msedge" });
  const ctx = await tr.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    colorScheme: "light", locale: "vi-VN", timezoneId: "Asia/Ho_Chi_Minh", acceptDownloads: true });
  const p = await ctx.newPage();
  p.setDefaultTimeout(30_000);
  return { tr, ctx, p };
}

async function dangNhap(p) {
  const { email, matKhau } = taiKhoan();
  await p.goto(`${WEB}/dang-nhap`, { waitUntil: "networkidle" });
  await p.getByLabel("Email").first().fill(email);
  await p.getByLabel("Mật khẩu", { exact: true }).fill(matKhau);
  await p.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await p.waitForURL((u) => !u.pathname.startsWith("/dang-nhap"), { timeout: 30_000 });
  await cho(2000);
}

/** Máy quay: CDP screencast → khung JPEG có mốc giờ; dung() ghép thành MP4 30 fps đều khung. */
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
    /** chạm vào phần tử: cuộn tới, ghi hộp (% khung) rồi bấm */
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
      // ghép theo mốc giờ thật của từng khung, khung đầu tính là giây 0 của máy quay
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

/** cuộn mượt cả trang (khung cuộn của os-kit hoặc cửa sổ) tới phần tử, đặt phần tử cách đỉnh `tren` px */
async function cuonToi(p, loc, tren = 90, ms = 900) {
  await loc.evaluate(async (el, [tren, ms]) => {
    const cuon = (() => { for (let e = el.parentElement; e; e = e.parentElement) { const s = getComputedStyle(e).overflowY; if ((s === "auto" || s === "scroll") && e.scrollHeight > e.clientHeight) return e; } return document.scrollingElement; })();
    const tu = cuon.scrollTop, den = tu + el.getBoundingClientRect().top - tren - (cuon === document.scrollingElement ? 0 : cuon.getBoundingClientRect().top);
    const t0 = performance.now();
    await new Promise((xong) => { const b = (t) => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; cuon.scrollTop = tu + (den - tu) * e; k < 1 ? requestAnimationFrame(b) : xong(); }; requestAnimationFrame(b); });
  }, [tren, ms]);
  await cho(250);
}

async function xem() {
  const { tr, p } = await moTrang();
  try {
    await dangNhap(p);
    await p.goto(`${WEB}/tai-khoan`, { waitUntil: "networkidle" }); await cho(1500);
    const chu = await p.locator("body").innerText();
    console.log(chu.split("\n").filter((d) => /credit|Gói|gói|Miễn phí/.test(d)).slice(0, 12).join("\n"));
  } finally { await tr.close(); }
}

// ---------------------------------------------------------------- CLIP 01 ----
async function q01() {
  const { tr, ctx, p } = await moTrang();
  const ketQua = {};
  try {
    await dangNhap(p);
    await p.goto(`${WEB}/soan-thao`, { waitUntil: "networkidle" }); await cho(1200);
    const mq = await mayQuay(ctx, p, "01");
    await cho(1500); mq.moc("soan-thao");
    await mq.cham(p.getByRole("button", { name: "Công văn", exact: true }), "cham-cong-van");
    const oCq = p.getByLabel("Cơ quan ban hành");
    await oCq.waitFor();
    for (let i = 0; i < 40 && !(await oCq.inputValue()); i++) await cho(250);
    await cho(800); mq.moc("form");
    const go = async (nhan, chu, moc, tre = 55) => { const o = p.getByLabel(nhan).first(); await mq.cham(o, moc); await o.pressSequentially(chu, { delay: tre }); await cho(400); };
    await go("Kính gửi (nơi nhận chính)", "Sở Nông nghiệp và Môi trường tỉnh B", "go-kinh-gui");
    await go("Trích yếu (V/v)", "Báo cáo kết quả thu gom, xử lý chất thải rắn sinh hoạt năm 2026", "go-trich-yeu", 35);
    const nd = p.getByLabel("Nội dung chính").first();
    await mq.cham(nd, "go-noi-dung");
    await nd.pressSequentially("Rác phát sinh 6,5 tấn/ngày, thu gom 6 tấn (92%); 2.140/2.320 hộ được thu gom. ", { delay: 22 });
    await nd.pressSequentially("3 điểm tập kết, 2 xe ép rác; HTX Dịch vụ môi trường xã A thu gom, vận chuyển. ", { delay: 22 });
    await nd.pressSequentially("Khó khăn: 180 hộ ở ấp 4, ấp 5 xa tuyến thu gom. Kiến nghị: hỗ trợ thêm 1 xe thu gom loại nhỏ.", { delay: 22 });
    await cho(400);
    await go("Trả lời công văn số (nếu là công văn phúc đáp)", "845/SNNMT-MT ngày 23/11/2026", "go-tra-loi", 45);
    const nut = p.getByRole("button", { name: /^Soạn bằng AI · \d+–\d+ credit$/ });
    await nut.waitFor({ timeout: 60_000 });
    ketQua.nut = await nut.innerText();
    await cuonToi(p, nut, 420); await cho(600);
    await mq.cham(nut, "cham-soan-ai");
    await p.getByText("AI đang xử lý").waitFor({ timeout: 15_000 }); mq.moc("ai-dang-xu-ly");
    const kq = p.getByLabel("Văn bản soạn");
    await kq.waitFor({ timeout: 330_000 }); mq.moc("ai-xong");
    await cho(800);
    ketQua.ketLuan = await p.locator(".ket-luan-ai").first().innerText().catch(() => "");
    await cuonToi(p, p.locator(".ket-luan-ai").first(), 80, 700); mq.moc("ket-qua-dau"); await cho(2200);
    // lướt chậm bản nháp
    ketQua.banNhap = await kq.inputValue().catch(async () => kq.innerText());
    for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 260); await cho(900); }
    mq.moc("luot-xong"); await cho(800);
    await mq.cham(p.getByRole("button", { name: "Xem bố cục" }), "cham-bo-cuc");
    const boCuc = p.getByRole("article", { name: "Xem bố cục trang giấy" });
    await boCuc.waitFor({ timeout: 15_000 }); await cho(600);
    await cuonToi(p, boCuc, 70, 900); mq.moc("bo-cuc"); await cho(2500);
    for (let i = 0; i < 3; i++) { await p.mouse.wheel(0, 300); await cho(900); }
    const word = p.getByRole("button", { name: "Xuất Word" });
    await cuonToi(p, word, 380, 800);
    const [tai] = await Promise.all([p.waitForEvent("download", { timeout: 60_000 }), mq.cham(word, "cham-xuat-word")]);
    await tai.saveAs(`${RA}/web-01-cong-van.docx`);
    ketQua.tepWord = tai.suggestedFilename();
    mq.moc("da-tai-word"); await cho(2000);
    await mq.dung();
    writeFileSync(`${RA}/web-01.ket-qua.json`, JSON.stringify(ketQua, null, 1));
    console.log(`ℹ ${ketQua.nut} · ${ketQua.ketLuan} · Word: ${ketQua.tepWord}`);
  } finally { await tr.close(); }
}

// ---------------------------------------------------------------- CLIP 02 ----
async function q02() {
  const { tr, ctx, p } = await moTrang();
  const ketQua = {};
  try {
    await dangNhap(p);
    await p.goto(`${WEB}/quet`, { waitUntil: "networkidle" }); await cho(1200);
    const mq = await mayQuay(ctx, p, "02");
    await cho(1500); mq.moc("quet");
    const [chon] = await Promise.all([p.waitForEvent("filechooser"), mq.cham(p.getByRole("button", { name: "Chụp ảnh" }), "cham-chup-anh")]);
    await chon.setFiles([`${RA}/giay-02-trang1-chup.jpg`, `${RA}/giay-02-trang2-chup.jpg`]);
    await p.locator(".quet-the").nth(1).waitFor(); mq.moc("hai-trang"); await cho(1500);
    const tinh = p.getByRole("button", { name: "Tính credit" });
    await tinh.waitFor(); for (let i = 0; i < 40 && await tinh.isDisabled(); i++) await cho(250);
    await mq.cham(tinh, "cham-tinh-credit");
    const doc = p.getByRole("button", { name: /^Đọc văn bản · \d+–\d+ credit$/ });
    await doc.waitFor({ timeout: 120_000 }); ketQua.nutDoc = await doc.innerText(); await cho(1200);
    await mq.cham(doc, "cham-doc");
    await p.getByText("AI đang xử lý").waitFor({ timeout: 15_000 }); mq.moc("ai-doc");
    await p.getByRole("heading", { name: "Soát và lưu" }).waitFor({ timeout: 330_000 }); mq.moc("soat");
    await cho(800);
    ketQua.ketLuanDoc = await p.locator(".ket-luan-ai").first().innerText().catch(() => "");
    await cuonToi(p, p.locator(".ket-luan-ai").first(), 80, 800); await cho(1800);
    for (let i = 0; i < 5; i++) { await p.mouse.wheel(0, 300); await cho(800); }
    mq.moc("soat-luot");
    const luu = p.getByRole("button", { name: "Lưu văn bản" });
    await cuonToi(p, luu, 420, 900);
    await mq.cham(luu, "cham-luu");
    await p.waitForURL(/\/van-ban\/[0-9a-f-]{36}$/, { timeout: 60_000 }); mq.moc("chi-tiet"); await cho(2200);
    const ngan = p.getByRole("region", { name: "Trợ lý AI" });
    await cuonToi(p, ngan, 70, 1200); mq.moc("tro-ly-ai"); await cho(900);
    await mq.cham(ngan.getByRole("tab", { name: "Tóm tắt" }), "cham-tab-tom-tat");
    const nutTt = ngan.getByRole("button", { name: /^Tóm tắt · \d+–\d+ credit$/ });
    await nutTt.waitFor({ timeout: 60_000 }); ketQua.nutTomTat = await nutTt.innerText(); await cho(900);
    await mq.cham(nutTt, "cham-tom-tat");
    await ngan.getByText("AI đang xử lý").waitFor({ timeout: 15_000 }); mq.moc("ai-tom-tat");
    const ghi = ngan.getByRole("button", { name: "Ghi vào trường Tóm tắt" });
    await ghi.waitFor({ timeout: 330_000 }); mq.moc("tom-tat-xong"); await cho(800);
    ketQua.ketLuanTomTat = await ngan.locator(".ket-luan-ai").innerText().catch(() => "");
    ketQua.tomTat = await ngan.locator(".kq-the").innerText().catch(() => "");
    await cuonToi(p, ngan.locator(".ket-luan-ai"), 80, 900); mq.moc("tom-tat-dau"); await cho(2500);
    for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 260); await cho(1000); }
    mq.moc("tom-tat-luot");
    await cuonToi(p, ghi, 420, 900);
    await mq.cham(ghi, "cham-ghi-tom-tat");
    await ngan.getByText("Đã ghi vào trường Tóm tắt.").waitFor({ timeout: 30_000 }); mq.moc("da-ghi"); await cho(2200);
    await mq.dung();
    writeFileSync(`${RA}/web-02.ket-qua.json`, JSON.stringify(ketQua, null, 1));
    console.log(`ℹ ${ketQua.nutDoc} · ${ketQua.ketLuanDoc} · ${ketQua.nutTomTat} · ${ketQua.ketLuanTomTat}`);
  } finally { await tr.close(); }
}

/** đăng ký tài khoản demo qua API công khai (nếu chưa có tệp) + đặt Cơ quan demo «UBND xã A / tỉnh B / Nguyễn Văn B» */
async function dangKy() {
  if (!existsSync(TEP_TK)) {
    const { randomBytes } = await import("node:crypto");
    const email = `demo-web-clip${SO_TK}@giakiemso.com`, matKhau = randomBytes(15).toString("base64url");
    const r = await fetch("https://vanbanplus.giakiemso.com/api/auth/register", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password: matKhau, fullName: "Nguyễn Văn A" }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.success === false) throw new Error(`Đăng ký demo hỏng: ${r.status} ${j.message ?? ""}`);
    writeFileSync(TEP_TK, `# Tài khoản demo quay clip BẢN WEB VanBanPlus — tạo ${new Date().toISOString().slice(0, 10)}\nemail=${email}\nmatkhau=${matKhau}\n`, { mode: 0o600 });
    console.log(`✓ đã đăng ký ${email}`);
  }
  const { tr, p } = await moTrang();
  try {
    await dangNhap(p);
    await p.goto(`${WEB}/cai-dat`, { waitUntil: "networkidle" });
    const v = p.locator("section.soan__co-quan");
    await v.getByLabel("Tên cơ quan ban hành").waitFor();
    const o = { "Tên cơ quan ban hành": "UBND xã A", "Xã/phường": "xã A", "Tỉnh/thành phố": "tỉnh B", "Người ký mặc định": "Nguyễn Văn B", "Chức danh": "Chủ tịch" };
    for (const [nhan, gt] of Object.entries(o)) await v.getByLabel(nhan, { exact: true }).fill(gt);
    await v.getByRole("button", { name: "Lưu", exact: true }).click(); await cho(2000);
    console.log("✓ đã đặt Cơ quan demo");
  } finally { await tr.close(); }
}

if (che === "xem") await xem();
else if (che === "dang-ky") await dangKy();
else if (che === "01") await q01();
else if (che === "02") await q02();
else { console.log("Dùng: quay.mjs xem | 01 | 02"); process.exit(1); }
console.log("✓ xong");
process.exit(0);
