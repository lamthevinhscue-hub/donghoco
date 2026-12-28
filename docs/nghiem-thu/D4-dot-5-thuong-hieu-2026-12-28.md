# D4 đợt 5 · Bản tiếng Anh cho tám thương hiệu · Vòng 1

## Phạm vi

Dịch tiêu đề, đoạn giới thiệu, toàn bộ thân bài Markdown và nhãn nguồn theo mẫu thương hiệu EN hiện hành. Giữ nguyên 29 URL nguồn theo thứ tự của từng bài gốc. Các khối frontmatter riêng của bố cục tiếng Việt, gồm dòng thời gian, bộ sưu tập, bảng đối chiếu, nhãn riêng và nhận định sưu tầm, nằm ngoài phạm vi hiển thị EN.

| Thương hiệu | Đường dẫn tiếng Việt | Đường dẫn tiếng Anh |
| --- | --- | --- |
| Greubel Forsey | `/thuong-hieu/greubel-forsey/` | `/en/brands/greubel-forsey/` |
| H. Moser & Cie | `/thuong-hieu/h-moser/` | `/en/brands/h-moser/` |
| Hajime Asaoka | `/thuong-hieu/hajime-asaoka/` | `/en/brands/hajime-asaoka/` |
| Hamilton | `/thuong-hieu/hamilton/` | `/en/brands/hamilton/` |
| Hublot | `/thuong-hieu/hublot/` | `/en/brands/hublot/` |
| Junghans | `/thuong-hieu/junghans/` | `/en/brands/junghans/` |
| Laurent Ferrier | `/thuong-hieu/laurent-ferrier/` | `/en/brands/laurent-ferrier/` |
| MB&F | `/thuong-hieu/mb-and-f/` | `/en/brands/mb-and-f/` |

## Quyết định biên tập

| Bài | Chi tiết và lý do |
| --- | --- |
| H. Moser & Cie | Giới hạn thông tin nung ít nhất 12 lần ở trên 800 độ trong đoạn giới thiệu vào mặt số fumé Grand Feu, đúng đối tượng được mô tả ở thân bài. Giữ cách ghi “degrees” vì bài Việt không nêu thang nhiệt độ. Tách năm thành lập 1828 khỏi mô tả hãng độc lập hiện nay vì bài gốc không trình bày lịch sử sở hữu để xác định tính liên tục của trạng thái đó. |
| Hajime Asaoka | Bỏ dẫn chiếu “ở bảng đối chiếu” vì bố cục EN không hiển thị bảng. Giữ phần so sánh trong thân bài với Philippe Dufour, F.P. Journe và Greubel Forsey. |
| Hamilton | Gắn thông tin xuất hiện trong hàng trăm bộ phim với thương hiệu trong đoạn giới thiệu, theo phạm vi nêu rõ ở thân bài. Đổi tiêu đề “Calibre in-house tiêu biểu” thành “Signature calibre” vì đoạn ngay bên dưới nói Hamilton chọn và tinh chỉnh bộ máy trong Swatch Group và nêu nền ETA 2824-2 của H-10. |
| Junghans | Gắn năm 1903 với mốc trở thành một trong những nhà sản xuất đồng hồ lớn nhất thế giới. Frontmatter ghi năm thành lập là 1861 và dòng thời gian xác nhận đây là hai mốc riêng. Thân bài EN giữ Schramberg là nơi thành lập và giữ mốc thập niên 1960 ở đoạn về thiết kế Max Bill. |
| MB&F | Gắn danh xưng “phòng thí nghiệm ý niệm đồng hồ đầu tiên trên thế giới” với lời tự giới thiệu của MB&F ở cả đoạn giới thiệu và thân bài, theo cách thân bài Việt mô tả đây là cách hãng tự gọi. |

## Bàn giao

Tám bài EN mới và tám cặp đường dẫn hai chiều có dấu gạch chéo cuối trong `src/i18n/contentRoutes.ts`. Controller phụ trách build và nghiệm thu độc lập bằng Claude Code.
