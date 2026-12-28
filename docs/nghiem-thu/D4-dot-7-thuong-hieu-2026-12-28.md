# D4 đợt 7 · Bản tiếng Anh cho tám thương hiệu · Vòng 1

## Phạm vi

Dịch tiêu đề, đoạn giới thiệu, toàn bộ thân bài Markdown và nhãn nguồn theo mẫu thương hiệu EN hiện hành. Giữ nguyên 25 URL nguồn và thứ tự trong từng bài. Các khối frontmatter dành riêng cho bố cục tiếng Việt, gồm dòng thời gian, bộ sưu tập, bảng đối chiếu, nhãn riêng và nhận định sưu tầm, nằm ngoài phạm vi hiển thị EN. Riêng bảng thông số ST19 và phần nhận định sưu tầm của Seagull nằm trong thân bài Markdown nên được dịch đầy đủ.

| Thương hiệu | Đường dẫn tiếng Việt | Đường dẫn tiếng Anh |
| --- | --- | --- |
| Parmigiani Fleurier | `/thuong-hieu/parmigiani-fleurier/` | `/en/brands/parmigiani-fleurier/` |
| Philippe Dufour | `/thuong-hieu/philippe-dufour/` | `/en/brands/philippe-dufour/` |
| Piaget | `/thuong-hieu/piaget/` | `/en/brands/piaget/` |
| Rado | `/thuong-hieu/rado/` | `/en/brands/rado/` |
| Richard Mille | `/thuong-hieu/richard-mille/` | `/en/brands/richard-mille/` |
| Roger Dubuis | `/thuong-hieu/roger-dubuis/` | `/en/brands/roger-dubuis/` |
| Seagull | `/thuong-hieu/seagull/` | `/en/brands/seagull/` |
| Sinn | `/thuong-hieu/sinn/` | `/en/brands/sinn/` |

## Quyết định biên tập

| Bài | Chi tiết và lý do |
| --- | --- |
| Philippe Dufour | Đoạn giới thiệu diễn đạt lời khen “những chiếc đồng hồ hoàn hảo nhất thế giới” thành “some of the most perfectly finished watches in the world”. Bản gốc đang nói về tay nghề hoàn thiện và không đưa ra tiêu chí để xếp hạng tuyệt đối mọi mặt của chiếc đồng hồ. |
| Seagull | Đoạn giới thiệu dùng “many” cho “phần lớn” vì bài gốc không đưa ra số liệu về tỷ lệ chronograph cơ giá thấp dùng ST19. |
| Seagull | Trong đoạn về giá và phần nhận định sưu tầm, “ở tầm giá thấp nhất” và “rẻ nhất thị trường” được diễn đạt là thuộc nhóm rẻ nhất và là một lựa chọn giá thấp. Bỏ ý “thường là cách duy nhất” để mua chronograph cơ mới và đổi “luôn” đắt hơn ở các hãng Thụy Sĩ thành “generally”. Bài gốc không nêu khảo sát giá trên toàn thị trường hay dữ liệu cho các ngoại lệ, và báo cáo rà soát S4 cũng đánh dấu câu về giá thấp nhất và lựa chọn duy nhất. |

Liên kết nội bộ từ “chronograph” trong bài Seagull trỏ tới mục từ EN tương ứng tại `/en/glossary/chronograph/`.

## Bàn giao

Tám bài EN mới và tám cặp đường dẫn hai chiều có dấu gạch chéo cuối trong `src/i18n/contentRoutes.ts`. Controller phụ trách build và nghiệm thu độc lập bằng Claude Code.
