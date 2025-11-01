# 🎯 Tính năng mới: Quản lý giá khung giờ & Đặt lịch

## Tổng quan

Đã thêm 2 tính năng quan trọng vào Admin Panel:
1. **Quản lý giá khung giờ** - Điều chỉnh giá linh hoạt cho từng khung giờ
2. **Quản lý đặt lịch** - Xem, sửa, xóa tất cả bookings

## 📋 Chi tiết tính năng

### 1. Quản lý giá khung giờ (Time Slot Pricing)

#### Truy cập
```
Admin Panel → Tab "💰 Quản lý giá"
```

#### Chức năng chính

**a. Chọn sân và ngày**
- Dropdown chọn sân từ danh sách
- Chọn ngày từ 7 ngày tiếp theo
- Hiển thị tất cả khung giờ của ngày đó

**b. Xem thông tin khung giờ**
- Thời gian (Start - End)
- Giá hiện tại
- Giá tùy chỉnh (nếu có)
- Trạng thái: Trống / Đã đặt
- Badge đặc biệt: Giá tùy chỉnh, Giờ cao điểm

**c. Sửa giá từng khung giờ**
```
Click "Sửa giá" → Nhập giá mới → Click "Lưu"
```
- Inline editing
- Validation số
- Hiển thị giá cũ (line-through) nếu có thay đổi

**d. Cập nhật hàng loạt**
- Checkbox để chọn nhiều khung giờ
- Button "Chọn tất cả" / "Bỏ chọn tất cả"
- Nhập giá mới cho tất cả khung được chọn
- Cập nhật một lúc nhiều khung

#### UI Features
✅ Responsive design
✅ Color-coded badges
✅ Visual feedback (selected slots)
✅ Inline editing
✅ Bulk operations
✅ Date navigation

### 2. Quản lý đặt lịch (Booking Management)

#### Truy cập
```
Admin Panel → Tab "📅 Quản lý đặt lịch"
```

#### Chức năng chính

**a. Thống kê tổng quan**
Dashboard hiển thị:
- Tổng đặt lịch
- Chờ xác nhận (Pending)
- Đã xác nhận (Confirmed)
- Đã hủy (Cancelled)
- Tổng doanh thu (từ bookings đã thanh toán)

**b. Bộ lọc**
- **Tìm kiếm**: Tên khách hàng, SĐT, tên sân
- **Trạng thái đặt lịch**: 
  - Tất cả
  - Chờ xác nhận
  - Đã xác nhận
  - Đã hủy
  - Hoàn thành
- **Trạng thái thanh toán**:
  - Tất cả
  - Chưa thanh toán
  - Đã thanh toán
  - Đã hoàn tiền

**c. Danh sách bookings**
Table hiển thị:
- Thông tin khách hàng (tên, SĐT, email)
- Sân & thời gian (tên sân, ngày, giờ)
- Giá
- Badge thanh toán
- Badge trạng thái
- Actions: Sửa, Xóa

**d. Chỉnh sửa booking**
```
Click "Sửa" → Modal form → Cập nhật → Lưu
```

Modal cho phép sửa:
- Tên khách hàng
- Số điện thoại
- Email
- Trạng thái đặt lịch (dropdown)
- Trạng thái thanh toán (dropdown)
- Ghi chú

**e. Xóa booking**
```
Click "Xóa" → Confirmation → Xóa
```

#### UI Features
✅ Statistics dashboard
✅ Advanced filters
✅ Sortable table
✅ Color-coded badges
✅ Modal editing
✅ Confirmation dialogs
✅ Real-time search

## 🎨 Components mới

### 1. TimeSlotPricing.tsx
**Location:** `src/components/booking/TimeSlotPricing.tsx`

**Props:**
```typescript
{
  courtId: string;
  courtName: string;
  timeSlots: TimeSlot[];
  onUpdateSlot: (slotId: string, customPrice: number) => void;
  onBulkUpdate: (slots: string[], customPrice: number) => void;
}
```

**Features:**
- Date selector (7 days)
- Bulk selection with checkbox
- Inline price editing
- Badge indicators
- Responsive grid layout

### 2. BookingManagement.tsx
**Location:** `src/components/booking/BookingManagement.tsx`

**Props:**
```typescript
{
  bookings: Booking[];
  onUpdateBooking: (bookingId: string, data: Partial<Booking>) => void;
  onDeleteBooking: (bookingId: string) => void;
  onCreateBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
}
```

**Features:**
- Statistics calculation
- Multiple filters
- Search functionality
- Modal form editing
- Confirmation dialogs

