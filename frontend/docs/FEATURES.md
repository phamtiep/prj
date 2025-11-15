# Court Management Features

## Tính năng quản lý sân đã được thêm vào

### 1. Thông tin chi tiết về sân (Court Details)

#### Địa chỉ đầy đủ
- ✅ Số nhà, tên đường
- ✅ Phường/Xã
- ✅ Quận/Huyện
- ✅ Thành phố
- ✅ Địa chỉ đầy đủ (tự động tạo)
- ✅ Tọa độ GPS (lat, lng)
- ✅ Link đến Google Maps

#### Thông tin bổ sung
- ✅ Số điện thoại
- ✅ Email
- ✅ Giờ mở cửa / đóng cửa
- ✅ Loại bề mặt (Acrylic, Bê tông, Gỗ, Sport Court)
- ✅ Số người chơi tối đa
- ✅ Đánh giá (rating) và số lượng reviews
- ✅ Trạng thái sân (Hoạt động, Ngừng hoạt động, Bảo trì)
- ✅ Gallery hình ảnh (multiple images)
- ✅ Ngày tạo và cập nhật

### 2. Trang quản trị (Admin Page)

Truy cập: `http://localhost:5173/admin`

#### Danh sách sân
- ✅ Hiển thị table với tất cả thông tin sân
- ✅ Thumbnail hình ảnh
- ✅ Địa chỉ (Quận/Huyện, Thành phố)
- ✅ Giá/giờ
- ✅ Loại sân (Trong nhà/Ngoài trời)
- ✅ Trạng thái (Badge với màu sắc)
- ✅ Đánh giá
- ✅ Số lượng tổng cộng

#### Các thao tác quản lý
1. **Xem chi tiết** - Hiển thị toàn bộ thông tin sân
2. **Thêm sân mới** - Form đầy đủ để tạo sân
3. **Chỉnh sửa sân** - Cập nhật thông tin sân
4. **Xóa sân** - Xóa sân với confirmation

### 3. Form thêm/sửa sân (Court Form)

#### Phần 1: Thông tin cơ bản
- Tên sân *
- Mô tả *
- Giá/giờ (VND) *
- Số người chơi tối đa *
- Loại bề mặt (dropdown) *
- Trạng thái (dropdown) *
- Sân trong nhà (checkbox)
- Giờ mở cửa *
- Giờ đóng cửa *
- URL hình ảnh chính *

#### Phần 2: Địa chỉ
- Số nhà, tên đường *
- Phường/Xã *
- Quận/Huyện *
- Thành phố *
- Địa chỉ đầy đủ (auto-generated)

#### Phần 3: Thông tin liên hệ
- Số điện thoại
- Email

#### Phần 4: Tiện ích
- Thêm/xóa các tiện ích động
- Hiển thị dạng tags
- Có thể thêm nhiều tiện ích

### 4. Component CourtDetails

Hiển thị chi tiết đầy đủ của một sân:
- Gallery hình ảnh
- Tên và giá
- Badges (trạng thái, loại sân)
- Rating với số lượng reviews
- Mô tả chi tiết
- Thông tin sân (bề mặt, số người, giờ hoạt động)
- Thông tin liên hệ (phone, email với links)
- Địa chỉ đầy đủ
- Link Google Maps
- Danh sách tiện ích

## Cấu trúc dữ liệu

### Court Interface (Updated)
```typescript
interface Address {
  street: string;
  ward: string;
  district: string;
  city: string;
  fullAddress: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

interface Court {
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  imageUrl: string;
  images?: string[];
  amenities: string[];
  isIndoor: boolean;
  address: Address;
  phone?: string;
  email?: string;
  openTime: string;
  closeTime: string;
  surfaceType: 'acrylic' | 'concrete' | 'wood' | 'sport-court';
  maxPlayers: number;
  rating?: number;
  totalReviews?: number;
  status: 'active' | 'inactive' | 'maintenance';
  createdAt: string;
  updatedAt: string;
}
```

## Các components mới

### 1. CourtDetails.tsx
**Location:** `src/components/courts/CourtDetails.tsx`

**Props:**
```typescript
interface CourtDetailsProps {
  court: Court;
}
```

**Features:**
- Responsive layout
- Image gallery
- Status badges
- Rating display
- Contact information với clickable links
- Address với Google Maps integration
- Amenities tags

### 2. CourtForm.tsx
**Location:** `src/components/courts/CourtForm.tsx`

**Props:**
```typescript
interface CourtFormProps {
  court?: Court;
  onSubmit: (data: CourtFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}
```

**Features:**
- Comprehensive form validation
- Auto-generate full address
- Dynamic amenities management
- Time pickers for opening hours
- Dropdown selections
- Loading states
- Cancel/Submit actions

### 3. AdminPage.tsx
**Location:** `src/pages/AdminPage.tsx`

