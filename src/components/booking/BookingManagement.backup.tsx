import React, { useState } from 'react';
import { TimeSlot } from '../../types';
import { Button, Badge } from '../ui';

interface TimeSlotPricingProps {
  courtId: string;
  courtName: string;
  timeSlots: TimeSlot[];
  onUpdateSlot: (slotId: string, customPrice: number) => void;
  onBulkUpdate: (slots: string[], customPrice: number) => void;
}

export const TimeSlotPricing: React.FC<TimeSlotPricingProps> = ({
  courtId,
  courtName,
  timeSlots,
  onUpdateSlot,
  onBulkUpdate,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [selectedSlots, setSelectedSlots] = useState<Set<string>>(new Set());
  const [bulkPrice, setBulkPrice] = useState<string>('');
  const [editingSlot, setEditingSlot] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<string>('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const formatTime = (time: string) => {
    return time.substring(0, 5);
  };

  // Get available dates (next 7 days)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const availableDates = getAvailableDates();

  // Filter slots by court and date
  const filteredSlots = timeSlots.filter(
    (slot) => slot.courtId === courtId && slot.date === selectedDate
  );

  const handleSlotToggle = (slotId: string) => {
    const newSelected = new Set(selectedSlots);
    if (newSelected.has(slotId)) {
      newSelected.delete(slotId);
    } else {
      newSelected.add(slotId);
    }
    setSelectedSlots(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedSlots.size === filteredSlots.length) {
      setSelectedSlots(new Set());
    } else {
      setSelectedSlots(new Set(filteredSlots.map((s) => s.id)));
    }
  };

  const handleBulkUpdateClick = () => {
    if (selectedSlots.size === 0) {
      alert('Vui lòng chọn ít nhất một khung giờ');
      return;
    }
    const price = parseFloat(bulkPrice);
    if (isNaN(price) || price < 0) {
      alert('Vui lòng nhập giá hợp lệ');
      return;
    }
    onBulkUpdate(Array.from(selectedSlots), price);
    setSelectedSlots(new Set());
    setBulkPrice('');
  };

  const handleEditSlot = (slot: TimeSlot) => {
    setEditingSlot(slot.id);
    setEditPrice((slot.customPrice || slot.price).toString());
  };

  const handleSaveSlot = (slotId: string) => {
    const price = parseFloat(editPrice);
    if (isNaN(price) || price < 0) {
      alert('Vui lòng nhập giá hợp lệ');
      return;
    }
    onUpdateSlot(slotId, price);
    setEditingSlot(null);
    setEditPrice('');
  };

  const handleCancelEdit = () => {
    setEditingSlot(null);
    setEditPrice('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Quản lý giá khung giờ - {courtName}
        </h2>

        {/* Date selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Chọn ngày
          </label>
          <div className="flex flex-wrap gap-2">
            {availableDates.map((date) => {
              const dateObj = new Date(date);
              const isToday = date === new Date().toISOString().split('T')[0];
              return (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedDate === date
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-sm">
                    {isToday ? 'Hôm nay' : dateObj.toLocaleDateString('vi-VN', { weekday: 'short' })}
                  </div>
                  <div className="text-xs">
                    {dateObj.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bulk update section */}
        {filteredSlots.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Cập nhật hàng loạt</h3>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSelectAll}
              >
                {selectedSlots.size === filteredSlots.length
                  ? 'Bỏ chọn tất cả'
                  : 'Chọn tất cả'}
              </Button>
              <span className="text-sm text-gray-600">
                Đã chọn: {selectedSlots.size} khung giờ
              </span>
              <div className="flex-1 flex items-center gap-2">
                <input
                  type="number"
                  value={bulkPrice}
                  onChange={(e) => setBulkPrice(e.target.value)}
                  placeholder="Nhập giá mới"
                  min="0"
                  step="1000"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Button
                  variant="primary"
                  onClick={handleBulkUpdateClick}
                  disabled={selectedSlots.size === 0}
                >
                  Cập nhật
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Time slots list */}
        <div className="space-y-2">
          {filteredSlots.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Không có khung giờ nào cho ngày này
            </div>
          ) : (
            filteredSlots.map((slot) => (
              <div
                key={slot.id}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  selectedSlots.has(slot.id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      checked={selectedSlots.has(slot.id)}
                      onChange={() => handleSlotToggle(slot.id)}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">
                        {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={slot.isAvailable ? 'success' : 'danger'}>
                          {slot.isAvailable ? 'Trống' : 'Đã đặt'}
                        </Badge>
                        {slot.customPrice && (
                          <Badge variant="warning">Giá tùy chỉnh</Badge>
                        )}
                        {slot.isPeakHour && (
                          <Badge variant="info">Giờ cao điểm</Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {editingSlot === slot.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          min="0"
                          step="1000"
                          className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          autoFocus
                        />
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleSaveSlot(slot.id)}
                        >
                          Lưu
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={handleCancelEdit}
                        >
                          Hủy
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="text-right">
                          {slot.customPrice && slot.customPrice !== slot.price && (
                            <div className="text-xs text-gray-500 line-through">
                              {formatPrice(slot.price)}
                            </div>
                          )}
                          <div className="text-lg font-bold text-green-600">
                            {formatPrice(slot.customPrice || slot.price)}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditSlot(slot)}
                        >
                          Sửa giá
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
