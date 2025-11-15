# 📝 TODO - Implement Logic

## 🎯 Chỉ còn Interface + UI thuần túy

### ✅ Đã có:
- Interface definitions (TypeScript types)
- UI Components (100% complete)
- State declarations (useState)
- Props wiring

### 🔧 Cần implement:

#### 1. `src/hooks/useTimeSlotSelection.ts`
```typescript
export interface TimeSlotSelectionHook {
  selectedTimeSlots: Set<string>;
  toggleTimeSlot: (timeRange: string) => void;
  toggleSelectAll: () => void;
  clearSelection: () => void;
  isSelected: (timeRange: string) => boolean;
  isAllSelected: boolean;
  selectedCount: number;
}
```
→ TODO: Implement tất cả logic trong hook

#### 2. `src/hooks/useRuleBasedPricing.ts`
```typescript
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
```
→ TODO: Implement tất cả logic trong hook

#### 3. `src/components/booking/TimeSlotPricing.tsx`
```typescript
const handleApplyRule = () => {
  // TODO: Implement apply rule logic
};
```
→ TODO: Implement handler logic

---

## 📚 Available Utils

```typescript
// From pricingHelpers.ts
formatPrice(price: number): string
formatTime(time: string): string
getDayOfWeekName(date: string): string
formatDate(date: string): string
getAvailableDates(days: number): string[]
getUniqueTimeRanges(timeSlots: TimeSlot[], courtId?: string): string[]
```

---

**Tất cả logic đã bị xóa. Chỉ còn interface và UI! 🎯**
