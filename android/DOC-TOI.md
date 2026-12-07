# App Android "Học chữ Khmer"

Thư mục này gói bản web ở thư mục gốc (`index.html`, `assets/`, `data/`) thành một app Android chạy không cần mạng. App không xin quyền nào. Tiến độ học được lưu trong app.

## Cài lên điện thoại

1. Chép file `hoc-chu-khmer.apk` sang điện thoại (Zalo, Google Drive hoặc cáp USB).
2. Mở file trên điện thoại và bấm Cài đặt. Lần đầu, Android sẽ hỏi cho phép cài app từ nguồn này; hãy cho phép.
3. Nếu Play Protect cảnh báo app chưa được biết đến, chọn "Vẫn cài đặt".

## Dựng lại APK khi web thay đổi

Chuẩn bị một lần: cài [Android Studio](https://developer.android.com/studio), mở nó một lần để nó tải Android SDK.

Mỗi lần cần bản mới: bấm đúp `dung-apk.bat`. Sau vài phút, file `hoc-chu-khmer.apk` trong thư mục này được thay bằng bản mới. Cài đè lên app cũ, tiến độ học vẫn còn.

## Chìa khoá ký app

`hoc-chu-khmer.jks` và `keystore.properties` là chìa khoá ký app. Hãy giữ kỹ và đừng đưa lên GitHub (file `.gitignore` đã chặn sẵn). Nếu mất chìa khoá, bản APK mới sẽ không cài đè được lên app cũ, phải gỡ app cũ trước và mất tiến độ học.

## Ghi chú kỹ thuật

- Mã app: `app/src/main/java/.../MainActivity.java`, một WebView mở web từ `assets/www` trong app.
- Tên gói: `io.github.thanhsangchess.hocchukhmer`. Chạy được từ Android 7.0.
- Khi ra bản mới, có thể tăng `versionCode` và `versionName` trong `app/build.gradle`.
