// Address type
export interface Address {
  street: string;
  ward: string;
  district: string;
  city: string;
  fullAddress: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// Court types
export interface Court {
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  imageUrl: string;
  images?: string[]; // Multiple images
  amenities: string[];
  isIndoor: boolean;
  address: Address;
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

// Time slot types
export interface TimeSlot {
  id: string;
  courtId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  price: number; // Final price from backend
}

// Booking types
export interface Booking {
  id: string;
  courtId: string;
  courtName?: string; // For display purposes
  timeSlotId: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

// Booking form data
export interface BookingFormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes?: string;
}

// Weekly pricing template (default prices for each day of week)
export interface WeeklyPricing {
  id: string;
  courtId: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  timeRange: string; // e.g., "08:00-09:00"
  price: number;
  createdAt?: string;
  updatedAt?: string;
}

// Special date pricing (override weekly pricing for specific dates)
export interface SpecialDatePricing {
  id: string;
  courtId: string;
  date: string; // YYYY-MM-DD
  timeRange: string; // e.g., "08:00-09:00"
  price: number;
  reason?: string; // e.g., "Holiday", "Tournament"
  createdAt?: string;
  updatedAt?: string;
}

// Filter types
export interface CourtFilters {
  date?: string;
  isIndoor?: boolean;
  minPrice?: number;
  maxPrice?: number;
  status?: 'active' | 'inactive' | 'maintenance';
  district?: string;
  city?: string;
}

// Booking filters
export interface BookingFilters {
  courtId?: string;
  date?: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus?: 'unpaid' | 'paid' | 'refunded';
  customerName?: string;
  startDate?: string;
  endDate?: string;
}

// Court form data for create/update
export interface CourtFormData {
  name: string;
  description: string;
  pricePerHour: number;
  imageUrl: string;
  images?: string[];
  amenities: string[];
  isIndoor: boolean;
  address: Address;
  phone?: string;
  email?: string;
  openTime: string;
  closeTime: string;
  surfaceType: 'acrylic' | 'concrete' | 'wood' | 'sport-court';
  maxPlayers: number;
  status: 'active' | 'inactive' | 'maintenance';
}