## 📊 Data Structure Updates

### TimeSlot (Updated)
```typescript
interface TimeSlot {
  id: string;
  courtId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  price: number;
  customPrice?: number;      // NEW - Custom price override
  isPeakHour?: boolean;       // NEW - Peak hour indicator
}
```

### Booking (Updated)
```typescript
interface Booking {
  id: string;
  courtId: string;
  courtName?: string;         // NEW - For display
  timeSlotId: string;
  userId?: string;            // OPTIONAL now
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';  // NEW
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';  // EXTENDED
  notes?: string;             // NEW
  createdAt: string;
  updatedAt?: string;         // NEW
}
```

### New Types

**BookingFormData:**
```typescript
interface BookingFormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes?: string;
}
```

**PricingRule (for future use):**
```typescript
interface PricingRule {
  id: string;
  courtId: string;
  dayOfWeek?: number[];
  startTime: string;
  endTime: string;
  priceMultiplier: number;
  customPrice?: number;
  isActive: boolean;
  name: string;
}
```

**BookingFilters:**
```typescript
interface BookingFilters {
  courtId?: string;
  date?: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus?: 'unpaid' | 'paid' | 'refunded';
  customerName?: string;
  startDate?: string;
  endDate?: string;
}
```

## 🚀 Cách sử dụng

### Quản lý giá khung giờ

#### Sửa giá một khung giờ:
```
1. Chọn sân từ dropdown
2. Chọn ngày
3. Tìm khung giờ cần sửa
4. Click "Sửa giá"
5. Nhập giá mới
6. Click "Lưu"
```

#### Cập nhật hàng loạt:
```
1. Chọn sân và ngày
2. Tick checkbox các khung giờ cần update
3. Nhập giá mới vào input "Cập nhật hàng loạt"
4. Click "Cập nhật"
```

#### Tips:
- Sử dụng "Chọn tất cả" để nhanh chóng chọn toàn bộ
- Giá tùy chỉnh sẽ ghi đè giá gốc của sân
- Badge màu vàng "Giá tùy chỉnh" báo hiệu khung giờ có giá đặc biệt

### Quản lý đặt lịch

#### Xem danh sách:
```
1. Truy cập tab "📅 Quản lý đặt lịch"
2. Xem thống kê tổng quan ở trên
3. Scroll xuống xem table chi tiết
```

#### Lọc bookings:
```
1. Sử dụng search box để tìm theo tên/SĐT/sân
2. Chọn filter trạng thái
3. Chọn filter thanh toán
4. Kết quả tự động update
```

#### Chỉnh sửa booking:
```
1. Click "Sửa" ở hàng booking
2. Modal mở ra với form
3. Chỉnh sửa thông tin
4. Click "Lưu thay đổi"
```

#### Xóa booking:
```
1. Click "Xóa"
2. Confirm trong dialog
3. Booking bị xóa
```

## 🎯 Use Cases

### 1. Điều chỉnh giá theo nhu cầu
**Scenario:** Giờ cao điểm (6-8pm) cần tăng giá

**Solution:**
```
1. Vào tab Quản lý giá
2. Chọn sân
3. Chọn các ngày trong tuần
4. Chọn tất cả slots từ 18:00-20:00
5. Cập nhật giá hàng loạt (ví dụ: +50%)
```

### 2. Giá đặc biệt cuối tuần
**Scenario:** Tăng giá 30% vào thứ 7, CN

**Solution:**
```
1. Chọn ngày thứ 7
2. Chọn tất cả slots
3. Tính giá mới = giá cũ * 1.3
4. Cập nhật hàng loạt
5. Lặp lại cho Chủ nhật
```

### 3. Quản lý booking pending
**Scenario:** Có 5 bookings chờ xác nhận

**Solution:**
```
1. Vào tab Quản lý đặt lịch
2. Filter "Chờ xác nhận"
3. Review từng booking
4. Click Sửa → Đổi status → Confirmed
5. Hoặc xóa nếu không hợp lệ
```

### 4. Theo dõi doanh thu
**Scenario:** Muốn biết tổng doanh thu

**Solution:**
```
1. Vào tab Quản lý đặt lịch
2. Xem thống kê "Doanh thu" ở dashboard
3. Filter theo thanh toán "Đã thanh toán"
4. Xem chi tiết từng booking
```

### 5. Hủy booking và hoàn tiền
**Scenario:** Khách hủy, cần hoàn tiền

