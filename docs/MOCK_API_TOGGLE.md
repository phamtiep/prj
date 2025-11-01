# Mock Data vs Real API Toggle

## Overview
The application now supports easy switching between mock data and real backend API using a single environment variable.

## Configuration

### Environment Variable
```bash
VITE_USE_MOCK_DATA=true   # Use mock data from mockData.ts
VITE_USE_MOCK_DATA=false  # Use real backend API
```

### Default Settings

**Development** (`.env.development`):
```bash
VITE_USE_MOCK_DATA=true
```
- Uses mock data by default
- No backend required for development
- Faster iteration and testing

**Production** (`.env.production`):
```bash
VITE_USE_MOCK_DATA=false
```
- Always uses real API in production
- Connects to actual backend services

## How It Works

### 1. Data Service Layer
The `dataService.ts` acts as a data adapter that checks the `env.useMockData` flag:

```typescript
import { env } from '../config';

export const getCourts = async (filters?: CourtFilters): Promise<Court[]> => {
  if (env.useMockData) {
    // Return mock data with simulated delay
    await mockDelay();
    return mockCourts.filter(...);
  }
  
  // Call real API
  return apiGetCourts(filters);
};
```

### 2. Service Index
The `index.ts` exports the data service as the primary interface:

```typescript
// Use this for all data operations
export * from './dataService';

// Direct API access still available if needed
export * as courtAPI from './courtService';
export * as bookingAPI from './bookingService';
```

### 3. Mock Data Features
When using mock data (`VITE_USE_MOCK_DATA=true`):
- ✅ Simulates API delays (500ms) for realistic behavior
- ✅ Supports all CRUD operations in memory
- ✅ Maintains state during session (resets on refresh)
- ✅ Filters and searches work identically to API
- ✅ Booking creation marks time slots as unavailable
- ✅ Booking deletion releases time slots

## Usage in Components

No changes needed in your components! They already use the service layer:

```typescript
import { getCourts, createBooking, updateTimeSlotPrice } from '../services';

// This will automatically use mock or API based on env.useMockData
const courts = await getCourts({ isIndoor: true });
```

## Switching Modes

### Quick Switch for Testing

1. **Edit `.env.development`:**
   ```bash
   # Switch to real API
   VITE_USE_MOCK_DATA=false
   
   # Switch back to mock data
   VITE_USE_MOCK_DATA=true
   ```

2. **Restart dev server:**
   ```bash
   npm run dev
   ```

### Temporary Override

You can temporarily override in `.env.local` (not committed to git):
```bash
VITE_USE_MOCK_DATA=false
```

## Mock Data vs API Comparison

| Feature | Mock Data | Real API |
|---------|-----------|----------|
| **Backend Required** | ❌ No | ✅ Yes |
| **Network Calls** | ❌ Simulated | ✅ Actual HTTP |
| **Data Persistence** | ❌ Session only | ✅ Database |
| **Response Time** | Fixed 500ms | Variable |
| **API Delays/Timeouts** | ❌ Not simulated | ✅ Real behavior |
| **Error Handling** | Basic | Full API errors |
| **Authentication** | ❌ Not required | May be required |
| **Data Limits** | Small dataset | Production data |

## Mock Data Features

### Courts
- 4 sample courts with different configurations
- Indoor/outdoor options
- Various locations and amenities
- Price ranges from 200,000₫ - 450,000₫/hour

### Time Slots
- 16 slots per day (1-hour each)
- 7 days of data (today + 6 days)
- Mix of available/booked slots
- Peak hour indicators
- Custom pricing support

### Bookings
- 5 sample bookings
- Different statuses (confirmed, pending, cancelled)
- Payment statuses (paid, unpaid)
- Realistic booking data

## API Compatibility

The mock data service mimics the real API:

```typescript
// Both implementations support same operations
interface DataService {
  // Courts
  getCourts(filters?: CourtFilters): Promise<Court[]>
  getCourtById(id: string): Promise<Court>
  createCourt(data: any): Promise<Court>
  updateCourt(id: string, data: any): Promise<Court>
  deleteCourt(id: string): Promise<void>
  
  // Time Slots
  getTimeSlots(filters?: TimeSlotFilters): Promise<TimeSlot[]>
  getTimeslotsByDate(courtId: string, date: string): Promise<TimeSlot[]>
  updateTimeSlotPrice(slotId: string, price: number): Promise<TimeSlot>
  bulkUpdatePrices(data: BulkPriceUpdateInput): Promise<TimeSlot[]>
  
  // Bookings
  getBookings(filters?: BookingFilters): Promise<Booking[]>
  getBookingById(id: string): Promise<Booking>
  createBooking(data: BookingCreateInput): Promise<Booking>
  updateBooking(id: string, data: BookingUpdateInput): Promise<Booking>
  deleteBooking(id: string): Promise<void>
}
```

## Known Limitations

### Mock Data Limitations
1. **No persistence** - Data resets on page refresh
2. **No authentication** - All operations allowed
3. **Simple validation** - Basic error checking only
4. **No pagination** - Returns all data at once
5. **Status mapping** - 'no-show' status mapped to 'cancelled'

### When to Use Each Mode

**Use Mock Data (`true`) when:**
- 🔧 Developing new UI features
- 🎨 Working on styling/layout
- 🧪 Writing component tests
- 📱 Demo/presentation mode
- ⚡ Quick prototyping
- 🏠 Working offline

**Use Real API (`false`) when:**
- 🔌 Testing API integration
- 🐛 Debugging backend issues
- 📊 Working with production data
- 🔐 Testing authentication
- ⚡ Performance testing
- 🚀 Pre-deployment testing

## Troubleshooting

### Mock data not working
```bash
# Check environment variable
echo $env:VITE_USE_MOCK_DATA  # PowerShell
echo %VITE_USE_MOCK_DATA%     # CMD

# Verify in browser console
import { env } from './config';
console.log(env.useMockData);
```

### API calls still happening
- Restart dev server after changing `.env`
- Clear browser cache
- Check for `.env.local` overrides

### Mock data not updating
- Mock data is in-memory only
- Refresh page to reset to initial state
- Use browser DevTools to inspect state

## Best Practices

1. **Default to mock in development:**
   - Keep `VITE_USE_MOCK_DATA=true` in `.env.development`
   - Enables offline work and faster development

2. **Test with real API before deployment:**
   - Switch to `false` periodically
   - Verify API integration is working
   - Catch any breaking changes early

3. **Use `.env.local` for personal preferences:**
   - Don't commit `.env.local`
   - Override default settings per developer

4. **Document mock data assumptions:**
   - Keep `mockData.ts` up to date
   - Add comments for special cases
   - Match real API data structure

5. **Keep mock service in sync:**
   - Update when API changes
   - Maintain same response format
   - Include new features in mock

## Advanced Usage

### Access Both Mock and API
```typescript
import { 
  getCourts,           // Uses env.useMockData
  courtAPI,            // Direct API access
} from '../services';

// Force API call regardless of env
const apiCourts = await courtAPI.getCourts();

// Use configured mode
const courts = await getCourts();
```

### Runtime Mode Detection
```typescript
import { env } from '../config';

if (env.useMockData) {
  console.log('Running in MOCK mode');
  // Show banner or indicator
} else {
  console.log('Running in API mode');
  // Enable real-time features
}
```

## Migration Guide

If you were using services directly, no changes needed:

```typescript
// ✅ This still works - now uses dataService
import { getCourts } from '../services';

// ✅ You can also force API mode
import { courtAPI } from '../services';
const courts = await courtAPI.getCourts();
```

## Summary

**Single Variable Control:**
```bash
VITE_USE_MOCK_DATA=true   # Development with mock data
VITE_USE_MOCK_DATA=false  # Connect to real backend
```

**No Code Changes Required** - The service layer handles everything automatically!
