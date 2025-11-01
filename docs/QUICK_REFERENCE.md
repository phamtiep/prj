# 🚀 Quick Reference - Pickleball Court Booking

## URLs

```
Trang chủ:    http://localhost:5173/
Admin Panel:  http://localhost:5173/admin
Đặt sân:      http://localhost:5173/booking/:courtId
```

## Commands

### Development
```bash
npm run dev              # Start dev server
npm run build            # Build production
npm run preview          # Preview production build
npm run lint             # Run linter
```

### Docker
```bash
# Quick start
npm run docker:compose:up      # Start with docker-compose
npm run docker:compose:down    # Stop containers
npm run docker:compose:logs    # View logs

# Manual
npm run docker:build           # Build image
npm run docker:run             # Run container
npm run docker:stop            # Stop & remove container

# Scripts
.\scripts\docker-build.ps1     # Windows PowerShell
./scripts/docker-build.sh      # Linux/Mac Bash
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── ui/              # Button, Card, Badge
│   │   ├── layout/          # Header, Footer, Layout
│   │   ├── courts/          # CourtCard, CourtList, CourtDetails, CourtForm
│   │   └── booking/         # TimeSlotGrid, TimeSlotItem
│   ├── pages/
│   │   ├── HomePage.tsx     # Trang chủ
│   │   ├── BookingPage.tsx  # Đặt sân
│   │   └── AdminPage.tsx    # Quản trị (NEW)
│   ├── types/               # TypeScript types
│   ├── data/                # Mock data
│   └── config/              # Environment config (NEW)
├── Dockerfile               # Docker build (NEW)
├── docker-compose.yml       # Docker Compose (NEW)
├── nginx.conf               # Nginx config (NEW)
├── .env.example             # Environment template (NEW)
└── scripts/                 # Deployment scripts (NEW)
```

## Features

### Customer (Khách hàng)
- ✅ Xem danh sách sân
- ✅ Lọc sân (Trong nhà/Ngoài trời)
- ✅ Xem chi tiết sân + địa chỉ + Google Maps
- ✅ Đặt sân theo ngày & giờ

### Admin (Quản trị) - NEW
- ✅ Xem danh sách sân (Table view)
- ✅ Thêm sân mới (Full form)
- ✅ Sửa thông tin sân
- ✅ Xóa sân (với confirmation)
- ✅ Quản lý địa chỉ đầy đủ
- ✅ Quản lý tiện ích động

## Key Components

### CourtDetails (`src/components/courts/CourtDetails.tsx`)
Hiển thị chi tiết đầy đủ của sân:
- Gallery images
- Thông tin cơ bản (tên, giá, rating)
- Thông tin sân (bề mặt, số người, giờ hoạt động)
- Địa chỉ + Google Maps link
- Thông tin liên hệ
- Tiện ích

### CourtForm (`src/components/courts/CourtForm.tsx`)
Form thêm/sửa sân với:
- Validation đầy đủ
- Auto-generate địa chỉ
- Dynamic amenities
- Loading states
- Time pickers
- Dropdown selections

### AdminPage (`src/pages/AdminPage.tsx`)
Trang quản trị với:
- List view (table)
- Details view
- Create form
- Edit form
- CRUD operations
- Confirmation dialogs

## Environment Variables

### Required
```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

### Optional (with defaults)
```bash
VITE_APP_NAME=Pickleball Court Booking
VITE_ENABLE_BOOKING=true
VITE_ENABLE_PAYMENTS=false
VITE_DEFAULT_BOOKING_DURATION=60
VITE_DEFAULT_COURT_PRICE=100000
VITE_CURRENCY=VND
```

## Docker Quick Start

### Option 1: Docker Compose (Recommended)
```bash
# 1. Copy environment
cp .env.example .env

# 2. Start
docker-compose up -d

# 3. View logs
docker-compose logs -f

# 4. Stop
docker-compose down
```

### Option 2: Docker Manual
```bash
# 1. Build
docker build -t pickleball-frontend:latest .

# 2. Run
docker run -d -p 3000:80 --name pickleball-frontend pickleball-frontend:latest

# 3. Logs
docker logs -f pickleball-frontend

# 4. Stop
docker stop pickleball-frontend && docker rm pickleball-frontend
```

### Option 3: NPM Scripts
```bash
# Windows
.\scripts\docker-build.ps1

# Linux/Mac
chmod +x scripts/docker-build.sh
./scripts/docker-build.sh
```

## Admin Workflow

### 1. Thêm sân mới
```
/admin → Click "+ Thêm sân mới" → Fill form → Click "Thêm sân"
```

### 2. Chỉnh sửa sân
```
/admin → Click "Sửa" → Update form → Click "Cập nhật"
```

### 3. Xóa sân
```
/admin → Click "Xóa" → Confirm → Deleted
```

### 4. Xem chi tiết
```
/admin → Click "Xem" → View details → Actions: Edit/Delete
```

## Data Structure (Court)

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
    coordinates?: { lat: number; lng: number; }
  };
  phone?: string;
  email?: string;
  openTime: string;
  closeTime: string;
  surfaceType: 'acrylic' | 'concrete' | 'wood' | 'sport-court';
  maxPlayers: number;
  rating?: number;
  totalReviews?: number;
  status: 'active' | 'inactive' | 'maintenance';
  createdAt: string;
  updatedAt: string;
}
```

## Common Tasks

### Add new amenity
```typescript
// In CourtForm
<input value={newAmenity} onChange={(e) => setNewAmenity(e.target.value)} />
<button onClick={handleAddAmenity}>Thêm</button>
```

### Remove amenity
```typescript
const handleRemoveAmenity = (index: number) => {
  setFormData(prev => ({
    ...prev,
    amenities: prev.amenities.filter((_, i) => i !== index)
  }));
};
```

### Auto-generate address
```typescript
fullAddress: `${street}, ${ward}, ${district}, ${city}`
```

### Google Maps link
```typescript
href={`https://www.google.com/maps?q=${lat},${lng}`}
```

## UI Components

### Badge
```tsx
<Badge variant="primary">Text</Badge>
// Variants: primary, secondary, success, warning, danger, info
```

### Button
```tsx
<Button variant="primary" onClick={handler}>Text</Button>
// Variants: primary, secondary, outline, danger
// Sizes: sm, md, lg
```

## Troubleshooting

### Port already in use
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5173 | xargs kill -9
```

### Docker issues
```bash
# Rebuild without cache
docker-compose build --no-cache

# Remove all containers
docker-compose down -v

# Clean Docker
docker system prune -a
```

### TypeScript errors
```bash
# Check types
npm run build

# Restart TS server in VSCode
Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

## Documentation Files

- `README.md` - Main documentation
- `FEATURES.md` - Detailed features guide
- `DOCKER.md` - Docker deployment guide
- `DEPLOYMENT.md` - Production deployment checklist
- `UPDATE_SUMMARY.md` - Recent updates summary
- `QUICK_REFERENCE.md` - This file

## Support

- 📖 Documentation: See files above
- 🐛 Issues: Check console & network tab
- 💬 Questions: Review code comments
- 🔍 Search: Use grep/search in codebase

---

**Quick Tip:** Bookmark this file for fast reference during development!