**Features:**
- View modes: list, details, create, edit
- CRUD operations simulation
- Confirmation dialogs
- Loading states
- Responsive table
- Action buttons

## UI Components Updated

### Badge Component
**New variants:**
- `primary` - Blue
- `secondary` - Gray
- `success` - Green
- `warning` - Yellow
- `danger` - Red
- `info` - Blue

### Button Component
**New variant:**
- `danger` - Red button for delete actions

## Routes

```typescript
/              -> HomePage (Danh sách sân)
/booking/:id   -> BookingPage (Đặt sân)
/admin         -> AdminPage (Quản lý sân - NEW)
```

## Mock Data Updated

Tất cả mock courts đã được cập nhật với:
- Địa chỉ đầy đủ ở Hồ Chí Minh
- Tọa độ GPS thực tế
- Thông tin liên hệ
- Multiple images
- Rating và reviews
- Surface types
- Opening hours
- Status

## Cách sử dụng

### 1. Truy cập trang chủ
```
http://localhost:5173/
```
- Click nút "⚙️ Quản lý sân" để vào admin

### 2. Trang Admin
```
http://localhost:5173/admin
```

#### Xem danh sách sân
- Hiển thị table với tất cả sân
- Click "Xem" để xem chi tiết
- Click "Sửa" để chỉnh sửa
- Click "Xóa" để xóa (có confirmation)

#### Thêm sân mới
- Click nút "+ Thêm sân mới"
- Điền form đầy đủ
- Click "Thêm sân" để lưu
- Click "Hủy" để quay lại

#### Chỉnh sửa sân
- Click "Sửa" ở hàng sân cần sửa
- Hoặc click "Chỉnh sửa" ở trang chi tiết
- Form sẽ pre-fill dữ liệu hiện tại
- Click "Cập nhật" để lưu

#### Xóa sân
- Click "Xóa" ở hàng sân cần xóa
- Hoặc click "Xóa sân" ở trang chi tiết
- Xác nhận trong dialog
- Sân sẽ bị xóa khỏi danh sách

## Best Practices Applied

### Component Design
- ✅ Single Responsibility Principle
- ✅ Props validation với TypeScript
- ✅ Reusable components
- ✅ Separation of concerns

### Form Handling
- ✅ Controlled components
- ✅ Form validation
- ✅ Loading states
- ✅ Error handling preparation

### State Management
- ✅ Local state với useState
- ✅ Proper state updates
- ✅ Immutable state updates

### UX/UI
- ✅ Loading indicators
- ✅ Confirmation dialogs
- ✅ Success/Error messages
- ✅ Responsive design
- ✅ Accessible forms
- ✅ Clear visual hierarchy

### Code Organization
- ✅ Feature-based structure
- ✅ Type definitions
- ✅ Component composition
- ✅ Barrel exports

## Tích hợp Backend (Future)

Để tích hợp với backend thực:

### API Endpoints cần thiết

```typescript
// Get all courts
GET /api/courts
Response: Court[]

// Get single court
GET /api/courts/:id
Response: Court

// Create court
POST /api/courts
Body: CourtFormData
Response: Court

// Update court
PUT /api/courts/:id
Body: CourtFormData
Response: Court

// Delete court
DELETE /api/courts/:id
Response: { success: boolean }
```

### Thay thế mock functions

Trong `AdminPage.tsx`, thay thế:
```typescript
// Mock API calls
setTimeout(() => { ... }, 1000)

// Với real API calls
const response = await fetch(`${API_URL}/courts`, {...})
const data = await response.json()
```

## Testing Checklist

- [ ] Xem danh sách sân
- [ ] Xem chi tiết một sân
- [ ] Thêm sân mới với đầy đủ thông tin
- [ ] Chỉnh sửa thông tin sân
- [ ] Xóa sân với confirmation
- [ ] Validate form inputs
- [ ] Test responsive trên mobile
- [ ] Test trên các trình duyệt khác nhau
- [ ] Check accessibility
- [ ] Test loading states

## Screenshots Locations

Các components chính có thể screenshot:
1. Admin table view - `/admin`
2. Court details view - `/admin` (click Xem)
3. Create court form - `/admin` (click Thêm sân mới)
4. Edit court form - `/admin` (click Sửa)

## Performance Considerations

- ✅ Memoization ready (có thể thêm useMemo)
- ✅ Lazy loading ready
- ✅ Code splitting ready
- ✅ Optimized re-renders
- ✅ Image optimization ready

## Security Considerations

- ✅ Input validation
- ✅ XSS protection (React default)
- ✅ CSRF ready (khi tích hợp backend)
- ✅ Authentication ready (có thể thêm)
- ✅ Authorization ready (có thể thêm)

## Deployment Ready

- ✅ Environment variables configured
- ✅ Docker support
- ✅ Production build ready
- ✅ No console errors
- ✅ TypeScript strict mode
