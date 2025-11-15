import { useState } from 'react';
import { TimeSlot } from '../types';

export type RuleType = 'all-days' | 'weekday' | 'specific-date';

export interface RuleBasedPricingHook {
  ruleType: RuleType;
  rulePrice: string;
  ruleSpecificDate: string;
  ruleWeekdayDate: string;
  setRuleType: (type: RuleType) => void;
  setRulePrice: (price: string) => void;
  setRuleSpecificDate: (date: string) => void;
  setRuleWeekdayDate: (date: string) => void;
  filterSlotsByRule: (timeSlots: TimeSlot[], courtId: string, selectedTimeSlots: Set<string>) => TimeSlot[];
  validateRule: () => { isValid: boolean; error?: string };
  getParsedPrice: () => number;
}

export const useRuleBasedPricing = (): RuleBasedPricingHook => {
  const [ruleType, setRuleType] = useState<RuleType>('all-days');
  const [rulePrice, setRulePrice] = useState<string>('');
  const [ruleSpecificDate, setRuleSpecificDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [ruleWeekdayDate, setRuleWeekdayDate] = useState<string>('1'); // Default: Monday

  const filterSlotsByRule = (
    _timeSlots: TimeSlot[],
    _courtId: string,
    _selectedTimeSlots: Set<string>
  ): TimeSlot[] => {
    // TODO: Implement filtering logic if needed
    return [];
  };

  const validateRule = (): { isValid: boolean; error?: string } => {
    const price = parseFloat(rulePrice);
    if (!rulePrice || isNaN(price) || price <= 0) {
      return { isValid: false, error: 'Vui lòng nhập giá hợp lệ!' };
    }

    if (ruleType === 'specific-date' && !ruleSpecificDate) {
      return { isValid: false, error: 'Vui lòng chọn ngày cụ thể!' };
    }

    if (ruleType === 'weekday' && !ruleWeekdayDate) {
      return { isValid: false, error: 'Vui lòng chọn thứ trong tuần!' };
    }

    return { isValid: true };
  };

  const getParsedPrice = (): number => {
    return parseFloat(rulePrice) || 0;
  };

  return {
    ruleType,
    rulePrice,
    ruleSpecificDate,
    ruleWeekdayDate,
    setRuleType,
    setRulePrice,
    setRuleSpecificDate,
    setRuleWeekdayDate,
    filterSlotsByRule,
    validateRule,
    getParsedPrice,
  };
};
