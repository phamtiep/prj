import React, { useState, useEffect } from 'react';
import { Court, CourtFormData, TimeSlot, Booking } from '../types';
import { BookingManagement, TimeSlotPricing } from '../components/booking';
import { CourtManagement, PricingManagement } from '../components/admin';
import { Button, Badge } from '../components/ui';
import { CourtDetails, CourtForm } from '../components/courts';
import {
  getCourts,
  createCourt,
  updateCourt,
  deleteCourt,
  getTimeSlots,
  updateTimeSlotPrice,
  bulkUpdatePrices,
  getBookings,
  updateBooking,
  deleteBooking,
  ApiError,
} from '../services';

type TabType = 'courts' | 'pricing' | 'bookings';
type ViewMode = 'list' | 'details' | 'create' | 'edit';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('courts');
  const [courts, setCourts] = useState<Court[]>([]);
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Court management states
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  
  // Pricing management state
  const [selectedCourtForPricing, setSelectedCourtForPricing] = useState<Court | null>(null);

  // Load initial data
  useEffect(() => {
    loadCourts();
    loadTimeSlots();
    loadBookings();
  }, []);

  // Update selected court for pricing when courts load
  useEffect(() => {
    if (courts.length > 0 && !selectedCourtForPricing) {
      setSelectedCourtForPricing(courts[0]);
    }
  }, [courts, selectedCourtForPricing]);

  // API data loading functions
  const loadCourts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getCourts();
      setCourts(data);
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể tải danh sách sân';
      setError(errorMsg);
      console.error('Error loading courts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadTimeSlots = async () => {
    try {
      const data = await getTimeSlots();
      setTimeSlots(data);
    } catch (err) {
      console.error('Error loading time slots:', err);
    }
  };

  const loadBookings = async () => {
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (err) {
      console.error('Error loading bookings:', err);
    }
  };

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

  // Court handlers
  const handleCreateCourt = async (data: CourtFormData) => {
    try {
      setIsLoading(true);
      setError(null);
      const newCourt = await createCourt(data);
      setCourts([...courts, newCourt]);
      setViewMode('list');
      alert('Thêm sân mới thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể tạo sân mới';
      setError(errorMsg);
      alert('Lỗi: ' + errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateCourt = async (data: CourtFormData) => {
    if (!selectedCourt) return;

    try {
      setIsLoading(true);
      setError(null);
      const updatedCourt = await updateCourt(selectedCourt.id, data);
      const updatedCourts = courts.map((court) =>
        court.id === selectedCourt.id ? updatedCourt : court
      );
      setCourts(updatedCourts);
      setViewMode('list');
      setSelectedCourt(null);
      alert('Cập nhật sân thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể cập nhật sân';
      setError(errorMsg);
      alert('Lỗi: ' + errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCourt = async (courtId: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa sân này?')) return;

    try {
      setIsLoading(true);
      setError(null);
      await deleteCourt(courtId);
      setCourts(courts.filter((court) => court.id !== courtId));
      alert('Xóa sân thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể xóa sân';
      setError(errorMsg);
      alert('Lỗi: ' + errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (court: Court) => {
    setSelectedCourt(court);
    setViewMode('details');
  };

  const handleEditCourt = (court: Court) => {
    setSelectedCourt(court);
    setViewMode('edit');
  };

  // Time slot pricing handlers
  const handleUpdateTimeSlot = async (slotId: string, customPrice: number) => {
    try {
      const updatedSlot = await updateTimeSlotPrice(slotId, customPrice);
      setTimeSlots(
        timeSlots.map((slot) =>
          slot.id === slotId ? updatedSlot : slot
        )
      );
      alert('Cập nhật giá thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể cập nhật giá';
      alert('Lỗi: ' + errorMsg);
    }
  };

  const handleBulkUpdateSlots = async (slotIds: string[], customPrice: number) => {
    try {
      const updatedSlots = await bulkUpdatePrices({ slotIds, customPrice });
      const updatedSlotsMap = new Map(updatedSlots.map(slot => [slot.id, slot]));
      setTimeSlots(
        timeSlots.map((slot) =>
          updatedSlotsMap.has(slot.id) ? updatedSlotsMap.get(slot.id)! : slot
        )
      );
      alert(`Cập nhật ${slotIds.length} khung giờ thành công!`);
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể cập nhật giá hàng loạt';
      alert('Lỗi: ' + errorMsg);
    }
  };

  // Booking handlers
  const handleUpdateBooking = async (bookingId: string, data: Partial<Booking>) => {
    try {
      const updatedBooking = await updateBooking(bookingId, {
        status: data.status,
        paymentStatus: data.paymentStatus,
        notes: data.notes,
      });
      setBookings(
        bookings.map((booking) =>
          booking.id === bookingId ? updatedBooking : booking
        )
      );
      alert('Cập nhật đặt lịch thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể cập nhật đặt lịch';
      alert('Lỗi: ' + errorMsg);
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa đặt lịch này?')) return;

    try {
      await deleteBooking(bookingId);
      setBookings(bookings.filter((booking) => booking.id !== bookingId));
      alert('Xóa đặt lịch thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể xóa đặt lịch';
      alert('Lỗi: ' + errorMsg);
    }
  };

  // Render courts list
  const renderCourtsList = () => (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý sân</h1>
          <p className="text-gray-600 mt-2">Tổng số: {courts.length} sân</p>
        </div>
        <Button variant="primary" onClick={() => setViewMode('create')}>
          + Thêm sân mới
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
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
                  Đánh giá
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {courts.map((court) => (
                <tr key={court.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={court.imageUrl}
                        alt={court.name}
                        className="h-12 w-12 rounded-lg object-cover"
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
                      {court.address.district}
                    </div>
                    <div className="text-sm text-gray-500">{court.address.city}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatPrice(court.pricePerHour)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={court.isIndoor ? 'primary' : 'secondary'}>
                      {court.isIndoor ? 'Trong nhà' : 'Ngoài trời'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(court.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm">
                      <span className="text-yellow-500">★</span>
                      <span className="ml-1 text-gray-900 font-medium">
                        {court.rating || 0}
                      </span>
                      <span className="ml-1 text-gray-500">
                        ({court.totalReviews || 0})
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleViewDetails(court)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      Xem
                    </button>
                    <button
                      onClick={() => handleEditCourt(court)}
                      className="text-indigo-600 hover:text-indigo-900 mr-3"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDeleteCourt(court.id)}
                      className="text-red-600 hover:text-red-900"
                      disabled={isLoading}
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
    </div>
  );

  const renderCourtDetails = () => {
    if (!selectedCourt) return null;

    return (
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

        <CourtDetails court={selectedCourt} />

        <div className="mt-6 flex gap-3">
          <Button
            variant="primary"
            onClick={() => handleEditCourt(selectedCourt)}
          >
            Chỉnh sửa
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              handleDeleteCourt(selectedCourt.id);
              setViewMode('list');
              setSelectedCourt(null);
            }}
          >
            Xóa sân
          </Button>
        </div>
      </div>
    );
  };

  const renderCourtForm = () => {
    const isEdit = viewMode === 'edit';

    return (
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

        <CourtForm
          court={isEdit ? selectedCourt || undefined : undefined}
          onSubmit={isEdit ? handleUpdateCourt : handleCreateCourt}
          onCancel={() => {
            setViewMode('list');
            setSelectedCourt(null);
          }}
          isLoading={isLoading}
        />
      </div>
    );
  };

  const renderCourtsTab = () => {
    if (viewMode === 'list') return renderCourtsList();
    if (viewMode === 'details') return renderCourtDetails();
    return renderCourtForm();
  };

  const renderPricingTab = () => {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Quản lý giá khung giờ
          </h1>
          <div className="bg-white rounded-lg shadow-md p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Chọn sân
            </label>
            <select
              value={selectedCourtForPricing?.id || ''}
              onChange={(e) => {
                const court = courts.find((c) => c.id === e.target.value);
                setSelectedCourtForPricing(court || null);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {courts.map((court) => (
                <option key={court.id} value={court.id}>
                  {court.name} - {court.address.district}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedCourtForPricing && (
          <TimeSlotPricing
            courtId={selectedCourtForPricing.id}
            courtName={selectedCourtForPricing.name}
            timeSlots={timeSlots}
            onUpdateSlot={handleUpdateTimeSlot}
            onBulkUpdate={handleBulkUpdateSlots}
          />
        )}
      </div>
    );
  };

  const renderBookingsTab = () => {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Quản lý đặt lịch
        </h1>
        <BookingManagement
          bookings={bookings}
          onUpdateBooking={handleUpdateBooking}
          onDeleteBooking={handleDeleteBooking}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Error display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
            <strong className="font-bold">Lỗi: </strong>
            <span className="block sm:inline">{error}</span>
            <button
              onClick={() => setError(null)}
              className="absolute top-0 bottom-0 right-0 px-4 py-3"
            >
              <span className="text-2xl">&times;</span>
            </button>
          </div>
        )}

        {/* Tab navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => {
                  setActiveTab('courts');
                  setViewMode('list');
                }}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'courts'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                🏟️ Quản lý sân
              </button>
              <button
                onClick={() => setActiveTab('pricing')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'pricing'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                💰 Quản lý giá
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'bookings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                📅 Quản lý đặt lịch
                {bookings.filter((b) => b.status === 'pending').length > 0 && (
                  <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    {bookings.filter((b) => b.status === 'pending').length}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>

        {/* Tab content */}
        {activeTab === 'courts' && renderCourtsTab()}
        {activeTab === 'pricing' && renderPricingTab()}
        {activeTab === 'bookings' && renderBookingsTab()}
      </div>
    </div>
  );
};
