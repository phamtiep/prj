# API Endpoints Documentation

## Base URL
```
http://localhost:3000/api
```

## 1. Courts API

### 1.1 Get All Courts
```http
GET /courts
```

**Response:**
```json
{
  "data": [
    {
      "id": "1",
      "name": "Sân Pickleball A",
      "description": "Sân tiêu chuẩn, có mái che",
      "imageUrl": "https://example.com/court-a.jpg",
      "isActive": true
    }
  ]
}
```

### 1.2 Get Court By ID
```http
GET /courts/:id
```

**Response:**
```json
{
  "data": {
    "id": "1",
    "name": "Sân Pickleball A",
    "description": "Sân tiêu chuẩn, có mái che",
    "imageUrl": "https://example.com/court-a.jpg",
    "isActive": true
  }
}
```

### 1.3 Create Court (Admin)
```http
POST /courts
```

**Request Body:**
```json
{
  "name": "Sân Pickleball B",
  "description": "Sân VIP, có điều hòa",
  "imageUrl": "https://example.com/court-b.jpg",
  "isActive": true
}
```

**Response:**
```json
{
  "data": {
    "id": "2",
    "name": "Sân Pickleball B",
    "description": "Sân VIP, có điều hòa",
    "imageUrl": "https://example.com/court-b.jpg",
    "isActive": true
  }
}
```

### 1.4 Update Court (Admin)
```http
PUT /courts/:id
```

**Request Body:**
```json
{
  "name": "Sân Pickleball A - Updated",
  "description": "Sân tiêu chuẩn, có mái che, đã nâng cấp",
  "imageUrl": "https://example.com/court-a-new.jpg",
  "isActive": true
}
```

**Response:**
```json
{
  "data": {
    "id": "1",
    "name": "Sân Pickleball A - Updated",
    "description": "Sân tiêu chuẩn, có mái che, đã nâng cấp",
    "imageUrl": "https://example.com/court-a-new.jpg",
    "isActive": true
  }
}
```

### 1.5 Delete Court (Admin)
```http
DELETE /courts/:id
```

**Response:**
```json
{
  "message": "Court deleted successfully"
}
```

---

## 2. Time Slots API

### 2.1 Get Time Slots By Court and Date
```http
GET /timeslots?courtId={courtId}&date={date}
```

**Query Parameters:**
- `courtId`: string (required) - ID của sân
- `date`: string (required) - Ngày theo format YYYY-MM-DD (VD: "2025-11-01")

**Response:**
```json
{
  "data": [
    {
      "id": "1",
      "courtId": "1",
      "date": "2025-11-01",
      "startTime": "06:00",
      "endTime": "07:00",
      "price": 100000,
      "isAvailable": true
    },
    {
      "id": "2",
      "courtId": "1",
      "date": "2025-11-01",
      "startTime": "07:00",
      "endTime": "08:00",
      "price": 120000,
      "isAvailable": false
    }
  ]
}
```

### 2.2 Get Time Slot By ID
```http
GET /timeslots/:id
```

**Response:**
```json
{
  "data": {
    "id": "1",
    "courtId": "1",
    "date": "2025-11-01",
    "startTime": "06:00",
    "endTime": "07:00",
    "price": 100000,
    "isAvailable": true
  }
}
```

### 2.3 Create Time Slot (Admin)
```http
POST /timeslots
```

**Request Body:**
```json
{
  "courtId": "1",
  "date": "2025-11-02",
  "startTime": "06:00",
  "endTime": "07:00",
  "price": 100000,
  "isAvailable": true
}
```

**Response:**
```json
{
  "data": {
    "id": "25",
    "courtId": "1",
    "date": "2025-11-02",
    "startTime": "06:00",
    "endTime": "07:00",
    "price": 100000,
    "isAvailable": true
  }
}
```

### 2.4 Update Time Slot (Admin)
```http
PUT /timeslots/:id
```

**Request Body:**
```json
{
  "price": 150000,
  "isAvailable": false
}
```

