/**
 * Pricing Helper Utilities
 * Reusable functions for pricing and time formatting
 */

/**
 * Format price to Vietnamese currency
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

/**
 * Format time string (HH:MM:SS -> HH:MM)
 */
export const formatTime = (time: string): string => {
  return time.substring(0, 5);
};

/**
 * Get available dates for next N days
 */
export const getAvailableDates = (days: number = 30): string[] => {
  const dates: string[] = [];
  const today = new Date();
  
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push(date.toISOString().split('T')[0]);
  }
  
  return dates;
};

/**
 * Format date to Vietnamese locale
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Get day of week name in Vietnamese
 */
export const getDayOfWeekName = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN', { weekday: 'long' });
};

/**
 * Get unique time ranges from time slots
 */
export const getUniqueTimeRanges = (
  timeSlots: Array<{ startTime: string; endTime: string; courtId?: string }>,
  courtId?: string
): string[] => {
  const filtered = courtId
    ? timeSlots.filter((s) => s.courtId === courtId)
    : timeSlots;
  
  const uniqueRanges = Array.from(
    new Set(filtered.map((s) => `${s.startTime}-${s.endTime}`))
  );
  
  return uniqueRanges.sort();
};

