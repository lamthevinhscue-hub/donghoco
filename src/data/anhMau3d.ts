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
  'rolex-submariner': {
    vi: 'Đồng hồ lặn kiểu Submariner: mặt đen, cọc tròn phát quang, vành xoay đen khắc số 10 đến 50, dây thép',
    en: 'Submariner-style dive watch: black dial, round luminous markers, black rotating bezel marked 10 to 50, steel bracelet',
  },
  'rolex-gmt-master': {
    vi: 'Đồng hồ hai múi giờ kiểu GMT-Master: vành 24 giờ nửa xanh nửa đỏ, mặt đen, kim 24 giờ màu đỏ, ô ngày ở 3 giờ',
    en: 'GMT-Master-style watch: half-blue, half-red 24-hour bezel, black dial, red 24-hour hand, date at 3 o’clock',
  },
  'royal-oak': {
    vi: 'Đồng hồ thép kiểu Royal Oak: vành bát giác với tám vít lục giác, mặt xanh vân ô vuông nổi, dây liền vỏ',
    en: 'Royal Oak-style steel watch: octagonal bezel with eight hexagonal screws, blue dial with raised square pattern, integrated bracelet',
  },
  'audemars-piguet-royal-oak-perpetual-calendar': {
    vi: 'Đồng hồ lịch vạn niên kiểu Royal Oak: vỏ màu vàng, vành bát giác tám vít, mặt xanh với ba mặt số lịch và cửa sổ tuần trăng',
    en: 'Royal Oak-style perpetual calendar: gold-coloured case, octagonal bezel with eight screws, blue dial with three calendar sub-dials and a moon phase',
  },
  'reverso': {
    vi: 'Đồng hồ chữ nhật kiểu Reverso: ba gờ ngang ở hai đầu vỏ, mặt xanh tia, cọc mảnh, dây da xanh',
    en: 'Reverso-style rectangular watch: three horizontal ridges at each end of the case, blue sunray dial, slim markers, blue leather strap',
  },
  'monaco': {
    vi: 'Đồng hồ bấm giờ vuông kiểu Monaco: mặt xanh, hai mặt số phụ trắng hình vuông bo góc, kim bấm giờ đỏ, núm bên trái',
    en: 'Monaco-style square chronograph: blue dial, two white rounded-square sub-dials, red chronograph hand, crown on the left',
  },
  'breitling-navitimer': {
    vi: 'Đồng hồ bấm giờ kiểu Navitimer: vành thước tính tròn trắng và đen, ba mặt số phụ trắng trên mặt đen, mép vành hạt tròn',
    en: 'Navitimer-style chronograph: black and white circular slide rule, three white sub-dials on a black dial, beaded bezel edge',
  },
  'breguet-type-xx': {
    vi: 'Đồng hồ bấm giờ phi công kiểu Type XX: mặt đen chữ số lớn phát quang, ba mặt số phụ, vành thép khắc số, dây da đen',
    en: 'Type XX-style pilot’s chronograph: black dial with large luminous numerals, three sub-dials, engraved steel bezel, black leather strap',
  },
  'nomos-tangente': {
    vi: 'Đồng hồ kiểu Tangente: mặt trắng, chữ số chẵn xen vạch mảnh, kim xanh, kim giây nhỏ ở 6 giờ, càng thẳng mảnh',
    en: 'Tangente-style watch: white dial, even numerals alternating with thin lines, blued hands, small seconds at 6 o’clock, slim straight lugs',
  },
  'junghans-max-bill': {
    vi: 'Đồng hồ kiểu max bill: mặt trắng ngà với vòng số giờ và vòng số phút, vạch mảnh dài, kim thẳng đen, dây da nâu',
    en: 'max bill-style watch: off-white dial with hour and minute numeral rings, long thin markers, straight black hands, brown leather strap',
  },
  'tudor-black-bay': {
    vi: 'Đồng hồ lặn kiểu Black Bay: mặt đen, kim giờ hình bông tuyết, cọc viền màu vàng, vành xoay đen, dây thép',
    en: 'Black Bay-style dive watch: black dial, snowflake-shaped hour hand, gilt-edged markers, black rotating bezel, steel bracelet',
  },
  'zenith-el-primero': {
    vi: 'Đồng hồ bấm giờ kiểu El Primero A384: vỏ thép nhiều cạnh, mặt sáng với ba mặt số phụ đen, kim bấm giờ đỏ, ô ngày ở giữa 4 và 5 giờ',
    en: 'El Primero A384-style chronograph: angular steel case, light dial with three black sub-dials, red chronograph hand, date between 4 and 5 o’clock',
  },
  'rado-diastar': {
    vi: 'Đồng hồ kiểu DiaStar: vành kim loại bóng hình bầu dục bao quanh mặt tròn màu xám, ô ngày ở 3 giờ, dây kim loại mắt nhỏ',
    en: 'DiaStar-style watch: polished oval metal bezel around a round grey dial, date at 3 o’clock, small-link metal bracelet',
  },
  'tissot-prx': {
    vi: 'Đồng hồ kiểu PRX: vỏ thép liền dây, vành tròn bóng, mặt trắng bạc, cọc và kim màu vàng hồng, ô ngày ở 3 giờ',
    en: 'PRX-style watch: steel case with integrated bracelet, round polished bezel, silver-white dial, rose-coloured markers and hands, date at 3 o’clock',
  },
  'hamilton-ventura': {
    vi: 'Đồng hồ kiểu Ventura: vỏ hình khiên bất đối xứng màu vàng, mặt đen, vạch giờ có mũi tên, dây da đen',
    en: 'Ventura-style watch: asymmetrical shield-shaped gold-coloured case, black dial, arrow-tipped hour lines, black leather strap',
  },
  'oris-aquis-depth-gauge': {
    vi: 'Đồng hồ lặn kiểu Aquis Depth Gauge: thang đo độ sâu màu vàng chanh quanh mặt đen, vành xoay đen, dây cao su',
    en: 'Aquis Depth Gauge-style dive watch: lime-yellow depth scale around a black dial, black rotating bezel, rubber strap',
  },
  'glashuette-seaq': {
    vi: 'Đồng hồ lặn kiểu SeaQ: mặt đen, chữ số và cọc màu kem, vành xoay đen, ô ngày ở 3 giờ, dây vải xám',
    en: 'SeaQ-style dive watch: black dial, cream numerals and markers, black rotating bezel, date at 3 o’clock, grey fabric strap',
  },
  'fifty-fathoms': {
    vi: 'Đồng hồ lặn kiểu Fifty Fathoms: mặt đen với cọc tròn và cọc chữ nhật màu kem, vành xoay đen ghi 15, 30, 45, dây vải',
    en: 'Fifty Fathoms-style dive watch: black dial with cream round and rectangular markers, black rotating bezel marked 15, 30, 45, fabric strap',
  },
  'grand-seiko-snowflake': {
    vi: 'Đồng hồ kiểu Snowflake: mặt trắng có vân tuyết, cọc và kim vát cạnh, kim giây xanh, báo năng lượng trên mặt số, dây thép',
    en: 'Snowflake-style watch: white snow-textured dial, faceted markers and hands, blue seconds hand, power-reserve indicator on the dial, steel bracelet',
  },
  'orient-bambino': {
    vi: 'Đồng hồ kiểu Bambino: mặt trắng bạc, cọc hình nêm, kim lá mảnh, ô ngày ở 3 giờ, dây da nâu',
    en: 'Bambino-style watch: silver-white dial, wedge markers, slim faceted hands, date at 3 o’clock, brown leather strap',
  },
  'stowa-flieger': {
    vi: 'Đồng hồ phi công kiểu Flieger: mặt đen, chữ số lớn phát quang, tam giác với hai chấm ở 12 giờ, kim xanh, dây da nâu đinh tán',
    en: 'Flieger-style pilot’s watch: black dial, large luminous numerals, triangle with two dots at 12 o’clock, blued hands, riveted brown leather strap',
  },
  'lange-1': {
    vi: 'Đồng hồ kiểu Lange 1: mặt giờ phút lệch trái, ô ngày lớn hai cửa sổ, kim giây nhỏ và kim báo năng lượng ở bên phải, vỏ màu vàng hồng',
    en: 'Lange 1-style watch: hour and minute dial set to the left, large two-window date, small seconds and power-reserve hand on the right, rose-coloured case',
  },
  'vostok-amphibia': {
    vi: 'Đồng hồ lặn kiểu Amphibia: mặt xanh đậm, vành thép có chấm đỏ và đen xen khe dài, kim giây đỏ, dây vải',
    en: 'Amphibia-style dive watch: dark blue dial, steel bezel with red and black dots between long slots, red seconds hand, fabric strap',
  },
  'carl-f-bucherer-manero-peripheral': {
    vi: 'Đồng hồ kiểu Manero Peripheral: vỏ màu vàng hồng, mặt đen, cọc mũi nhọn, kim giây nhỏ ở 6 giờ, ô ngày ở 3 giờ',
    en: 'Manero Peripheral-style watch: rose-coloured case, black dial, pointed markers, small seconds at 6 o’clock, date at 3 o’clock',
  },
  'chopard-luc': {
    vi: 'Đồng hồ hai múi giờ kiểu L.U.C: mặt đen, vòng 24 giờ nửa trắng nửa cam, kim múi giờ màu cam, hai núm vặn bên phải',
    en: 'L.U.C-style dual-time watch: black dial, 24-hour ring in white and orange, orange second-time-zone hand, two crowns on the right',
  },
  'baume-mercier-riviera': {
    vi: 'Đồng hồ bấm giờ kiểu Riviera: vành thép mười hai cạnh với bốn vít, mặt đen số La Mã, ba mặt số phụ',
    en: 'Riviera-style chronograph: twelve-sided steel bezel with four screws, black dial with Roman numerals, three sub-dials',
  },
  'roger-dubuis-excalibur': {
    vi: 'Đồng hồ lộ cơ kiểu Excalibur: cầu hình ngôi sao, bánh răng rỗng nan, vành khía màu than, kim mũi viền đỏ',
    en: 'Excalibur-style skeleton watch: star-shaped bridge, spoked wheels, notched carbon-coloured bezel, red-edged hand tips',
  },
};

