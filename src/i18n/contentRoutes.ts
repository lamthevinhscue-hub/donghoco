// =============================================================================
// CONTENT ROUTES — BẢNG ĐỊA CHỈ ĐA NGÔN NGỮ TẬP TRUNG
// =============================================================================
// Nguồn sự thật DUY NHẤT cho câu hỏi "bài X tiếng Việt có bản tiếng Anh ở đâu?".
// Mọi nơi cần chuyển ngôn ngữ (bộ chuyển ngôn ngữ, hreflang, link trong template,
// footer) đều đi qua các hàm ở đây — không suy đoán bằng cách thêm/xóa "/en".
//
// Cặp nào không có trong bảng = chưa có bản dịch tương ứng; các hàm trả về
// undefined và nơi gọi phải tự xử lý (ẩn link, hoặc về trang chủ ngôn ngữ đích).
// Script scripts/check-english-launch.mjs kiểm mọi cặp trong bảng tồn tại
// thật trong dist/ sau build.
// =============================================================================

import type { Lang } from './ui';

export interface RoutePair {
  /** Đường dẫn tiếng Việt (không tiền tố — tiếng Việt là mặc định) */
  vi: string;
  /** Đường dẫn tiếng Anh (luôn bắt đầu bằng /en/) */
  en: string;
}

// Trang chủ + trang tĩnh
// =============================================================================
export const STATIC_PAIRS: RoutePair[] = [
  { vi: '/', en: '/en/' },
  { vi: '/ve-chung-toi', en: '/en/about/' },
  { vi: '/kha-nang-tiep-can', en: '/en/accessibility/' },
  { vi: '/lien-he', en: '/en/contact/' },
  { vi: '/ban-quyen', en: '/en/copyright/' },
  { vi: '/lo-trinh-hoc-dong-ho', en: '/en/learning-path/' },
  // G05-B: trang lịch sử — khuôn chung HistoryTimeline, anchor ID chung hai ngôn ngữ
  { vi: '/lich-su', en: '/en/history/' },
  // G06-A: trang giải phẫu — khuôn chung AnatomyExperience (2D/3D), cặp EN duyệt TXN-20260913-27
  { vi: '/giai-phau', en: '/en/anatomy/' },
  // G06-B chặng 2: công cụ so sánh song ngữ — khuôn chung CompareExperience, duyệt TXN-20260914-10
  { vi: '/so-sanh', en: '/en/compare/' },
  // C1: công cụ "Nhật ký sai số" — khuôn chung AccuracyLog, duyệt TXN-20260926-265
  { vi: '/nhat-ky-sai-so', en: '/en/accuracy-log/' },
];

// Trang danh sách (index) từng khu vực nội dung
// =============================================================================
export const INDEX_PAIRS: RoutePair[] = [
  { vi: '/thuong-hieu', en: '/en/brands/' },
  { vi: '/mau-iconic', en: '/en/iconic-watches/' },
  { vi: '/co-che', en: '/en/mechanisms/' },
  { vi: '/tu-dien', en: '/en/glossary/' },
  { vi: '/huong-dan', en: '/en/guides/' },
  // Khung loạt "Hiểu đúng" (U1) — các bài thuộc loạt nằm trong huongDan với tag `hieu-dung`
  { vi: '/hieu-dung', en: '/en/myths/' },
];

