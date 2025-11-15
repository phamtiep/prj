# API Cleanup Summary

## ✅ Removed Unused APIs

### **Deleted from timeslotService.ts:**
- ❌ `updateTimeSlotPrice()` - No longer used
- ❌ `bulkUpdatePrices()` - No longer used
- ❌ `BulkPriceUpdateInput` interface

### **Deleted from dataService.ts:**
- ❌ `updateTimeSlotPrice()` 
- ❌ `bulkUpdatePrices()`

### **Deleted from AdminPage.tsx:**
- ❌ `handleUpdateTimeSlot()` handler
- ❌ `handleBulkUpdateSlots()` handler
- ❌ Props `onUpdateSlot` and `onBulkUpdate` from TimeSlotPricing component

---

## ✅ Active APIs (Currently Used)

### **Courts API:**
```typescript
getCourts(filters?)           // GET /courts
getCourtById(id)              // GET /courts/{courtId}
createCourt(data)             // POST /courts
updateCourt(id, data)         // PUT /courts/{courtId}
deleteCourt(id)               // DELETE /courts/{courtId}
```

### **Time Slots API:**
```typescript
getTimeSlots(filters?)        // GET /timeslots?courtId=&date=
getTimeslotsByDate(courtId, date) // GET /courts/{courtId}/timeslots/date
```

### **Pricing API (NEW - Weekly + Special Date):**
```typescript
// Weekly Pricing (default for each day of week)
updateWeeklyPricing(data)     // POST /timeslots/weekly-pricing
getWeeklyPricing(courtId)     // GET /timeslots/weekly-pricing/{courtId}

// Special Date Pricing (override for specific dates)
updateSpecialDatePricing(data) // POST /timeslots/special-date-pricing
getSpecialDatePricing(courtId) // GET /timeslots/special-date-pricing/{courtId}
```

### **Bookings API:**
```typescript
getBookings(filters?)         // GET /bookings
getBookingById(id)            // GET /bookings/{bookingId}
createBooking(data)           // POST /bookings
updateBooking(id, data)       // PATCH /bookings/{bookingId}
deleteBooking(id)             // DELETE /bookings/{bookingId}
```

---

## 📊 Pricing Architecture

### **How It Works:**

```
┌─────────────────────────────────────────┐
│   Weekly Pricing (Base Template)       │
│   - Court A: Mon 08:00-09:00 = 150k    │
│   - Court A: Mon 09:00-10:00 = 150k    │
│   - Court A: Tue 08:00-09:00 = 150k    │
│   - ... (7 days × N time ranges)       │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│   Special Date Pricing (Overrides)     │
│   - Court A: 2025-12-25 08:00-09:00 =  │
│     300k (Giáng sinh)                   │
│   - Court A: 2026-01-01 08:00-09:00 =  │
│     400k (Tết)                          │
└─────────────────────────────────────────┘
                  ↓
          Final TimeSlot.price
```

### **Frontend Flow:**

1. **Admin sets weekly pricing:**
   - Select time ranges (e.g., 08:00-09:00, 09:00-10:00)
   - Choose rule: "TẤT CẢ" / "CÙNG THỨ" / "NGÀY CỤ THỂ"
   - Enter price
   - Click Apply

2. **API calls:**
   - Rule "TẤT CẢ" → 7 × `POST /timeslots/weekly-pricing` (all days)
   - Rule "CÙNG THỨ" → 1 × `POST /timeslots/weekly-pricing` (specific day)
   - Rule "NGÀY CỤ THỂ" → N × `POST /timeslots/special-date-pricing` (override)

3. **Backend logic:**
   - When client requests time slots: `GET /timeslots?courtId=1&date=2025-11-09`
   - Backend checks:
     1. Is there special date pricing for this date + time range? → Use it
     2. If not, use weekly pricing for day of week (e.g., Monday) + time range
   - Returns `TimeSlot[]` with final `price` already calculated

---

## 📝 Data Types

### **WeeklyPricing:**
```typescript
{
  id: string
  courtId: string
  dayOfWeek: number        // 0-6 (0=Sunday, 6=Saturday)
  timeRange: string        // "08:00-09:00"
  price: number
}
```

### **SpecialDatePricing:**
```typescript
{
  id: string
  courtId: string
  date: string            // "2025-12-25"
  timeRange: string       // "08:00-09:00"
  price: number
  reason?: string         // "Giáng sinh"
}
```

### **TimeSlot:**
```typescript
{
  id: string
  courtId: string
  date: string           // "2025-11-09"
  startTime: string      // "08:00"
  endTime: string        // "09:00"
  isAvailable: boolean
  price: number          // Final price (from weekly or special)
}
```

---

## 🎯 Backend Implementation Guide

### **Database Tables:**

```sql
-- Weekly pricing (default template)
CREATE TABLE weekly_pricing (
  id UUID PRIMARY KEY,
  court_id UUID NOT NULL,
  day_of_week INT NOT NULL, -- 0-6
  time_range VARCHAR(20) NOT NULL, -- "08:00-09:00"
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  UNIQUE(court_id, day_of_week, time_range)
);

-- Special date pricing (overrides)
CREATE TABLE special_date_pricing (
  id UUID PRIMARY KEY,
  court_id UUID NOT NULL,
  date DATE NOT NULL,
  time_range VARCHAR(20) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  reason VARCHAR(255),
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  UNIQUE(court_id, date, time_range)
);
```

### **Pricing Lookup Logic:**

```typescript
function getTimeSlotsWithPricing(courtId, date) {
  const dayOfWeek = getDayOfWeek(date); // 0-6
  const slots = generateTimeSlots(courtId, date); // 06:00-22:00
  
  return slots.map(slot => {
    const timeRange = `${slot.startTime}-${slot.endTime}`;
    
    // 1. Try special date pricing first
    let pricing = db.specialDatePricing.findOne({
      court_id: courtId,
      date: date,
      time_range: timeRange
    });
    
    // 2. Fallback to weekly pricing
    if (!pricing) {
      pricing = db.weeklyPricing.findOne({
        court_id: courtId,
        day_of_week: dayOfWeek,
        time_range: timeRange
      });
    }
    
    // 3. Fallback to court base price
    const price = pricing?.price || court.pricePerHour;
    
    return {
      ...slot,
      price: price
    };
  });
}
```

---

## 📂 Files Updated

- ✅ `src/services/timeslotService.ts` - Removed unused APIs
- ✅ `src/services/dataService.ts` - Removed unused wrappers
- ✅ `src/pages/AdminPage.tsx` - Removed old handlers
- ✅ `src/components/admin/TimeSlotPricing.tsx` - Updated to use new pricing APIs
- ✅ `openapi-updated.yaml` - NEW OpenAPI spec with correct endpoints

---

## 🚀 Next Steps for Backend

1. **Create database tables** (weekly_pricing, special_date_pricing)
2. **Implement pricing lookup logic** (special → weekly → base)
3. **Create API endpoints:**
   - POST /timeslots/weekly-pricing
   - GET /timeslots/weekly-pricing/:courtId
   - POST /timeslots/special-date-pricing
   - GET /timeslots/special-date-pricing/:courtId
4. **Update GET /timeslots** to return final prices
5. **Test with frontend** (frontend is ready!)

---

## 📄 OpenAPI Spec

New spec file: `openapi-updated.yaml`

View in Swagger UI:
- Copy content to https://editor.swagger.io
- Or use local Swagger UI with `swagger.html`

Total endpoints: **15 endpoints** (cleaned from 20+)
