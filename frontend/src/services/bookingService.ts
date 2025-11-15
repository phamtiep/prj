import { api } from './api';
import { Booking } from '../types';

/**
 * Booking Service - Handle all booking-related API calls
 */

export interface BookingCreateInput {
  courtId: string;
  timeSlotId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  notes?: string;
}

export interface BookingUpdateInput {
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';
  paymentStatus?: 'unpaid' | 'paid' | 'refunded';
  notes?: string;
}

export interface BookingFilters {
  courtId?: string;
  status?: string;
  paymentStatus?: string;
  startDate?: string;
  endDate?: string;
  search?: string; // Search by user name, email, or phone
}

/**
 * Get all bookings with optional filters
 */
export const getBookings = async (filters?: BookingFilters): Promise<Booking[]> => {
  return api.get<Booking[]>('/bookings', {
    params: filters as Record<string, string | number | boolean>,
  });
};

/**
 * Get a single booking by ID
 */
export const getBookingById = async (id: string): Promise<Booking> => {
  return api.get<Booking>(`/bookings/${id}`);
};

/**
 * Create a new booking
 */
export const createBooking = async (data: BookingCreateInput): Promise<Booking> => {
  return api.post<Booking>('/bookings', data);
};

/**
 * Update an existing booking
 */
export const updateBooking = async (
  id: string,
  data: BookingUpdateInput
): Promise<Booking> => {
  return api.patch<Booking>(`/bookings/${id}`, data);
};

/**
 * Delete a booking (admin only)
 */
export const deleteBooking = async (id: string): Promise<void> => {
  return api.delete<void>(`/bookings/${id}`);
};