**Response:**
```json
{
  "data": {
    "id": "1",
    "courtId": "1",
    "date": "2025-11-01",
    "startTime": "06:00",
    "endTime": "07:00",
    "price": 150000,
    "isAvailable": false
  }
}
```

### 2.5 Bulk Update Time Slots (Admin)
```http
PUT /timeslots/bulk
```

**Request Body:**
```json
{
  "courtId": "1",
  "date": "2025-11-01",
  "updates": [
    {
      "startTime": "06:00",
      "endTime": "07:00",
      "price": 100000
    },
    {
      "startTime": "07:00",
      "endTime": "08:00",
      "price": 120000
    },
    {
      "startTime": "17:00",
      "endTime": "18:00",
      "price": 150000
    }
  ]
}
```

**Response:**
```json
{
  "data": {
    "updated": 3,
    "timeslots": [...]
  }
}
```

### 2.6 Delete Time Slot (Admin)
```http
DELETE /timeslots/:id
```

**Response:**
```json
{
  "message": "Time slot deleted successfully"
}
```

---

## 3. Bookings API

### 3.1 Get All Bookings
```http
GET /bookings
```

**Query Parameters (Optional):**
- `courtId`: string - Filter by court ID
- `date`: string - Filter by date (YYYY-MM-DD)
- `status`: string - Filter by status (pending|confirmed|cancelled|completed)

**Response:**
```json
{
  "data": [
    {
      "id": "1",
      "timeSlotId": "1",
      "courtId": "1",
      "courtName": "Sân Pickleball A",
      "date": "2025-11-01",
      "startTime": "06:00",
      "endTime": "07:00",
      "price": 100000,
      "userName": "Nguyễn Văn A",
      "userPhone": "0912345678",
      "userEmail": "nguyenvana@example.com",
      "status": "confirmed",
      "paymentStatus": "paid",
      "notes": "Đặt cho nhóm 4 người",
      "createdAt": "2025-10-30T10:00:00Z"
    }
  ]
}
```

### 3.2 Get Booking By ID
```http
GET /bookings/:id
```

**Response:**
```json
{
  "data": {
    "id": "1",
    "timeSlotId": "1",
    "courtId": "1",
    "courtName": "Sân Pickleball A",
    "date": "2025-11-01",
    "startTime": "06:00",
    "endTime": "07:00",
    "price": 100000,
    "userName": "Nguyễn Văn A",
    "userPhone": "0912345678",
    "userEmail": "nguyenvana@example.com",
    "status": "confirmed",
    "paymentStatus": "paid",
    "notes": "Đặt cho nhóm 4 người",
    "createdAt": "2025-10-30T10:00:00Z"
  }
}
```

### 3.3 Create Booking
```http
POST /bookings
```

**Request Body:**
```json
{
  "timeSlotId": "2",
  "userName": "Trần Thị B",
  "userPhone": "0987654321",
  "userEmail": "tranthib@example.com",
  "notes": "Cần thuê vợt"
}
```

**Response:**
```json
{
  "data": {
    "id": "10",
    "timeSlotId": "2",
    "courtId": "1",
    "courtName": "Sân Pickleball A",
    "date": "2025-11-01",
    "startTime": "07:00",
    "endTime": "08:00",
    "price": 120000,
    "userName": "Trần Thị B",
    "userPhone": "0987654321",
    "userEmail": "tranthib@example.com",
    "status": "pending",
    "paymentStatus": "unpaid",
    "notes": "Cần thuê vợt",
    "createdAt": "2025-11-01T08:30:00Z"
  }
}
```

**Error Response (Time slot not available):**
```json
{
  "error": "Time slot is not available"
}
```

### 3.4 Update Booking (Admin)
```http
PUT /bookings/:id
```

**Request Body:**
```json
{
  "status": "confirmed",
  "paymentStatus": "paid",
  "notes": "Đã thanh toán qua chuyển khoản"
}
```

