// =============================================================================
// check-english-launch.mjs — Kiểm English launch pack (không phụ thuộc mạng)
// =============================================================================
// Chạy SAU build, đọc trực tiếp dist/. Kiểm tối thiểu 9 nhóm:
//   1. Các URL English launch pack thật sự được sinh ra trong dist.
//   2. Không có link nội bộ /en/... trỏ tới trang không tồn tại.
//   3. Trang English có <html lang="en">.
//   4. Canonical, og:locale, JSON-LD inLanguage đúng ngôn ngữ.
//   5. Trang tiếng Việt vẫn giữ canonical/URL cũ (canonical == URL trang).
//   6. Không có văn bản tiếng Việt còn lại trong Header/Footer/H1/title của
//      trang EN, ngoại trừ tên riêng/thương hiệu trong danh sách cho phép.
//   7. Hreflang hai chiều khớp canonical, sitemap và x-default ở bản VI.
//   8. Bộ chuyển ngôn ngữ không tạo link 404 (mọi <a hreflang> target tồn tại).
//   9. Pagefind được gắn bộ lọc ngôn ngữ trên trang và trong mã tìm kiếm.
// Exit 1 nếu có lỗi.
// =============================================================================

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const errors = [];
const report = [];

// Danh sách tên riêng/thương hiệu cho phép xuất hiện trong trang EN
const PROPER_NOUNS = [
  'Tiếng Việt',            // nhãn bộ chuyển ngôn ngữ trên trang EN (yêu cầu đề)
  'Đồng Hồ Cơ',            // tên dự án gốc (JSON-LD publisher, About)
  'Kiến Thức Đồng Hồ Cơ',  // tên đầy đủ trong mô tả ảnh OG (en)
  'Kienthucdonghoco',
  'Côtes de Genève',       // thuật ngữ hoàn thiện (có dấu tiếng Việt trong tên gốc Pháp)
  'Côtes',
  'Guilloché',             // thuật ngữ hoàn thiện (từ horology gốc Pháp, viết nguyên dấu trong tiếng Anh)
  'guilloché',
  'Poinçon de Genève',     // tên tổ chức cấp dấu Chất lượng Genève (tên gốc Pháp)
  'Poinçon',
  'Genève',
  'Perlage',               // thuật ngữ hoàn thiện (không dấu, liệt kê để khỏi nhầm với từ thường)
  'perlage',
  // Thuật ngữ tiếng Pháp trong bài EN (allowlist hẹp theo chuỗi đầy đủ — K3 vòng
  // sửa 1, TXN-20260926-213); chữ Việt thật đặt cạnh vẫn bị bắt.
  'Ébauche',
  'ébauche',
  'établisseur',
  'Établisseur',
  'chronomètre',
  // TXN-20260926-215: CHỈ cụm đầy đủ là tên pháp lý hãng (nhãn nguồn
  // isochronism EN); 'Chronométrie' đứng riêng KHÔNG được phép.
  'Chronométrie Ferdinand Berthoud',
  'Léon Breitling',        // tên đầy đủ của nhà sáng lập, có trong nhãn nguồn EN
  'Chronomètre Bleu',
  'Chronomètre à Résonance',
  'Frédérique Constant',
  'Gérald Genta',
];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

