import React from 'react';
import { TimeSlot } from '../../types';
import { PricingTimeSlotGrid } from '../booking/PricingTimeSlotGrid';
import { RuleBasedPricing } from '../booking/RuleBasedPricing';
import { useTimeSlotSelection } from '../../hooks/useTimeSlotSelection';
import { useRuleBasedPricing } from '../../hooks/useRuleBasedPricing';
import { getUniqueTimeRanges } from '../../utils/pricingHelpers';
import { updateWeeklyPricing, updateSpecialDatePricing } from '../../services';

interface TimeSlotPricingProps {
  courtId: string;
  courtName: string;
  timeSlots: TimeSlot[];
}

export const TimeSlotPricing: React.FC<TimeSlotPricingProps> = ({
  courtId,
  courtName,
  timeSlots,
}) => {
  const uniqueTimeRanges = getUniqueTimeRanges(timeSlots, courtId);

  const {
    selectedTimeSlots,
    toggleTimeSlot,
    toggleSelectAll,
    isAllSelected,
    selectedCount,
  } = useTimeSlotSelection(uniqueTimeRanges);

  const {
    ruleType,
    rulePrice,
    ruleSpecificDate,
    ruleWeekdayDate,
    setRuleType,
    setRulePrice,
    setRuleSpecificDate,
    setRuleWeekdayDate,
    validateRule,
    getParsedPrice,
  } = useRuleBasedPricing();

  const handleApplyRule = async () => {
    // Validate inputs
    const validation = validateRule();
    if (!validation.isValid) {
      alert(validation.error);
      return;
    }

    if (selectedCount === 0) {
      alert('Vui lòng chọn ít nhất một khung giờ!');
      return;
    }

    const price = getParsedPrice();
    const selectedTimeRanges = Array.from(selectedTimeSlots);

    try {
      if (ruleType === 'all-days') {
        // Apply to all 7 days of week for selected time ranges
        const promises = [];
        for (let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek++) {
          for (const timeRange of selectedTimeRanges) {
            promises.push(
              updateWeeklyPricing({
                courtId,
                dayOfWeek,
                timeRange,
                price,
              })
            );
          }
        }
        await Promise.all(promises);
        
        alert(
          `✅ Đã cập nhật giá ${price.toLocaleString('vi-VN')}đ\n` +
          `- Áp dụng cho: TẤT CẢ các ngày trong tuần\n` +
          `- ${selectedTimeRanges.length} khung giờ đã chọn\n` +
          `- Tổng: ${7 * selectedTimeRanges.length} quy tắc giá`
        );
      } else if (ruleType === 'weekday') {
        // Apply to specific day of week for selected time ranges
        const targetDayOfWeek = parseInt(ruleWeekdayDate);
        const dayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        
        const promises = selectedTimeRanges.map(timeRange =>
          updateWeeklyPricing({
            courtId,
            dayOfWeek: targetDayOfWeek,
            timeRange,
            price,
          })
        );
        await Promise.all(promises);
        
        alert(
          `✅ Đã cập nhật giá ${price.toLocaleString('vi-VN')}đ\n` +
          `- Áp dụng cho: các ngày ${dayNames[targetDayOfWeek]}\n` +
          `- ${selectedTimeRanges.length} khung giờ đã chọn`
        );
      } else if (ruleType === 'specific-date') {
        // Apply to specific date for selected time ranges (override weekly pricing)
        const promises = selectedTimeRanges.map(timeRange =>
          updateSpecialDatePricing({
            courtId,
            date: ruleSpecificDate,
            timeRange,
            price,
            reason: 'Giá đặc biệt',
          })
        );
        await Promise.all(promises);
        
        const formattedDate = new Date(ruleSpecificDate).toLocaleDateString('vi-VN');
        alert(
          `✅ Đã cập nhật giá đặc biệt ${price.toLocaleString('vi-VN')}đ\n` +
          `- Áp dụng cho: ngày ${formattedDate}\n` +
          `- ${selectedTimeRanges.length} khung giờ đã chọn\n` +
          `- Sẽ override giá mặc định theo tuần`
        );
      }

      // Reload time slots to reflect changes
      window.location.reload();
    } catch (error) {
      console.error('Error updating pricing:', error);
      alert('❌ Có lỗi xảy ra khi cập nhật giá. Vui lòng thử lại!');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Quản lý giá khung giờ - {courtName}
        </h2>

        <PricingTimeSlotGrid
          uniqueTimeRanges={uniqueTimeRanges}
          selectedTimeSlots={selectedTimeSlots}
          onTimeSlotClick={toggleTimeSlot}
          onSelectAll={toggleSelectAll}
          isAllSelected={isAllSelected}
          selectedCount={selectedCount}
        />

        <RuleBasedPricing
          ruleType={ruleType}
          rulePrice={rulePrice}
          ruleSpecificDate={ruleSpecificDate}
          ruleWeekdayDate={ruleWeekdayDate}
          selectedCount={selectedCount}
          onRuleTypeChange={setRuleType}
          onRulePriceChange={setRulePrice}
          onRuleSpecificDateChange={setRuleSpecificDate}
          onRuleWeekdayDateChange={setRuleWeekdayDate}
          onApplyRule={handleApplyRule}
        />
      </div>
    </div>
  );
};
