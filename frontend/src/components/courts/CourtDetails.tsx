import React from 'react';
import { Court } from '../../types';
import { Badge } from '../ui';

interface CourtDetailsProps {
  court: Court;
}

export const CourtDetails: React.FC<CourtDetailsProps> = ({ court }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const getSurfaceTypeLabel = (type: string) => {
    const labels = {
      acrylic: 'Acrylic',
      concrete: 'Bê tông',
      wood: 'Gỗ',
      'sport-court': 'Sport Court',
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'success' as const,
      inactive: 'secondary' as const,
      maintenance: 'warning' as const,
    };
    const labels = {
      active: 'Hoạt động',
      inactive: 'Ngừng hoạt động',
      maintenance: 'Bảo trì',
    };
    return (
      <Badge variant={variants[status as keyof typeof variants]}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {court.images && court.images.length > 0 ? (
          court.images.map((image, index) => (
            <div key={index} className={index === 0 ? 'md:col-span-2' : ''}>
              <img
                src={image}
                alt={`${court.name} - ${index + 1}`}
                className="w-full h-64 object-cover"
              />
            </div>
          ))
        ) : (
          <div className="md:col-span-2">
            <img
              src={court.imageUrl}
              alt={court.name}
              className="w-full h-64 object-cover"
            />
          </div>
        )}
      </div>

      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{court.name}</h2>
            <div className="flex items-center gap-2">
              {getStatusBadge(court.status)}
              <Badge variant={court.isIndoor ? 'primary' : 'secondary'}>
                {court.isIndoor ? 'Trong nhà' : 'Ngoài trời'}
              </Badge>
              {court.rating && (
                <div className="flex items-center text-yellow-500">
                  <span className="text-lg">★</span>
                  <span className="ml-1 text-gray-700 font-semibold">
                    {court.rating}
                  </span>
                  <span className="ml-1 text-gray-500 text-sm">
                    ({court.totalReviews} đánh giá)
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-600">
              {formatPrice(court.pricePerHour)}
            </div>
            <div className="text-sm text-gray-600">/ giờ</div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Mô tả</h3>
          <p className="text-gray-700 leading-relaxed">{court.description}</p>
        </div>

        {/* Court Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Thông tin sân
              </h3>
              <div className="space-y-2">
                <div className="flex items-center text-gray-700">
                  <span className="font-medium w-32">Loại bề mặt:</span>
                  <span>{getSurfaceTypeLabel(court.surfaceType)}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="font-medium w-32">Số người chơi:</span>
                  <span>{court.maxPlayers} người</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="font-medium w-32">Giờ mở cửa:</span>
                  <span>
                    {court.openTime} - {court.closeTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            {(court.phone || court.email) && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Liên hệ
                </h3>
                <div className="space-y-2">
                  {court.phone && (
                    <div className="flex items-center text-gray-700">
                      <span className="font-medium w-32">Điện thoại:</span>
                      <a
                        href={`tel:${court.phone}`}
                        className="text-blue-600 hover:underline"
                      >
                        {court.phone}
                      </a>
                    </div>
                  )}
                  {court.email && (
                    <div className="flex items-center text-gray-700">
                      <span className="font-medium w-32">Email:</span>
                      <a
                        href={`mailto:${court.email}`}
                        className="text-blue-600 hover:underline"
                      >
                        {court.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Address */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Địa chỉ</h3>
            <div className="space-y-2 text-gray-700">
              <div>
                <span className="font-medium">Đường:</span> {court.address.street}
              </div>
              <div>
                <span className="font-medium">Phường/Xã:</span> {court.address.ward}
              </div>
              <div>
                <span className="font-medium">Quận/Huyện:</span> {court.address.district}
              </div>
              <div>
                <span className="font-medium">Thành phố:</span> {court.address.city}
              </div>
              <div className="pt-2 mt-2 border-t">
                <span className="font-medium">Địa chỉ đầy đủ:</span>
                <p className="mt-1">{court.address.fullAddress}</p>
              </div>
              {court.address.coordinates && (
                <div className="pt-2">
                  <a
                    href={`https://www.google.com/maps?q=${court.address.coordinates.lat},${court.address.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:underline"
                  >
                    <svg
                      className="w-5 h-5 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    Xem trên bản đồ
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Tiện ích</h3>
          <div className="flex flex-wrap gap-2">
            {court.amenities.map((amenity, index) => (
              <Badge key={index} variant="secondary">
                {amenity}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
