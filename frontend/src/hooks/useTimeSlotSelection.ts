import { useState } from 'react';

export interface TimeSlotSelectionHook {
  selectedTimeSlots: Set<string>;
  toggleTimeSlot: (timeRange: string) => void;
  toggleSelectAll: () => void;
  clearSelection: () => void;
  isSelected: (timeRange: string) => boolean;
  isAllSelected: boolean;
  selectedCount: number;
}

export const useTimeSlotSelection = (uniqueTimeRanges: string[]): TimeSlotSelectionHook => {
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<Set<string>>(new Set());

  const toggleTimeSlot = (timeRange: string) => {
    setSelectedTimeSlots(prev => {
      const newSet = new Set(prev);
      if (newSet.has(timeRange)) {
        newSet.delete(timeRange);
      } else {
        newSet.add(timeRange);
      }
      return newSet;
    });
  };

  const toggleSelectAll = () => {
    if (selectedTimeSlots.size === uniqueTimeRanges.length) {
      // Deselect all
      setSelectedTimeSlots(new Set());
    } else {
      // Select all
      setSelectedTimeSlots(new Set(uniqueTimeRanges));
    }
  };

  const clearSelection = () => {
    setSelectedTimeSlots(new Set());
  };

  const isSelected = (timeRange: string): boolean => {
    return selectedTimeSlots.has(timeRange);
  };

  const isAllSelected = selectedTimeSlots.size === uniqueTimeRanges.length && uniqueTimeRanges.length > 0;
  const selectedCount = selectedTimeSlots.size;

  return {
    selectedTimeSlots,
    toggleTimeSlot,
    toggleSelectAll,
    clearSelection,
    isSelected,
    isAllSelected,
    selectedCount,
  };
};