// Trang thương hiệu mượn ảnh mẫu tiêu biểu của chính hãng đó
const THUONG_HIEU: Record<string, string> = {
  omega: 'omega-speedmaster',
  cartier: 'cartier-tank',
  'patek-philippe': 'patek-nautilus',
  rolex: 'rolex-submariner',
  'audemars-piguet': 'royal-oak',
  'jaeger-lecoultre': 'reverso',
  'tag-heuer': 'monaco',
  breitling: 'breitling-navitimer',
  breguet: 'breguet-type-xx',
  'nomos-glashuette': 'nomos-tangente',
  junghans: 'junghans-max-bill',
  tudor: 'tudor-black-bay',
  zenith: 'zenith-el-primero',
  rado: 'rado-diastar',
  tissot: 'tissot-prx',
  hamilton: 'hamilton-ventura',
  oris: 'oris-aquis-depth-gauge',
  'glashuette-original': 'glashuette-seaq',
  blancpain: 'fifty-fathoms',
  'grand-seiko': 'grand-seiko-snowflake',
  orient: 'orient-bambino',
  stowa: 'stowa-flieger',
  'a-lange-soehne': 'lange-1',
  vostok: 'vostok-amphibia',
  'carl-f-bucherer': 'carl-f-bucherer-manero-peripheral',
  chopard: 'chopard-luc',
  'baume-et-mercier': 'baume-mercier-riviera',
  'roger-dubuis': 'roger-dubuis-excalibur',
};

export const anhMau3d = (slug: string, lang: Lang): AnhMoDau | undefined =>
  MO_TA[slug] && {
    src: `/images/mau-3d/${slug}.jpg`,
    alt: MO_TA[slug][lang],
    nhan: NHAN_MAU_3D[lang],
    kieu: 'phai',
  };
export const anhThuongHieu = (slug: string, lang: Lang): AnhMoDau | undefined => anhMau3d(THUONG_HIEU[slug] ?? '', lang);