// Bài nội dung đã có bản tiếng Anh (English launch pack)
// =============================================================================
export const ARTICLE_PAIRS: RoutePair[] = [
  // Hướng dẫn
  { vi: '/huong-dan/swiss-made', en: '/en/guides/swiss-made/' },
  { vi: '/huong-dan/chon-dong-ho-dau-tien', en: '/en/guides/first-mechanical-watch/' },
  { vi: '/huong-dan/doc-va-chinh-gmt', en: '/en/guides/reading-and-setting-gmt/' },
  { vi: '/huong-dan/dung-tachymeter', en: '/en/guides/using-a-tachymeter/' },
  { vi: '/huong-dan/len-day-dong-ho', en: '/en/guides/winding-a-mechanical-watch/' },
  { vi: '/huong-dan/muc-chong-nuoc', en: '/en/guides/water-resistance/' },
  { vi: '/huong-dan/chinh-lich-an-toan', en: '/en/guides/setting-the-date-safely/' },
  { vi: '/huong-dan/chan-kinh-nhieu-co-tot-hon', en: '/en/guides/are-more-jewels-better/' },
  { vi: '/huong-dan/dong-ho-co-can-deo-moi-ngay', en: '/en/guides/do-mechanical-watches-need-daily-wear/' },
  { vi: '/huong-dan/nam-cham-lam-dong-ho-chay-sai', en: '/en/guides/can-magnets-affect-watch-accuracy/' },
  { vi: '/huong-dan/hop-xoay-dong-ho', en: '/en/guides/watch-winders/' },
  { vi: '/huong-dan/do-sai-so', en: '/en/guides/accuracy-tracking/' },
  { vi: '/huong-dan/bao-duong-dong-ho', en: '/en/guides/mechanical-watch-servicing/' },
  // Cơ chế
  { vi: '/co-che/chuyen-dong-co', en: '/en/mechanisms/how-a-mechanical-watch-works/' },
  { vi: '/co-che/tru-cot', en: '/en/mechanisms/power-reserve/' },
  { vi: '/co-che/bo-thoat', en: '/en/mechanisms/escapement/' },
  { vi: '/co-che/gmt', en: '/en/mechanisms/gmt/' },
  { vi: '/co-che/chronograph', en: '/en/mechanisms/chronograph/' },
  { vi: '/co-che/chong-nuoc', en: '/en/mechanisms/water-resistance/' },
  { vi: '/co-che/len-day-tu-dong', en: '/en/mechanisms/automatic-winding/' },
  { vi: '/co-che/chong-tu', en: '/en/mechanisms/anti-magnetism/' },
  { vi: '/co-che/chong-soc', en: '/en/mechanisms/shock-protection/' },
  { vi: '/co-che/day-toc-banh-lac', en: '/en/mechanisms/balance-and-hairspring/' },
  { vi: '/co-che/perpetual-calendar', en: '/en/mechanisms/perpetual-calendar/' },
  { vi: '/co-che/pha-trang', en: '/en/mechanisms/moon-phase/' },
  { vi: '/co-che/tourbillon', en: '/en/mechanisms/tourbillon/' },
  { vi: '/co-che/diem-chuong', en: '/en/mechanisms/minute-repeater/' },
  // Nghề chế tác và chuỗi sản xuất (H14-B)
  { vi: '/co-che/manufacture-etablisseur', en: '/en/mechanisms/manufacture-etablisseur/' },
  { vi: '/co-che/ebauche-chuoi-cung-ung', en: '/en/mechanisms/ebauche-supply-chain/' },
  { vi: '/co-che/eta-sellita', en: '/en/mechanisms/eta-sellita/' },
  // T3 — phần cơ chế còn thiếu (5 bài)
  { vi: '/co-che/bo-may-in-house', en: '/en/mechanisms/in-house-movements/' },
  { vi: '/co-che/bo-thoat-dong-truc', en: '/en/mechanisms/co-axial-escapement/' },
  { vi: '/co-che/da-quang', en: '/en/mechanisms/lume/' },
  { vi: '/co-che/hien-thi-ngay', en: '/en/mechanisms/date-display/' },
  { vi: '/co-che/kinh-dong-ho', en: '/en/mechanisms/watch-crystals/' },
  // Từ điển
  { vi: '/tu-dien/movement', en: '/en/glossary/movement/' },
  { vi: '/tu-dien/calibre', en: '/en/glossary/calibre/' },
  { vi: '/tu-dien/banh-thoat', en: '/en/glossary/escape-wheel/' },
  { vi: '/tu-dien/day-toc-banh-lac', en: '/en/glossary/hairspring/' },
  { vi: '/tu-dien/rotor', en: '/en/glossary/rotor/' },
  { vi: '/tu-dien/power-reserve', en: '/en/glossary/power-reserve/' },
  { vi: '/tu-dien/gmt', en: '/en/glossary/gmt/' },
  { vi: '/tu-dien/chronograph', en: '/en/glossary/chronograph/' },
  { vi: '/tu-dien/tachymeter', en: '/en/glossary/tachymeter/' },
  { vi: '/tu-dien/num-van', en: '/en/glossary/crown/' },
  { vi: '/tu-dien/day-cot', en: '/en/glossary/mainspring/' },
  { vi: '/tu-dien/thung-cot', en: '/en/glossary/barrel/' },
  { vi: '/tu-dien/incabloc', en: '/en/glossary/incabloc/' },
  { vi: '/tu-dien/chronometer', en: '/en/glossary/chronometer/' },
  { vi: '/tu-dien/metas', en: '/en/glossary/master-chronometer/' },
  { vi: '/tu-dien/vph', en: '/en/glossary/beat-rate/' },
  { vi: '/tu-dien/perpetual-calendar', en: '/en/glossary/perpetual-calendar/' },
  { vi: '/tu-dien/tourbillon', en: '/en/glossary/tourbillon/' },
  { vi: '/tu-dien/minute-repeater', en: '/en/glossary/minute-repeater/' },
  { vi: '/tu-dien/guilloche', en: '/en/glossary/guilloche/' },
  { vi: '/tu-dien/perlage', en: '/en/glossary/perlage/' },
  { vi: '/tu-dien/cotes-de-geneve', en: '/en/glossary/geneva-stripes/' },
  { vi: '/tu-dien/chan-kinh', en: '/en/glossary/jewel/' },
  // P0-D2 — mở rộng từ điển đợt 1 (12 mục)
  { vi: '/tu-dien/bien-do', en: '/en/glossary/amplitude/' },
  { vi: '/tu-dien/tinh-dang-thoi', en: '/en/glossary/isochronism/' },
  { vi: '/tu-dien/sai-so-vi-tri', en: '/en/glossary/positional-error/' },
  { vi: '/tu-dien/dieu-chinh-theo-vi-tri', en: '/en/glossary/adjustment-in-positions/' },
  { vi: '/tu-dien/banh-xe-cot', en: '/en/glossary/column-wheel/' },
  { vi: '/tu-dien/flyback', en: '/en/glossary/flyback/' },
  { vi: '/tu-dien/rattrapante', en: '/en/glossary/rattrapante/' },
  { vi: '/tu-dien/lich-nam', en: '/en/glossary/annual-calendar/' },
  { vi: '/tu-dien/gio-the-gioi', en: '/en/glossary/world-time/' },
  { vi: '/tu-dien/gio-nhay', en: '/en/glossary/jumping-hour/' },
  { vi: '/tu-dien/kim-hoi', en: '/en/glossary/retrograde/' },
  { vi: '/tu-dien/phuong-trinh-thoi-gian', en: '/en/glossary/equation-of-time/' },
  // T3 — phần từ điển còn thiếu (10 mục)
  { vi: '/tu-dien/bezel', en: '/en/glossary/bezel/' },
  { vi: '/tu-dien/cau-may', en: '/en/glossary/bridge/' },
  { vi: '/tu-dien/day-vo', en: '/en/glossary/caseback/' },
  { vi: '/tu-dien/khoa-day', en: '/en/glossary/clasp/' },
  { vi: '/tu-dien/lo-may', en: '/en/glossary/skeleton/' },
  { vi: '/tu-dien/microbrand', en: '/en/glossary/microbrand/' },
  { vi: '/tu-dien/ngua', en: '/en/glossary/pallet-fork/' },
  { vi: '/tu-dien/poincon-de-geneve', en: '/en/glossary/geneva-seal/' },
  { vi: '/tu-dien/vat-canh', en: '/en/glossary/anglage/' },
  { vi: '/tu-dien/vau-day', en: '/en/glossary/lug/' },
  { vi: '/huong-dan/hoan-thien-thu-cong-dong-ho', en: '/en/guides/movement-finishing/' },
  // Thương hiệu
  { vi: '/thuong-hieu/patek-philippe', en: '/en/brands/patek-philippe/' },
  { vi: '/thuong-hieu/cartier', en: '/en/brands/cartier/' },
  { vi: '/thuong-hieu/breguet', en: '/en/brands/breguet/' },
  { vi: '/thuong-hieu/blancpain', en: '/en/brands/blancpain/' },
  { vi: '/thuong-hieu/vacheron-constantin', en: '/en/brands/vacheron-constantin/' },
  { vi: '/thuong-hieu/tag-heuer', en: '/en/brands/tag-heuer/' },
  { vi: '/thuong-hieu/rolex', en: '/en/brands/rolex/' },
  { vi: '/thuong-hieu/omega', en: '/en/brands/omega/' },
  { vi: '/thuong-hieu/seiko', en: '/en/brands/seiko/' },
  { vi: '/thuong-hieu/iwc/', en: '/en/brands/iwc/' },
  { vi: '/thuong-hieu/jaeger-lecoultre/', en: '/en/brands/jaeger-lecoultre/' },
  { vi: '/thuong-hieu/audemars-piguet/', en: '/en/brands/audemars-piguet/' },
  { vi: '/thuong-hieu/ulysse-nardin/', en: '/en/brands/ulysse-nardin/' },
  { vi: '/thuong-hieu/zenith/', en: '/en/brands/zenith/' },
  { vi: '/thuong-hieu/longines/', en: '/en/brands/longines/' },
  { vi: '/thuong-hieu/tudor/', en: '/en/brands/tudor/' },
  { vi: '/thuong-hieu/grand-seiko/', en: '/en/brands/grand-seiko/' },
  { vi: '/thuong-hieu/a-lange-soehne/', en: '/en/brands/a-lange-soehne/' },
  { vi: '/thuong-hieu/alpina/', en: '/en/brands/alpina/' },
  { vi: '/thuong-hieu/arnold-and-son/', en: '/en/brands/arnold-and-son/' },
  { vi: '/thuong-hieu/baume-et-mercier/', en: '/en/brands/baume-et-mercier/' },
  { vi: '/thuong-hieu/beijing-watch-factory/', en: '/en/brands/beijing-watch-factory/' },
  { vi: '/thuong-hieu/bell-and-ross/', en: '/en/brands/bell-and-ross/' },
  { vi: '/thuong-hieu/breitling/', en: '/en/brands/breitling/' },
  { vi: '/thuong-hieu/bvlgari/', en: '/en/brands/bvlgari/' },
  { vi: '/thuong-hieu/carl-f-bucherer/', en: '/en/brands/carl-f-bucherer/' },
  { vi: '/thuong-hieu/certina/', en: '/en/brands/certina/' },
  { vi: '/thuong-hieu/chanel/', en: '/en/brands/chanel/' },
  { vi: '/thuong-hieu/chopard/', en: '/en/brands/chopard/' },
  { vi: '/thuong-hieu/christopher-ward/', en: '/en/brands/christopher-ward/' },
  { vi: '/thuong-hieu/citizen/', en: '/en/brands/citizen/' },
  { vi: '/thuong-hieu/corum/', en: '/en/brands/corum/' },
  { vi: '/thuong-hieu/credor/', en: '/en/brands/credor/' },
  { vi: '/thuong-hieu/de-bethune/', en: '/en/brands/de-bethune/' },
  { vi: '/thuong-hieu/doxa/', en: '/en/brands/doxa/' },
  { vi: '/thuong-hieu/eterna/', en: '/en/brands/eterna/' },
  { vi: '/thuong-hieu/fp-journe/', en: '/en/brands/fp-journe/' },
  { vi: '/thuong-hieu/franck-muller/', en: '/en/brands/franck-muller/' },
  { vi: '/thuong-hieu/frederique-constant/', en: '/en/brands/frederique-constant/' },
  { vi: '/thuong-hieu/girard-perregaux/', en: '/en/brands/girard-perregaux/' },
  { vi: '/thuong-hieu/glashuette-original/', en: '/en/brands/glashuette-original/' },
  { vi: '/thuong-hieu/greubel-forsey/', en: '/en/brands/greubel-forsey/' },
  { vi: '/thuong-hieu/h-moser/', en: '/en/brands/h-moser/' },
  { vi: '/thuong-hieu/hajime-asaoka/', en: '/en/brands/hajime-asaoka/' },
  { vi: '/thuong-hieu/hamilton/', en: '/en/brands/hamilton/' },
  { vi: '/thuong-hieu/hublot/', en: '/en/brands/hublot/' },
  { vi: '/thuong-hieu/junghans/', en: '/en/brands/junghans/' },
  { vi: '/thuong-hieu/laurent-ferrier/', en: '/en/brands/laurent-ferrier/' },
  { vi: '/thuong-hieu/mb-and-f/', en: '/en/brands/mb-and-f/' },
  { vi: '/thuong-hieu/mido/', en: '/en/brands/mido/' },
  { vi: '/thuong-hieu/minase/', en: '/en/brands/minase/' },
  { vi: '/thuong-hieu/montblanc/', en: '/en/brands/montblanc/' },
  { vi: '/thuong-hieu/muehle-glashuette/', en: '/en/brands/muehle-glashuette/' },
  { vi: '/thuong-hieu/nomos-glashuette/', en: '/en/brands/nomos-glashuette/' },
  { vi: '/thuong-hieu/orient/', en: '/en/brands/orient/' },
  { vi: '/thuong-hieu/oris/', en: '/en/brands/oris/' },
  { vi: '/thuong-hieu/panerai/', en: '/en/brands/panerai/' },
  { vi: '/thuong-hieu/parmigiani-fleurier/', en: '/en/brands/parmigiani-fleurier/' },
  { vi: '/thuong-hieu/philippe-dufour/', en: '/en/brands/philippe-dufour/' },
  { vi: '/thuong-hieu/piaget/', en: '/en/brands/piaget/' },
  { vi: '/thuong-hieu/rado/', en: '/en/brands/rado/' },
  { vi: '/thuong-hieu/richard-mille/', en: '/en/brands/richard-mille/' },
  { vi: '/thuong-hieu/roger-dubuis/', en: '/en/brands/roger-dubuis/' },
  { vi: '/thuong-hieu/seagull/', en: '/en/brands/seagull/' },
  { vi: '/thuong-hieu/sinn/', en: '/en/brands/sinn/' },
  { vi: '/thuong-hieu/stowa/', en: '/en/brands/stowa/' },
  { vi: '/thuong-hieu/swatch/', en: '/en/brands/swatch/' },
  { vi: '/thuong-hieu/timex/', en: '/en/brands/timex/' },
  { vi: '/thuong-hieu/tissot/', en: '/en/brands/tissot/' },
  { vi: '/thuong-hieu/universal-geneve/', en: '/en/brands/universal-geneve/' },
  { vi: '/thuong-hieu/urwerk/', en: '/en/brands/urwerk/' },
  { vi: '/thuong-hieu/vostok/', en: '/en/brands/vostok/' },
  { vi: '/thuong-hieu/voutilainen/', en: '/en/brands/voutilainen/' },
  // Mẫu iconic
  { vi: '/mau-iconic/freak', en: '/en/iconic-watches/freak/' },
  { vi: '/mau-iconic/iwc-mark-xi', en: '/en/iconic-watches/iwc-mark-xi/' },
  { vi: '/mau-iconic/royal-oak', en: '/en/iconic-watches/royal-oak/' },
  { vi: '/mau-iconic/patek-nautilus', en: '/en/iconic-watches/patek-nautilus/' },
  { vi: '/mau-iconic/reverso', en: '/en/iconic-watches/reverso/' },
  { vi: '/mau-iconic/fifty-fathoms', en: '/en/iconic-watches/fifty-fathoms/' },
  { vi: '/mau-iconic/zenith-el-primero', en: '/en/iconic-watches/zenith-el-primero/' },
  { vi: '/mau-iconic/rolex-submariner', en: '/en/iconic-watches/rolex-submariner/' },
  { vi: '/mau-iconic/omega-speedmaster', en: '/en/iconic-watches/omega-speedmaster/' },
  { vi: '/mau-iconic/cartier-tank', en: '/en/iconic-watches/cartier-tank/' },
  { vi: '/mau-iconic/rolex-gmt-master', en: '/en/iconic-watches/rolex-gmt-master/' },
];

