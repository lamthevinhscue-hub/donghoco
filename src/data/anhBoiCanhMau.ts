// =============================================================================
// ẢNH BỐI CẢNH CHO TRANG MẪU ICONIC
// =============================================================================
// Khóa: slug bài mẫu; giá trị: ảnh bối cảnh có sẵn của dòng thời gian
// (public/images/timeline/<ảnh>.jpg) kèm mô tả thay thế hai ngôn ngữ.
// Mẫu không có trong bảng dùng khối mở đầu nền than chì, không có ảnh.
// Mọi ảnh ở đây là ảnh AI tái dựng: nơi hiển thị PHẢI kèm NHAN_ANH_AI.
// =============================================================================
import type { Lang } from '../i18n/ui';

export const NHAN_ANH_AI: Record<Lang, string> = {
  vi: 'Minh họa AI tái dựng — không phải ảnh tư liệu',
  en: 'AI reconstruction — not a historical photograph',
};

export interface AnhBoiCanh {
  src: string;
  alt: Record<Lang, string>;
}

const anh = (ten: string, vi: string, en: string): AnhBoiCanh => ({
  src: `/images/timeline/${ten}.jpg`,
  alt: { vi, en },
});

const thoLan = anh(
  'fifty-fathoms',
  'Hai thợ lặn bơi dưới biển, ánh nắng rọi xuống từ mặt nước',
  'Two divers swimming underwater with sunlight streaming from the surface',
);

export const anhBoiCanhMau: Record<string, AnhBoiCanh> = {
  'rolex-submariner': thoLan,
  'fifty-fathoms': thoLan,
  'omega-speedmaster': anh(
    'omega-speedmaster',
    'Phi hành gia đứng trên bề mặt Mặt Trăng, Trái Đất ở phía xa',
    'An astronaut standing on the lunar surface with Earth in the distance',
  ),
  'cartier-tank': anh(
    'trench-watch',
    'Người lính trong chiến hào thời Thế chiến thứ nhất lúc rạng sáng',
    'A soldier in a First World War trench at dawn',
  ),
  reverso: anh(
    'jlc-reverso',
    'Các tay đua polo cưỡi ngựa trên sân cỏ trong ánh chiều',
    'Polo riders on a grass field in low golden light',
  ),
  'patek-nautilus': anh(
    'patek-nautilus',
    'Ô cửa tròn bằng đồng trên tàu nhìn ra mặt biển',
    'A round brass ship porthole looking out to sea',
  ),
  'zenith-el-primero': anh(
    'automatic-chronograph-race',
    'Ba người thợ làm việc bên bàn nguội trong xưởng đồng hồ',
    'Three watchmakers working at their benches in a workshop',
  ),
};
