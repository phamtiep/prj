# Pickleball Court Booking Application

?ng d?ng d?t s�n pickleball du?c x�y d?ng v?i React, TypeScript, v� Tailwind CSS.

##  Documentation

** [Xem Documentation Index d?y d? ](./docs/DOCUMENTATION_INDEX.md)**

Quick links:
-  [Quick Start Guide](./docs/QUICK_REFERENCE.md)
-  [API Documentation](./docs/API_ENDPOINTS.md)
-  [Swagger UI](./swagger.html)
-  [Docker Setup](./docs/DOCKER.md)
-  [Optimization Summary](./docs/OPTIMIZATION_SUMMARY.md)
-  [Docs Organization](./docs/DOCS_ORGANIZATION.md)



### Khách hàng (Customer Features)

- ✅ Hiển thị danh sách các sân pickleball với thông tin chi tiết

- ✅ Lọc sân theo loại (trong nhà / ngoài trời)

- ✅ Xem chi tiết sân với địa chỉ đầy đủ, tiện ích, đánh giá

- ✅ Link Google Maps để xem vị trí sân

- ✅ Chọn ngày và khung giờ trống để đặt sân

- ✅ Form đặt sân với thông tin khách hàng

- ✅ Giao diện responsive, thân thiện trên mọi thiết bị

- ✅ Thiết kế hiện đại với Tailwind CSS



### Quản trị (Admin Features) 🆕

- ✅ **Xem danh sách sân** - Table view với tất cả thông tin

- ✅ **Thêm sân mới** - Form đầy đủ với validation

- ✅ **Chỉnh sửa sân** - Cập nhật thông tin sân

- ✅ **Xóa sân** - Với confirmation dialog

- ✅ **Quản lý địa chỉ** - Số nhà, phường, quận, thành phố, tọa độ GPS

- ✅ **Quản lý thông tin liên hệ** - Phone, email

- ✅ **Quản lý giờ hoạt động** - Giờ mở/đóng cửa

- ✅ **Quản lý trạng thái** - Active, Inactive, Maintenance

- ✅ **Gallery hình ảnh** - Multiple images support

- ✅ **Quản lý tiện ích** - Dynamic amenities



## 🛠️ Công nghệ sử dụng



- **React 18** - UI library

- **TypeScript** - Type safety

- **Vite** - Build tool

- **React Router** - Routing

- **Tailwind CSS** - Styling

- **date-fns** - Date formatting



## 📁 Cấu trúc thư mục



```

src/

├── components/          # Reusable components

│   ├── ui/             # Basic UI components (Button, Card, Badge)

│   ├── layout/         # Layout components (Header, Footer, Layout)

│   ├── courts/         # Court related components

│   │   ├── CourtCard.tsx       # Card hiển thị sân

│   │   ├── CourtList.tsx       # List các sân

│   │   ├── CourtDetails.tsx    # Chi tiết sân (NEW)

│   │   └── CourtForm.tsx       # Form thêm/sửa sân (NEW)

│   └── booking/        # Booking related components

├── pages/              # Page components

│   ├── HomePage.tsx    # Trang chủ

│   ├── BookingPage.tsx # Trang đặt sân

│   └── AdminPage.tsx   # Trang quản trị (NEW)

├── types/              # TypeScript type definitions

├── data/               # Mock data

├── config/             # Configuration (NEW)

│   └── env.ts          # Environment variables

├── App.tsx             # Main app component

└── main.tsx            # Entry point

```



## 🏃‍♂️ Cài đặt và chạy



### Development



#### Cài đặt dependencies



```bash

npm install

```



#### Cấu hình môi trường



```bash

# Copy file environment mẫu

cp .env.example .env



# Chỉnh sửa .env với cấu hình của bạn

```



#### Chạy development server



```bash

npm run dev

```



Ứng dụng sẽ chạy tại `http://localhost:5173`



#### Build cho production



```bash

npm run build

```



#### Preview production build



```bash

npm run preview

```



### Docker Deployment



#### Quick Start với Docker Compose



