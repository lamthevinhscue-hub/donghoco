// =============================================================================
// ẢNH DỰNG LẠI MẪU ICONIC — tệp /images/mau-3d/<slug mẫu>.jpg
// =============================================================================
// Dự án tự dựng 3D sau khi quan sát ảnh thật (ảnh giấy phép mở, ảnh
// báo chuyên ngành và ảnh hãng chỉ dùng để tham khảo): giữ tỷ lệ và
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
  'credor-eichi-2': {
    vi: 'Đồng hồ kiểu Eichi II: mặt trắng như sứ, cọc và kim xanh mảnh, kim giây giữa, vỏ tròn mỏng, dây da',
    en: 'Eichi II-style watch: porcelain-white dial, slim blue markers and hands, centre seconds, thin round case, leather strap',
  },
  'dufour-simplicity': {
    vi: 'Đồng hồ kiểu Simplicity: mặt trắng số La Mã, kim có vòng tròn gần mũi, giây phụ ở 6 giờ, vỏ vàng, dây da',
    en: 'Simplicity-style watch: white dial with Roman numerals, hands with a ring near the tip, small seconds at 6 o’clock, gold-coloured case, leather strap',
  },
  'fpjourne-chronometre-bleu': {
    vi: 'Đồng hồ kiểu Chronomètre Bleu: mặt xanh bóng như gương, số Ả Rập màu kem, giây phụ lệch phía 7 và 8 giờ',
    en: 'Chronomètre Bleu-style watch: mirror-polished blue dial, cream Arabic numerals, off-centre small seconds towards 7 and 8 o’clock',
  },
  'iwc-mark-xi': {
    vi: 'Đồng hồ phi công kiểu Mark XI: mặt đen, số Ả Rập trắng, tam giác ở 12 giờ, vỏ thép đơn giản',
    en: 'Mark XI-style pilot’s watch: black dial, white Arabic numerals, triangle at 12 o’clock, plain steel case',
  },
  'voutilainen-vingt-8': {
    vi: 'Đồng hồ kiểu Vingt-8: mặt khắc vân máy, kim có vòng tròn gần mũi, giây phụ ở 6 giờ, dây da',
    en: 'Vingt-8-style watch: engine-turned dial, hands with a ring near the tip, small seconds at 6 o’clock, leather strap',
  },
  'laurent-ferrier-galet-classic': {
    vi: 'Đồng hồ kiểu Galet Classic: vỏ bo tròn như viên sỏi, mặt xanh nhạt tia nắng, cọc mảnh hình giọt, giây phụ ở 6 giờ',
    en: 'Galet Classic-style watch: pebble-smooth round case, pale blue sunray dial, slender drop-shaped markers, small seconds at 6 o’clock',
  },
  'universal-geneve-polerouter': {
    vi: 'Đồng hồ kiểu Polerouter: vòng ngoài mặt số khía vân tròn, cọc nổi, kim nhọn, càng xoắn, dây da',
    en: 'Polerouter-style watch: grooved outer dial ring, applied markers, tapering hands, twisted lugs, leather strap',
  },
  'piaget-altiplano': {
    vi: 'Đồng hồ siêu mỏng kiểu Altiplano: mặt nâu sẫm tia nắng, cọc và kim rất mảnh, không kim giây, vành mỏng',
    en: 'Altiplano-style ultra-thin watch: dark brown sunray dial, very slim markers and hands, no seconds hand, narrow bezel',
  },
  'timex-marlin': {
    vi: 'Đồng hồ kiểu Marlin: mặt bạc tia nắng, số 12, 3, 6, 9 xen cọc mảnh, vỏ thép gọn, dây da',
    en: 'Marlin-style watch: silver sunray dial, 12, 3, 6 and 9 alternating with slim markers, compact steel case, leather strap',
  },
  'mido-multifort': {
    vi: 'Đồng hồ kiểu Multifort: mặt xanh sẫm dần ra mép, số 12, 3, 6, 9, thang đo ở vòng ngoài, ô ngày phía 6 giờ, dây da',
    en: 'Multifort-style watch: blue dial darkening to the edge, 12, 3, 6 and 9, outer measuring scale, date towards 6 o’clock, leather strap',
  },
  'swatch-sistem51': {
    vi: 'Đồng hồ kiểu Sistem51: vỏ và dây nhựa xanh, mặt đen với các chấm tròn nối nhau như chòm sao',
    en: 'Sistem51-style watch: blue plastic strap, black dial with dots joined like a constellation',
  },
  'h-moser-streamliner': {
    vi: 'Đồng hồ kiểu Streamliner: vỏ dáng gối bo mềm, mặt xanh lá sẫm dần ra mép, giây phụ ở 6 giờ, dây kim loại liền vỏ',
    en: 'Streamliner-style watch: softly rounded cushion case, green dial darkening to the edge, small seconds at 6 o’clock, integrated metal bracelet',
  },
  'seagull-1963': {
    vi: 'Đồng hồ bấm giờ kiểu 1963: mặt màu kem, số và cọc nổi xen kẽ, ngôi sao đỏ dưới số 12, hai mặt số phụ, kim xanh',
    en: '1963-style chronograph: cream dial, raised numerals alternating with markers, red star below 12, two sub-dials, blued hands',
  },
  'seiko-62mas': {
    vi: 'Đồng hồ lặn kiểu 62MAS: mặt xám đậm, cọc chữ nhật phát quang, vành xoay đen mảnh, ô ngày ở 3 giờ',
    en: '62MAS-style diver: dark grey dial, rectangular luminous markers, slim black rotating bezel, date at 3 o’clock',
  },
  'panerai-luminor': {
    vi: 'Đồng hồ kiểu Luminor: vỏ dáng gối, cầu khóa núm ở bên phải, mặt đen số 12, 3, 6, 9 lớn phát quang',
    en: 'Luminor-style watch: cushion case, crown-locking bridge on the right, black dial with large luminous 12, 3, 6 and 9',
  },
  'bell-ross-br-01': {
    vi: 'Đồng hồ kiểu BR 01: vỏ vuông đen với bốn vít góc, mặt tròn, số 12, 3, 6, 9 lớn như đồng hồ buồng lái',
    en: 'BR 01-style watch: square black case with four corner screws, round dial, large 12, 3, 6 and 9 like a cockpit instrument',
  },
  'franck-muller-crazy-hours': {
    vi: 'Đồng hồ kiểu Crazy Hours: vỏ cong hình thùng rượu, mười hai chữ số lớn xếp không theo thứ tự trên nền khắc vân',
    en: 'Crazy Hours-style watch: curved barrel-shaped case, twelve large numerals placed out of order on an engraved background',
  },
  'bvlgari-octo-finissimo': {
    vi: 'Đồng hồ kiểu Octo Finissimo: vỏ góc cạnh mờ, mặt đen bát giác với số 12 và 6, giây phụ lệch phía 7 và 8 giờ, dây kim loại',
    en: 'Octo Finissimo-style watch: matte faceted case, black octagonal dial with 12 and 6, off-centre small seconds towards 7 and 8 o’clock, metal bracelet',
  },
  'vc-overseas': {
    vi: 'Đồng hồ kiểu Overseas: vành thép sáu khấc, mặt xanh tia nắng, cọc nổi, ô ngày ở 3 giờ, dây kim loại liền vỏ',
    en: 'Overseas-style watch: six-notched steel bezel, blue sunray dial, applied markers, date at 3 o’clock, integrated metal bracelet',
  },
  'chanel-j12': {
    vi: 'Đồng hồ kiểu J12 bằng gốm trắng bóng: số Ả Rập đen, vòng phút bên trong, vành xoay lượn khấc, dây gốm',
    en: 'J12-style watch in glossy white ceramic: black Arabic numerals, inner minute track, scalloped rotating bezel, ceramic bracelet',
  },
  'doxa-sub-300': {
    vi: 'Đồng hồ lặn kiểu SUB 300: mặt cam, kim phút to và kim giờ nhỏ, vành hai thang đo độ sâu và phút, vỏ hình thùng',
    en: 'SUB 300-style diver: orange dial, large minute hand and small hour hand, bezel with depth and minute scales, barrel-shaped case',
  },
  'minase-horizon': {
    vi: 'Đồng hồ kiểu Horizon: vỏ vuông cạnh cong, mặt xanh với lòng tròn lõm, cọc nổi dài, ba ngày xếp dọc ở 3 giờ',
    en: 'Horizon-style watch: square case with curved sides, blue dial with a sunken circular centre, long applied markers, three stacked dates at 3 o’clock',
  },
  'longines-lindbergh': {
    vi: 'Đồng hồ đo góc giờ kiểu Lindbergh: mặt trắng số La Mã, thang độ màu xanh, đĩa giữa xoay, vành khắc 15 độ, núm lớn',
    en: 'Lindbergh-style hour angle watch: white dial with Roman numerals, blue degree scale, rotating centre disc, 15-degree engraved bezel, large crown',
  },
  'arnold-and-son-perpetual-moon': {
    vi: 'Đồng hồ kiểu Perpetual Moon: mặt trăng lớn trong cửa sổ rộng phía trên, nền xanh khắc vân sóng, vỏ vàng hồng',
    en: 'Perpetual Moon-style watch: large moon in a wide upper aperture, wave-engraved blue dial, rose-gold-coloured case',
  },
  'fc-heart-beat': {
    vi: 'Đồng hồ kiểu Heart Beat: mặt trắng số La Mã, cửa tròn ở 6 giờ lộ bánh lắc đang làm việc, kim xanh',
    en: 'Heart Beat-style watch: white dial with Roman numerals, round opening at 6 o’clock revealing the balance wheel, blued hands',
  },
  'montblanc-minerva-monopusher': {
    vi: 'Đồng hồ bấm giờ một nút kiểu Minerva: nút bấm nằm trong núm, mặt đỏ rượu, hai mặt số phụ, thang đo tốc độ, vành khía',
    en: 'Minerva-style monopusher chronograph: pusher set in the crown, burgundy dial, two sub-dials, tachymeter scale, fluted bezel',
  },
  'parmigiani-toric': {
    vi: 'Đồng hồ kiểu Toric: vành khía mịn nhiều lớp, mặt màu cát hồng mịn hạt, cọc nhỏ, giây phụ ở 6 giờ',
    en: 'Toric-style watch: finely knurled stepped bezel, grained sand-pink dial, small markers, small seconds at 6 o’clock',
  },
  'eterna-matic-1948': {
    vi: 'Đồng hồ kiểu Eterna-Matic cuối thập niên 1940: mặt bạc tia nắng, cọc mảnh, kim lá, kim giây giữa, càng cong',
    en: 'Late-1940s Eterna-Matic-style watch: silver sunray dial, slim markers, tapering hands, centre seconds, curved lugs',
  },
  'corum-golden-bridge': {
    vi: 'Đồng hồ kiểu Golden Bridge: bộ máy thanh dài màu vàng chạy dọc giữa vỏ chữ nhật trong suốt, bánh lắc ở phía trên',
    en: 'Golden Bridge-style watch: gold-coloured baguette movement running down the centre of a see-through rectangular case, balance wheel at the top',
  },
  'de-bethune-db28': {
    vi: 'Đồng hồ kiểu DB28: tấm tam giác xanh giữa mặt số, hai hộp cót lộ, tourbillon ở 6 giờ, càng rời ôm cổ tay',
    en: 'DB28-style watch: blue triangular plate at the centre, two exposed barrels, tourbillon at 6 o’clock, floating lugs',
  },
  'hublot-big-bang': {
    vi: 'Đồng hồ bấm giờ kiểu Big Bang: vành gốm đen với sáu vít, mặt khung lộ bánh răng, vỏ titan nhiều lớp, dây cao su',
    en: 'Big Bang-style chronograph: black ceramic bezel with six screws, openworked dial showing the wheels, layered titanium case, rubber strap',
  },
  'girard-perregaux-tourbillon-ba-cau': {
    vi: 'Đồng hồ kiểu Tourbillon Ba Cầu: ba cầu vàng mũi tên song song, hộp cót ở trên, tourbillon ở 6 giờ, vỏ vàng hồng',
    en: 'Three Bridges tourbillon-style watch: three parallel arrow-shaped gold bridges, barrel at the top, tourbillon at 6 o’clock, rose-gold-coloured case',
  },
  'greubel-double-tourbillon': {
    vi: 'Đồng hồ kiểu Double Tourbillon 30°: mặt than chì, lồng tourbillon nghiêng nằm trong lồng lớn ở 6 giờ, chỉ báo cót hình quạt',
    en: 'Double Tourbillon 30°-style watch: anthracite dial, inclined tourbillon cage inside a larger cage at 6 o’clock, fan-shaped power reserve',
  },
  freak: {
    vi: 'Đồng hồ kiểu Freak: cụm máy bay quay trên nền xanh và tự chỉ phút bằng mũi tên trắng, mũi chỉ giờ gắn trên đĩa, không có núm',
    en: 'Freak-style watch: flying movement turning over a blue dial and pointing to the minutes with a white arrow, hour pointer on the disc, no crown',
  },
  'mbf-horological-machine-1': {
    vi: 'Đồng hồ kiểu HM1: vỏ hai vòng tròn giao nhau, mặt giờ bên trái, mặt phút bên phải, tourbillon nổi ở giữa',
    en: 'HM1-style watch: case of two overlapping circles, hours on the left, minutes on the right, raised tourbillon in the centre',
  },
  'richard-mille-rm-001': {
    vi: 'Đồng hồ kiểu RM 001: vỏ hình thùng rượu với vít chìm trên vành, bộ máy khung trên nền đen, tourbillon ở 6 giờ',
    en: 'RM 001-style watch: barrel-shaped case with recessed bezel screws, skeletonised movement on a black plate, tourbillon at 6 o’clock',
  },
  'urwerk-ur-105': {
    vi: 'Đồng hồ kiểu UR-105: bốn khối vệ tinh mang số giờ quay quanh trục, khối đang ở dưới chỉ vào cung phút từ 0 đến 60',
    en: 'UR-105-style watch: four satellites carrying the hour numerals around a central axis, the lowest one pointing to a 0 to 60 minute arc',
  },
  'hajime-asaoka-project-t': {
    vi: 'Đồng hồ kiểu Project T: mặt đen bóng nhiều bậc, vòng phút màu bạc, tourbillon ở 6 giờ dưới cầu thẳng có ổ bi',
    en: 'Project T-style watch: stepped glossy black dial, silver minute ring, tourbillon at 6 o’clock under a straight bridge with a ball bearing',
  },
  'patek-philippe-grandmaster-chime': {
    vi: 'Đồng hồ kiểu Grandmaster Chime: mặt giờ màu đen với mặt số phụ ở 12 giờ, vòng ngày và tuần trăng ở 6 giờ, hai thang trữ cót, thân vỏ khắc vân',
    en: 'Grandmaster Chime-style watch: black time-side dial with a sub-dial at 12 o’clock, date ring and moon phase at 6 o’clock, two power gauges, engraved case band',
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
  credor: 'credor-eichi-2',
  'philippe-dufour': 'dufour-simplicity',
  'fp-journe': 'fpjourne-chronometre-bleu',
  iwc: 'iwc-mark-xi',
  voutilainen: 'voutilainen-vingt-8',
  'laurent-ferrier': 'laurent-ferrier-galet-classic',
  'universal-geneve': 'universal-geneve-polerouter',
  piaget: 'piaget-altiplano',
  timex: 'timex-marlin',
  mido: 'mido-multifort',
  swatch: 'swatch-sistem51',
  'h-moser': 'h-moser-streamliner',
  seagull: 'seagull-1963',
  seiko: 'seiko-62mas',
  panerai: 'panerai-luminor',
  'bell-and-ross': 'bell-ross-br-01',
  'franck-muller': 'franck-muller-crazy-hours',
  bvlgari: 'bvlgari-octo-finissimo',
  'vacheron-constantin': 'vc-overseas',
  chanel: 'chanel-j12',
  doxa: 'doxa-sub-300',
  minase: 'minase-horizon',
  longines: 'longines-lindbergh',
  'arnold-and-son': 'arnold-and-son-perpetual-moon',
  'frederique-constant': 'fc-heart-beat',
  montblanc: 'montblanc-minerva-monopusher',
  'parmigiani-fleurier': 'parmigiani-toric',
  eterna: 'eterna-matic-1948',
  corum: 'corum-golden-bridge',
  'de-bethune': 'de-bethune-db28',
  hublot: 'hublot-big-bang',
  'girard-perregaux': 'girard-perregaux-tourbillon-ba-cau',
  'greubel-forsey': 'greubel-double-tourbillon',
  'ulysse-nardin': 'freak',
  'mb-and-f': 'mbf-horological-machine-1',
  'richard-mille': 'richard-mille-rm-001',
  urwerk: 'urwerk-ur-105',
  'hajime-asaoka': 'hajime-asaoka-project-t',
};

export const anhMau3d = (slug: string, lang: Lang): AnhMoDau | undefined =>
  MO_TA[slug] && {
    src: `/images/mau-3d/${slug}.jpg`,
    alt: MO_TA[slug][lang],
    nhan: NHAN_MAU_3D[lang],
    kieu: 'phai',
  };
export const anhThuongHieu = (slug: string, lang: Lang): AnhMoDau | undefined => anhMau3d(THUONG_HIEU[slug] ?? '', lang);
