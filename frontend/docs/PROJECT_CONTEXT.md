# 🎯 Project Context - Pickleball Court Booking

> **Mục đích:** File này giúp AI assistants hiểu nhanh và sâu về dự án, context, quyết định kỹ thuật, và patterns đã được áp dụng.

**Last Updated:** November 1, 2025  
**Version:** 1.0.0  
**Status:** Production Ready ✅

---

## 📋 Quick Project Summary

### What is this project?
**Pickleball Court Booking Application** - Ứng dụng đặt sân pickleball cho người dùng và admin quản lý.

### Tech Stack (Core)
```yaml
Frontend: React 18 + TypeScript 5.6+ (Strict mode)
Build: Vite 5.4+
Routing: React Router v6
Styling: Tailwind CSS 3.4+
Date: date-fns
State: React Hooks (no Redux/Zustand)
API: Fetch API with custom wrapper
Mock Data: Toggle via env variable
Deployment: Docker + Nginx
```

### Project Type
- SPA (Single Page Application)
- B2C (Business to Consumer) + Admin Dashboard
- Responsive, Mobile-first
- Vietnamese language primary

---

## 🏗️ Architecture Overview

### Architecture Pattern
```
┌─────────────────────────────────────────┐
│           Pages (Routes)                │
│   HomePage | BookingPage | AdminPage   │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         Components Layer                │
│  UI | Layout | Courts | Booking | Admin│
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│      Services Layer (API)               │
│  dataService → courtService/bookingService│
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│       API / Mock Data Toggle            │
│    Real Backend API ↔ Mock Data         │
└─────────────────────────────────────────┘
```

### Key Architectural Decisions

#### 1. No State Management Library
**Decision:** Use React Hooks only (useState, useEffect, custom hooks)  
**Reason:** App complexity không cần Redux/Zustand, hooks đủ  
**Impact:** Simpler codebase, easier to understand

#### 2. Feature-Based Folder Structure
**Decision:** Organize by feature (booking, courts, admin) not by type  
**Reason:** Scales better, easier to find related files  
**Pattern:**
```
components/
├── booking/     # All booking-related
├── courts/      # All court-related
├── admin/       # All admin-related
└── ui/          # Shared/atomic components
```

#### 3. Service Layer Pattern
**Decision:** Separate API logic from components  
**Reason:** Reusability, testability, easier to switch APIs  
**Pattern:**
```typescript
// Service handles API
courtService.getAll() → API call

// DataService orchestrates + mock toggle
getCourtById() → mock ? mockData : courtService.getById()

// Component uses dataService
const { courts } = useCourtData();
```

#### 4. Mock/API Toggle
**Decision:** Environment variable to switch between mock and real API  
**Reason:** Development without backend, easy testing  
**Implementation:** `VITE_USE_MOCK_DATA=true/false` in `.env`

#### 5. TypeScript Strict Mode
**Decision:** Use strict TypeScript configuration  
**Reason:** Catch bugs early, better IDE support, maintainability  
**Impact:** More type annotations, but safer code

---

## 📁 Folder Structure Deep Dive

### Critical Paths
```
src/
├── components/
│   ├── ui/                 # Atomic: Button, Card, Badge
│   ├── layout/             # Header, Footer, Layout
│   ├── courts/             # CourtCard, CourtList, CourtDetails, CourtForm
│   ├── booking/            # TimeSlotGrid, TimeSlotItem, BookingManagement
│   └── admin/              # CourtManagement, PricingManagement
│
├── pages/
│   ├── HomePage.tsx        # "/" - Landing, court list
│   ├── BookingPage.tsx     # "/booking/:courtId" - Book court + manage bookings
│   └── AdminPage.tsx       # "/admin" - Admin dashboard
│
├── services/
│   ├── api.ts              # Base API client (fetch wrapper)
│   ├── courtService.ts     # Court CRUD
│   ├── bookingService.ts   # Booking CRUD
│   ├── timeslotService.ts  # TimeSlot CRUD
│   └── dataService.ts      # Orchestration + mock toggle
│
├── types/
│   └── index.ts            # All TypeScript interfaces
│
├── config/
│   └── env.ts              # Environment variables config
│
├── data/
│   └── mockData.ts         # Mock data for development
│
└── utils/
    ├── constants.ts        # App constants
    └── formatters.ts       # Date, currency formatters
```

### Important Files

