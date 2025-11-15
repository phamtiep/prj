import React, { memo, useMemo, useCallback } from 'react';
import { TimeSlot, Booking } from '../../types';
import { TimeSlotItem } from './TimeSlotItem';
import { format, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';

interface TimeSlotGridProps {
  timeSlots: TimeSlot[];
  bookings?: Booking[]; // All bookings to map to time slots
  selectedDate: string;
  onDateChange: (date: string) => void;
  onTimeSlotSelect: (timeSlot: TimeSlot) => void;
  onBookingClick?: (booking: Booking) => void; // Handle click on booked slot
  selectedTimeSlot?: TimeSlot;
}

const TimeSlotGridComponent: React.FC<TimeSlotGridProps> = ({
  timeSlots,
  bookings = [],
  selectedDate,
  onDateChange,
  onTimeSlotSelect,
  onBookingClick,
  selectedTimeSlot,
}) => {
  // Memoize unique dates (30 days - 1 month)
  const uniqueDates = useMemo(
    () => Array.from(new Set(timeSlots.map(slot => slot.date)))
      .sort()
      .slice(0, 30),
    [timeSlots]
  );

  // Get min and max date for date picker
  const { minDate, maxDate } = useMemo(() => {
    if (uniqueDates.length === 0) {
      const today = new Date().toISOString().split('T')[0];
      return { minDate: today, maxDate: today };
    }
    return {
      minDate: uniqueDates[0],
      maxDate: uniqueDates[uniqueDates.length - 1]
    };
  }, [uniqueDates]);

  // Memoize filtered slots
  const filteredSlots = useMemo(
    () => timeSlots.filter(slot => slot.date === selectedDate),
    [timeSlots, selectedDate]
  );

  // Memoize booking lookup map for O(1) access
  const bookingMap = useMemo(
    () => new Map(bookings.map(b => [b.timeSlotId, b])),
    [bookings]
  );

  // Helper to find booking for a time slot
  const getBookingForSlot = useCallback((slot: TimeSlot): Booking | undefined => {
    return bookingMap.get(slot.id);
  }, [bookingMap]);

  // Handle date input change
  const handleDateInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    if (uniqueDates.includes(newDate)) {
      onDateChange(newDate);
    }
  }, [uniqueDates, onDateChange]);

  return (
    <div className="space-y-6">
      {/* Date picker */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Chọn ngày</h3>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Date Input */}
          <div className="flex-1 max-w-md">
            <input
              type="date"
              value={selectedDate}
              min={minDate}
              max={maxDate}
              onChange={handleDateInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-600 focus:ring-2 focus:ring-primary-200 transition-all text-gray-900 font-medium"
              aria-label="Chọn ngày đặt sân"
            />
          </div>
          
          {/* Selected date display */}
          <div className="px-4 py-3 bg-primary-50 rounded-lg border-2 border-primary-600">
            <div className="text-xs text-gray-600 uppercase mb-1">
              {format(parseISO(selectedDate), 'EEEE', { locale: vi })}
            </div>
            <div className="text-lg font-bold text-gray-900">
              {format(parseISO(selectedDate), 'dd/MM/yyyy', { locale: vi })}
            </div>
          </div>
        </div>
        
        {/* Quick date buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => onDateChange(new Date().toISOString().split('T')[0])}
            className="px-3 py-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
          >
            Hôm nay
          </button>
          <button
            onClick={() => {
              const tomorrow = new Date();
              tomorrow.setDate(tomorrow.getDate() + 1);
              const dateStr = tomorrow.toISOString().split('T')[0];
              if (uniqueDates.includes(dateStr)) onDateChange(dateStr);
            }}
            className="px-3 py-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
          >
            Ngày mai
          </button>
          <button
            onClick={() => {
              const nextWeek = new Date();
              nextWeek.setDate(nextWeek.getDate() + 7);
              const dateStr = nextWeek.toISOString().split('T')[0];
              if (uniqueDates.includes(dateStr)) onDateChange(dateStr);
            }}
            className="px-3 py-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
          >
            Tuần sau
          </button>
        </div>
      </div>

      {/* Time slots grid */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Chọn giờ</h3>
        {filteredSlots.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Không có khung giờ nào cho ngày này
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredSlots.map((slot) => (
              <TimeSlotItem
                key={slot.id}
                timeSlot={slot}
                booking={getBookingForSlot(slot)}
                onSelect={onTimeSlotSelect}
                onBookingClick={onBookingClick}
                isSelected={selectedTimeSlot?.id === slot.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Memoize component
export const TimeSlotGrid = memo(TimeSlotGridComponent);
