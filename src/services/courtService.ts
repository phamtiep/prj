import { api } from './api';
import { Court, CourtFormData } from '../types';

/**
 * Court Service - Handle all court-related API calls
 */

export interface CourtFilters {
  search?: string;
  isIndoor?: boolean;
  minPrice?: number;
  maxPrice?: number;
  city?: string;
  district?: string;
}

/**
 * Get all courts with optional filters
 */
export const getCourts = async (filters?: CourtFilters): Promise<Court[]> => {
  return api.get<Court[]>('/courts', {
    params: filters as Record<string, string | number | boolean>,
  });
};

/**
 * Get a single court by ID
 */
export const getCourtById = async (id: string): Promise<Court> => {
  return api.get<Court>(`/courts/${id}`);
};

/**
 * Create a new court
 */
export const createCourt = async (data: CourtFormData): Promise<Court> => {
  return api.post<Court>('/courts', data);
};

/**
 * Update an existing court
 */
export const updateCourt = async (
  id: string,
  data: Partial<CourtFormData>
): Promise<Court> => {
  return api.put<Court>(`/courts/${id}`, data);
};

/**
 * Delete a court
 */
export const deleteCourt = async (id: string): Promise<void> => {
  return api.delete<void>(`/courts/${id}`);
};

/**
 * Get available courts for a specific date
 */
export const getAvailableCourts = async (date: string): Promise<Court[]> => {
  return api.get<Court[]>('/courts/available', {
    params: { date },
  });
};

/**
 * Search courts by location
 */
export const searchCourtsByLocation = async (
  latitude: number,
  longitude: number,
  radius?: number
): Promise<Court[]> => {
  return api.get<Court[]>('/courts/search/location', {
    params: {
      lat: latitude,
      lng: longitude,
      radius: radius || 10, // default 10km
    },
  });
};
