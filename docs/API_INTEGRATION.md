# API Integration Guide

## Overview
This document describes how the frontend integrates with the backend API. All API calls are now configured through environment variables and use a centralized service layer.

## Configuration

### Environment Variables

All backend configuration is managed through environment variables in `.env` files:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:8080/api
VITE_API_TIMEOUT=30000

# Feature Flags
VITE_ENABLE_BOOKING=true
VITE_ENABLE_PAYMENTS=false
VITE_ENABLE_NOTIFICATIONS=true

# Booking Configuration
VITE_DEFAULT_BOOKING_DURATION=60
VITE_MIN_BOOKING_DURATION=30
VITE_MAX_BOOKING_DURATION=120
VITE_BOOKING_SLOTS_PER_DAY=24

# Court Configuration
VITE_DEFAULT_COURT_PRICE=100000
VITE_CURRENCY=VND
```

### Type-Safe Config

Access environment variables through `src/config/env.ts`:

```typescript
import { env } from './config';

console.log(env.apiBaseUrl); // Type-safe access
console.log(env.apiTimeout);
console.log(env.features.booking);
```

## Service Layer Architecture

### Base API Client (`src/services/api.ts`)

The base API client provides:
- ✅ Automatic request/response handling
- ✅ Timeout management
- ✅ Error handling with typed errors
- ✅ JSON serialization/deserialization
- ✅ Query parameter building

```typescript
import { api, ApiError } from './services/api';

// GET request
const data = await api.get<Court[]>('/courts');

// POST request
const newCourt = await api.post<Court>('/courts', courtData);

// Error handling
try {
  await api.get('/courts');
} catch (err) {
  if (err instanceof ApiError) {
    console.log(err.status);    // HTTP status code
    console.log(err.message);   // Error message
    console.log(err.data);      // Additional error data
  }
}
```

## API Services

### Court Service (`src/services/courtService.ts`)

Handles all court-related operations:

```typescript
import { getCourts, getCourtById, createCourt, updateCourt, deleteCourt } from './services';

// Get all courts with filters
const courts = await getCourts({
  search: 'pickleball',
  isIndoor: true,
  minPrice: 50000,
  maxPrice: 200000,
  city: 'Hồ Chí Minh',
  district: 'Quận 1',
});

// Get single court
const court = await getCourtById('court-id');

// Create court
const newCourt = await createCourt({
  name: 'Court Name',
  description: 'Description',
  pricePerHour: 100000,
  imageUrl: 'https://...',
  isIndoor: true,
  address: { /* ... */ },
  // ... other fields
});

// Update court
const updated = await updateCourt('court-id', {
  pricePerHour: 120000,
});

// Delete court
await deleteCourt('court-id');

// Get available courts for date
const available = await getAvailableCourts('2024-01-15');

// Search by location
const nearby = await searchCourtsByLocation(10.7769, 106.7009, 10);
```

### Booking Service (`src/services/bookingService.ts`)

Handles all booking operations:

```typescript
import {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  cancelBooking,
  deleteBooking,
  getBookingStats,
} from './services';

// Get bookings with filters
const bookings = await getBookings({
  courtId: 'court-id',
  status: 'confirmed',
  paymentStatus: 'paid',
  startDate: '2024-01-01',
  endDate: '2024-01-31',
  search: 'John Doe',
});

// Create booking
const booking = await createBooking({
  courtId: 'court-id',
  timeSlotId: 'slot-id',
  userName: 'John Doe',
  userEmail: 'john@example.com',
  userPhone: '0123456789',
  notes: 'Special requirements',
});

// Update booking
const updated = await updateBooking('booking-id', {
  status: 'confirmed',
  paymentStatus: 'paid',
  notes: 'Updated notes',
});

// Cancel booking
await cancelBooking('booking-id', 'Customer request');

// Delete booking (admin)
await deleteBooking('booking-id');

// Get statistics
const stats = await getBookingStats('2024-01-01', '2024-01-31');
console.log(stats.total);
console.log(stats.totalRevenue);
```

### TimeSlot Service (`src/services/timeslotService.ts`)

Handles time slot and pricing operations:

```typescript
import {
  getTimeSlots,
  getTimeslotsByCourt,
  getTimeslotsByDate,
  getAvailableTimeSlots,
  updateTimeSlot,
  updateTimeSlotPrice,
  bulkUpdatePrices,
  togglePeakHour,
} from './services';

// Get time slots
const slots = await getTimeSlots({
  courtId: 'court-id',
  date: '2024-01-15',
  isAvailable: true,
});

// Get slots for court
const courtSlots = await getTimeslotsByCourt('court-id', '2024-01-01', '2024-01-31');

// Get slots for specific date
const dateSlots = await getTimeslotsByDate('court-id', '2024-01-15');

// Get available slots only
const available = await getAvailableTimeSlots('court-id', '2024-01-15');

// Update single slot
const updated = await updateTimeSlot('slot-id', {
  customPrice: 150000,
  isPeakHour: true,
  isAvailable: true,
});

// Update price only
await updateTimeSlotPrice('slot-id', 150000);

// Bulk update prices
await bulkUpdatePrices({
  slotIds: ['slot-1', 'slot-2', 'slot-3'],
  customPrice: 150000,
  isPeakHour: true,
});

