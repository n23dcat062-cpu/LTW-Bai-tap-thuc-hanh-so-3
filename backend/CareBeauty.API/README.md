# Bài tập thực hành số 3 – CareBeauty

## Giới thiệu

Website bán sản phẩm chăm sóc cá nhân CareBeauty, được phát triển từ bài thực hành số 1 và số 2, bổ sung chức năng đăng ký, đăng nhập và quản lý trạng thái người dùng.

## Công nghệ sử dụng

- ReactJS và Vite
- ASP.NET Core Web API .NET 10
- SQL Server
- Entity Framework Core
- Axios
- React Context API
- Local Storage
- JWT Authentication
- PasswordHasher

## Chức năng

- Đăng ký tài khoản bằng email và mật khẩu.
- Validate dữ liệu tại Frontend và Backend.
- Kiểm tra email trùng lặp.
- Băm mật khẩu trước khi lưu vào database.
- Đăng nhập bằng thông tin tài khoản trong SQL Server.
- Quản lý trạng thái người dùng bằng React Context.
- Duy trì đăng nhập bằng Local Storage và xác minh JWT.
- Hiển thị thông tin tài khoản và đăng xuất.
- Kế thừa các chức năng sản phẩm, giỏ hàng và thanh toán demo của bài trước.

## Hướng dẫn chạy

### Backend

Di chuyển đến backend/CareBeauty.API.

Thực hiện:

- dotnet restore
- dotnet user-secrets init
- dotnet user-secrets set "Jwt:Key" "YOUR_RANDOM_SECRET_KEY"
- dotnet ef database update
- dotnet run --urls "http://localhost:5165"

Thay YOUR_RANDOM_SECRET_KEY bằng khóa ngẫu nhiên có độ dài ít nhất 32 byte. Kiểm tra tên SQL Server trong appsettings.json trước khi chạy.

### Frontend

Di chuyển đến thư mục frontend.

Thực hiện:

- npm install
- npm run dev

## Database

CareBeautyDB_BTH3

Các bảng chính:

- Users
- Products
- __EFMigrationsHistory

## API xác thực

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/auth/register | Đăng ký |
| POST | /api/auth/login | Đăng nhập |
| GET | /api/auth/me | Thông tin tài khoản |

## Lưu ý

Dự án phục vụ học tập và thử nghiệm trên localhost. Việc lưu JWT trong Local Storage và tự cấp token không được xem là kiến trúc xác thực hoàn chỉnh cho môi trường production.