```bash

# Copy và cấu hình environment

cp .env.example .env



# Build và chạy container

docker-compose up -d



# Xem logs

docker-compose logs -f



# Dừng container

docker-compose down

```



Ứng dụng sẽ chạy tại `http://localhost:3000`



#### Build Docker image thủ công



```bash

# Build image

docker build -t pickleball-frontend:latest .



# Chạy container

docker run -d -p 3000:80 --name pickleball-frontend pickleball-frontend:latest

```



#### Sử dụng scripts có sẵn



**Windows (PowerShell):**

```powershell

.\scripts\docker-build.ps1

```



**Linux/Mac:**

```bash

chmod +x scripts/docker-build.sh

./scripts/docker-build.sh

```



Xem chi tiết về Docker deployment tại [DOCKER.md](./DOCKER.md)



## 📱 Tính năng chi tiết



### Trang chủ (HomePage) - `/`

- Hiển thị banner với thông tin tổng quan

- Bộ lọc sân (Tất cả / Trong nhà / Ngoài trời)

- Grid hiển thị danh sách các sân

- Card sân với thông tin: tên, giá, hình ảnh, tiện ích

- Button "Quản lý sân" để vào admin panel



### Trang đặt sân (BookingPage) - `/booking/:courtId`

- Thông tin chi tiết sân

- Chọn ngày từ danh sách 7 ngày tới

- Grid khung giờ với trạng thái (Trống / Đã đặt)

- Form đặt sân với validation

- Tổng kết thông tin đặt sân trước khi xác nhận



### Trang quản trị (AdminPage) - `/admin` 🆕



#### Danh sách sân (List View)

- Table hiển thị tất cả sân với các thông tin:

  - Hình ảnh thumbnail

  - Tên sân và loại bề mặt

  - Địa chỉ (Quận/Huyện, Thành phố)

  - Giá/giờ

  - Loại sân (Trong nhà/Ngoài trời)

  - Trạng thái (Active/Inactive/Maintenance)

  - Đánh giá và số reviews

- Actions: Xem, Sửa, Xóa

- Button "+ Thêm sân mới"



#### Chi tiết sân (Details View)

- Gallery hình ảnh (multiple images)

- Thông tin cơ bản:

  - Tên sân

  - Giá/giờ

  - Trạng thái và loại sân (badges)

  - Rating và reviews

  - Mô tả chi tiết

- Thông tin sân:

  - Loại bề mặt

  - Số người chơi tối đa

  - Giờ mở cửa - đóng cửa

- Thông tin liên hệ:

  - Số điện thoại (clickable)

  - Email (clickable)

- Địa chỉ đầy đủ:

  - Đường, Phường, Quận, Thành phố

  - Link Google Maps với tọa độ

- Danh sách tiện ích (badges)

- Actions: Chỉnh sửa, Xóa sân



#### Form thêm/sửa sân (Create/Edit View)

**Thông tin cơ bản:**

- Tên sân (required)

- Mô tả (required, textarea)

- Giá/giờ (required, number)

- Số người chơi tối đa (required, 2-10)

- Loại bề mặt (select: Acrylic/Bê tông/Gỗ/Sport Court)

- Trạng thái (select: Hoạt động/Ngừng/Bảo trì)

- Sân trong nhà (checkbox)

- Giờ mở/đóng cửa (time pickers)

- URL hình ảnh chính (required)



**Địa chỉ:**

- Số nhà, tên đường (required)

- Phường/Xã (required)

- Quận/Huyện (required)

- Thành phố (required)

- Địa chỉ đầy đủ (auto-generated)



**Thông tin liên hệ:**

- Số điện thoại (optional)

- Email (optional)



**Tiện ích:**

- Input field để thêm tiện ích

- Hiển thị dạng tags với nút xóa

- Thêm nhiều tiện ích động



Actions: Hủy, Lưu (Thêm sân / Cập nhật)

- Bộ lọc sân (Tất cả / Trong nhà / Ngoài trời)

- Grid hiển thị danh sách các sân

- Card sân với thông tin: tên, giá, hình ảnh, tiện ích



### Trang đặt sân (BookingPage)