export const ALL_PAIRS: RoutePair[] = [...STATIC_PAIRS, ...INDEX_PAIRS, ...ARTICLE_PAIRS];

/**
 * Chuẩn hóa đường dẫn dùng CHO CẢ lúc tạo bảng băm và lúc tra cứu:
 * bỏ mọi slash cuối; chuỗi rỗng còn lại (từ "/") quy về "/". Nhờ vậy khóa
 * trang chủ là "/" ở cả hai phía — trước đây bảng băm giữ "" trong khi tra
 * cứu dùng "/" nên cặp trang chủ bị mất, hreflang trang chủ chỉ còn một chiều.
 */
const norm = (p: string): string => {
  const n = p.replace(/\/+$/, '');
  return n === '' ? '/' : n;
};

const byVi = new Map(ALL_PAIRS.map((p) => [norm(p.vi), p]));
const byEn = new Map(ALL_PAIRS.map((p) => [norm(p.en), p]));

/**
 * Đường dẫn có thuộc khu vực tiếng Anh không — kiểm theo RANH GIỚI segment:
 * chỉ "/en" và "/en/..." là EN. "/english" hay "/en-other" KHÔNG phải, để
 * không nhầm trang tiếng Việt có tên bắt đầu bằng "en" với khu vực EN.
 */
