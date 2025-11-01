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
  // Memoize unique dates
  const uniqueDates = useMemo(
    () => Array.from(new Set(timeSlots.map(slot => slot.date)))
      .sort()
      .slice(0, 7),
    [timeSlots]
  );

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

  return (
    <div className="space-y-6">
      {/* Date selector */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Chọn ngày</h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {uniqueDates.map((date) => {
            const dateObj = parseISO(date);
            const isSelected = date === selectedDate;
            
            return (
              <button
                key={date}
                onClick={() => onDateChange(date)}
                className={`
                  flex-shrink-0 px-4 py-3 rounded-lg border-2 transition-all duration-200 min-w-[100px]
                  ${isSelected
                    ? 'border-primary-600 bg-primary-50 shadow-md'
                    : 'border-gray-300 hover:border-primary-400 hover:shadow-sm'
                  }
                `}
                aria-label={`Select date ${format(dateObj, 'PP', { locale: vi })}`}
              >
                <div className="text-xs text-gray-600 uppercase">
                  {format(dateObj, 'EEE', { locale: vi })}
                </div>
                <div className="text-lg font-bold text-gray-900">
                  {format(dateObj, 'd')}
                </div>
                <div className="text-xs text-gray-600">
                  {format(dateObj, 'MMM', { locale: vi })}
                </div>
              </button>
            );
          })}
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
