// =============================================================================
// ẢNH DỰNG 3D CHO ĐẦU TRANG — sáu cơ chế, tệp /images/co-che-3d/<khoa>.jpg
// =============================================================================
// Ảnh do dự án tự dựng, không mô phỏng một mẫu cụ thể và không phải ảnh chụp.
// Khóa bảng dưới là slug bài cơ chế (cả tiếng Việt lẫn tiếng Anh).
// =============================================================================
import type { Lang } from '../i18n/ui';

export const NHAN_ANH_3D: Record<Lang, string> = {
  vi: 'Ảnh dựng 3D để minh họa, không phải ảnh chụp.',
  en: '3D render for illustration, not a photograph.',
};

const MO_TA = {
  'day-toc-banh-lac': { vi: 'Bánh lắc ba nan với dây tóc xoắn màu xanh', en: 'Three-arm balance wheel with a blue spiral hairspring' },
  tourbillon: { vi: 'Lồng tourbillon ba nan trong cửa sổ tròn ở vị trí 6 giờ', en: "Three-arm tourbillon cage in a round aperture at 6 o'clock" },
  'pha-trang': { vi: 'Cửa sổ pha trăng với đĩa trăng màu vàng trên mặt số xanh', en: 'Moon phase aperture with a golden moon on a blue dial' },
  chronograph: { vi: 'Đồng hồ bấm giờ hai mặt số phụ với kim giây bấm giờ màu đỏ', en: 'Two-register chronograph with a red chronograph seconds hand' },
  gmt: { vi: 'Đồng hồ GMT với vành 24 giờ hai màu xanh, đỏ và kim giờ thứ hai màu đỏ', en: 'GMT watch with a blue and red 24-hour bezel and a red second hour hand' },
  'da-quang': { vi: 'Mặt đồng hồ phát sáng màu lục trong bóng tối', en: 'Watch dial glowing green in the dark' },
} as const;
export type KhoaAnh3d = keyof typeof MO_TA;

const THEO_SLUG: Record<string, KhoaAnh3d> = {
  'day-toc-banh-lac': 'day-toc-banh-lac',
  'balance-and-hairspring': 'day-toc-banh-lac',
  tourbillon: 'tourbillon',
  'pha-trang': 'pha-trang',
  'moon-phase': 'pha-trang',
  chronograph: 'chronograph',
  gmt: 'gmt',
  'da-quang': 'da-quang',
  lume: 'da-quang',
};

export const anh3d = (khoa: KhoaAnh3d, lang: Lang) => ({
  src: `/images/co-che-3d/${khoa}.jpg`,
  alt: MO_TA[khoa][lang],
  nhan: NHAN_ANH_3D[lang],
  kieu: 'phai' as const,
});
export const anhBaiCoChe = (slug: string, lang: Lang) =>
  THEO_SLUG[slug] ? anh3d(THEO_SLUG[slug], lang) : undefined;