export function isEnglishPath(pathname: string): boolean {
  const n = norm(pathname);
  return n === '/en' || n.startsWith('/en/');
}

/** Đường dẫn tiếng Anh tương ứng của một trang tiếng Việt (undefined = chưa dịch) */
export function englishPathFor(viPath: string): string | undefined {
  return byVi.get(norm(viPath))?.en;
}

/** Đường dẫn tiếng Việt tương ứng của một trang tiếng Anh (undefined = không có cặp) */
export function vietnamesePathFor(enPath: string): string | undefined {
  return byEn.get(norm(enPath))?.vi;
}

/**
 * Địa chỉ của cùng nội dung ở ngôn ngữ khác. path truyền vào LUÔN là đường dẫn
 * tiếng Việt gốc (không tiền tố). Trả về undefined khi chưa có bản dịch —
 * nơi gọi không được tự chế URL (ví dụ chỉ thêm /en) trong trường hợp này.
 */
export function localizedHref(viPath: string, lang: Lang): string | undefined {
  if (lang === 'vi') return norm(viPath) === '/' ? '/' : viPath;
  return englishPathFor(viPath);
}

/**
 * Đích của nút chuyển ngôn ngữ cho trang hiện tại.
 * - Có cặp: về đúng trang dịch (translated = true).
 * - Chưa dịch: về trang chủ của ngôn ngữ đích (translated = false) — nơi gọi
 *   phải nói rõ điều này bằng aria-label, không dẫn tới URL rỗng/404.
 */
