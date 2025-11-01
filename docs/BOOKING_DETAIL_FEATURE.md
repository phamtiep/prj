# Tính năng: Xem thông tin đặt lịch từ Time Slot

## 📋 Mô tả
Khi một time slot đã được đặt, người dùng có thể **click vào slot đó** để xem chi tiết thông tin người đặt và chỉnh sửa booking.

## ✨ Tính năng chính

### 1. **Hiển thị thông tin trên Time Slot đã đặt**
- ✅ Tên khách hàng
- ✅ Số điện thoại
- ✅ Hint text: "Click để xem chi tiết"
- ✅ Màu cam (orange) để dễ nhận diện

### 2. **Modal Chi tiết Booking** (Click vào slot đã đặt)

#### Thông tin hiển thị:
**📊 Thông tin đặt sân** (Nền xanh)
- Tên sân
- Ngày (định dạng: Thứ Hai, 01/11/2025)
- Giờ (VD: 08:00 - 09:00)
- Tổng tiền (định dạng VNĐ)

**👤 Thông tin khách hàng** (Nền xám - Read-only)
- Tên khách hàng
- Số điện thoại
- Email

#### Có thể chỉnh sửa:
- ✏️ **Trạng thái đặt lịch**: Chờ xác nhận / Đã xác nhận / Đã hủy / Hoàn thành
- 💳 **Trạng thái thanh toán**: Chưa thanh toán / Đã thanh toán / Đã hoàn tiền
- 📝 **Ghi chú**: Textarea để thêm ghi chú

#### Thao tác:
- 🗑️ **Xóa đặt lịch** (nút đỏ, bên trái)
- ❌ **Hủy** (không lưu)
- ✅ **Lưu thay đổi** (cập nhật booking)

## 🎨 Giao diện

### Time Slot chưa đặt (Trắng/Xanh)
```
┌─────────────────┐
│ 08:00 - 09:00   │
│ 200,000đ        │
└─────────────────┘
```

### Time Slot đã đặt (Cam) - Có hover effect
```
┌─────────────────────┐
│ 08:00 - 09:00       │
│ ✓ Nguyễn Văn A      │
│ 📱 0901234567       │
│ Click để xem chi tiết│
└─────────────────────┘
```

### Modal Chi tiết (Khi click)
```
┌────────────────────────────────────────┐
│ Chi tiết & Chỉnh sửa đặt lịch       [X]│
├────────────────────────────────────────┤
│ 📊 Thông tin đặt sân (Xanh)           │
│   Sân: Sân ABC                         │
│   Ngày: Thứ Hai, 01/11/2025           │
│   Giờ: 08:00 - 09:00                  │
│   Tổng tiền: 200,000đ                  │
│                                        │
│ 👤 Thông tin khách hàng (Xám)         │
│   Tên: Nguyễn Văn A                   │
│   SĐT: 0901234567                      │
│   Email: email@example.com             │
│                                        │
│ ✏️ Có thể chỉnh sửa:                   │
│   [Dropdown] Trạng thái đặt lịch       │
│   [Dropdown] Trạng thái thanh toán     │
│   [Textarea] Ghi chú                   │
│                                        │
│ [🗑️ Xóa đặt lịch]    [❌ Hủy] [✅ Lưu]│
└────────────────────────────────────────┘
```

## 🔧 Cách sử dụng

### Cho khách hàng/Admin:
1. Vào trang Booking của một sân
2. Chọn ngày
3. **Nhìn thấy slot đã đặt** với:
   - Tên người đặt
   - Số điện thoại
   - Màu cam, có icon ✓
4. **Click vào slot đó** → Modal hiện ra
5. Xem thông tin chi tiết
6. (Tùy chọn) Chỉnh sửa trạng thái, thanh toán, ghi chú
7. Click **"Lưu thay đổi"** hoặc **"Xóa đặt lịch"**

## 📂 Files đã thay đổi

### 1. `src/components/booking/TimeSlotItem.tsx`
**Thay đổi:**
- Thêm prop `booking?: Booking` - Thông tin booking nếu slot đã đặt
- Thêm prop `onBookingClick?: (booking: Booking) => void` - Handler khi click
- Logic: Nếu slot trống → cho phép đặt, nếu đã đặt → hiển thị info + cho click xem chi tiết
- UI: Hiển thị tên, SĐT người đặt khi slot đã book

