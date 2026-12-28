# D4 đợt 1 · Bản tiếng Anh cho tám thương hiệu

Ngày 28/12/2026. Đã hoàn thành bản dịch và kiểm tra trên bản build cục bộ. Hồ sơ này ghi kết quả thi công để phục vụ nghiệm thu và phát hành.

| Bản tiếng Anh | Bài mẫu tiếng Anh liên quan |
| --- | --- |
| `/en/brands/iwc/` | IWC Mark XI |
| `/en/brands/jaeger-lecoultre/` | Reverso |
| `/en/brands/audemars-piguet/` | Royal Oak |
| `/en/brands/ulysse-nardin/` | Freak |
| `/en/brands/zenith/` | Zenith El Primero |
| `/en/brands/longines/` | — |
| `/en/brands/tudor/` | — |
| `/en/brands/grand-seiko/` | — |

## Phạm vi biên tập

- Dịch phần bài chính và thông tin hiển thị theo bố cục thương hiệu tiếng Anh hiện có. Các khối dữ liệu giàu nội dung như timeline, so sánh và nhận định nhà sưu tầm hiện sử dụng ở bố cục tiếng Việt.
- Giữ thứ tự và địa chỉ của toàn bộ 39 nguồn, dịch nhãn nguồn khi cần. Giữ bản tiếng Việt nguyên vẹn.
- Bài tiếng Anh của Audemars Piguet lược bỏ tuyên bố kỷ lục năm 1882. Biên bản nghiệm thu vòng 1 ghi nhận mốc này mâu thuẫn với tài liệu lịch sử do hãng công bố. Bài cũng lược bỏ dự báo Jules Audemars sẽ trở lại và khẳng định AP tự làm toàn bộ bộ máy vì bài gốc chưa dẫn nguồn đủ cụ thể cho hai nhận định này.
- Bài Jaeger-LeCoultre giữ mã calibre, lược bỏ mô tả riêng về 925, 381 và 770 để tiếp tục đối chiếu nguồn theo từng mẫu khi biên tập bản gốc.
- Bài Zenith giữ tần số 36.000 nhịp/giờ (5 Hz) và bỏ tỷ lệ so sánh. Bản dịch vòng 1 thêm mốc 4 Hz nhưng ghép với tỷ lệ gấp 1,5, trong khi 5 chia 4 bằng 1,25.
- Sau nghiệm thu vòng 1, đã khôi phục thông tin COSC và đối tượng so sánh Rolex ở Tudor, phạm vi thị trường thứ cấp ở Audemars Piguet, cùng các chi tiết bị lược ở Ulysse Nardin, Jaeger-LeCoultre, Grand Seiko, Zenith và IWC. Đợt sửa giữ nguyên bài Việt.

## Kết quả kiểm tra

- Đạt `npm run build`, bao gồm `npm run check`. Astro check ghi 0 lỗi, 0 cảnh báo và 7 gợi ý. Vite vẫn ghi cảnh báo kích thước gói JavaScript.
- Cả 16 trang trong tám cặp VI/EN có canonical đúng theo trang, hreflang hai chiều, x-default, nút chuyển ngôn ngữ và địa chỉ trong sitemap. Cả tám bài có liên kết từ trang danh mục thương hiệu EN.
- Năm cặp thương hiệu và mẫu tiêu biểu ở trên có liên kết hai chiều trong HTML tiếng Anh.
- Build sau khi sửa vòng 1 thoát mã 0. Đã kiểm tra lại canonical, hreflang, x-default, nút chuyển ngôn ngữ và sitemap trên 16 trang. Bộ kiểm liên kết quét 368 trang HTML và 28.148 lượt liên kết, không phát hiện liên kết nội bộ hỏng. Đủ 39 URL nguồn, giữ nguyên địa chỉ và thứ tự.
- Kết quả D4 tăng từ 9 lên 17 trên 73 thương hiệu. Còn 56 bài thuộc các đợt tiếp theo.

Trạng thái sau khi sửa là chờ Claude Code nghiệm thu vòng 2. Chưa commit hoặc push. Đã kiểm địa chỉ nguồn so với bài VI. Việc kiểm lại nội dung từng nguồn và kiểm tra website sau phát hành nằm ngoài lượt build này.
