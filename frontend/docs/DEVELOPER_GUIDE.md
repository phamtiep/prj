# 🏗️ Architecture & Code Organization Guide

## Dành cho Developer mới tham gia dự án

**Last Updated:** November 1, 2025  
**Target Audience:** Developers có kinh nghiệm về React/TypeScript muốn hiểu cấu trúc dự án

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture Principles](#architecture-principles)
3. [Folder Structure](#folder-structure)
4. [Code Organization Patterns](#code-organization-patterns)
5. [Component Guidelines](#component-guidelines)
6. [State Management](#state-management)
7. [API Integration](#api-integration)
8. [Type System](#type-system)
9. [Styling Strategy](#styling-strategy)
10. [Best Practices](#best-practices)

---

## 🎯 Project Overview

### Tech Stack
```
Frontend Framework:  React 18 (Functional Components + Hooks)
Language:           TypeScript 5.6+ (Strict Mode)
Build Tool:         Vite 5.4+
Routing:            React Router v6
Styling:            Tailwind CSS 3.4+
Date Handling:      date-fns
```

### Application Type
- **SPA (Single Page Application)** với client-side routing
- **Booking System** cho sân pickleball
- **Admin Dashboard** cho quản lý
- **Responsive Design** - Mobile-first approach

---

## 🏛️ Architecture Principles

### 1. Component-Based Architecture
```
Mọi UI element là một component độc lập, reusable
├── Atomic Design Pattern
│   ├── Atoms (Button, Badge, Input)
│   ├── Molecules (Card, Form fields)
│   ├── Organisms (TimeSlotGrid, CourtList)
│   └── Pages (HomePage, BookingPage)
```

### 2. Separation of Concerns
```
UI Layer        → Components (Presentation)
Business Logic  → Services (API calls, data transformation)
State           → React Hooks (useState, useEffect)
Types           → TypeScript Interfaces
Utils           → Pure functions (formatters, validators)
```

### 3. Feature-Based Organization
```
Thay vì nhóm theo type (components, services...)
→ Nhóm theo feature (booking, courts, admin)
→ Dễ scale, dễ maintain
```

---

## 📁 Folder Structure

### Overview
```
prj/
├── src/                    # Source code chính
│   ├── components/         # React components
│   ├── pages/             # Page components (routes)
│   ├── services/          # API services
│   ├── types/             # TypeScript types
│   ├── utils/             # Helper functions
│   ├── config/            # Configuration
│   ├── data/              # Mock data
│   ├── hooks/             # Custom React hooks
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
│
├── docs/                  # Documentation
├── public/                # Static assets
├── package.json           # Dependencies
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript config
└── tailwind.config.js     # Tailwind config
```

### Detailed Structure

#### `/src/components/` - UI Components

```
components/
├── ui/                    # Atomic components (reusable across app)
│   ├── Button.tsx         # Primary button component
│   ├── Card.tsx           # Card container
│   ├── Badge.tsx          # Status badge
│   └── index.ts           # Barrel export
│
├── layout/                # Layout components
│   ├── Header.tsx         # App header with navigation
│   ├── Footer.tsx         # App footer
│   ├── Layout.tsx         # Main layout wrapper
│   └── index.ts
│
├── courts/                # Court-specific components
│   ├── CourtCard.tsx      # Individual court card
│   ├── CourtList.tsx      # List of courts
│   ├── CourtDetails.tsx   # Court detail view
│   ├── CourtForm.tsx      # Add/Edit court form
│   └── index.ts
│
├── booking/               # Booking-specific components
│   ├── TimeSlotGrid.tsx   # Grid of time slots
│   ├── TimeSlotItem.tsx   # Individual time slot
│   ├── TimeSlotPricing.tsx # Pricing display
│   ├── BookingManagement.tsx # Booking table
│   └── index.ts
│
└── admin/                 # Admin-specific components
    ├── CourtManagement.tsx
    ├── PricingManagement.tsx
    └── index.ts
```

**Nguyên tắc:**
- ✅ Mỗi component = 1 file
- ✅ Tên file = Tên component (PascalCase)
- ✅ Luôn có `index.ts` để export
- ✅ Component nhỏ < 300 dòng
- ✅ Component lớn → chia nhỏ

#### `/src/pages/` - Page Components

```
pages/
├── HomePage.tsx           # Landing page (/)
├── BookingPage.tsx        # Booking interface (/booking/:courtId)
├── AdminPage.tsx          # Admin dashboard (/admin)
└── index.ts               # Barrel export
```

**Đặc điểm:**
- Page = Route endpoint
- Kết hợp nhiều components
- Handle page-level state
- Connect với services

#### `/src/services/` - Business Logic

```
services/
├── api.ts                 # Base API client (fetch wrapper)
├── courtService.ts        # Court CRUD operations
├── bookingService.ts      # Booking operations
├── timeslotService.ts     # Time slot operations
├── dataService.ts         # Data orchestration layer
└── index.ts               # Barrel export
```

**Pattern:**
```typescript
// Service structure
export const courtService = {
  getAll: async () => Court[],
  getById: async (id: string) => Court,
  create: async (data: CreateCourtInput) => Court,
  update: async (id: string, data: UpdateCourtInput) => Court,
  delete: async (id: string) => void
}
```

#### `/src/types/` - Type Definitions

```
types/
├── index.ts               # Central type exports
└── (inline definitions)   # Types defined here
```

**Core Types:**
```typescript
// Domain models
interface Court { ... }
interface TimeSlot { ... }
interface Booking { ... }
interface PricingRule { ... }

// API types
interface ApiResponse<T> { data: T }
interface ApiError { ... }

// Form types
interface CourtFormData { ... }
interface BookingFormData { ... }
```

#### `/src/utils/` - Helper Functions

```
utils/
├── constants.ts           # App constants
├── formatters.ts          # Format functions (date, currency)
└── index.ts
```

**Nguyên tắc:**
- Pure functions only
- No side effects
- Well-tested
- Single responsibility

#### `/src/config/` - Configuration

```
config/
├── env.ts                 # Environment variables
└── index.ts
```

**Environment:**
```typescript
export const env = {
  apiBaseUrl: string,
  useMockData: boolean,
  features: { ... },
  booking: { ... },
  court: { ... }
}
```

#### `/src/data/` - Mock Data

```
data/
└── mockData.ts            # Mock data for development
```

**Usage:**
- Development only
- Toggle via `VITE_USE_MOCK_DATA=true`
- Matches real API structure

---

## 🧩 Code Organization Patterns

### 1. Barrel Exports

**Problem:** Import nhiều components
```typescript
// ❌ Bad
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
```

**Solution:** Barrel export với `index.ts`
```typescript
// components/ui/index.ts
export { Button } from './Button';
export { Card } from './Card';
export { Badge } from './Badge';

// ✅ Good
import { Button, Card, Badge } from '../../components/ui';
```

### 2. Component Structure

```typescript
// Standard component template
import React, { memo, useState, useCallback } from 'react';
import type { ComponentProps } from './types'; // If complex

// 1. Type definitions
interface TimeSlotItemProps {
  slot: TimeSlot;
  onSelect: (slot: TimeSlot) => void;
  isSelected?: boolean;
}

// 2. Component implementation
const TimeSlotItemComponent: React.FC<TimeSlotItemProps> = ({
  slot,
  onSelect,
  isSelected = false
}) => {
  // 3. Hooks (useState, useEffect, etc.)
  const [isHovered, setIsHovered] = useState(false);
  
  // 4. Event handlers
  const handleClick = useCallback(() => {
    onSelect(slot);
  }, [slot, onSelect]);
  
  // 5. Derived values
  const isAvailable = slot.isAvailable && !isSelected;
  
  // 6. Render
  return (
    <button
      onClick={handleClick}
      className={/* ... */}
    >
      {/* JSX */}
    </button>
  );
};

// 7. Export memoized component
export const TimeSlotItem = memo(TimeSlotItemComponent);
```

### 3. Service Pattern

```typescript
// services/courtService.ts

import { api } from './api';
import type { Court } from '../types';

// API endpoints as constants
const ENDPOINTS = {
  COURTS: '/courts',
  COURT_BY_ID: (id: string) => `/courts/${id}`,
} as const;

// Service object with all operations
export const courtService = {
  /**
   * Get all courts
   * @returns Array of courts
   */
  getAll: async (): Promise<Court[]> => {
    const response = await api.get<{ data: Court[] }>(ENDPOINTS.COURTS);
    return response.data;
  },

  /**
   * Get court by ID
   * @param id - Court ID
   * @returns Court object
   */
  getById: async (id: string): Promise<Court> => {
    const response = await api.get<{ data: Court }>(
      ENDPOINTS.COURT_BY_ID(id)
    );
    return response.data;
  },

  // ... other operations
};
```

### 4. Custom Hooks Pattern

```typescript
// hooks/useCourtData.ts

import { useState, useEffect } from 'react';
import { courtService } from '../services';
import type { Court } from '../types';

interface UseCourtDataResult {
  courts: Court[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export const useCourtData = (): UseCourtDataResult => {
  const [courts, setCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchCourts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await courtService.getAll();
      setCourts(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourts();
  }, []);

  return {
    courts,
    loading,
    error,
    refetch: fetchCourts
  };
};
```

---

## 🎨 Component Guidelines

### Component Types

#### 1. Presentational Components (UI)
```typescript
// Chỉ nhận props, render UI
// Không có business logic
// Không gọi API

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
  disabled
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={/* style based on variant */}
    >
      {children}
    </button>
  );
};
```

#### 2. Container Components (Smart)
```typescript
// Chứa business logic
// Gọi services, manage state
// Pass data xuống presentational components

export const CourtListContainer: React.FC = () => {
  // State management
  const { courts, loading, error } = useCourtData();
  const [filter, setFilter] = useState<CourtFilter>('all');
  
  // Business logic
  const filteredCourts = useMemo(
    () => courts.filter(court => filterCourt(court, filter)),
    [courts, filter]
  );
  
  // Render presentational components
  return (
    <div>
      <CourtFilter value={filter} onChange={setFilter} />
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : (
        <CourtList courts={filteredCourts} />
      )}
    </div>
  );
};
```

### Performance Optimization

#### React.memo
```typescript
// Use for components that re-render often with same props
export const TimeSlotItem = memo(TimeSlotItemComponent);
```

#### useMemo
```typescript
// Cache expensive computations
const filteredSlots = useMemo(
  () => slots.filter(slot => slot.date === selectedDate),
  [slots, selectedDate]
);
```

#### useCallback
```typescript
// Stable function references
const handleClick = useCallback(() => {
  onSelect(slot);
}, [slot, onSelect]);
```

---

## 💾 State Management

### Local State (useState)
```typescript
// Component-specific state
const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState<FormData>({});
```

### Server State
```typescript
// Data from API - managed by custom hooks
const { courts, loading, error } = useCourtData();
```

### Form State
```typescript
// Controlled components
const [name, setName] = useState('');
const [email, setEmail] = useState('');

<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
```

### URL State (React Router)
```typescript
// State in URL params
const { courtId } = useParams<{ courtId: string }>();
const navigate = useNavigate();

navigate(`/booking/${courtId}`);
```

**Nguyên tắc:**
- ✅ Local state cho UI state (modals, tabs, etc.)
- ✅ Server state cho data từ API
- ✅ URL state cho sharable state (court ID, filters)
- ✅ Đưa state lên parent nếu nhiều components cần

---

## 🔌 API Integration

### API Client (`services/api.ts`)
```typescript
class ApiClient {
  private baseURL: string;
  
  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`);
    if (!response.ok) throw new ApiError(response);
    return response.json();
  }
  
  async post<T>(endpoint: string, data: unknown): Promise<T> {
    // ...
  }
}

export const api = new ApiClient(env.apiBaseUrl);
```

### Service Layer
```typescript
// services/courtService.ts
export const courtService = {
  getAll: () => api.get<{ data: Court[] }>('/courts'),
  getById: (id: string) => api.get<{ data: Court }>(`/courts/${id}`),
  // ...
};
```

### Data Service (Orchestration)
```typescript
// services/dataService.ts
// Orchestrates multiple services
// Handles mock vs real API toggle

export const getCourtById = async (id: string): Promise<Court> => {
  if (env.useMockData) {
    return mockCourts.find(c => c.id === id) ?? throw new Error('Not found');
  }
  return courtService.getById(id);
};
```

### Usage in Components
```typescript
const BookingPage = () => {
  const [court, setCourt] = useState<Court | null>(null);
  const { courtId } = useParams();
  
  useEffect(() => {
    const loadCourt = async () => {
      try {
        const data = await getCourtById(courtId);
        setCourt(data);
      } catch (error) {
        console.error('Failed to load court:', error);
      }
    };
    loadCourt();
  }, [courtId]);
  
  // ...
};
```

---

## 📝 Type System

### Domain Types
```typescript
// Core business entities
export interface Court {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
}

export interface TimeSlot {
  id: string;
  courtId: string;
  date: string; // ISO date format
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  price: number;
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  timeSlotId: string;
  courtId: string;
  courtName: string;
  userName: string;
  userPhone: string;
  userEmail?: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  notes?: string;
  createdAt: string; // ISO datetime
}
```

### Enums
```typescript
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';
```

### Generic Types
```typescript
export interface ApiResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
```

### Utility Types
```typescript
// Pick only certain fields
type CourtSummary = Pick<Court, 'id' | 'name' | 'imageUrl'>;

// Make all fields optional
type PartialCourt = Partial<Court>;

// Make specific fields optional
type CourtFormData = Omit<Court, 'id'> & { id?: string };
```

---

## 🎨 Styling Strategy

### Tailwind CSS Utility-First

```tsx
// ✅ Good - Utility classes
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
  Click me
</button>

// ❌ Bad - Custom CSS
<button className="custom-button">
  Click me
</button>
```

### Responsive Design
```tsx
<div className="
  grid 
  grid-cols-1          // Mobile: 1 column
  sm:grid-cols-2       // Small: 2 columns
  md:grid-cols-3       // Medium: 3 columns
  lg:grid-cols-4       // Large: 4 columns
  gap-4
">
```

### Component Variants
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
}

const variantStyles = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
};

<button className={`px-4 py-2 rounded ${variantStyles[variant]}`}>
```

### Custom Tailwind Config
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          // ...
          900: '#1e3a8a',
        },
      },
    },
  },
};
```

---

## ✅ Best Practices

### 1. Naming Conventions

```typescript
// Components: PascalCase
TimeSlotItem.tsx
CourtCard.tsx

// Functions: camelCase
const handleClick = () => {};
const formatDate = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'http://...';
const MAX_RETRY_ATTEMPTS = 3;

// Types/Interfaces: PascalCase
interface UserProfile { }
type BookingStatus = ...;

// Files: kebab-case for non-components
court-service.ts
format-utils.ts
```

### 2. File Organization

```
✅ Single Responsibility
- One component per file
- One service per domain
- Clear, focused modules

✅ Co-location
- Keep related files together
- Test files next to source
- Types close to usage

✅ Index Files
- Use index.ts for barrel exports
- Makes imports cleaner
```

### 3. Component Design

```typescript
// ✅ Props interface first
interface Props {
  title: string;
  onClose: () => void;
}

// ✅ Destructure props
const Modal: React.FC<Props> = ({ title, onClose }) => {
  
  // ✅ Hooks at top
  const [isOpen, setIsOpen] = useState(true);
  
  // ✅ Event handlers grouped
  const handleClose = useCallback(() => {
    setIsOpen(false);
    onClose();
  }, [onClose]);
  
  // ✅ Early returns for conditionals
  if (!isOpen) return null;
  
  // ✅ JSX is clean and readable
  return <div>{title}</div>;
};
```

### 4. Error Handling

```typescript
// ✅ Try-catch in async functions
const loadData = async () => {
  try {
    const data = await api.get('/data');
    setData(data);
  } catch (error) {
    console.error('Failed to load:', error);
    setError(error);
  }
};

// ✅ Error boundaries for components
<ErrorBoundary fallback={<ErrorFallback />}>
  <App />
</ErrorBoundary>
```

### 5. TypeScript Best Practices

```typescript
// ✅ Use strict mode
"strict": true

// ✅ Explicit return types for public APIs
export const fetchCourt = async (id: string): Promise<Court> => {
  // ...
};

// ✅ Use type guards
function isCourt(obj: unknown): obj is Court {
  return typeof obj === 'object' && obj !== null && 'id' in obj;
}

// ✅ Avoid 'any', use 'unknown' instead
const parseJSON = (str: string): unknown => {
  return JSON.parse(str);
};
```

### 6. Performance

```typescript
// ✅ Memoize expensive computations
const filtered = useMemo(() => 
  items.filter(predicate),
  [items, predicate]
);

// ✅ Memoize components
export const ExpensiveComponent = memo(Component);

// ✅ Use keys properly in lists
{items.map(item => (
  <Item key={item.id} data={item} />
))}

// ❌ Don't create functions in render
// Bad
<button onClick={() => handleClick(id)}>

// ✅ Good
const handleClickWithId = useCallback(() => handleClick(id), [id]);
<button onClick={handleClickWithId}>
```

---

## 🚀 Development Workflow

### 1. Starting a New Feature

```bash
# 1. Create feature branch (if using git)
git checkout -b feature/booking-notes

# 2. Create necessary files
src/components/booking/BookingNotes.tsx
src/types/index.ts (add types)

# 3. Implement component
# 4. Add to index.ts export
# 5. Use in page component
# 6. Test manually
# 7. Commit changes
```

### 2. Adding a New Page

```typescript
// 1. Create page component
// src/pages/StatisticsPage.tsx
export const StatisticsPage: React.FC = () => {
  return <div>Statistics</div>;
};

// 2. Export from pages/index.ts
export { StatisticsPage } from './StatisticsPage';

// 3. Add route in App.tsx
<Route path="/statistics" element={<StatisticsPage />} />

// 4. Add navigation link in Header
<Link to="/statistics">Statistics</Link>
```

### 3. Adding a New API Service

```typescript
// 1. Define types (types/index.ts)
export interface Statistics {
  totalBookings: number;
  revenue: number;
}

// 2. Create service (services/statisticsService.ts)
export const statisticsService = {
  get: async (): Promise<Statistics> => {
    return api.get<{ data: Statistics }>('/statistics');
  }
};

// 3. Add to dataService.ts for mock toggle
export const getStatistics = async (): Promise<Statistics> => {
  if (env.useMockData) {
    return mockStatistics;
  }
  return statisticsService.get();
};

// 4. Use in component
const { statistics, loading } = useStatistics();
```

---

## 📚 Resources

### Documentation
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide)

### Internal Docs
- [API Endpoints](./API_ENDPOINTS.md)
- [Quick Reference](./QUICK_REFERENCE.md)
- [Features](./FEATURES.md)

### Code Style
- Follow existing patterns in codebase
- Use ESLint and TypeScript compiler
- Review before committing

---

## 🤝 Getting Help

### Code Questions
1. Check existing similar components
2. Review documentation
3. Ask team members

### Architecture Questions
1. Read this guide
2. Check [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)
3. Review related feature implementation

---

## ✅ Checklist for New Developers

- [ ] Clone repository and run locally
- [ ] Read this architecture guide
- [ ] Explore folder structure
- [ ] Review 2-3 existing components
- [ ] Understand API integration pattern
- [ ] Try adding a simple component
- [ ] Read API documentation
- [ ] Understand mock data toggle
- [ ] Set up development environment
- [ ] Join team communication channels

---

**Welcome to the team! Happy coding! 🎉**

**Questions?** Check [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md) or ask your team lead.