**Solution:**
```
1. Tìm booking bằng search
2. Click "Sửa"
3. Đổi status → "Đã hủy"
4. Đổi payment status → "Đã hoàn tiền"
5. Thêm ghi chú lý do
6. Lưu
```

## 💡 Best Practices

### Quản lý giá
✅ Cập nhật giá trước ít nhất 1 tuần
✅ Thông báo khách hàng về thay đổi giá
✅ Sử dụng bulk update cho hiệu quả
✅ Giữ giá cũ cho slots đã booked
✅ Document lý do thay đổi giá

### Quản lý booking
✅ Xác nhận booking trong 24h
✅ Kiểm tra thông tin khách hàng
✅ Ghi chú rõ ràng
✅ Update payment status đúng
✅ Không xóa booking cũ (để tracking)
✅ Export data định kỳ

## 🔄 Integration với Backend

### API Endpoints cần thiết

**Time Slot Pricing:**
```typescript
// Update single slot price
PATCH /api/timeslots/:id/price
Body: { customPrice: number }

// Bulk update
PATCH /api/timeslots/bulk-price
Body: { slotIds: string[], customPrice: number }

// Get pricing rules
GET /api/courts/:id/pricing-rules

// Create pricing rule
POST /api/pricing-rules
Body: PricingRule
```

**Booking Management:**
```typescript
// Get all bookings (with filters)
GET /api/bookings?status=pending&paymentStatus=paid

// Update booking
PATCH /api/bookings/:id
Body: Partial<Booking>

// Delete booking
DELETE /api/bookings/:id

// Get booking stats
GET /api/bookings/stats
```

### Migration từ Mock sang Real API

**AdminPage.tsx:**
```typescript
// Replace mock handlers
const handleUpdateTimeSlot = async (slotId: string, customPrice: number) => {
  try {
    const response = await fetch(`${API_URL}/timeslots/${slotId}/price`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customPrice }),
    });
    const updated = await response.json();
    setTimeSlots(timeSlots.map(slot => 
      slot.id === slotId ? updated : slot
    ));
  } catch (error) {
    alert('Lỗi cập nhật giá');
  }
};
```

## 📝 Testing Checklist

### Time Slot Pricing
- [ ] Chọn sân từ dropdown
- [ ] Navigation giữa các ngày
- [ ] Edit giá từng slot
- [ ] Bulk select/deselect
- [ ] Bulk update giá
- [ ] Hiển thị giá cũ khi có custom price
- [ ] Badge indicators
- [ ] Validation số
- [ ] Responsive trên mobile

### Booking Management
- [ ] Hiển thị statistics đúng
- [ ] Search theo tên/SĐT
- [ ] Filter trạng thái booking
- [ ] Filter thanh toán
- [ ] Sort by date
- [ ] Edit booking modal
- [ ] Update thông tin
- [ ] Delete với confirmation
- [ ] Badge colors
- [ ] Responsive table

## 🎨 UI/UX Improvements

### Color Coding
- 🟢 **Green (Success):** Confirmed, Paid, Active, Available
- 🟡 **Yellow (Warning):** Pending, Unpaid, Maintenance, Custom Price
- 🔴 **Red (Danger):** Cancelled, Unavailable
- 🔵 **Blue (Info):** Completed, Refunded, Peak Hour, Indoor

### Responsive Design
- ✅ Mobile-friendly tables
- ✅ Stacked layout on small screens
- ✅ Touch-friendly buttons
- ✅ Readable text sizes
- ✅ Scrollable containers

### Accessibility
- ✅ Proper labels
- ✅ Keyboard navigation
- ✅ ARIA attributes
- ✅ Color contrast
- ✅ Focus indicators

## 📚 Documentation Files

- **PRICING_BOOKING.md** (this file) - Detailed guide
- **FEATURES.md** - All features overview
- **README.md** - Project documentation
- **QUICK_REFERENCE.md** - Quick commands

## 🚀 What's Next?

### Phase 1: Enhancement
- [ ] Pricing rules/templates
- [ ] Recurring price patterns
- [ ] Bulk booking operations
- [ ] Export bookings to CSV/Excel
- [ ] Email notifications

### Phase 2: Analytics
- [ ] Revenue charts
- [ ] Booking trends
- [ ] Popular time slots
- [ ] Customer insights
- [ ] Occupancy rates

### Phase 3: Automation
- [ ] Auto-confirm bookings
- [ ] Auto-pricing (dynamic)
- [ ] Reminder notifications
- [ ] Payment integration
- [ ] Calendar sync

---

**Version:** 2.1.0  
**Last Updated:** November 1, 2025  
**Status:** ✅ Ready for Testing