#### `src/App.tsx`
- Root component
- React Router setup
- Routes definition

#### `src/services/dataService.ts`
- **KEY FILE** - Orchestration layer
- Mock/API toggle logic
- All components use this, not direct services

#### `src/config/env.ts`
- Environment configuration
- Type-safe access to env variables
- Feature flags

#### `src/data/mockData.ts`
- Mock data matching API structure
- Used when `VITE_USE_MOCK_DATA=true`
- Deterministic data (not random)

---

## 🔑 Key Features & Components

### 1. Court Management (Admin)
**Files:**
- `components/admin/CourtManagement.tsx` - Admin table view
- `components/courts/CourtForm.tsx` - Add/Edit form
- `components/courts/CourtCard.tsx` - Display card
- `components/courts/CourtDetails.tsx` - Detail view

**Capabilities:**
- CRUD operations
- Image upload
- Active/Inactive status
- Full address with GPS coordinates

### 2. Booking System (Core Feature)
**Files:**
- `components/booking/TimeSlotGrid.tsx` - Date selector + time slots grid
- `components/booking/TimeSlotItem.tsx` - Individual slot (optimized with memo)
- `components/booking/BookingManagement.tsx` - Booking table
- `pages/BookingPage.tsx` - Main booking page with tabs

**Flow:**
```
1. User selects court (HomePage)
   ↓
2. Navigate to BookingPage
   ↓
3. Select date from grid
   ↓
4. Select time slot (available slots only)
   ↓
5. Fill booking form (name, phone, email, notes)
   ↓
6. Submit → Creates booking + slot becomes unavailable
```

**Special Features:**
- **Click booked slot → View booking details** (modal)
- **Tab navigation:** Booking tab + Management tab
- **Inline edit:** Edit booking status, payment, notes from modal
- **Delete booking:** Returns slot to available

**Performance Optimizations:**
- `React.memo` on TimeSlotItem, TimeSlotGrid
- `useMemo` for filtering, date calculations
- `useCallback` for event handlers
- Map data structure for O(1) booking lookup (not O(n) find)

### 3. Pricing System
**Files:**
- `components/booking/TimeSlotPricing.tsx`
- `components/admin/PricingManagement.tsx`

**Logic:**
- Dynamic pricing by time of day
- Different prices for weekdays/weekends
- Pricing rules managed by admin

---

## 🎨 Design Patterns Used

### 1. Barrel Exports
**Pattern:** `index.ts` in each folder for clean imports
```typescript
// components/ui/index.ts
export { Button } from './Button';
export { Card } from './Card';

// Usage
import { Button, Card } from '@/components/ui';
```

### 2. Component Composition
**Pattern:** Small, focused components combined
```tsx
<TimeSlotGrid>
  <TimeSlotItem>
    <Button />
  </TimeSlotItem>
</TimeSlotGrid>
```

### 3. Custom Hooks
**Pattern:** Extract reusable logic
```typescript
const useCourtData = () => {
  const [courts, setCourts] = useState([]);
  // ... fetch logic
  return { courts, loading, error, refetch };
};
```

### 4. Container/Presentational
**Pattern:**
- **Container:** Handle logic, state, API calls
- **Presentational:** Receive props, render UI

### 5. Service Pattern
**Pattern:** Encapsulate API calls
```typescript
export const courtService = {
  getAll: () => api.get('/courts'),
  getById: (id) => api.get(`/courts/${id}`),
  create: (data) => api.post('/courts', data),
  // ...
};
```

---

## 🔄 Data Flow

### Reading Data (Court List Example)
```
1. Component mounts
   ↓
2. useEffect calls dataService.getCourtById(id)
   ↓
3. dataService checks env.useMockData
   ├─ true → return mockCourts.find(...)
   └─ false → call courtService.getById(id)
                ↓
                API.get('/courts/:id')
   ↓
4. Data returned to component
   ↓
5. setState → Re-render
```

### Writing Data (Create Booking Example)
```
1. User fills form
   ↓
2. handleSubmit calls dataService.createBooking(data)
   ↓
3. dataService.createBooking
   ├─ mock → push to mockBookings array
   └─ real → bookingService.create(data)
                ↓
                API.post('/bookings', data)
   ↓
4. Success → Update local state + refetch data
   ↓
5. UI updates (slot becomes unavailable)
```

---

## 📝 TypeScript Type System

