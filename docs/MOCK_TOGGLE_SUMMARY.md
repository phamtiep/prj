# Mock/API Toggle Implementation Summary

## ✅ Completed Changes

### 1. Environment Configuration
- **Added `VITE_USE_MOCK_DATA` to environment files:**
  - `.env.example` - Template with `VITE_USE_MOCK_DATA=true`
  - `.env.development` - Set to `true` (use mock data by default)
  - `.env.production` - Set to `false` (use real API in production)

- **Updated `src/config/env.ts`:**
  - Added `useMockData: boolean` property
  - Reads from `import.meta.env.VITE_USE_MOCK_DATA`
  - Type-safe access via `env.useMockData`

### 2. Data Service Layer
- **Created `src/services/dataService.ts`:**
  - Wrapper service that checks `env.useMockData` flag
  - If `true`: Returns mock data from `mockData.ts`
  - If `false`: Calls real API services
  - Maintains identical interface for both modes

### 3. Service Exports
- **Updated `src/services/index.ts`:**
  - Now exports `dataService` as primary interface
  - Direct API services still available via named exports:
    - `courtAPI.*`
    - `bookingAPI.*`
    - `timeslotAPI.*`

### 4. Mock Data Features
When `VITE_USE_MOCK_DATA=true`:
- ✅ Simulates 500ms API delay
- ✅ All CRUD operations work in-memory
- ✅ Filters and searches implemented
- ✅ Booking creates mark slots unavailable
- ✅ Booking deletes release slots
- ✅ Status mapping (no-show → cancelled)

### 5. Documentation
- **Created `MOCK_API_TOGGLE.md`:**
  - Complete guide on using the toggle feature
  - Configuration examples
  - Use cases and best practices
  - Troubleshooting tips
  - Limitations and comparisons

- **Updated `README.md`:**
  - Added `VITE_USE_MOCK_DATA` to API Configuration section
  - Marked API integration as completed
  - Linked to documentation

## 🎯 Usage

### Quick Toggle
```bash
# Edit .env.development
VITE_USE_MOCK_DATA=true   # Use mock data (no backend needed)
VITE_USE_MOCK_DATA=false  # Use real API

# Restart dev server
npm run dev
```

### In Code (No Changes Needed!)
```typescript
import { getCourts, createBooking } from '../services';

// Automatically uses mock or API based on env
const courts = await getCourts();
const booking = await createBooking(data);
```

### Force API Mode
```typescript
import { courtAPI } from '../services';

// Always calls real API regardless of env
const courts = await courtAPI.getCourts();
```

## 📋 Supported Operations

All operations support both mock and API modes:

### Courts
- `getCourts(filters?)` - Get all courts with filters
- `getCourtById(id)` - Get single court
- `createCourt(data)` - Create new court
- `updateCourt(id, data)` - Update court
- `deleteCourt(id)` - Delete court

### Time Slots
- `getTimeSlots(filters?)` - Get all slots with filters
- `getTimeslotsByDate(courtId, date)` - Get slots for specific date
- `updateTimeSlotPrice(slotId, price)` - Update slot price
- `bulkUpdatePrices(data)` - Update multiple slots

### Bookings
- `getBookings(filters?)` - Get all bookings with filters
- `getBookingById(id)` - Get single booking
- `createBooking(data)` - Create new booking
- `updateBooking(id, data)` - Update booking
- `deleteBooking(id)` - Delete booking

## 🔍 How It Works

```typescript
// dataService.ts
export const getCourts = async (filters?: CourtFilters): Promise<Court[]> => {
  if (env.useMockData) {
    // Mock mode: Return data from mockData.ts
    await mockDelay(500);
    return filterMockCourts(filters);
  }
  
  // API mode: Call real backend
  return apiGetCourts(filters);
};
```

## ✅ Benefits

1. **Easy Development** - Work without backend
2. **Quick Prototyping** - Faster iteration
3. **Offline Work** - No internet needed
4. **Simple Toggle** - Single variable switch
5. **No Code Changes** - Components work with both
6. **Type Safety** - Same types for mock and API
7. **Realistic Behavior** - Simulated delays and state

## 📂 Files Changed

```
e:\prj\prj\
├── .env.example                    # Added VITE_USE_MOCK_DATA
├── .env.development                # Added VITE_USE_MOCK_DATA=true
├── .env.production                 # Added VITE_USE_MOCK_DATA=false
├── MOCK_API_TOGGLE.md             # NEW: Complete documentation
├── README.md                       # Updated with toggle info
├── src/
│   ├── config/
│   │   └── env.ts                 # Added useMockData property
│   └── services/
│       ├── dataService.ts         # NEW: Mock/API wrapper
│       └── index.ts               # Updated exports
```

## 🧪 Testing

### Test Mock Mode
```bash
# 1. Set environment
echo "VITE_USE_MOCK_DATA=true" > .env.development

# 2. Start dev server
npm run dev

# 3. Check console
# Should see: "Running in MOCK mode"
```

### Test API Mode
```bash
# 1. Set environment
echo "VITE_USE_MOCK_DATA=false" > .env.development

# 2. Start backend (required!)
# Your backend must be running on http://localhost:8080

# 3. Start dev server
npm run dev

# 4. Check console
# Should see: "Running in API mode"
```

## 🎓 Key Concepts

### Data Adapter Pattern
The `dataService.ts` implements the adapter pattern:
- Single interface for multiple data sources
- Runtime switching based on configuration
- Transparent to consumers

### Environment-Based Configuration
- Development: Mock data for faster iteration
- Production: Real API for actual data
- Easy override with `.env.local`

### Type Consistency
- Both mock and API return same types
- TypeScript ensures compatibility
- No type casting needed in components

## 🚀 Next Steps

The toggle is ready to use! Just:

1. ✅ Use mock data in development (default)
2. ✅ Switch to API when backend is ready
3. ✅ No code changes in components
4. ✅ Deploy with `VITE_USE_MOCK_DATA=false`

**See [MOCK_API_TOGGLE.md](./MOCK_API_TOGGLE.md) for detailed guide!**
