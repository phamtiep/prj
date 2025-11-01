import React from 'react';
import { Court } from '../../types';
import { Card, Badge } from '../ui';

interface CourtCardProps {
  court: Court;
  onClick?: () => void;
}

export const CourtCard: React.FC<CourtCardProps> = ({ court, onClick }) => {
  return (
    <Card hoverable onClick={onClick}>
      <div className="relative h-48">
        <img
          src={court.imageUrl}
          alt={court.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <Badge variant={court.isIndoor ? 'info' : 'success'}>
            {court.isIndoor ? 'Trong nhà' : 'Ngoài trời'}
          </Badge>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{court.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{court.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-primary-600">
            {court.pricePerHour.toLocaleString('vi-VN')}đ
          </span>
          <span className="text-sm text-gray-500">/giờ</span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {court.amenities.slice(0, 3).map((amenity, index) => (
            <span
              key={index}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {amenity}
            </span>
          ))}
          {court.amenities.length > 3 && (
            <span className="text-xs text-gray-500">
              +{court.amenities.length - 3} tiện ích
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};
