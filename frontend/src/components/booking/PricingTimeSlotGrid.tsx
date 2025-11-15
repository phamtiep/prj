import React from 'react';
import { formatTime } from '../../utils/pricingHelpers';

interface PricingTimeSlotGridProps {
  uniqueTimeRanges: string[];
  selectedTimeSlots: Set<string>;
  onTimeSlotClick: (timeRange: string) => void;
  onSelectAll: () => void;
  isAllSelected: boolean;
  selectedCount: number;
}

export const PricingTimeSlotGrid: React.FC<PricingTimeSlotGridProps> = ({
  uniqueTimeRanges,
  selectedTimeSlots,
  onTimeSlotClick,
  onSelectAll,
  isAllSelected,
  selectedCount,
}) => {
  return (
    <div className="mb-8">
      {/* Header with select all button */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          📊 Chọn khung giờ muốn áp dụng
        </h3>
        <button
          onClick={onSelectAll}
          className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
        >
          {isAllSelected ? '✓ Bỏ chọn tất cả' : 'Chọn tất cả'}
        </button>
      </div>

      {/* Grid container */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {uniqueTimeRanges.map((timeRange) => {
            const [start, end] = timeRange.split('-');
            const isSelected = selectedTimeSlots.has(timeRange);

            return (
              <div
                key={timeRange}
                className={`bg-white rounded-lg p-4 border-2 shadow-sm transition-all cursor-pointer ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50 shadow-lg scale-105'
                    : 'border-blue-300 hover:border-blue-500 hover:shadow-md'
                }`}
                onClick={() => onTimeSlotClick(timeRange)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-bold text-blue-900">
                    {formatTime(start)} - {formatTime(end)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info footer */}
        <div className="mt-4 p-3 bg-blue-100 rounded-lg">
          <p className="text-xs text-blue-800">
            💡 <span className="font-semibold">Click vào các ô khung giờ</span> để chọn, sau đó áp
            dụng quy tắc bên dưới. Đã chọn:{' '}
            <span className="font-bold">
              {selectedCount}/{uniqueTimeRanges.length}
            </span>{' '}
            khung giờ
          </p>
        </div>
      </div>
    </div>
  );
};
