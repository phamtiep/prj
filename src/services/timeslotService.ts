import { api } from './api';
import { TimeSlot } from '../types';

/**
 * TimeSlot Service - Handle all timeslot-related API calls
 */

export interface TimeSlotFilters {
  courtId?: string;
  date?: string;
  startDate?: string;
  endDate?: string;
  isAvailable?: boolean;
}

export interface TimeSlotUpdateInput {
  customPrice?: number;
  isPeakHour?: boolean;
  isAvailable?: boolean;
}

export interface BulkPriceUpdateInput {
  slotIds: string[];
  customPrice: number;
  isPeakHour?: boolean;
}

/**
 * Get all time slots with optional filters
 */
export const getTimeSlots = async (filters?: TimeSlotFilters): Promise<TimeSlot[]> => {
  return api.get<TimeSlot[]>('/timeslots', {
    params: filters as Record<string, string | number | boolean>,
  });
};

/**
 * Get time slots for a specific court
 */
export const getTimeslotsByCourt = async (
  courtId: string,
  startDate?: string,
  endDate?: string
): Promise<TimeSlot[]> => {
  return api.get<TimeSlot[]>(`/courts/${courtId}/timeslots`, {
    params: {
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    },
  });
};

/**
 * Get time slots for a specific date
 */
export const getTimeslotsByDate = async (
  courtId: string,
  date: string
): Promise<TimeSlot[]> => {
  return api.get<TimeSlot[]>(`/courts/${courtId}/timeslots/date`, {
    params: { date },
  });
};

/**
 * Get available time slots (not booked)
 */
export const getAvailableTimeSlots = async (
  courtId: string,
  date: string
): Promise<TimeSlot[]> => {
  return api.get<TimeSlot[]>(`/courts/${courtId}/timeslots/available`, {
    params: { date },
  });
};

/**
 * Update a single time slot
 */
export const updateTimeSlot = async (
  slotId: string,
  data: TimeSlotUpdateInput
): Promise<TimeSlot> => {
  return api.patch<TimeSlot>(`/timeslots/${slotId}`, data);
};

/**
 * Update custom price for a time slot
 */
export const updateTimeSlotPrice = async (
  slotId: string,
  customPrice: number
): Promise<TimeSlot> => {
  return api.patch<TimeSlot>(`/timeslots/${slotId}/price`, { customPrice });
};

/**
 * Bulk update prices for multiple time slots
 */
export const bulkUpdatePrices = async (
  data: BulkPriceUpdateInput
): Promise<TimeSlot[]> => {
  return api.patch<TimeSlot[]>('/timeslots/bulk-update', data);
};

/**
 * Generate time slots for a court (admin only)
 */
export const generateTimeSlots = async (
  courtId: string,
  startDate: string,
  endDate: string,
  slotDuration?: number
): Promise<TimeSlot[]> => {
  return api.post<TimeSlot[]>(`/courts/${courtId}/timeslots/generate`, {
    startDate,
    endDate,
    slotDuration: slotDuration || 60, // default 60 minutes
  });
};

/**
 * Delete time slots (admin only)
 */
export const deleteTimeSlots = async (slotIds: string[]): Promise<void> => {
  return api.post<void>('/timeslots/bulk-delete', { slotIds });
};

/**
 * Toggle peak hour for time slots
 */
export const togglePeakHour = async (
  slotIds: string[],
  isPeakHour: boolean
): Promise<TimeSlot[]> => {
  return api.patch<TimeSlot[]>('/timeslots/peak-hour', {
    slotIds,
    isPeakHour,
  });
};