- Thông tin chi tiết sân

- Chọn ngày từ danh sách 7 ngày tới

- Grid khung giờ với trạng thái (Trống / Đã đặt)

- Form đặt sân với validation

- Tổng kết thông tin đặt sân trước khi xác nhận



## 🎨 Best Practices đã áp dụng



### Component Architecture

- **Atomic Design**: Tách components thành UI cơ bản (Button, Card) và feature components

- **Single Responsibility**: Mỗi component có một nhiệm vụ rõ ràng

- **Reusability**: Components có thể tái sử dụng với props typing rõ ràng



### TypeScript

- **Type Safety**: Định nghĩa interfaces cho tất cả data types

- **Props Typing**: Tất cả components đều có prop types rõ ràng

- **Type Inference**: Sử dụng TypeScript để catch errors sớm



### Code Organization

- **Feature-based Structure**: Tổ chức code theo features

- **Barrel Exports**: Sử dụng index.ts để export components

- **Separation of Concerns**: Tách data, types, và components



### Styling

- **Utility-First CSS**: Sử dụng Tailwind CSS

- **Responsive Design**: Mobile-first approach

- **Consistent Design System**: Color palette và spacing system



### Performance

- **useMemo**: Memoize expensive computations

- **Lazy Loading**: Ready for code splitting

- **Optimized Re-renders**: Proper state management



## ⚙️ Biến môi trường



Ứng dụng sử dụng các biến môi trường sau (xem `.env.example` để biết chi tiết):



### App Configuration

- `VITE_APP_NAME` - Tên ứng dụng

- `VITE_APP_DESCRIPTION` - Mô tả ứng dụng



### API Configuration

- `VITE_API_BASE_URL` - URL của backend API (bắt buộc)

- `VITE_API_TIMEOUT` - Timeout cho API requests (ms)

- `VITE_USE_MOCK_DATA` - **Toggle giữa mock data và real API** (true/false)

  - `true`: Sử dụng mock data (không cần backend)

  - `false`: Kết nối với backend API thật

  - Xem chi tiết: [MOCK_API_TOGGLE.md](./MOCK_API_TOGGLE.md)



### Feature Flags

- `VITE_ENABLE_BOOKING` - Bật/tắt tính năng đặt sân

- `VITE_ENABLE_PAYMENTS` - Bật/tắt tính năng thanh toán

- `VITE_ENABLE_NOTIFICATIONS` - Bật/tắt thông báo



### Booking Configuration

- `VITE_DEFAULT_BOOKING_DURATION` - Thời gian đặt sân mặc định (phút)

- `VITE_MIN_BOOKING_DURATION` - Thời gian tối thiểu

- `VITE_MAX_BOOKING_DURATION` - Thời gian tối đa



### Court Configuration

- `VITE_DEFAULT_COURT_PRICE` - Giá sân mặc định

- `VITE_CURRENCY` - Đơn vị tiền tệ (VND, USD, etc.)



## 🚀 Deployment



### Deployment Options



1. **Docker (Recommended)** - Xem [DOCKER.md](./DOCKER.md)

2. **Static Hosting** - Vercel, Netlify, GitHub Pages

3. **Traditional Server** - Nginx, Apache



### Environment Profiles



- `.env.development` - Development environment

- `.env.production` - Production environment

- `.env.example` - Template với tất cả biến có sẵn



## 🔄 Mở rộng trong tương lai



- [x] **Kết nối với API backend thực** ✅

  - Service layer hoàn chỉnh

  - Toggle dễ dàng giữa mock data và API

  - Xem [API_INTEGRATION.md](./API_INTEGRATION.md) và [MOCK_API_TOGGLE.md](./MOCK_API_TOGGLE.md)

- [ ] Thêm authentication & user management

- [ ] Payment integration

- [ ] Booking history

- [ ] Email notifications

- [ ] Real-time availability updates

- [ ] Multiple court locations

- [ ] Reviews & ratings system

- [ ] Mobile app (React Native)



## 📝 License



MIT



## 👥 Contributors



Built with ❤️ by the Pickleball Booking team


