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

export interface BookingStats {
  total: number;
  pending: number;
  confirmed: number;
  cancelled: number;
  completed: number;
  totalRevenue: number;
  averageBookingValue: number;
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
 * Cancel a booking
 */
export const cancelBooking = async (id: string, reason?: string): Promise<Booking> => {
  return api.patch<Booking>(`/bookings/${id}/cancel`, { reason });
};

/**
 * Delete a booking (admin only)
 */
export const deleteBooking = async (id: string): Promise<void> => {
  return api.delete<void>(`/bookings/${id}`);
};

/**
 * Get bookings for a specific court
 */
export const getBookingsByCourt = async (courtId: string): Promise<Booking[]> => {
  return api.get<Booking[]>(`/courts/${courtId}/bookings`);
};

/**
 * Get bookings for a specific user
 */
export const getBookingsByUser = async (userEmail: string): Promise<Booking[]> => {
  return api.get<Booking[]>('/bookings/user', {
    params: { email: userEmail },
  });
};

/**
 * Get booking statistics
 */
export const getBookingStats = async (
  startDate?: string,
  endDate?: string
): Promise<BookingStats> => {
  return api.get<BookingStats>('/bookings/stats', {
    params: {
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    },
  });
};

/**
 * Confirm payment for a booking
 */
export const confirmPayment = async (
  bookingId: string,
  paymentMethod?: string
): Promise<Booking> => {
  return api.patch<Booking>(`/bookings/${bookingId}/payment`, {
    paymentStatus: 'paid',
    paymentMethod,
  });
};
