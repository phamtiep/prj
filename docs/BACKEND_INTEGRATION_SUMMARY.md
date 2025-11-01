# Backend API Integration - Implementation Summary

## 📋 Tổng quan

Đã chuyển đổi hoàn toàn ứng dụng từ sử dụng mock data sang tích hợp với backend API thông qua các biến môi trường có thể cấu hình.

## ✅ Những gì đã hoàn thành

### 1. Environment Configuration
- ✅ Đã có sẵn `.env.example`, `.env.development`, `.env.production`
- ✅ Type-safe configuration qua `src/config/env.ts`
- ✅ Tất cả cấu hình backend đều qua biến môi trường:
  - `VITE_API_BASE_URL` - URL của backend API
  - `VITE_API_TIMEOUT` - Timeout cho requests
  - Feature flags (booking, payments, notifications)
  - Booking và Court configuration

### 2. API Service Layer

#### Core API Client (`src/services/api.ts`)
- ✅ Fetch wrapper với error handling
- ✅ Timeout management
- ✅ Query parameter builder
- ✅ Typed error class (`ApiError`)
- ✅ Support cho GET, POST, PUT, PATCH, DELETE
- ✅ Health check function

#### Court Service (`src/services/courtService.ts`)
```typescript
// Available functions:
- getCourts(filters?)
- getCourtById(id)
- createCourt(data)
- updateCourt(id, data)
- deleteCourt(id)
- getAvailableCourts(date)
- searchCourtsByLocation(lat, lng, radius)
```

#### Booking Service (`src/services/bookingService.ts`)
```typescript
// Available functions:
- getBookings(filters?)
- getBookingById(id)
- createBooking(data)
- updateBooking(id, data)
- cancelBooking(id, reason?)
- deleteBooking(id)
- getBookingsByCourt(courtId)
- getBookingsByUser(email)
- getBookingStats(startDate?, endDate?)
- confirmPayment(bookingId, paymentMethod?)
```

#### TimeSlot Service (`src/services/timeslotService.ts`)
```typescript
// Available functions:
- getTimeSlots(filters?)
- getTimeslotsByCourt(courtId, startDate?, endDate?)
- getTimeslotsByDate(courtId, date)
- getAvailableTimeSlots(courtId, date)
- updateTimeSlot(slotId, data)
- updateTimeSlotPrice(slotId, price)
- bulkUpdatePrices(data)
- generateTimeSlots(courtId, startDate, endDate, duration?)
- deleteTimeSlots(slotIds)
- togglePeakHour(slotIds, isPeakHour)
```

### 3. Pages Integration

#### HomePage (`src/pages/HomePage.tsx`)
- ✅ Load courts từ API on mount
- ✅ Loading state với skeleton
- ✅ Error handling với retry button
- ✅ Empty state khi không có sân
- ✅ Filter vẫn hoạt động client-side

#### BookingPage (`src/pages/BookingPage.tsx`)
- ✅ Load court details từ API
- ✅ Load time slots by date từ API
- ✅ Create booking qua API
- ✅ Loading states cho tất cả operations
- ✅ Error handling với user-friendly messages
- ✅ Reload time slots sau khi booking thành công

#### AdminPage (`src/pages/AdminPage.tsx`)
- ✅ Load courts, timeslots, bookings từ API on mount
- ✅ Create court qua API
- ✅ Update court qua API
- ✅ Delete court qua API
- ✅ Update time slot pricing qua API
- ✅ Bulk update prices qua API
- ✅ Update booking qua API
- ✅ Delete booking qua API
- ✅ Comprehensive error handling cho tất cả operations
- ✅ Loading states để prevent duplicate submissions

### 4. Mock Data Updates
- ✅ Đổi time slots từ 2 giờ sang **1 giờ mỗi slot**
- ✅ Generate 16 slots/ngày (06:00-22:00)
- ✅ Cập nhật bookings data để match với 1-hour slots

### 5. Documentation
- ✅ `API_INTEGRATION.md` - Comprehensive guide với:
  - Environment configuration
  - Service layer architecture
  - All API endpoints expected
  - Request/Response formats
  - Data type definitions
  - Error handling examples
  - Testing guide
  - Common issues & solutions

## 🎯 Expected Backend API Endpoints

Backend cần implement các endpoints sau:

