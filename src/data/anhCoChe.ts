// =============================================================================
// ẢNH DỰNG 3D CHO ĐẦU TRANG — tệp /images/co-che-3d/<khoa>.jpg
// =============================================================================
// Ảnh do dự án tự dựng, không mô phỏng một mẫu cụ thể và không phải ảnh chụp.
// Chỉ gán ảnh cho bài khi ảnh thật sự cho thấy chi tiết bài đang nói tới;
// bài nào không có ảnh đúng nội dung thì giữ nền than chì.
// =============================================================================
import type { Lang } from '../i18n/ui';

export const NHAN_ANH_3D: Record<Lang, string> = {
  vi: 'Ảnh dựng 3D để minh họa, không phải ảnh chụp.',
  en: '3D render for illustration, not a photograph.',
};

const MO_TA = {
  'day-toc-banh-lac': { vi: 'Bánh lắc gắn vít vàng và dây tóc xoắn dưới cầu bánh lắc', en: 'Balance wheel with gold screws and spiral hairspring under the balance cock' },
  tourbillon: { vi: 'Lồng tourbillon ba tay trong cửa sổ tròn có vành 60 giây, trên mặt số guilloché', en: 'Three-arm tourbillon cage in a round aperture with a 60-second ring, on a guilloché dial' },
  'pha-trang': { vi: 'Cửa sổ pha trăng với mặt trăng màu vàng trên mặt số xanh', en: 'Moon phase aperture with a golden moon on a blue dial' },
  chronograph: { vi: 'Đồng hồ bấm giờ ba mặt số phụ màu đen với kim giây bấm giờ màu đỏ', en: 'Chronograph with three black sub-dials and a red chronograph seconds hand' },
  gmt: { vi: 'Đồng hồ GMT với vành 24 giờ hai màu xanh, đỏ và kim giờ thứ hai màu đỏ', en: 'GMT watch with a blue and red 24-hour bezel and a red second hour hand' },
  'da-quang': { vi: 'Mặt đồng hồ phát sáng màu lục trong bóng tối', en: 'Watch dial glowing green in the dark' },
  'len-day-tu-dong': { vi: 'Bộ máy tự động với rotor có vành nặng màu vàng', en: 'Automatic movement with a rotor carrying a heavy gold-coloured rim' },
  'bo-may': { vi: 'Bộ máy cơ với cầu máy vân Genève, chân kính đỏ và vít thép xanh', en: 'Mechanical movement with Geneva-striped bridges, red jewels and blued screws' },
  'chuyen-dong-co': { vi: 'Thùng cót, chuỗi bánh răng và bánh lắc lộ ra khi tháo bớt cầu máy', en: 'Barrel, gear train and balance exposed with some bridges removed' },
  'tru-cot': { vi: 'Thùng cót mở nắp, bên trong là dây cót cuộn quanh trục', en: 'Open barrel with the mainspring coiled around its arbor' },
  'bo-thoat': { vi: 'Bánh thoát và ngựa với hai chân kính đỏ, cạnh các bánh răng', en: 'Escape wheel and pallet fork with two red pallet stones, beside the gear train' },
  'bo-thoat-dong-truc': { vi: 'Bộ thoát đồng trục: hai bánh thoát chồng trên một trục, ngựa ba chân kính và chân kính thứ tư trên bệ trục bánh lắc', en: 'Co-axial escapement: two escape wheels stacked on one arbor, a lever with three pallet stones and a fourth stone on the balance roller' },
  'chong-tu': { vi: 'Bộ máy nằm trong vỏ trong bằng sắt mềm, nắp vỏ trong được nhấc lên', en: 'Movement sitting inside a soft-iron inner case with the inner lid lifted off' },
  'eta-sellita': { vi: 'Bộ máy tự động hoàn thiện trơn với bánh đà thép trên ổ bi, không mô phỏng một calibre cụ thể', en: 'Plainly finished automatic movement with a steel rotor on ball bearings, not modelled on a specific calibre' },
  'chong-soc': { vi: 'Chân kính trục bánh lắc được giữ bằng lò xo chống sốc', en: 'Balance staff jewel held in place by a shock-absorbing spring' },
  'diem-chuong': { vi: 'Hai búa và hai thanh chuông của cơ cấu điểm chuông', en: 'Two hammers and two wire gongs of a striking mechanism' },
  'chong-nuoc': { vi: 'Đồng hồ vành xoay với các giọt nước đọng trên mặt kính', en: 'Watch with a rotating bezel and water droplets on the crystal' },
  'hien-thi-ngay': { vi: 'Cửa sổ ngày hiện số 28 trên mặt số xanh lục', en: 'Date window showing 28 on a green dial' },
  'perpetual-calendar': { vi: 'Mặt số lịch vạn niên với ngày, thứ, tháng, năm nhuận và pha trăng', en: 'Perpetual calendar dial with date, day, month, leap year and moon phase' },
  'kinh-dong-ho': { vi: 'Mặt kính vòm phản chiếu ánh sáng trên mặt số đỏ rượu', en: 'Domed crystal catching the light over a burgundy dial' },
} as const;
export type KhoaAnh3d = keyof typeof MO_TA;
type BangAnh = Record<string, KhoaAnh3d>;