### 2. `src/components/booking/TimeSlotGrid.tsx`
**Thay đổi:**
- Thêm prop `bookings?: Booking[]` - Danh sách tất cả bookings
- Thêm prop `onBookingClick?: (booking: Booking) => void` - Handler click booking
- Thêm helper `getBookingForSlot(slot)` - Tìm booking tương ứng với time slot
- Truyền booking data vào TimeSlotItem

### 3. `src/pages/BookingPage.tsx`
**Thay đổi:**
- Thêm states:
  - `selectedBooking` - Booking đang xem
  - `showBookingDetail` - Hiển thị modal
  - `editingBooking` - Booking đang edit
- Thêm handlers:
  - `handleBookingClick(booking)` - Mở modal xem booking
  - `handleSaveBookingEdit()` - Lưu thay đổi
  - `handleDeleteBookingFromDetail()` - Xóa booking
- Truyền `bookings` và `onBookingClick` vào TimeSlotGrid
- Thêm modal UI với form edit

## 🎯 User Flow

```
1. User vào trang Booking
   ↓
2. Chọn ngày
   ↓
3. Thấy grid time slots:
   - Slot trống: Xanh, hiện giá
   - Slot đã đặt: Cam, hiện tên + SĐT
   ↓
4. Click slot đã đặt
   ↓
5. Modal hiện ra với:
   - Info đầy đủ booking
   - Form edit (status, payment, notes)
   - Nút Xóa/Lưu
   ↓
6. User edit và click "Lưu"
   ↓
7. API update → Reload data → Modal đóng
   ↓
8. Thông báo "Cập nhật thành công!"
```

## 🔄 API Calls

### Khi load trang:
```typescript
getBookings({ courtId }) // Load tất cả bookings của sân
```

### Khi click "Lưu thay đổi":
```typescript
updateBooking(bookingId, {
  status: 'confirmed',
  paymentStatus: 'paid',
  notes: 'Ghi chú mới'
})
```

### Khi click "Xóa đặt lịch":
```typescript
deleteBooking(bookingId)
```

### Sau mỗi thao tác:
```typescript
loadBookings()            // Reload booking list
loadTimeSlots(courtId, date) // Reload time slots
```

## ⚙️ Configuration

### Mock Data Mode
```bash
# .env.development
VITE_USE_MOCK_DATA=true
```
→ Sử dụng `mockBookings` từ `mockData.ts`

### API Mode
```bash
# .env.production
VITE_USE_MOCK_DATA=false
```
→ Gọi API backend thật

## 🎨 Styling

### Colors:
- **Slot trống**: `border-gray-300 bg-white`
- **Slot đang chọn**: `border-primary-600 bg-primary-50`
- **Slot đã đặt**: `border-orange-300 bg-orange-50` (hover: `border-orange-500`)
- **Modal backdrop**: `bg-black bg-opacity-50`
- **Info box**: `bg-blue-50` (sân), `bg-gray-50` (khách hàng)

### Hover Effects:
- Slot đã đặt có `hover:shadow-md` để hint clickable
- Cursor: `cursor-pointer` khi đã đặt

## 📱 Responsive

- Grid slots: 
  - Mobile: 2 columns
  - Tablet: 3 columns
  - Desktop: 4 columns
- Modal: 
  - Max width: `max-w-2xl`
  - Scrollable: `max-h-[90vh] overflow-y-auto`
  - Padding responsive trên mobile

## ✅ Checklist Implementation

- [x] TimeSlotItem hiển thị info người đặt
- [x] TimeSlotGrid map bookings với slots
- [x] BookingPage có modal detail
- [x] Handler click vào slot đã đặt
- [x] Form edit status, payment, notes
- [x] Nút Xóa đặt lịch
- [x] Nút Lưu thay đổi
- [x] Reload data sau edit/delete
- [x] Thông báo thành công/lỗi
- [x] Responsive design
- [x] No TypeScript errors
- [x] Hover effects

## 🚀 Kết quả

Giờ đây, tại trang đặt sân:
- ✅ **Thấy được ai đã đặt** mỗi time slot
- ✅ **Click vào để xem chi tiết** đầy đủ
- ✅ **Chỉnh sửa trạng thái** ngay tại đó
- ✅ **Xóa booking** nếu cần
- ✅ **UX tốt** với màu sắc và hint rõ ràng

Không cần vào tab "Quản lý" riêng, có thể quản lý booking ngay trên grid! 🎉