function routeExistsInDist(href) {
  if (!href.startsWith('/')) return false;
  const clean = href.replace(/\/$/, '').split(/[?#]/)[0];
  const candidates = [
    join(DIST, clean, 'index.html'),
    join(DIST, `${clean}.html`),
  ];
  // Endpoint tĩnh có đuôi tệp (ví dụ /en/rss.xml ↔ dist/en/rss.xml — tính năng
  // RSS H08): chỉ nhận khi segment cuối có đuôi tệp và tệp tồn tại trực tiếp.
  if (/\/[^/]+\.[^./]+$/.test(clean)) candidates.push(join(DIST, clean));
  return candidates.some((c) => existsSync(c) && statSync(c).isFile());
}

const allHtml = walk(DIST);
const enHtml = allHtml.filter((f) => f.replace(/\\/g, '/').includes('/en/'));
const viHtml = allHtml.filter((f) => !f.replace(/\\/g, '/').includes('/en/'));

// ===== 1. Các URL EN launch pack được sinh ra =====
// Danh sách khai báo tập trung — số kỳ vọng tự đếm từ mảng, không magic number.
const REQUIRED_EN = [
  '/en/',
  '/en/about/',
  '/en/accessibility/',
  '/en/contact/',
  '/en/copyright/',
  '/en/learning-path/',
  '/en/history/',
  '/en/anatomy/',
  '/en/compare/',
  '/en/brands/',
  '/en/brands/rolex/',
  '/en/brands/omega/',
  '/en/brands/seiko/',
  '/en/iconic-watches/rolex-submariner/',
  '/en/iconic-watches/omega-speedmaster/',
  '/en/iconic-watches/cartier-tank/',
  '/en/iconic-watches/rolex-gmt-master/',
  '/en/mechanisms/how-a-mechanical-watch-works/',
  '/en/mechanisms/power-reserve/',
  '/en/mechanisms/escapement/',
  '/en/mechanisms/gmt/',
  '/en/mechanisms/chronograph/',
  '/en/mechanisms/water-resistance/',
  '/en/mechanisms/automatic-winding/',
  '/en/mechanisms/anti-magnetism/',
  '/en/mechanisms/shock-protection/',
  '/en/mechanisms/balance-and-hairspring/',
  '/en/mechanisms/perpetual-calendar/',
  '/en/mechanisms/moon-phase/',
  '/en/mechanisms/tourbillon/',
  '/en/mechanisms/minute-repeater/',
  '/en/guides/movement-finishing/',
  '/en/glossary/guilloche/',
  '/en/glossary/perlage/',
  '/en/glossary/geneva-stripes/',
  '/en/glossary/movement/',
  '/en/glossary/calibre/',
  '/en/glossary/escape-wheel/',
  '/en/glossary/perpetual-calendar/',
  '/en/glossary/tourbillon/',
  '/en/glossary/minute-repeater/',
  '/en/glossary/hairspring/',
  '/en/glossary/rotor/',
  '/en/glossary/power-reserve/',
  '/en/glossary/gmt/',
  '/en/glossary/chronograph/',
  '/en/glossary/tachymeter/',
  '/en/glossary/crown/',
  '/en/glossary/mainspring/',
  '/en/glossary/barrel/',
  '/en/glossary/incabloc/',
  '/en/glossary/chronometer/',
  '/en/glossary/master-chronometer/',
  '/en/glossary/beat-rate/',
  '/en/guides/first-mechanical-watch/',
  '/en/guides/reading-and-setting-gmt/',
  '/en/guides/using-a-tachymeter/',
  '/en/guides/winding-a-mechanical-watch/',
  '/en/guides/water-resistance/',
  '/en/guides/setting-the-date-safely/',
  '/en/guides/watch-winders/',
  '/en/guides/accuracy-tracking/',
];
const missing = REQUIRED_EN.filter((r) => !routeExistsInDist(r));
if (missing.length > 0) errors.push(`Thiếu route English launch pack trong dist: ${missing.join(', ')}`);
else report.push(`Đủ ${REQUIRED_EN.length} route English launch pack trong dist`);

// ===== 2. Không link nội bộ /en/... hỏng (quét mọi HTML) =====
const internalEnLinks = new Set();
for (const file of allHtml) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/href="(\/en\/[^"#?]*)/g)) internalEnLinks.add(m[1]);
}
const brokenEn = [...internalEnLinks].filter((href) => !routeExistsInDist(href));
if (brokenEn.length > 0) errors.push(`Link nội bộ /en/... trỏ tới trang không tồn tại: ${brokenEn.sort().join(', ')}`);
else report.push(`${internalEnLinks.size} link nội bộ /en/... unique — tất cả tồn tại trong dist`);

// ===== 3. <html lang="en"> trên mọi trang EN =====
const wrongLang = enHtml.filter((f) => !/<html lang="en">/.test(readFileSync(f, 'utf8')));
if (wrongLang.length > 0) errors.push(`Trang EN thiếu <html lang="en">: ${wrongLang.join(', ')}`);
else report.push(`${enHtml.length} trang EN đều có <html lang="en">`);

// ===== 4. Canonical + og:locale + inLanguage trên trang EN =====
const relOf = (file) => file.replace(/\\/g, '/').replace(/^dist\//, '');
for (const file of enHtml) {
  const html = readFileSync(file, 'utf8');
  const rel = relOf(file);
  const expectPath = '/' + rel.replace('index.html', '');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical || !canonical.includes('kienthucdonghoco.vn' + (expectPath === '/' ? '/' : expectPath))) {
    errors.push(`Canonical sai trên ${rel}: ${canonical} (kỳ vọng chứa ${expectPath})`);
  }
  if (!html.includes('<meta property="og:locale" content="en_US"')) {
    errors.push(`og:locale không phải en_US trên ${rel}`);
  }
  if (!html.includes('"inLanguage":"en"')) {
    errors.push(`JSON-LD inLanguage không phải "en" trên ${rel}`);
  }
}
if (!errors.some((e) => e.includes('Canonical sai') || e.includes('og:locale') || e.includes('inLanguage'))) {
  report.push(`Canonical + og:locale (en_US) + inLanguage (en) đúng trên ${enHtml.length} trang EN`);
}

// ===== 5. Trang VI giữ canonical đúng URL cũ (canonical == URL trang) =====
// ===== 5. Trang VI giữ canonical đúng URL cũ (canonical == URL trang) =====
// 404.html được loại — Astro sinh trang lỗi với canonical theo pattern riêng.
for (const file of viHtml.filter((f) => !f.endsWith('404.html'))) {
  const html = readFileSync(file, 'utf8');
  const rel = relOf(file);
  const expectPath = '/' + rel.replace('index.html', '');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const expected = 'https://www.kienthucdonghoco.vn' + (expectPath === '/' ? '/' : expectPath);
  if (canonical !== expected) errors.push(`Canonical VI lệch trên ${rel}: ${canonical} !== ${expected}`);
}
if (!errors.some((e) => e.includes('Canonical VI lệch'))) {
  report.push(`${viHtml.length} trang VI giữ canonical đúng URL (không đổi URL tiếng Việt)`);
}

// ===== 6. Không văn bản tiếng Việt trong Header/Footer/title/H1 trang EN =====
// Regex ký tự tiếng Việt có dấu; tên riêng trong PROPER_NOUNS được loại trước.
// Nội dung <script>/<style> được loại — kiểm đúng VĂN BẢN HIỂN THỊ cho người đọc.
const viCharRe = /[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
// Ngoại lệ HẸP được duyệt (TXN-20260914-13): cụm tên riêng "Métiers d'Art" có
// trong nguồn lịch sử đã nghiệm thu — loại ĐÚNG CỤM (phân biệt chữ hoa/thường)
// trước kiểm dấu; KHÔNG bỏ dấu é khỏi regex toàn cục, không bỏ trang history,
// không miễn toàn bộ anchor. Văn bản tiếng Việt thật đặt cạnh cụm vẫn bị bắt.
const CUM_RIENG_DUOC_PHEP = "Métiers d'Art";
function boCumRiengDuocPhep(text) {
  // Hai biến thể: nháy thẳng và nháy đã được HTML-encode thành &#39;
  return text.split(CUM_RIENG_DUOC_PHEP).join('').split("Métiers d&#39;Art").join('');
}
// Tự kiểm ngoại lệ chạy mỗi lần — sai thì checker báo lỗi ngay
{
  const qua = !viCharRe.test(boCumRiengDuocPhep("Métiers d'Art (brand press release)"))
    && !viCharRe.test(boCumRiengDuocPhep('Métiers d&#39;Art (brand press release)'));
  const vanBat = viCharRe.test(boCumRiengDuocPhep("Métiers d'Art của hãng đồng hồ"))
    && viCharRe.test(boCumRiengDuocPhep('bài viết tiếng Việt kèm Métiers d&#39;Art'));
  if (!qua || !vanBat) errors.push('Tự kiểm ngoại lệ "Métiers d\'Art" sai: qua=' + qua + ', vẫn-bắt-VI=' + vanBat);
}
function stripProperNouns(text) {
  let t = text;
  for (const noun of PROPER_NOUNS) t = t.split(noun).join('');
  return t;
}
function stripInvisible(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' '); // HTML comment không phải văn bản hiển thị (K3 vòng sửa 1)
}
// Tự kiểm K3 chạy mỗi lần (TXN-20260926-213) — sai thì checker báo lỗi ngay
{
  // (a) /en/rss.xml được chấp nhận khi tệp XML thật tồn tại
  const fileRss = join(DIST, 'en', 'rss.xml');
  const xmlThat = existsSync(fileRss) ? routeExistsInDist('/en/rss.xml') === true : true;
  // (b) URL XML không tồn tại vẫn bị từ chối
  const fileSai = join(DIST, 'en', 'k3-selftest-khong-ton-tai.xml');
  const xmlSaiBiTuChoi = !existsSync(fileSai) && routeExistsInDist('/en/k3-selftest-khong-ton-tai.xml') === false;
  // (c) thuật ngữ Pháp đúng allowlist không bị bắt
  const phapDuocPhep = !viCharRe.test(stripProperNouns('Ébauche — the unfinished movement in the supply chain'))
    && !viCharRe.test(stripProperNouns('Manufacture and établisseur'))
    && !viCharRe.test(stripProperNouns('One chronomètre maker’s view'));
  // (d) thuật ngữ Pháp đặt cạnh chữ Việt thật vẫn bị bắt
  const phapVanBatVi = viCharRe.test(stripProperNouns('Ébauche trăng giả'));
  // (e) chuỗi Việt thật "Pha trăng" trong anchor vẫn bị bắt (pipeline nhóm 6)
  const mauAnchor = '<a href="/en/mechanisms/moon-phase/">Pha trăng — the moon-phase complication</a>';
  const phaTrangVanBat = viCharRe.test(stripProperNouns(stripInvisible(mauAnchor).replace(/<[^>]*>/g, ' ')));
  // (f)(g)(h) TXN-20260926-215: cụm đầy đủ được loại, từ riêng và cụm kèm
  // chữ Việt thật vẫn bị bắt
  const cumDayDuDuocPhep = !viCharRe.test(stripProperNouns('Chronométrie Ferdinand Berthoud — FB 1.2.3'));
  const tuRiengVanBat = viCharRe.test(stripProperNouns('Chronométrie'));
  const cumCanhPhaTrang = viCharRe.test(stripProperNouns('Chronométrie Ferdinand Berthoud — Pha trăng'));
  if (!xmlThat || !xmlSaiBiTuChoi || !phapDuocPhep || !phapVanBatVi || !phaTrangVanBat || !cumDayDuDuocPhep || !tuRiengVanBat || !cumCanhPhaTrang) {
    errors.push(`Tự kiểm K3 sai: xmlThat=${xmlThat}, xmlSaiBiTuChoi=${xmlSaiBiTuChoi}, phapDuocPhep=${phapDuocPhep}, phapVanBatVi=${phapVanBatVi}, phaTrangVanBat=${phaTrangVanBat}, cumDayDuDuocPhep=${cumDayDuDuocPhep}, tuRiengVanBat=${tuRiengVanBat}, cumCanhPhaTrang=${cumCanhPhaTrang}`);
  }
  const tenBreitlingDuocPhep = !viCharRe.test(stripProperNouns('Breitling — Léon Breitling and the early years'));
  const chuVietCanhTenVanBat = viCharRe.test(stripProperNouns('Léon Breitling và những năm đầu'));
  if (!tenBreitlingDuocPhep || !chuVietCanhTenVanBat) {
    errors.push('Tự kiểm ngoại lệ Léon Breitling sai: chỉ tên đầy đủ được miễn kiểm dấu.');
  }
}
// D4: chỉ miễn tên riêng đầy đủ.
{
  for (const name of ['Chronomètre Bleu', 'Chronomètre à Résonance', 'Frédérique Constant', 'Gérald Genta']) {
    const fullNameAllowed = !viCharRe.test(stripProperNouns(`Official source — ${name}`));
    const adjacentVietnameseDetected = viCharRe.test(stripProperNouns(`${name} — Pha trăng`));
    const partialNameDetected = viCharRe.test(stripProperNouns(name.split(' ')[0]));
    if (!fullNameAllowed || !adjacentVietnameseDetected || !partialNameDetected) {
      errors.push(`Tự kiểm ngoại lệ tên riêng D4 sai: ${name}`);
    }
  }
}
const viLeak = [];
for (const file of enHtml) {
  const html = stripInvisible(readFileSync(file, 'utf8'));
  const rel = relOf(file);
  const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
  const title = html.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? '';
  const h1 = html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? '';
  const buttons = [...html.matchAll(/<(?:button|a)\b[^>]*>([\s\S]*?)<\/(?:button|a)>/g)]
    .map((m) => m[1])
    .filter((s) => !s.includes('Tiếng Việt')) // nhãn switcher theo đề
    .join(' ');
  const visible = stripProperNouns([header, footer, title, h1, buttons].join(' ').replace(/<[^>]*>/g, ' '));
  if (viCharRe.test(boCumRiengDuocPhep(visible))) {
    const sample = visible.match(/[^\s]*[ăâđêôơưáàảãạéèẻẽẹíìỉĩịóòỏõọúùủũụýỳỵ][^\s]*/i)?.[0] ?? '?';
    viLeak.push(`${rel} (từ mẫu: "${sample}")`);
  }
}
if (viLeak.length > 0) errors.push(`Còn văn bản tiếng Việt trong trang EN (Header/Footer/title/H1/CTA): ${viLeak.join(' | ')}`);
else report.push('Không còn văn bản tiếng Việt trong Header/Footer/title/H1/CTA của trang EN (trừ tên riêng cho phép)');

// ===== 7. Hreflang hai chiều theo canonical và sitemap =====
const sitemapUrls = new Set(
  readdirSync(DIST)
    .filter((name) => /^sitemap-\d+\.xml$/.test(name))
    .flatMap((name) => [...readFileSync(join(DIST, name), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])),
);
const alternatesByCanonical = new Map();
for (const file of allHtml) {
  const head = readFileSync(file, 'utf8').split('</head>', 1)[0];
  const links = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  if (!links.length) continue;
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!sitemapUrls.has(canonical) || alternatesByCanonical.has(canonical)) {
    errors.push(`hreflang trên ${relOf(file)} có canonical thiếu, trùng hoặc ngoài sitemap: ${canonical}`);
  }
  const alternates = new Map(links.map(([, lang, href]) => [lang, href]));
  const vi = alternates.get('vi');
  const en = alternates.get('en');
  if (links.length !== 3 || !vi || !en || vi === en || alternates.get('x-default') !== vi ||
      !sitemapUrls.has(vi) || !sitemapUrls.has(en) || (canonical !== vi && canonical !== en)) {
    errors.push(`hreflang sai canonical, sitemap hoặc x-default trên ${relOf(file)}`);
  }
  alternatesByCanonical.set(canonical, { vi, en });
}
for (const [canonical, { vi, en }] of alternatesByCanonical) {
  const other = alternatesByCanonical.get(canonical === vi ? en : vi);
  if (other?.vi !== vi || other?.en !== en) errors.push(`hreflang thiếu cặp đối ứng: ${canonical}`);
}
const englishSitemapUrls = [...sitemapUrls].filter((url) => new URL(url).pathname.startsWith('/en/'));
if (!englishSitemapUrls.length) errors.push('hreflang: sitemap thiếu URL tiếng Anh');
for (const url of englishSitemapUrls) {
  if (alternatesByCanonical.get(url)?.en !== url) errors.push(`hreflang thiếu cặp chính tắc cho ${url}`);
}
if (!errors.some((e) => e.includes('hreflang'))) {
  report.push(`Hreflang: ${englishSitemapUrls.length} cặp VI/EN khớp canonical, sitemap và x-default`);
}

