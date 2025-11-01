import { env } from '../config';
import { Court, TimeSlot, Booking } from '../types';
import { mockCourts, mockTimeSlots, mockBookings } from '../data/mockData';
import {
  getCourts as apiGetCourts,
  getCourtById as apiGetCourtById,
  createCourt as apiCreateCourt,
  updateCourt as apiUpdateCourt,
  deleteCourt as apiDeleteCourt,
  CourtFilters,
} from './courtService';
import {
  getBookings as apiGetBookings,
  getBookingById as apiGetBookingById,
  createBooking as apiCreateBooking,
  updateBooking as apiUpdateBooking,
  deleteBooking as apiDeleteBooking,
  BookingCreateInput,
  BookingUpdateInput,
  BookingFilters,
} from './bookingService';
import {
  getTimeSlots as apiGetTimeSlots,
  getTimeslotsByDate as apiGetTimeslotsByDate,
  updateTimeSlotPrice as apiUpdateTimeSlotPrice,
  bulkUpdatePrices as apiBulkUpdatePrices,
  BulkPriceUpdateInput,
  TimeSlotFilters,
} from './timeslotService';

/**
 * Data Service - Wrapper that switches between mock data and real API
 * Control via VITE_USE_MOCK_DATA environment variable
 */

// Helper to simulate API delay for mock data
const mockDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// ==================== COURTS ====================

export const getCourts = async (filters?: CourtFilters): Promise<Court[]> => {
  if (env.useMockData) {
    await mockDelay();
    let filtered = [...mockCourts];
    
    if (filters?.isIndoor !== undefined) {
      filtered = filtered.filter(c => c.isIndoor === filters.isIndoor);
    }
    if (filters?.district) {
      filtered = filtered.filter(c => c.address.district.includes(filters.district!));
    }
    if (filters?.city) {
      filtered = filtered.filter(c => c.address.city.includes(filters.city!));
    }
    
    return filtered;
  }
  
  return apiGetCourts(filters);
};

export const getCourtById = async (id: string): Promise<Court> => {
  if (env.useMockData) {
    await mockDelay();
    const court = mockCourts.find(c => c.id === id);
    if (!court) throw new Error('Court not found');
    return court;
  }
  
  return apiGetCourtById(id);
};

