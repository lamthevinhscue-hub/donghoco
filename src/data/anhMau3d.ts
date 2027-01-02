// =============================================================================
// ẢNH DỰNG LẠI MẪU ICONIC — tệp /images/mau-3d/<slug mẫu>.jpg
// =============================================================================
// Dự án tự dựng 3D sau khi quan sát ảnh thật có giấy phép mở: giữ tỷ lệ và
// chi tiết nhận dạng, không sao chép ảnh, không đặt tên hay logo hãng.
// Nơi hiển thị PHẢI kèm nhãn NHAN_MAU_3D. Mẫu chưa có ảnh thì không khai báo.
// =============================================================================
import type { Lang } from '../i18n/ui';
import type { AnhMoDau } from '../components/MoDauTrang.astro';

const NHAN_MAU_3D: Record<Lang, string> = {
  vi: 'Ảnh 3D do trang web tự dựng lại theo ảnh thật, đã lược tên và logo. Không phải ảnh chụp hay ảnh của hãng.',
  en: 'Our own 3D redraw based on real photographs, with names and logos left out. Not a photograph or a brand image.',
};

const MO_TA: Record<string, Record<Lang, string>> = {
  'omega-speedmaster': {
    vi: 'Đồng hồ bấm giờ kiểu Speedmaster: mặt đen ba mặt số phụ, kim trắng, vành tốc kế đen, dây thép',
    en: 'Speedmaster-style chronograph: black dial with three sub-dials, white hands, black tachymeter bezel, steel bracelet',
  },
  'cartier-tank': {
    vi: 'Đồng hồ chữ nhật kiểu Tank: vỏ màu vàng với hai thanh dọc, mặt kem số La Mã, kim xanh, núm gắn đá xanh',
    en: 'Tank-style rectangular watch: gold-coloured case with two vertical bars, cream dial with Roman numerals, blued hands, blue-capped crown',
  },
  'patek-nautilus': {
    vi: 'Đồng hồ thép kiểu Nautilus: vành bát giác bo tròn, mặt xanh gân ngang, ô ngày ở 3 giờ, dây liền vỏ',
    en: 'Nautilus-style steel watch: rounded octagonal bezel, blue dial with horizontal ribs, date at 3 o’clock, integrated bracelet',
  },
};

// Trang thương hiệu mượn ảnh mẫu tiêu biểu của chính hãng đó
const THUONG_HIEU: Record<string, string> = {
  omega: 'omega-speedmaster',
  cartier: 'cartier-tank',
  'patek-philippe': 'patek-nautilus',
};

export const anhMau3d = (slug: string, lang: Lang): AnhMoDau | undefined =>
  MO_TA[slug] && {
    src: `/images/mau-3d/${slug}.jpg`,
    alt: MO_TA[slug][lang],
    nhan: NHAN_MAU_3D[lang],
    kieu: 'phai',
  };
export const anhThuongHieu = (slug: string, lang: Lang): AnhMoDau | undefined => anhMau3d(THUONG_HIEU[slug] ?? '', lang);