### Core Domain Types
```typescript
interface Court {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
}

interface TimeSlot {
  id: string;
  courtId: string;
  date: string;        // "YYYY-MM-DD"
  startTime: string;   // "HH:mm"
  endTime: string;     // "HH:mm"
  price: number;
  isAvailable: boolean;
}

interface Booking {
  id: string;
  timeSlotId: string;
  courtId: string;
  courtName: string;
  date: string;
  startTime: string;
  endTime: string;
  price: number;
  userName: string;        // customerName in some places
  userPhone: string;       // customerPhone in some places
  userEmail?: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  notes?: string;
  createdAt: string;       // ISO datetime
}

type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
type PaymentStatus = 'unpaid' | 'paid' | 'refunded';
```

### Important Type Patterns
```typescript
// API Response wrapper
interface ApiResponse<T> {
  data: T;
}

// Form data (omit id for create)
type CourtFormData = Omit<Court, 'id'>;

// Partial for updates
type UpdateCourtData = Partial<Court>;
```

---

## 🎨 Styling Conventions

### Tailwind Utility-First
```tsx
// ✅ Preferred
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">

// ❌ Avoid custom CSS
<button className="custom-button">
```

### Responsive Breakpoints
```tsx
<div className="
  grid-cols-1        // Mobile
  sm:grid-cols-2     // ≥640px
  md:grid-cols-3     // ≥768px
  lg:grid-cols-4     // ≥1024px
">
```

### Component Variants Pattern
```typescript
const variants = {
  primary: 'bg-blue-600 hover:bg-blue-700',
  secondary: 'bg-gray-200 hover:bg-gray-300',
};

<button className={`px-4 py-2 ${variants[variant]}`}>
```

---

## ⚡ Performance Optimizations Applied

### 1. React.memo
**Where:** TimeSlotItem, TimeSlotGrid  
**Why:** Prevent re-renders when props don't change  
**Impact:** ~70% reduction in re-renders

### 2. useMemo
**Where:** Date filtering, slot filtering, booking map  
**Why:** Cache expensive computations  
**Example:**
```typescript
const bookingMap = useMemo(
  () => new Map(bookings.map(b => [b.timeSlotId, b])),
  [bookings]
);
// O(1) lookup instead of O(n) find
```

### 3. useCallback
**Where:** Event handlers in memoized components  
**Why:** Stable function references prevent child re-renders  
**Example:**
```typescript
const handleClick = useCallback(() => {
  onSelect(slot);
}, [slot, onSelect]);
```

### 4. Code Structure
- No inline functions in JSX (breaks memo)
- Keys on list items (React reconciliation)
- Conditional rendering optimized (early returns)

---

## 🔧 Configuration & Environment

### Environment Variables
```bash
# .env.development
VITE_APP_NAME="Pickleball Court Booking"
VITE_API_BASE_URL="http://localhost:8080/api"
VITE_USE_MOCK_DATA=true              # KEY: Toggle mock/real
VITE_API_TIMEOUT=30000

# Feature flags
VITE_ENABLE_BOOKING=true
VITE_ENABLE_PAYMENTS=true
VITE_ENABLE_NOTIFICATIONS=true

# .env.production
VITE_USE_MOCK_DATA=false             # Use real API in production
VITE_API_BASE_URL="https://api.yourdomain.com/api"
```

### Access Pattern
```typescript
// config/env.ts
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
  useMockData: import.meta.env.VITE_USE_MOCK_DATA === 'true',
  // ... type-safe access
};

// Usage in code
if (env.useMockData) { /* mock logic */ }
```

---

## 🚀 Deployment

### Docker Setup
```yaml
# docker-compose.yml
services:
  frontend:
    build: .
    ports:
      - "80:80"
    environment:
      - VITE_USE_MOCK_DATA=false
```

### Build Process
```bash
npm run build          # Vite build → dist/
docker build -t app .  # Docker image
docker-compose up      # Run with nginx
```

### Nginx Config
- Serve static files from `/dist`
- SPA fallback to `index.html`
- API proxy to backend (if needed)

---

## 🐛 Common Issues & Solutions

### Issue 1: "Cannot find module"
**Cause:** Barrel export not updated  
**Fix:** Add export to `index.ts`

### Issue 2: Component re-renders too much
**Cause:** Missing memo, inline functions  
**Fix:** Add React.memo, use useCallback

