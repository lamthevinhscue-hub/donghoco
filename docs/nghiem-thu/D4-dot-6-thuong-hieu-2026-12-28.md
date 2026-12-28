# D4 đợt 6 · Bản tiếng Anh cho tám thương hiệu · Vòng 1

## Phạm vi

Dịch tiêu đề, đoạn giới thiệu, toàn bộ thân bài Markdown và nhãn nguồn theo mẫu thương hiệu EN hiện hành. Giữ nguyên 28 URL nguồn và thứ tự của chúng trong từng bài. Các khối frontmatter dành riêng cho bố cục tiếng Việt, gồm dòng thời gian, bộ sưu tập, bảng đối chiếu, nhãn riêng và nhận định sưu tầm, nằm ngoài phạm vi hiển thị EN.

| Thương hiệu | Đường dẫn tiếng Việt | Đường dẫn tiếng Anh |
| --- | --- | --- |
| Mido | `/thuong-hieu/mido/` | `/en/brands/mido/` |
| Minase | `/thuong-hieu/minase/` | `/en/brands/minase/` |
| Montblanc | `/thuong-hieu/montblanc/` | `/en/brands/montblanc/` |
| Mühle-Glashütte | `/thuong-hieu/muehle-glashuette/` | `/en/brands/muehle-glashuette/` |
| NOMOS Glashütte | `/thuong-hieu/nomos-glashuette/` | `/en/brands/nomos-glashuette/` |
| Orient | `/thuong-hieu/orient/` | `/en/brands/orient/` |
| Oris | `/thuong-hieu/oris/` | `/en/brands/oris/` |
| Panerai | `/thuong-hieu/panerai/` | `/en/brands/panerai/` |

## Quyết định biên tập

| Bài | Chi tiết và lý do |
| --- | --- |
| Mido | Đoạn giới thiệu dùng “included” cho các mẫu vỏ lấy cảm hứng từ lưới tản nhiệt vì thân bài chỉ xác nhận hãng từng làm các mẫu như vậy. Đoạn Ocean Star giới hạn tác dụng của vỏ liền khối vào việc loại bỏ đường nước có thể lọt qua mối ghép nắp lưng, đúng với cơ chế nêu trong bài gốc. |
| Montblanc | Gắn năm 1858 trực tiếp với khởi đầu của xưởng Minerva ở Villeret để giữ rõ mốc thời gian thuộc về xưởng mà Montblanc kế thừa. |
| NOMOS Glashütte | Diễn đạt con số mười một calibre và DUW 4601 theo thứ tự phát triển. Bài gốc xác định DUW 4601 là calibre thứ mười hai, nên câu dịch giữ mốc này mà không biến con số mười một thành tổng số hiện tại. |
| Orient | Dùng “little financial risk” cho nhận định “không có rủi ro gì” vì đoạn gốc chỉ nêu giá thấp làm cơ sở cho nhận định. Giữ phạm vi người mới chơi ở Việt Nam. |

## Bàn giao

Tám bài EN mới và tám cặp đường dẫn hai chiều có dấu gạch chéo cuối trong `src/i18n/contentRoutes.ts`. Controller phụ trách build và nghiệm thu độc lập bằng Claude Code.
