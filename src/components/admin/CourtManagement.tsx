import React, { useState } from 'react';
import { Court, CourtFormData } from '../../types';
import { Button, Badge } from '../ui';
import { CourtForm, CourtDetails } from '../courts';

interface CourtManagementProps {
  courts: Court[];
  isLoading: boolean;
  onCreateCourt: (data: CourtFormData) => Promise<void>;
  onUpdateCourt: (data: CourtFormData) => Promise<void>;
  onDeleteCourt: (courtId: string) => Promise<void>;
}

type ViewMode = 'list' | 'details' | 'create' | 'edit';

export const CourtManagement: React.FC<CourtManagementProps> = ({
  courts,
  isLoading,
  onCreateCourt,
  onUpdateCourt,
  onDeleteCourt,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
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

  const handleCreateCourt = async (data: CourtFormData) => {
    await onCreateCourt(data);
    setViewMode('list');
  };

  const handleUpdateCourt = async (data: CourtFormData) => {
    await onUpdateCourt(data);
    setViewMode('list');
    setSelectedCourt(null);
  };

  const handleViewDetails = (court: Court) => {
    setSelectedCourt(court);
    setViewMode('details');
  };

  const handleEditCourt = (court: Court) => {
    setSelectedCourt(court);
    setViewMode('edit');
  };

  const renderCourtsList = () => (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý sân</h1>
          <p className="text-gray-600 mt-1">Tổng số sân: {courts.length}</p>
        </div>
        <Button onClick={() => setViewMode('create')}>+ Thêm sân mới</Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sân
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Địa chỉ
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giá/giờ
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loại
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {courts.map((court) => (
              <tr key={court.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <img
                      src={court.imageUrl}
                      alt={court.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {court.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {court.surfaceType}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {court.address.district}, {court.address.city}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {formatPrice(court.pricePerHour)}
                </td>
                <td className="px-6 py-4">
                  <Badge variant={court.isIndoor ? 'info' : 'success'}>
                    {court.isIndoor ? 'Trong nhà' : 'Ngoài trời'}
                  </Badge>
                </td>
                <td className="px-6 py-4">{getStatusBadge(court.status)}</td>
                <td className="px-6 py-4 text-sm font-medium space-x-2">
                  <button
                    onClick={() => handleViewDetails(court)}
                    className="text-blue-600 hover:text-blue-900"
                  >
                    Xem
                  </button>
                  <button
                    onClick={() => handleEditCourt(court)}
                    className="text-yellow-600 hover:text-yellow-900"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => onDeleteCourt(court.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCreateForm = () => (
    <div>
      <div className="mb-6">
        <Button variant="secondary" onClick={() => setViewMode('list')}>
          ← Quay lại
        </Button>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Thêm sân mới</h2>
        <CourtForm
          onSubmit={handleCreateCourt}
          onCancel={() => setViewMode('list')}
          isLoading={isLoading}
        />
      </div>
    </div>
  );

  const renderEditForm = () => (
    <div>
      <div className="mb-6">
        <Button
          variant="secondary"
          onClick={() => {
            setViewMode('list');
            setSelectedCourt(null);
          }}
        >
          ← Quay lại
        </Button>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Chỉnh sửa sân
        </h2>
        {selectedCourt && (
          <CourtForm
            court={selectedCourt}
            onSubmit={handleUpdateCourt}
            onCancel={() => {
              setViewMode('list');
              setSelectedCourt(null);
            }}
            isLoading={isLoading}
          />
        )}
      </div>
    </div>
  );

  const renderDetailsView = () => (
    <div>
      <div className="mb-6 flex gap-3">
        <Button
          variant="secondary"
          onClick={() => {
            setViewMode('list');
            setSelectedCourt(null);
          }}
        >
          ← Quay lại
        </Button>
        {selectedCourt && (
          <>
            <Button
              variant="primary"
              onClick={() => setViewMode('edit')}
            >
              ✏️ Chỉnh sửa
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                onDeleteCourt(selectedCourt.id);
                setViewMode('list');
                setSelectedCourt(null);
              }}
            >
              🗑️ Xóa sân
            </Button>
          </>
        )}
      </div>
      {selectedCourt && <CourtDetails court={selectedCourt} />}
    </div>
  );

  return (
    <>
      {viewMode === 'list' && renderCourtsList()}
      {viewMode === 'create' && renderCreateForm()}
      {viewMode === 'edit' && renderEditForm()}
      {viewMode === 'details' && renderDetailsView()}
    </>
  );
};