**Response:**
```json
{
  "data": {
    "id": "10",
    "timeSlotId": "2",
    "courtId": "1",
    "courtName": "Sân Pickleball A",
    "date": "2025-11-01",
    "startTime": "07:00",
    "endTime": "08:00",
    "price": 120000,
    "userName": "Trần Thị B",
    "userPhone": "0987654321",
    "userEmail": "tranthib@example.com",
    "status": "confirmed",
    "paymentStatus": "paid",
    "notes": "Đã thanh toán qua chuyển khoản",
    "createdAt": "2025-11-01T08:30:00Z",
    "updatedAt": "2025-11-01T09:00:00Z"
  }
}
```

### 3.5 Cancel Booking
```http
DELETE /bookings/:id
```

**Response:**
```json
{
  "message": "Booking cancelled successfully"
}
```

**Note:** Khi xóa booking, time slot tương ứng phải được set `isAvailable = true`

---

## 4. Pricing Rules API (Admin)

### 4.1 Get Pricing Rules
```http
GET /pricing-rules?courtId={courtId}
```

**Query Parameters:**
- `courtId`: string (optional) - Filter by court ID

**Response:**
```json
{
  "data": [
    {
      "id": "1",
      "courtId": "1",
      "timeRange": "06:00-12:00",
      "daysOfWeek": ["monday", "tuesday", "wednesday", "thursday", "friday"],
      "price": 100000,
      "isActive": true
    },
    {
      "id": "2",
      "courtId": "1",
      "timeRange": "17:00-22:00",
      "daysOfWeek": ["all"],
      "price": 150000,
      "isActive": true
    }
  ]
}
```

### 4.2 Create Pricing Rule (Admin)
```http
POST /pricing-rules
```

**Request Body:**
```json
{
  "courtId": "1",
  "timeRange": "12:00-17:00",
  "daysOfWeek": ["saturday", "sunday"],
  "price": 180000,
  "isActive": true
}
```

**Response:**
```json
{
  "data": {
    "id": "3",
    "courtId": "1",
    "timeRange": "12:00-17:00",
    "daysOfWeek": ["saturday", "sunday"],
    "price": 180000,
    "isActive": true
  }
}
```

### 4.3 Update Pricing Rule (Admin)
```http
PUT /pricing-rules/:id
```

**Request Body:**
```json
{
  "price": 200000,
  "isActive": true
}
```

**Response:**
```json
{
  "data": {
    "id": "3",
    "courtId": "1",
    "timeRange": "12:00-17:00",
    "daysOfWeek": ["saturday", "sunday"],
    "price": 200000,
    "isActive": true
  }
}
```

### 4.4 Delete Pricing Rule (Admin)
```http
DELETE /pricing-rules/:id
```

**Response:**
```json
{
  "message": "Pricing rule deleted successfully"
}
```

---

## Data Types

### Court
```typescript
interface Court {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
}
```

### TimeSlot
```typescript
interface TimeSlot {
  id: string;
  courtId: string;
  date: string;          // YYYY-MM-DD
  startTime: string;     // HH:mm
  endTime: string;       // HH:mm
  price: number;         // VND
  isAvailable: boolean;
}
```

### Booking
```typescript
interface Booking {
  id: string;
  timeSlotId: string;
  courtId: string;
  courtName: string;
  date: string;               // YYYY-MM-DD
  startTime: string;          // HH:mm
  endTime: string;            // HH:mm
  price: number;              // VND
  userName: string;
  userPhone: string;
  userEmail?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  notes?: string;
  createdAt: string;          // ISO 8601
  updatedAt?: string;         // ISO 8601
}
```

### PricingRule
```typescript
interface PricingRule {
  id: string;
  courtId: string;
  timeRange: string;          // "HH:mm-HH:mm"
  daysOfWeek: string[];       // ["monday", "tuesday", ...] or ["all"]
  price: number;              // VND
  isActive: boolean;
}
```

---

## Error Responses

### Standard Error Format
```json
{
  "error": "Error message description",
  "code": "ERROR_CODE",
  "details": {}
}
```

