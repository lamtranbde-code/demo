# Iris Garden — theo dõi giá căn hộ 2024–2026

Dashboard tĩnh trên GitHub Pages. Mở `index.html` bằng trình duyệt, không cần cài đặt hay API. Dữ liệu lưu tại `data.js`; hiển thị và bộ lọc nằm tại `app.js`.

## Dữ liệu

- Snapshot ngày 30/12/2026: Batdongsan.com.vn hiển thị 57,9–76,7 triệu đồng/m², giảm 29,8% trong một năm, 86 tin rao.
- Các mốc tháng 7–12/2024, tháng 8–12/2025, tháng 12/2026: 21 dòng mẫu có liên kết nguồn. Khi tin là quỹ nhiều căn, lấy khoảng giá nêu rõ cho diện tích cụ thể, không giả định số lượng căn độc lập.
- Bộ Xây dựng Q4/2024: khoảng 68 triệu đồng/m², mốc tham chiếu độc lập.
- Lịch sử quý yêu cầu đăng nhập. Không có dữ liệu giá giao dịch, không nội suy hoặc dự đoán. Khoảng min/max quan sát và trung điểm không phải thống kê thị trường.
- Dòng OneDay dùng diện tích hiển thị 134 m² (tiêu đề ghi 134,6 m²). Giá trên tin được chụp tại thời điểm kiểm tra; nội dung có thể thay đổi sau đó.

## Chạy thử

Mở trực tiếp `index.html` hoặc chạy:

```sh
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000.

## GitHub Pages

Remote đã thiết lập là `git@github.com:lamtranbde-code/demo.git`.

```sh
git add index.html data.js app.js README.md
git commit -m "Add Iris Garden price dashboard"
git push -u origin main
```

Trên GitHub, mở repo **demo**, vào Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → /(root) → Save. Đợi deploy thành công rồi mở https://lamtranbde-code.github.io/demo/. Nếu repo private và gói GitHub không hỗ trợ Pages private, cần xử lý quyền hoặc lựa chọn hosting khác.

Có thể chỉnh sửa `data.js` để bổ sung những mốc lịch sử đã kiểm chứng. Không thêm thông tin cá nhân hay dữ liệu yêu cầu đăng nhập vào repo công khai.
