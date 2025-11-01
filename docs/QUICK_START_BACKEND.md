# Quick Start - Backend Integration

## 🚀 Tóm tắt nhanh

Ứng dụng đã được cấu hình hoàn toàn để tích hợp với backend API. Tất cả mock data có thể được thay thế bằng real API chỉ bằng cách thay đổi biến môi trường.

## ⚡ Bắt đầu nhanh

### 1. Cấu hình Backend URL

```bash
# .env hoặc .env.development
VITE_API_BASE_URL=http://localhost:8080/api
```

### 2. Chạy ứng dụng

```bash
npm install
npm run dev
```

### 3. Test API Connection

Mở browser console:
```javascript
// Test API health
import { checkApiHealth } from './services/api';
await checkApiHealth(); // Should return true if backend is up
```

## 📋 Checklist Backend Requirements

Backend cần implement các endpoints sau (chi tiết trong `API_INTEGRATION.md`):

### ✅ Courts API (7 endpoints)
- [ ] `GET /api/courts` - List courts
- [ ] `GET /api/courts/:id` - Get court details
- [ ] `POST /api/courts` - Create court
- [ ] `PUT /api/courts/:id` - Update court
- [ ] `DELETE /api/courts/:id` - Delete court
- [ ] `GET /api/courts/available?date=YYYY-MM-DD` - Available courts
- [ ] `GET /api/courts/search/location?lat=X&lng=Y&radius=Z` - Search by location

### ✅ Bookings API (9 endpoints)
- [ ] `GET /api/bookings` - List bookings
- [ ] `GET /api/bookings/:id` - Get booking
- [ ] `POST /api/bookings` - Create booking
- [ ] `PATCH /api/bookings/:id` - Update booking
- [ ] `DELETE /api/bookings/:id` - Delete booking
- [ ] `PATCH /api/bookings/:id/cancel` - Cancel booking
- [ ] `GET /api/bookings/user?email=X` - User bookings
- [ ] `GET /api/bookings/stats` - Statistics
- [ ] `PATCH /api/bookings/:id/payment` - Confirm payment

### ✅ TimeSlots API (6 endpoints)
- [ ] `GET /api/timeslots` - List timeslots
- [ ] `PATCH /api/timeslots/:id` - Update timeslot
- [ ] `PATCH /api/timeslots/:id/price` - Update price
- [ ] `PATCH /api/timeslots/bulk-update` - Bulk update
- [ ] `POST /api/timeslots/bulk-delete` - Bulk delete
- [ ] `PATCH /api/timeslots/peak-hour` - Toggle peak hour

### ✅ Health Check
- [ ] `GET /api/health` - API health check

## 🎯 Time Slot Configuration

**Current Setting: 1 giờ mỗi slot**
- Slots: 06:00-07:00, 07:00-08:00, ..., 21:00-22:00
- Total: 16 slots/ngày
- Duration: 1 hour each

## 📊 Data Types

Tất cả TypeScript interfaces trong `src/types/index.ts`

### Court Example
```json
{
  "id": "1",
  "name": "Sân Pickleball A1",
  "description": "Sân ngoài trời...",
  "pricePerHour": 200000,
  "imageUrl": "https://...",
  "isIndoor": false,
  "address": {
    "street": "123 Nguyễn Văn Linh",
    "ward": "Phường Tân Phú",
    "district": "Quận 7",
    "city": "Hồ Chí Minh",
    "fullAddress": "...",
    "coordinates": { "lat": 10.7323, "lng": 106.7196 }
  },
  "openTime": "06:00",
  "closeTime": "22:00",
  "status": "active"
}
```

## 🔧 Testing Without Backend

Nếu backend chưa sẵn sàng, ứng dụng sẽ show error messages nhưng vẫn functional. Có thể:

1. **Use Mock Data temporarily** (data trong `src/data/mockData.ts`)
2. **Setup Mock Server** với json-server hoặc MSW
3. **Wait for real backend** - UI đã sẵn sàng

## 🚨 Common Issues

### 1. CORS Error
```
Access-Control-Allow-Origin header is missing
```
**Fix**: Backend cần enable CORS cho frontend origin

### 2. Network Error  
```
Failed to fetch / Network error
```
**Fix**: Check backend đang chạy và URL đúng

### 3. 404 Not Found
```
Cannot GET /api/courts
```
**Fix**: Verify endpoint path khớp với frontend

## 📱 Features Ready

### HomePage
- ✅ Load courts from API
- ✅ Filter by indoor/outdoor
- ✅ Loading skeleton
- ✅ Error handling

### BookingPage
- ✅ Load court details
- ✅ Load time slots by date
- ✅ Create booking
- ✅ Form validation
- ✅ Success/error messages

### AdminPage (3 tabs)
- ✅ **Courts Tab**: CRUD operations
- ✅ **Pricing Tab**: Manage time slot prices
- ✅ **Bookings Tab**: View, edit, delete bookings

## 🎨 UI Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Loading states everywhere
- ✅ Error messages user-friendly
- ✅ Confirmation dialogs for delete
- ✅ Form validation
- ✅ Empty states
- ✅ Success notifications

## 📚 Documentation

1. **API_INTEGRATION.md** - Comprehensive API guide
2. **BACKEND_INTEGRATION_SUMMARY.md** - Implementation summary
3. **FEATURES.md** - App features
4. **README.md** - General overview
5. **DOCKER.md** - Docker setup
6. **DEPLOYMENT.md** - Deploy guide

## 🔐 Next Steps (Future)

- [ ] Authentication (JWT tokens)
- [ ] User roles (admin/customer)
- [ ] Real-time updates (WebSocket)
- [ ] Payment integration
- [ ] Email notifications
- [ ] Reviews & ratings
- [ ] Analytics dashboard

## 💡 Tips

1. **Start Small**: Implement 1-2 endpoints first (GET /api/courts, GET /api/health)
2. **Test Incrementally**: Test each endpoint sau khi implement
3. **Match Types**: Ensure backend response matches TypeScript interfaces
4. **CORS First**: Configure CORS trước khi test

## ✨ Ready to Go!

Frontend đã sẵn sàng 100% để connect với backend API. Chỉ cần:
1. Backend implement các endpoints
2. Update `VITE_API_BASE_URL` trong .env
3. Restart dev server

That's it! 🎉