### Courts
```
GET     /api/courts
GET     /api/courts/:id
POST    /api/courts
PUT     /api/courts/:id
DELETE  /api/courts/:id
GET     /api/courts/available
GET     /api/courts/search/location
GET     /api/courts/:id/timeslots
GET     /api/courts/:id/timeslots/date
GET     /api/courts/:id/timeslots/available
POST    /api/courts/:id/timeslots/generate
GET     /api/courts/:id/bookings
```

### Bookings
```
GET     /api/bookings
GET     /api/bookings/:id
POST    /api/bookings
PATCH   /api/bookings/:id
DELETE  /api/bookings/:id
PATCH   /api/bookings/:id/cancel
GET     /api/bookings/user
GET     /api/bookings/stats
PATCH   /api/bookings/:id/payment
```

### TimeSlots
```
GET     /api/timeslots
PATCH   /api/timeslots/:id
PATCH   /api/timeslots/:id/price
PATCH   /api/timeslots/bulk-update
POST    /api/timeslots/bulk-delete
PATCH   /api/timeslots/peak-hour
```

### Health
```
GET     /api/health
```

## 📊 Time Slot Configuration

### Mới: 1 giờ mỗi slot
- Duration: **1 giờ**
- Slots per day: **16 slots** (06:00-22:00)
- Format:
  - 06:00-07:00
  - 07:00-08:00
  - ...
  - 21:00-22:00

## 🔧 Cách sử dụng

### Development với Backend Local
```bash
# .env.development
VITE_API_BASE_URL=http://localhost:8080/api

npm run dev
```

### Production
```bash
# .env.production
VITE_API_BASE_URL=https://api.yourdomain.com/api

npm run build
```

### Docker với Backend
```yaml
# docker-compose.yml
services:
  frontend:
    environment:
      - VITE_API_BASE_URL=http://backend:8080/api
```

## 🚨 Important Notes

### Error Handling
Tất cả API calls đều wrap trong try-catch với `ApiError`:
```typescript
try {
  const data = await getCourts();
} catch (err) {
  if (err instanceof ApiError) {
    console.log(err.status);   // HTTP status
    console.log(err.message);  // Error message
    alert('Lỗi: ' + err.message);
  }
}
```

### Loading States
Tất cả pages có loading states:
- `isLoading` state cho initial load
- `isSubmitting` state cho form submissions
- Disabled buttons khi đang xử lý

### Data Persistence
- Frontend không cache data (mỗi lần cần data sẽ gọi API)
- Sau khi mutate (create/update/delete), reload data từ API
- Booking page reload time slots sau khi đặt thành công

## 📝 Next Steps cho Backend Team

1. **Implement REST API** theo endpoints trên
2. **Response Format**: Trả về JSON với format:
   ```json
   {
     "data": { /* actual data */ },
     "message": "Success message",
     "status": 200
   }
   ```
   Hoặc đơn giản trả về data trực tiếp

3. **Error Format**:
   ```json
   {
     "message": "Error description",
     "status": 400,
     "errors": { /* validation errors */ }
   }
   ```

4. **CORS Configuration**: Allow frontend origin
5. **Data Types**: Match với TypeScript interfaces trong `src/types/index.ts`
6. **Authentication**: JWT tokens (sẽ cần thêm vào API client sau)

## 🔍 Testing Checklist

- [ ] Backend API đang chạy
- [ ] CORS configured đúng
- [ ] `/api/health` returns 200 OK
- [ ] HomePage load courts thành công
- [ ] BookingPage load court details và time slots
- [ ] Booking creation hoạt động
- [ ] Admin CRUD courts hoạt động
- [ ] Admin pricing management hoạt động
- [ ] Admin booking management hoạt động

## 📚 Documentation

- `API_INTEGRATION.md` - Chi tiết về API integration
- `FEATURES.md` - Tính năng của ứng dụng
- `DOCKER.md` - Docker setup
- `DEPLOYMENT.md` - Deployment guide
- `README.md` - General overview

## ⏱️ Time Slot Changes

**Trước đây**: 2 giờ/slot (8 slots/ngày)
**Bây giờ**: **1 giờ/slot (16 slots/ngày)** ✅

Thay đổi này ảnh hưởng:
- Mock data generation
- Time slot display
- Booking form
- Admin pricing management

Tất cả đã được cập nhật ✅