### Common HTTP Status Codes
- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource conflict (e.g., time slot already booked)
- `500 Internal Server Error` - Server error

---

## Business Logic Notes

### 1. Time Slot Availability
- Khi booking được tạo thành công → set `timeSlot.isAvailable = false`
- Khi booking bị cancelled/deleted → set `timeSlot.isAvailable = true`
- Chỉ có thể book time slot khi `isAvailable = true`

### 2. Booking Status Flow
```
pending → confirmed → completed
    ↓
cancelled (any time before completed)
```

### 3. Payment Status
- `unpaid`: Chưa thanh toán
- `paid`: Đã thanh toán
- `refunded`: Đã hoàn tiền (khi cancelled)

### 4. Time Slot Generation
- Có thể tự động generate time slots cho nhiều ngày
- Default time range: 06:00 - 22:00
- Default interval: 1 hour
- Price được calculate dựa trên pricing rules

### 5. Pricing Priority
Khi có nhiều pricing rules apply cho cùng time slot:
1. Specific day rules (monday, tuesday, etc.) > "all" days
2. Narrower time range > wider time range
3. Most recently created rule wins

---

## Authentication (Future)

Hiện tại chưa implement authentication. Trong tương lai có thể thêm:

```http
POST /auth/login
POST /auth/register
GET /auth/me
POST /auth/logout
```

**Authorization Header:**
```
Authorization: Bearer <token>
```

---

## Rate Limiting (Recommended)

Recommend implement rate limiting cho production:
- General endpoints: 100 requests/minute
- Booking creation: 10 requests/minute
- Admin endpoints: 200 requests/minute

---

## CORS Configuration

Backend cần enable CORS cho frontend URL:
```
http://localhost:5175 (development)
https://your-domain.com (production)
```

---

## Example cURL Commands

### Get Courts
```bash
curl -X GET http://localhost:3000/api/courts
```

### Create Booking
```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "timeSlotId": "1",
    "userName": "Nguyễn Văn A",
    "userPhone": "0912345678",
    "userEmail": "test@example.com",
    "notes": "Test booking"
  }'
```

### Get Time Slots
```bash
curl -X GET "http://localhost:3000/api/timeslots?courtId=1&date=2025-11-01"
```

### Update Booking Status (Admin)
```bash
curl -X PUT http://localhost:3000/api/bookings/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "confirmed",
    "paymentStatus": "paid"
  }'
```

---

## Database Schema Recommendation

### Courts Table
```sql
CREATE TABLE courts (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Time Slots Table
```sql
CREATE TABLE time_slots (
  id VARCHAR(36) PRIMARY KEY,
  court_id VARCHAR(36) NOT NULL,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (court_id) REFERENCES courts(id) ON DELETE CASCADE,
  UNIQUE KEY unique_slot (court_id, date, start_time)
);
```

### Bookings Table
```sql
CREATE TABLE bookings (
  id VARCHAR(36) PRIMARY KEY,
  time_slot_id VARCHAR(36) NOT NULL,
  user_name VARCHAR(255) NOT NULL,
  user_phone VARCHAR(20) NOT NULL,
  user_email VARCHAR(255),
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
  payment_status ENUM('unpaid', 'paid', 'refunded') DEFAULT 'unpaid',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (time_slot_id) REFERENCES time_slots(id) ON DELETE CASCADE
);
```

### Pricing Rules Table
```sql
CREATE TABLE pricing_rules (
  id VARCHAR(36) PRIMARY KEY,
  court_id VARCHAR(36) NOT NULL,
  time_range VARCHAR(50) NOT NULL,
  days_of_week JSON NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (court_id) REFERENCES courts(id) ON DELETE CASCADE
);
```

---

## Environment Variables

Backend cần các environment variables:
```env
PORT=3000
DATABASE_URL=mysql://user:password@localhost:3306/pickleball
CORS_ORIGIN=http://localhost:5175
NODE_ENV=development
```

---

**Last Updated:** November 1, 2025
**Version:** 1.0.0
