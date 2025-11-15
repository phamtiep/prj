import React from 'react';
import { Court } from '../../types';
import { CourtCard } from './CourtCard';

interface CourtListProps {
  courts: Court[];
  onCourtSelect: (court: Court) => void;
}

export const CourtList: React.FC<CourtListProps> = ({ courts, onCourtSelect }) => {
  if (courts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Không tìm thấy sân phù hợp</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {courts.map((court) => (
        <CourtCard
          key={court.id}
          court={court}
          onClick={() => onCourtSelect(court)}
        />
      ))}
    </div>
  );
};