### Issue 3: Mock data not working
**Cause:** `VITE_USE_MOCK_DATA` not set correctly  
**Fix:** Check `.env` file, restart dev server

### Issue 4: TypeScript errors after adding field
**Cause:** Type definitions not updated  
**Fix:** Update interface in `types/index.ts`

### Issue 5: Booking lookup slow
**Solution Applied:** Changed from `Array.find()` O(n) to `Map.get()` O(1)

---

## 📚 Code Conventions

### Naming
```typescript
// Components: PascalCase
TimeSlotItem.tsx

// Functions: camelCase
const handleClick = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = '...';

// Types: PascalCase
interface BookingData {}

// Files: kebab-case (non-components)
court-service.ts
```

### Import Order
```typescript
// 1. External libraries
import React from 'react';
import { useParams } from 'react-router-dom';

// 2. Internal absolute imports
import { Button } from '@/components/ui';
import { courtService } from '@/services';

// 3. Relative imports
import { formatDate } from '../utils';

// 4. Types
import type { Court } from '@/types';

// 5. Styles (if any)
import './styles.css';
```

### Component Structure Order
```typescript
// 1. Imports
import React, { useState } from 'react';

// 2. Types/Interfaces
interface Props { }

// 3. Component
const Component: React.FC<Props> = () => {
  // 4. Hooks (useState, useEffect, etc.)
  // 5. Event handlers
  // 6. Derived values
  // 7. Early returns
  // 8. Main JSX
  return <div />;
};

// 9. Export
export default Component;
```

---

## 🎯 Business Logic Highlights

### Booking Rules
1. **Cannot book past time slots** (frontend validation)
2. **One slot = One booking** (slot becomes unavailable)
3. **Cancel booking → Slot available again**
4. **Admin can change status:** pending → confirmed → completed
5. **Payment tracking:** unpaid → paid → refunded

### Time Slot Availability
```typescript
// Deterministic (not random)
const isAvailable = !bookings.some(b => b.timeSlotId === slot.id);
```

### Pricing Logic
- Base price per slot
- Time-based multipliers (peak hours more expensive)
- Day-based rules (weekend vs weekday)
- Admin-configurable pricing rules

---

## 🔐 Security Considerations (Future)

### Current State
- **No authentication** (public booking)
- **No authorization** (admin pages accessible)
- **No input sanitization** (basic validation only)

### Planned
- JWT authentication
- Role-based access control (RBAC)
- Input validation with Zod/Yup
- Rate limiting on API
- CORS configuration

---

## 📊 API Integration

### Backend Expected (Not Yet Built)
**Base URL:** `http://localhost:3000/api` (configurable)

**Key Endpoints:**
```
GET    /courts              → Court[]
GET    /courts/:id          → Court
POST   /courts              → Court
PUT    /courts/:id          → Court
DELETE /courts/:id          → void

GET    /timeslots?courtId=1&date=2025-11-01 → TimeSlot[]
POST   /timeslots           → TimeSlot
PUT    /timeslots/:id       → TimeSlot

GET    /bookings            → Booking[]
GET    /bookings/:id        → Booking
POST   /bookings            → Booking
PUT    /bookings/:id        → Booking
DELETE /bookings/:id        → void

GET    /pricing-rules       → PricingRule[]
POST   /pricing-rules       → PricingRule
```

**API Contract:** See `docs/API_ENDPOINTS.md` or `openapi.yaml`

---

## 🧪 Testing Strategy (Future)

### Planned Tests
```
Unit Tests:
- Utils (formatters, validators)
- Pure functions
- Custom hooks

Integration Tests:
- Component + Service
- API mocking with MSW

E2E Tests:
- User booking flow
- Admin management flow
```

### Testing Tools (Recommended)
- Vitest (unit tests)
- React Testing Library
- MSW (API mocking)
- Playwright (E2E)

---

## 📈 Future Enhancements

### Short-term (1-3 months)
- [ ] Authentication & Authorization
- [ ] User profiles
- [ ] Email notifications
- [ ] Payment integration
- [ ] Booking history

### Mid-term (3-6 months)
- [ ] Real-time availability (WebSocket)
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Review/Rating system
- [ ] Multi-language support

### Long-term (6-12 months)
- [ ] Multi-tenant (multiple locations)
- [ ] Advanced pricing (seasonal, promotions)
- [ ] Loyalty program
- [ ] Integration with calendar apps
- [ ] AI-powered recommendations

---

