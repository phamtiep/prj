import React, { useState } from 'react';
import { Court, TimeSlot } from '../../types';
import { TimeSlotPricing } from '../booking';

interface PricingManagementProps {
  courts: Court[];
  timeSlots: TimeSlot[];
  onUpdateSlot: (slotId: string, customPrice: number) => Promise<void>;
  onBulkUpdate: (slotIds: string[], customPrice: number) => Promise<void>;
}

export const PricingManagement: React.FC<PricingManagementProps> = ({
  courts,
  timeSlots,
  onUpdateSlot,
  onBulkUpdate,
}) => {
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(
    courts.length > 0 ? courts[0] : null
  );

  React.useEffect(() => {
    if (courts.length > 0 && !selectedCourt) {
      setSelectedCourt(courts[0]);
    }
  }, [courts, selectedCourt]);

  const courtTimeSlots = selectedCourt
    ? timeSlots.filter((slot) => slot.courtId === selectedCourt.id)
    : [];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Quản lý giá</h1>

      {/* Court selector */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Chọn sân để quản lý giá
        </label>
        <select
          value={selectedCourt?.id || ''}
          onChange={(e) => {
            const court = courts.find((c) => c.id === e.target.value);
            setSelectedCourt(court || null);
          }}
          className="input-field"
        >
          {courts.map((court) => (
            <option key={court.id} value={court.id}>
              {court.name} - {court.address.district}
            </option>
          ))}
        </select>
      </div>

      {/* Pricing grid */}
      {selectedCourt && (
        <div className="bg-white rounded-lg shadow p-6">
          <TimeSlotPricing
            courtId={selectedCourt.id}
            courtName={selectedCourt.name}
            timeSlots={courtTimeSlots}
            onUpdateSlot={onUpdateSlot}
            onBulkUpdate={onBulkUpdate}
          />
        </div>
      )}

      {!selectedCourt && courts.length === 0 && (
        <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
          Chưa có sân nào. Vui lòng thêm sân trước.
        </div>
      )}
    </div>
  );
};
