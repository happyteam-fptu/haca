# Đăng lại Haca lên App Store

## Chạy trên máy

    npm install
    npx expo run:ios

Thư mục `ios/` và `android/` được sinh ra từ `app.json`, không commit.

## Build và nộp

Cách 1, EAS (build trên đám mây):

    npx eas-cli build -p ios --profile production
    npx eas-cli submit -p ios --latest

Số build lưu trên EAS. Nếu App Store Connect báo trùng số build, đặt lại bằng
`npx eas-cli build:version:set -p ios`.

Cách 2, Xcode: `npx expo prebuild -p ios`, mở `ios/Haca.xcworkspace`, chọn
Product > Archive rồi Distribute App.

## Cần làm trong App Store Connect

- Tạo phiên bản 1.1.0.
- Đưa `docs/privacy.md` lên một URL công khai và điền vào Privacy Policy URL.
  Domain policies.haca.me cũ không còn truy cập được.
- Điền Support URL còn hoạt động.
- App Privacy: chọn "Data Not Collected".
- Chụp lại ảnh màn hình iPhone và iPad.
- Cập nhật mô tả, bỏ phần nói về đăng nhập, lớp SE1741, nghe nhạc chung.
- App Review: ghi rõ không cần tài khoản.

Mô tả gợi ý:

> Haca là sổ tay học tập gọn nhẹ: ghi bài tập và hạn nộp, sắp thời khóa biểu
> theo tuần, lưu sinh nhật bạn bè và nhận nhắc nhở. Không cần tài khoản, dữ
> liệu chỉ nằm trên thiết bị của bạn.

What's New:

> Giao diện mới, dùng được không cần đăng nhập. Thêm quản lý bài tập, thời
> khóa biểu, sinh nhật và nhắc nhở.