export const createCourt = async (data: any): Promise<Court> => {
  if (env.useMockData) {
    await mockDelay();
    const newCourt: Court = {
      ...data,
      id: Date.now().toString(),
      rating: 0,
      totalReviews: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockCourts.push(newCourt);
    return newCourt;
  }
  
  return apiCreateCourt(data);
};

export const updateCourt = async (id: string, data: any): Promise<Court> => {
  if (env.useMockData) {
    await mockDelay();
    const index = mockCourts.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Court not found');
    
    mockCourts[index] = {
      ...mockCourts[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return mockCourts[index];
  }
  
  return apiUpdateCourt(id, data);
};

export const deleteCourt = async (id: string): Promise<void> => {
  if (env.useMockData) {
    await mockDelay();
    const index = mockCourts.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Court not found');
    mockCourts.splice(index, 1);
    return;
  }
  
  return apiDeleteCourt(id);
};

// ==================== TIME SLOTS ====================

export const getTimeSlots = async (filters?: TimeSlotFilters): Promise<TimeSlot[]> => {
  if (env.useMockData) {
    await mockDelay();
    let filtered = [...mockTimeSlots];
    
    if (filters?.courtId) {
      filtered = filtered.filter(s => s.courtId === filters.courtId);
    }
    if (filters?.date) {
      filtered = filtered.filter(s => s.date === filters.date);
    }
    
    return filtered;
  }
  
  return apiGetTimeSlots(filters);
};

export const getTimeslotsByDate = async (courtId: string, date: string): Promise<TimeSlot[]> => {
  if (env.useMockData) {
    await mockDelay();
    return mockTimeSlots.filter(s => s.courtId === courtId && s.date === date);
  }
  
  return apiGetTimeslotsByDate(courtId, date);
};

export const updateTimeSlotPrice = async (slotId: string, customPrice: number): Promise<TimeSlot> => {
  if (env.useMockData) {
    await mockDelay();
    const slot = mockTimeSlots.find(s => s.id === slotId);
    if (!slot) throw new Error('Time slot not found');
    slot.customPrice = customPrice;
    return slot;
  }
  
  return apiUpdateTimeSlotPrice(slotId, customPrice);
};

export const bulkUpdatePrices = async (data: BulkPriceUpdateInput): Promise<TimeSlot[]> => {
  if (env.useMockData) {
    await mockDelay();
    const updatedSlots: TimeSlot[] = [];
    
    data.slotIds.forEach(slotId => {
      const slot = mockTimeSlots.find(s => s.id === slotId);
      if (slot) {
        slot.customPrice = data.customPrice;
        if (data.isPeakHour !== undefined) {
          slot.isPeakHour = data.isPeakHour;
        }
        updatedSlots.push(slot);
      }
    });
    
    return updatedSlots;
  }
  
  return apiBulkUpdatePrices(data);
};

// ==================== BOOKINGS ====================

export const getBookings = async (filters?: BookingFilters): Promise<Booking[]> => {
  if (env.useMockData) {
    await mockDelay();
    let filtered = [...mockBookings];
    
    if (filters?.courtId) {
      filtered = filtered.filter(b => b.courtId === filters.courtId);
    }
    if (filters?.status) {
      filtered = filtered.filter(b => b.status === filters.status);
    }
    if (filters?.paymentStatus) {
      filtered = filtered.filter(b => b.paymentStatus === filters.paymentStatus);
    }
    
    return filtered;
  }
  
  return apiGetBookings(filters);
};

export const getBookingById = async (id: string): Promise<Booking> => {
  if (env.useMockData) {
    await mockDelay();
    const booking = mockBookings.find(b => b.id === id);
    if (!booking) throw new Error('Booking not found');
    return booking;
  }
  
  return apiGetBookingById(id);
};

export const createBooking = async (data: BookingCreateInput): Promise<Booking> => {
  if (env.useMockData) {
    await mockDelay();
    const timeSlot = mockTimeSlots.find(s => s.id === data.timeSlotId);
    const court = mockCourts.find(c => c.id === data.courtId);
    
    if (!timeSlot || !court) throw new Error('Invalid booking data');
    
    const newBooking: Booking = {
      id: Date.now().toString(),
      courtId: data.courtId,
      courtName: court.name,
      timeSlotId: data.timeSlotId,
      customerName: data.userName,
      customerPhone: data.userPhone,
      customerEmail: data.userEmail,
      date: timeSlot.date,
      startTime: timeSlot.startTime,
      endTime: timeSlot.endTime,
      totalPrice: timeSlot.customPrice || timeSlot.price,
      paymentStatus: 'unpaid',
      status: 'pending',
      notes: data.notes,
      createdAt: new Date().toISOString(),
    };
    
    mockBookings.push(newBooking);
    timeSlot.isAvailable = false;
    
    return newBooking;
  }
  
  return apiCreateBooking(data);
};

export const updateBooking = async (id: string, data: BookingUpdateInput): Promise<Booking> => {
  if (env.useMockData) {
    await mockDelay();
    const index = mockBookings.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Booking not found');
    
    // Map 'no-show' status to 'cancelled' for mock data compatibility
    const mappedData: Partial<Booking> = {
      ...data,
      status: data.status === 'no-show' ? 'cancelled' : data.status,
      updatedAt: new Date().toISOString(),
    };
    
    mockBookings[index] = {
      ...mockBookings[index],
      ...mappedData,
    } as Booking;
    
    return mockBookings[index];
  }
  
  return apiUpdateBooking(id, data);
};

export const deleteBooking = async (id: string): Promise<void> => {
  if (env.useMockData) {
    await mockDelay();
    const index = mockBookings.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Booking not found');
    
    const booking = mockBookings[index];
    const timeSlot = mockTimeSlots.find(s => s.id === booking.timeSlotId);
    if (timeSlot) {
      timeSlot.isAvailable = true;
    }
    
    mockBookings.splice(index, 1);
    return;
  }
  
  return apiDeleteBooking(id);
};

// Re-export types
export type { CourtFilters, BookingFilters, TimeSlotFilters, BookingCreateInput, BookingUpdateInput, BulkPriceUpdateInput };

// Re-export ApiError for error handling
export { ApiError } from './api';