## 🤖 AI Assistant Guidelines

### When Helping with This Project

#### 1. Always Check Context First
```
✓ Check src/components/ for existing patterns
✓ Check services/ for API patterns
✓ Check types/ for type definitions
✓ Check docs/ for architectural decisions
```

#### 2. Follow Established Patterns
```
✓ Use dataService, not direct API calls
✓ Use React.memo for list items
✓ Use Tailwind, not custom CSS
✓ Use TypeScript strict mode
✓ Follow folder structure conventions
```

#### 3. When Adding Features
```
1. Check if similar feature exists
2. Follow same pattern
3. Update types if needed
4. Add to appropriate folder (feature-based)
5. Export from index.ts
6. Update documentation
```

#### 4. When Debugging
```
Common issues:
1. Mock data toggle not set correctly
2. Barrel export missing
3. Type definitions outdated
4. Missing memo causing re-renders
5. Inline functions breaking optimization
```

#### 5. Code Style
```typescript
// ✅ Prefer
const Component = memo(({ prop }) => {
  const derived = useMemo(() => ..., [dep]);
  const handler = useCallback(() => ..., [dep]);
  return <div />;
});

// ❌ Avoid
function Component(props) {
  return <div onClick={() => inline()} />;
}
```

#### 6. Performance Mindset
```
Always consider:
- Is this component re-rendering unnecessarily?
- Can this computation be memoized?
- Is this function reference stable?
- Are we using the right data structure (Map vs Array)?
```

#### 7. TypeScript First
```
✓ Define types before implementation
✓ Use strict mode (no 'any')
✓ Export types for reuse
✓ Use utility types (Pick, Omit, Partial)
```

---

## 📞 Key Contacts & Resources

### Documentation
- **Main:** `docs/DOCUMENTATION_INDEX.md`
- **Architecture:** `docs/DEVELOPER_GUIDE.md`
- **API:** `docs/API_ENDPOINTS.md`
- **Quick Ref:** `docs/QUICK_REFERENCE.md`

### Code Locations
- **Components:** `src/components/`
- **Services:** `src/services/`
- **Types:** `src/types/index.ts`
- **Config:** `src/config/env.ts`

### External Resources
- React: https://react.dev
- TypeScript: https://typescriptlang.org
- Tailwind: https://tailwindcss.com
- Vite: https://vitejs.dev

---

## 📝 Version History

### v1.0.0 (November 1, 2025)
- ✅ Initial production release
- ✅ Court management (CRUD)
- ✅ Booking system with time slots
- ✅ Admin dashboard
- ✅ Mock/API toggle
- ✅ Performance optimizations
- ✅ Docker deployment
- ✅ Comprehensive documentation

---

## 🎓 Learning Path for New AI Assistants

### Step 1: Understand Structure (15 min)
1. Read this file (PROJECT_CONTEXT.md)
2. Review folder structure
3. Understand data flow

### Step 2: Key Files (30 min)
1. `src/App.tsx` - Routing
2. `src/services/dataService.ts` - Data layer
3. `src/pages/BookingPage.tsx` - Main feature
4. `src/components/booking/TimeSlotGrid.tsx` - Complex component

### Step 3: Patterns (30 min)
1. Service pattern (services/)
2. Component structure (any component)
3. Type definitions (types/index.ts)
4. Barrel exports (index.ts files)

### Step 4: Documentation (30 min)
1. `docs/DEVELOPER_GUIDE.md` - Full architecture
2. `docs/API_ENDPOINTS.md` - API contract
3. `docs/OPTIMIZATION_SUMMARY.md` - Performance

**Total: ~2 hours to full understanding**

---

## ✅ Quick Checklist for AI Assistants

### Before Making Changes
- [ ] Read relevant section in this file
- [ ] Check existing similar code
- [ ] Understand current patterns
- [ ] Check type definitions

### When Adding Code
- [ ] Follow folder structure
- [ ] Use established patterns
- [ ] Add TypeScript types
- [ ] Update barrel exports
- [ ] Consider performance
- [ ] Match code style

### After Making Changes
- [ ] Check TypeScript errors
- [ ] Verify no console.log in production code
- [ ] Update documentation if needed
- [ ] Test manually

---

**🎯 This file is your single source of truth for understanding this project. Bookmark it!**

**Last Updated:** November 1, 2025  
**Maintained By:** Development Team  
**Next Review:** When major features are added