export function switcherTarget(pathname: string): { href: string; translated: boolean } {
  const isEn = isEnglishPath(pathname);
  if (isEn) {
    const vi = vietnamesePathFor(pathname);
    return { href: vi ?? '/', translated: vi !== undefined };
  }
  const en = englishPathFor(pathname);
  return { href: en ?? '/en/', translated: en !== undefined };
}

/**
 * Các bản ngôn ngữ thay thế (cho hreflang) của một đường dẫn hiện tại.
 * Chỉ trả en khi cặp thật sự tồn tại — không bao giờ hreflang "giả".
 * x-default do nơi dùng tự thêm, luôn trỏ về bản tiếng Việt.
 * Trang chủ trả đủ hai chiều: "/" ↔ "/en/".
 */
export function getAlternates(pathname: string): { vi: string; en?: string } {
  if (isEnglishPath(pathname)) {
    const vi = vietnamesePathFor(pathname);
    // "/en" không phải route chuẩn (route thật là "/en/") — chuẩn hóa lại
    // trước khi đưa vào hreflang để không khai báo URL không tồn tại.
    const self = norm(pathname) === '/en' ? '/en/' : pathname;
    return { vi: vi ?? '/', en: vi ? self : undefined };
  }
  const en = englishPathFor(pathname);
  return { vi: pathname, en };
}

// --- Đường dẫn danh sách (collection route) theo ngôn ngữ --------------------

const EN_COLLECTION_ROUTES: Record<string, string> = {
  thuongHieu: '/en/brands',
  mauIconic: '/en/iconic-watches',
  coChe: '/en/mechanisms',
  tuDien: '/en/glossary',
  huongDan: '/en/guides',
};

const VI_COLLECTION_ROUTES: Record<string, string> = {
  thuongHieu: '/thuong-hieu',
  mauIconic: '/mau-iconic',
  coChe: '/co-che',
  tuDien: '/tu-dien',
  huongDan: '/huong-dan',
};

/** Đường dẫn một bài trong collection theo ngôn ngữ (slug đã là slug của ngôn ngữ đó) */
export function collectionHref(collection: string, slug: string, lang: Lang): string {
  const base =
    lang === 'en'
      ? EN_COLLECTION_ROUTES[collection] ?? `/${collection}`
      : VI_COLLECTION_ROUTES[collection] ?? `/${collection}`;
  return `${base}/${slug}`;
}
