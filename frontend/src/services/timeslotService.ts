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

// Weekly pricing create/update input
export interface WeeklyPricingInput {
  courtId: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  timeRange: string; // e.g., "08:00-09:00"
  price: number;
}

// Special date pricing create/update input
export interface SpecialDatePricingInput {
  courtId: string;
  date: string; // YYYY-MM-DD
  timeRange: string; // e.g., "08:00-09:00"
  price: number;
  reason?: string;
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
 * Update weekly pricing template (default price for day of week + time range)
 */
export const updateWeeklyPricing = async (
  data: WeeklyPricingInput
): Promise<void> => {
  return api.post<void>('/timeslots/weekly-pricing', data);
};

/**
 * Update special date pricing (override for specific date + time range)
 */
export const updateSpecialDatePricing = async (
  data: SpecialDatePricingInput
): Promise<void> => {
  return api.post<void>('/timeslots/special-date-pricing', data);
};

/**
 * Get weekly pricing for a court
 */
export const getWeeklyPricing = async (
  courtId: string
): Promise<import('../types').WeeklyPricing[]> => {
  return api.get(`/timeslots/weekly-pricing/${courtId}`);
};

/**
 * Get special date pricing for a court
 */
export const getSpecialDatePricing = async (
  courtId: string,
  startDate?: string,
  endDate?: string
): Promise<import('../types').SpecialDatePricing[]> => {
  const params: Record<string, string> = {};
  if (startDate) params.startDate = startDate;
  if (endDate) params.endDate = endDate;
  
  return api.get(`/timeslots/special-date-pricing/${courtId}`, {
    params: Object.keys(params).length > 0 ? params : undefined,
  });
};
