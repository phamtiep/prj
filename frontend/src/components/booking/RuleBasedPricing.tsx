import React from 'react';
import { Button } from '../ui';
import { RuleType } from '../../hooks/useRuleBasedPricing';
import { getAvailableDates, formatDate } from '../../utils/pricingHelpers';

interface RuleBasedPricingProps {
  ruleType: RuleType;
  rulePrice: string;
  ruleSpecificDate: string;
  ruleWeekdayDate: string;
  selectedCount: number;
  onRuleTypeChange: (type: RuleType) => void;
  onRulePriceChange: (price: string) => void;
  onRuleSpecificDateChange: (date: string) => void;
  onRuleWeekdayDateChange: (date: string) => void;
  onApplyRule: () => void;
}

/**
 * Component for rule-based pricing configuration
 * Allows selecting rule type and price to apply to selected time slots
 */
export const RuleBasedPricing: React.FC<RuleBasedPricingProps> = ({
  ruleType,
  rulePrice,
  ruleSpecificDate,
  ruleWeekdayDate,
  selectedCount,
  onRuleTypeChange,
  onRulePriceChange,
  onRuleSpecificDateChange,
  onRuleWeekdayDateChange,
  onApplyRule,
}) => {
  const availableDates = getAvailableDates(30);

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        ⚡ Cập nhật theo quy tắc
      </h3>
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
        <div className="space-y-4">
          {/* Rule Type Selection - 3 OPTIONS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Áp dụng cho
            </label>
            <div className="grid grid-cols-3 gap-3">
              {/* All Days */}
              <button
                onClick={() => onRuleTypeChange('all-days')}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  ruleType === 'all-days'
                    ? 'bg-purple-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-purple-100 border border-purple-200'
                }`}
              >
                <div className="text-sm font-bold">TẤT CẢ</div>
                <div className="text-xs mt-1">Mọi ngày</div>
              </button>

              {/* Same Weekday */}
              <button
                onClick={() => onRuleTypeChange('weekday')}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  ruleType === 'weekday'
                    ? 'bg-purple-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-purple-100 border border-purple-200'
                }`}
              >
                <div className="text-sm font-bold">Ngày trong tuần</div>
                <div className="text-xs mt-1">Các tuần sau</div>
              </button>

              {/* Specific Date */}
              <button
                onClick={() => onRuleTypeChange('specific-date')}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  ruleType === 'specific-date'
                    ? 'bg-purple-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-purple-100 border border-purple-200'
                }`}
              >
                <div className="text-sm font-bold">NGÀY CỤ THỂ</div>
                <div className="text-xs mt-1">1 ngày</div>
              </button>
            </div>
          </div>

          {/* Weekday Selector - Only show when "weekday" is selected */}
          {ruleType === 'weekday' && (
            <div className="p-4 bg-green-50 border-2 border-green-300 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chọn thứ trong tuần
              </label>
              <select
                value={ruleWeekdayDate}
                onChange={(e) => onRuleWeekdayDateChange(e.target.value)}
                className="w-full px-4 py-2 border border-green-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="0">Chủ Nhật</option>
                <option value="1">Thứ Hai</option>
                <option value="2">Thứ Ba</option>
                <option value="3">Thứ Tư</option>
                <option value="4">Thứ Năm</option>
                <option value="5">Thứ Sáu</option>
                <option value="6">Thứ Bảy</option>
              </select>
              <div className="mt-2 text-xs text-green-800">
                📅 Áp dụng cho tất cả các{' '}
                <span className="font-semibold">
                  {['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][parseInt(ruleWeekdayDate) || 0]}
                </span>{' '}
                trong hệ thống
              </div>
            </div>
          )}

          {/* Specific Date Picker - Only show when "specific-date" is selected */}
          {ruleType === 'specific-date' && (
            <div className="p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chọn ngày cụ thể
              </label>
              <input
                type="date"
                value={ruleSpecificDate}
                onChange={(e) => onRuleSpecificDateChange(e.target.value)}
                min={availableDates[0]}
                max={availableDates[availableDates.length - 1]}
                className="w-full px-4 py-2 border border-yellow-400 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
              <div className="mt-2 text-xs text-yellow-800">
                📅 Ngày đã chọn: <span className="font-semibold">{formatDate(ruleSpecificDate)}</span>
              </div>
            </div>
          )}

          {/* Price Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Giá mới (VNĐ)
            </label>
            <input
              type="number"
              value={rulePrice}
              onChange={(e) => onRulePriceChange(e.target.value)}
              placeholder="Nhập giá áp dụng cho các khung giờ đã chọn"
              min="0"
              step="1000"
              className="w-full px-4 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Apply Button */}
          <Button
            variant="primary"
            onClick={onApplyRule}
            className="w-full bg-purple-600 hover:bg-purple-700"
            disabled={selectedCount === 0}
          >
            🚀 Áp dụng quy tắc
          </Button>

          {/* Usage Examples */}
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <p className="text-xs font-semibold text-purple-900 mb-2">💡 Cách sử dụng:</p>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>
                <span className="font-semibold">Bước 1:</span> Chọn khung giờ trong lưới phía trên
              </li>
              <li>
                <span className="font-semibold">Bước 2:</span> Chọn loại áp dụng (TẤT CẢ / CÙNG THỨ
                / NGÀY CỤ THỂ)
              </li>
              <li>
                <span className="font-semibold">Bước 3:</span> Nhập giá và nhấn "Áp dụng quy tắc"
              </li>
              <li className="mt-2 pt-2 border-t border-purple-200">
                • <span className="font-medium">Chọn 18:00-22:00 + TẤT CẢ + 200.000đ</span> = Cập
                nhật giờ tối tất cả ngày
              </li>
              <li>
                •{' '}
                <span className="font-medium">
                  Chọn 08:00-12:00 + CÙNG THỨ (Thứ 3) + 100.000đ
                </span>{' '}
                = Cập nhật sáng các Thứ 3
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