// Toggle peak hour
await togglePeakHour(['slot-1', 'slot-2'], true);
```

## Expected Backend API Endpoints

The frontend expects the following REST API endpoints:

### Courts API
```
GET     /api/courts                    - Get all courts (with optional filters)
GET     /api/courts/:id                - Get court by ID
POST    /api/courts                    - Create new court
PUT     /api/courts/:id                - Update court
DELETE  /api/courts/:id                - Delete court
GET     /api/courts/available          - Get available courts for date
GET     /api/courts/search/location    - Search courts by location
GET     /api/courts/:id/timeslots      - Get timeslots for court
GET     /api/courts/:id/timeslots/date - Get timeslots for specific date
GET     /api/courts/:id/timeslots/available - Get available timeslots
POST    /api/courts/:id/timeslots/generate - Generate timeslots (admin)
GET     /api/courts/:id/bookings       - Get bookings for court
```

### Bookings API
```
GET     /api/bookings                  - Get all bookings (with filters)
GET     /api/bookings/:id              - Get booking by ID
POST    /api/bookings                  - Create new booking
PATCH   /api/bookings/:id              - Update booking
DELETE  /api/bookings/:id              - Delete booking (admin)
PATCH   /api/bookings/:id/cancel       - Cancel booking
GET     /api/bookings/user             - Get bookings by user email
GET     /api/bookings/stats            - Get booking statistics
PATCH   /api/bookings/:id/payment      - Confirm payment
```

### TimeSlots API
```
GET     /api/timeslots                 - Get all timeslots (with filters)
PATCH   /api/timeslots/:id             - Update timeslot
PATCH   /api/timeslots/:id/price       - Update timeslot price
PATCH   /api/timeslots/bulk-update     - Bulk update timeslots
POST    /api/timeslots/bulk-delete     - Bulk delete timeslots
PATCH   /api/timeslots/peak-hour       - Toggle peak hour
```

### Health Check
```
GET     /api/health                    - API health check
```

## Request/Response Formats

### Request Headers
```
Content-Type: application/json
```

### Response Format

All responses should follow this format:

**Success (200-299):**
```json
{
  "data": { /* actual data */ },
  "message": "Optional success message",
  "status": 200
}
```

Or simply return the data directly:
```json
{ /* actual data */ }
```

**Error (400-599):**
```json
{
  "message": "Error description",
  "status": 400,
  "errors": { /* optional validation errors */ }
}
```

## Data Types

### Court
```typescript
{
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  imageUrl: string;
  images?: string[];
  amenities: string[];
  isIndoor: boolean;
  address: {
    street: string;
    ward: string;
    district: string;
    city: string;
    fullAddress: string;
    coordinates?: { lat: number; lng: number; };
  };
  phone?: string;
  email?: string;
  openTime: string;  // HH:mm format
  closeTime: string; // HH:mm format
  surfaceType: 'acrylic' | 'concrete' | 'wood' | 'sport-court';
  maxPlayers: number;
  rating?: number;
  totalReviews?: number;
  status: 'active' | 'inactive' | 'maintenance';
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
}
```

### TimeSlot
```typescript
{
  id: string;
  courtId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  isAvailable: boolean;
  price: number;
  customPrice?: number;
  isPeakHour?: boolean;
}
```

### Booking
```typescript
{
  id: string;
  courtId: string;
  courtName?: string;
  timeSlotId: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  totalPrice: number;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string; // ISO datetime
  updatedAt?: string; // ISO datetime
}
```

## Error Handling

All pages and components handle API errors gracefully:

```typescript
try {
  const data = await getCourts();
  // Success handling
} catch (err) {
  if (err instanceof ApiError) {
    // Handle API errors
    console.error(`API Error ${err.status}: ${err.message}`);
    
    if (err.status === 404) {
      // Not found
    } else if (err.status === 500) {
      // Server error
    } else if (err.status === 0) {
      // Network error
    }
  }
}
```

## Loading States

All pages implement loading states:
- HomePage: Shows skeleton loaders while fetching courts
- BookingPage: Shows loading spinner while fetching court details
- AdminPage: Disables buttons and shows loading states during operations

## Development vs Production

### Development (.env.development)
```bash
VITE_API_BASE_URL=http://localhost:8080/api
VITE_ENVIRONMENT=development
```

### Production (.env.production)
```bash
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_ENVIRONMENT=production
```

### Docker
When running in Docker, override in `docker-compose.yml`:
```yaml
environment:
  - VITE_API_BASE_URL=http://backend:8080/api
```

## Testing the Integration

### 1. Check API Health
```typescript
import { checkApiHealth } from './services/api';

const isHealthy = await checkApiHealth();
console.log('API is', isHealthy ? 'healthy' : 'down');
```

### 2. Test Each Service
```bash
# Run the dev server
npm run dev

# Open browser console and test:
# - HomePage loads courts from API
# - BookingPage loads court details and timeslots
# - AdminPage CRUD operations work
```

### 3. Mock Backend (for development)
If backend is not ready, you can temporarily use mock data by:
1. Keep `mockData.ts` imports in pages
2. Or use a mock server like `json-server` or `MSW` (Mock Service Worker)

## Next Steps

1. **Implement Backend**: Create REST API matching the expected endpoints
2. **Authentication**: Add JWT token handling in API service
3. **WebSocket**: Add real-time updates for bookings
4. **Caching**: Implement React Query or SWR for better data fetching
5. **Optimistic Updates**: Update UI before API confirms changes
6. **Retry Logic**: Add automatic retry for failed requests

## Common Issues

### CORS Errors
If you see CORS errors, configure backend to allow your frontend origin:
```javascript
// Backend CORS config
cors({
  origin: ['http://localhost:5173', 'https://yourdomain.com'],
  credentials: true,
})
```

### Network Timeout
Increase timeout in `.env`:
```bash
VITE_API_TIMEOUT=60000  # 60 seconds
```

### 404 Not Found
Verify:
1. API base URL is correct
2. Backend is running
3. Endpoint paths match

### Type Errors
Ensure backend response matches TypeScript interfaces in `src/types/index.ts`