// Slug bài cơ chế (cả tiếng Việt lẫn tiếng Anh)
const CO_CHE: BangAnh = {
  'day-toc-banh-lac': 'day-toc-banh-lac', 'balance-and-hairspring': 'day-toc-banh-lac',
  tourbillon: 'tourbillon',
  'pha-trang': 'pha-trang', 'moon-phase': 'pha-trang',
  chronograph: 'chronograph',
  gmt: 'gmt',
  'da-quang': 'da-quang', lume: 'da-quang',
  'len-day-tu-dong': 'len-day-tu-dong', 'automatic-winding': 'len-day-tu-dong',
  'bo-may-in-house': 'bo-may', 'in-house-movements': 'bo-may',
  'ebauche-chuoi-cung-ung': 'bo-may', 'ebauche-supply-chain': 'bo-may',
  'manufacture-etablisseur': 'bo-may',
  'chuyen-dong-co': 'chuyen-dong-co', 'how-a-mechanical-watch-works': 'chuyen-dong-co',
  'tru-cot': 'tru-cot', 'power-reserve': 'tru-cot',
  'bo-thoat': 'bo-thoat', escapement: 'bo-thoat',
  'bo-thoat-dong-truc': 'bo-thoat-dong-truc', 'co-axial-escapement': 'bo-thoat-dong-truc',
  'chong-tu': 'chong-tu', 'anti-magnetism': 'chong-tu',
  'eta-sellita': 'eta-sellita',
  'chong-soc': 'chong-soc', 'shock-protection': 'chong-soc',
  'diem-chuong': 'diem-chuong', 'minute-repeater': 'diem-chuong',
  'chong-nuoc': 'chong-nuoc', 'water-resistance': 'chong-nuoc',
  'hien-thi-ngay': 'hien-thi-ngay', 'date-display': 'hien-thi-ngay',
  'perpetual-calendar': 'perpetual-calendar',
  'kinh-dong-ho': 'kinh-dong-ho', 'watch-crystals': 'kinh-dong-ho',
};

// Slug thuật ngữ trong từ điển
const TU_DIEN: BangAnh = {
  'banh-thoat': 'bo-thoat', ngua: 'bo-thoat', 'escape-wheel': 'bo-thoat', escapement: 'bo-thoat', 'pallet-fork': 'bo-thoat',
  'cau-may': 'bo-may', 'cotes-de-geneve': 'bo-may', 'vat-canh': 'bo-may', 'chan-kinh': 'bo-may', movement: 'bo-may', calibre: 'bo-may',
  bridge: 'bo-may', 'geneva-stripes': 'bo-may', anglage: 'bo-may', jewel: 'bo-may',
  'day-cot': 'tru-cot', 'thung-cot': 'tru-cot', 'power-reserve': 'tru-cot', mainspring: 'tru-cot', barrel: 'tru-cot',
  'day-toc-banh-lac': 'day-toc-banh-lac', hairspring: 'day-toc-banh-lac', vph: 'day-toc-banh-lac', 'beat-rate': 'day-toc-banh-lac',
  perlage: 'chuyen-dong-co', guilloche: 'tourbillon', tourbillon: 'tourbillon', rotor: 'len-day-tu-dong',
  chronograph: 'chronograph', gmt: 'gmt', bezel: 'gmt', 'minute-repeater': 'diem-chuong', 'perpetual-calendar': 'perpetual-calendar',
};

// Slug bài hướng dẫn
const HUONG_DAN: BangAnh = {
  'doc-va-chinh-gmt': 'gmt', 'reading-and-setting-gmt': 'gmt',
  'chinh-lich-an-toan': 'hien-thi-ngay', 'setting-the-date-safely': 'hien-thi-ngay',
  'muc-chong-nuoc': 'chong-nuoc', 'dong-ho-dung-va-dap-vao-nuoc': 'chong-nuoc', 'dung-vanh-lan': 'chong-nuoc', 'water-resistance': 'chong-nuoc',
  'hoan-thien-thu-cong-dong-ho': 'bo-may', 'movement-finishing': 'bo-may',
  'chan-kinh-nhieu-co-tot-hon': 'bo-may', 'are-more-jewels-better': 'bo-may',
  'bao-duong-dong-ho': 'chuyen-dong-co', 'mechanical-watch-servicing': 'chuyen-dong-co',
  'do-sai-so': 'day-toc-banh-lac', 'accuracy-tracking': 'day-toc-banh-lac',
  'len-day-dong-ho': 'tru-cot', 'winding-a-mechanical-watch': 'tru-cot',
  'hop-xoay-dong-ho': 'len-day-tu-dong', 'watch-winders': 'len-day-tu-dong',
};

export const anh3d = (khoa: KhoaAnh3d, lang: Lang) => ({
  src: `/images/co-che-3d/${khoa}.jpg`,
  alt: MO_TA[khoa][lang],
  nhan: NHAN_ANH_3D[lang],
  kieu: 'phai' as const,
});
const theoBang = (bang: BangAnh) => (slug: string, lang: Lang) =>
  bang[slug] ? anh3d(bang[slug], lang) : undefined;
export const anhBaiCoChe = theoBang(CO_CHE);
export const anhThuatNgu = theoBang(TU_DIEN);
export const anhHuongDan = theoBang(HUONG_DAN);
