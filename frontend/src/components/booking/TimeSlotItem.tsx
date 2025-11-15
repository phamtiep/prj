import React, { memo, useCallback } from 'react';
import { TimeSlot, Booking } from '../../types';

interface TimeSlotItemProps {
  timeSlot: TimeSlot;
  booking?: Booking; // Booking info if slot is booked
  onSelect: (timeSlot: TimeSlot) => void;
  onBookingClick?: (booking: Booking) => void; // Click on booked slot to view booking
  isSelected?: boolean;
}

const TimeSlotItemComponent: React.FC<TimeSlotItemProps> = ({ 
  timeSlot, 
  booking,
  onSelect,
  onBookingClick,
  isSelected = false 
}) => {
  const handleClick = useCallback(() => {
    if (timeSlot.isAvailable) {
      onSelect(timeSlot);
    } else if (booking && onBookingClick) {
      // If slot is booked, show booking details
      onBookingClick(booking);
    }
  }, [timeSlot, booking, onSelect, onBookingClick]);

  const buttonClassName = `
    p-3 rounded-lg border-2 transition-all duration-200 text-left
    ${timeSlot.isAvailable 
      ? isSelected
        ? 'border-primary-600 bg-primary-50 shadow-md'
        : 'border-gray-300 hover:border-primary-400 hover:shadow-sm'
      : 'border-orange-300 bg-orange-50 hover:border-orange-500 hover:shadow-md cursor-pointer'
    }
  `;

  return (
    <button
      onClick={handleClick}
      className={buttonClassName}
      aria-label={`${timeSlot.startTime} - ${timeSlot.endTime} ${timeSlot.isAvailable ? 'available' : 'booked'}`}
    >
      <div className="text-sm font-semibold text-gray-900">
        {timeSlot.startTime} - {timeSlot.endTime}
      </div>
      
      {timeSlot.isAvailable ? (
        <div className="text-xs text-gray-600 mt-1">
          {timeSlot.price.toLocaleString('vi-VN')}đ
        </div>
      ) : booking ? (
        <div className="mt-1 space-y-0.5">
          <div className="text-xs font-medium text-orange-700">
            ✓ {booking.customerName}
          </div>
          <div className="text-xs text-orange-600">
            📱 {booking.customerPhone}
          </div>
          <div className="text-xs text-gray-500 italic mt-1">
            Click để xem chi tiết
          </div>
        </div>
      ) : (
        <div className="text-xs text-orange-600 mt-1">
          Đã đặt
        </div>
      )}
    </button>
  );
};

// Memoize component to prevent unnecessary re-renders
export const TimeSlotItem = memo(TimeSlotItemComponent);