// ===== 8. Bộ chuyển ngôn ngữ không tạo link 404 (marker: <a ... hreflang=...) =====
for (const file of allHtml) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/<a\b([^>]*hreflang="(?:vi|en)"[^>]*)>/g)) {
    const href = m[1].match(/href="([^"]+)"/)?.[1];
    if (!href) continue;
    const path = href.startsWith('http') ? href.replace(/^https?:\/\/[^/]+/, '') : href;
    if (!routeExistsInDist(path)) errors.push(`Bộ chuyển ngôn ngữ link 404 (${href}) trên ${file.replace(/\\/g, '/')}`);
  }
}
if (!errors.some((e) => e.includes('chuyển ngôn ngữ'))) {
  report.push('Bộ chuyển ngôn ngữ: mọi link đều trỏ tới trang tồn tại');
}

// ===== 9. Pagefind lọc theo ngôn ngữ =====
const enSample = join(DIST, 'en', 'index.html');
const enHome = readFileSync(enSample, 'utf8');
if (!enHome.includes('data-pagefind-filter="language"')) {
  errors.push('Trang EN thiếu data-pagefind-filter="language" (bộ lọc Pagefind)');
} else if (!/>en</.test(enHome.match(/<div data-pagefind-filter="language"[^>]*>([^<]*)</)?.[0] ?? '')) {
  errors.push('Bộ lọc Pagefind trên trang EN không mang giá trị "en"');
}
const searchCore = readFileSync('src/scripts/searchCore.ts', 'utf8');
if (!searchCore.includes('filters: { language: currentLang }')) {
  errors.push('searchCore không lọc kết quả Pagefind theo ngôn ngữ trang');
}
if (!errors.some((e) => e.includes('Pagefind'))) {
  report.push('Pagefind: trang EN gắn filter language=en; mã tìm kiếm lọc theo ngôn ngữ trang');
}

// ===== Kết luận =====
console.log('KIỂM TRA ENGLISH LAUNCH PACK:');
for (const line of report) console.log(`  ${line}`);
if (errors.length > 0) {
  console.log('  KẾT LUẬN: KHÔNG ĐẠT:');
  for (const e of errors) console.log(`    LỖI  ${e}`);
  process.exit(1);
}
console.log('  KẾT LUẬN: ĐẠT — English launch pack đúng kiến trúc đa ngôn ngữ.');
