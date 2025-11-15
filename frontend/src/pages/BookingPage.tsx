import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout';
import { TimeSlotGrid, BookingManagement } from '../components/booking';
import { Button, Badge } from '../components/ui';
import { TimeSlot, Court, Booking } from '../types';
import { format, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';
import {
  getCourtById,
  getTimeSlots,
  createBooking,
  getBookings,
  updateBooking,
  deleteBooking,
  ApiError,
} from '../services';

type TabType = 'booking' | 'management';

export const BookingPage: React.FC = () => {
  const { courtId } = useParams<{ courtId: string }>();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState<TabType>('booking');
  const [court, setCourt] = useState<Court | null>(null);
  const [courtTimeSlots, setCourtTimeSlots] = useState<TimeSlot[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const today = new Date().toISOString().split('T')[0];
    return today;
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | undefined>();
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Booking detail modal state
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showBookingDetail, setShowBookingDetail] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    notes: '',
  });

  // Load court data and time slots on mount
  useEffect(() => {
    if (courtId) {
      loadCourt(courtId);
      loadBookings();
    }
  }, [courtId]);

  // Load time slots when date changes
  useEffect(() => {
    if (courtId && selectedDate) {
      loadTimeSlots(courtId, selectedDate);
    }
  }, [courtId, selectedDate]);

  const loadCourt = async (id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getCourtById(id);
      setCourt(data);
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể tải thông tin sân';
      setError(errorMsg);
      console.error('Error loading court:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadTimeSlots = async (id: string, date: string) => {
    try {
      // Only load time slots for selected date
      const data = await getTimeSlots({ courtId: id, date });
      setCourtTimeSlots(data);
    } catch (err) {
      console.error('Error loading time slots:', err);
      setCourtTimeSlots([]);
    }
  };

  const loadBookings = async () => {
    try {
      const data = await getBookings({ courtId });
      setBookings(data);
    } catch (err) {
      console.error('Error loading bookings:', err);
    }
  };

  const handleUpdateBooking = async (bookingId: string, updateData: Partial<Booking>) => {
    try {
      await updateBooking(bookingId, updateData);
      await loadBookings();
      // Reload time slots to reflect updated availability
      if (courtId) {
        loadTimeSlots(courtId, selectedDate);
      }
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể cập nhật đặt lịch';
      alert('Lỗi: ' + errorMsg);
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    try {
      await deleteBooking(bookingId);
      await loadBookings();
      // Reload time slots to reflect updated availability
      if (courtId) {
        loadTimeSlots(courtId, selectedDate);
      }
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể xóa đặt lịch';
      alert('Lỗi: ' + errorMsg);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !court) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {error || 'Không tìm thấy sân'}
          </h2>
          <Button onClick={() => navigate('/')}>Quay lại trang chủ</Button>
        </div>
      </Layout>
    );
  }

  const handleTimeSlotSelect = (timeSlot: TimeSlot) => {
    setSelectedTimeSlot(timeSlot);
    setShowBookingForm(true);
  };

  const handleBookingClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setEditingBooking({ ...booking });
    setShowBookingDetail(true);
  };

  const handleSaveBookingEdit = async () => {
    if (!editingBooking) return;
    
    try {
      // BookingUpdateInput only supports status, paymentStatus, and notes
      await updateBooking(editingBooking.id, {
        status: editingBooking.status,
        paymentStatus: editingBooking.paymentStatus,
        notes: editingBooking.notes,
      });
      
      setShowBookingDetail(false);
      setSelectedBooking(null);
      setEditingBooking(null);
      await loadBookings();
      
      if (courtId) {
        loadTimeSlots(courtId, selectedDate);
      }
      
      alert('Cập nhật đặt lịch thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể cập nhật đặt lịch';
      alert('Lỗi: ' + errorMsg);
    }
  };

  const handleDeleteBookingFromDetail = async () => {
    if (!selectedBooking) return;
    
    if (!window.confirm('Bạn có chắc chắn muốn xóa đặt lịch này?')) return;
    
    try {
      await deleteBooking(selectedBooking.id);
      setShowBookingDetail(false);
      setSelectedBooking(null);
      setEditingBooking(null);
      await loadBookings();
      
      if (courtId) {
        loadTimeSlots(courtId, selectedDate);
      }
      
      alert('Đã xóa đặt lịch thành công!');
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể xóa đặt lịch';
      alert('Lỗi: ' + errorMsg);
    }
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedTimeSlot || !courtId) return;

    try {
      setIsSubmitting(true);
      setError(null);

      await createBooking({
        courtId: courtId,
        timeSlotId: selectedTimeSlot.id,
        userName: formData.name,
        userEmail: formData.email,
        userPhone: formData.phone,
      });

      alert(`Đặt sân thành công!\n\nSân: ${court?.name}\nNgày: ${format(parseISO(selectedDate), 'dd/MM/yyyy', { locale: vi })}\nGiờ: ${selectedTimeSlot.startTime} - ${selectedTimeSlot.endTime}\nTên: ${formData.name}\nSố điện thoại: ${formData.phone}`);
      
      // Reset form
      setFormData({ name: '', phone: '', email: '', notes: '' });
      setSelectedTimeSlot(undefined);
      setShowBookingForm(false);

      // Reload time slots and bookings
      loadTimeSlots(courtId, selectedDate);
      loadBookings();
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.message : 'Không thể tạo đặt lịch';
      setError(errorMsg);
      alert('Lỗi: ' + errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Back button and Tabs */}
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => navigate('/')}>
            ← Quay lại
          </Button>

          {/* Tab Navigation */}
          <div className="flex bg-white rounded-lg shadow-sm border border-gray-200">
            <button
              onClick={() => setActiveTab('booking')}
              className={`px-6 py-2 text-sm font-medium rounded-l-lg transition-colors ${
                activeTab === 'booking'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Đặt sân
            </button>
            <button
              onClick={() => setActiveTab('management')}
              className={`px-6 py-2 text-sm font-medium rounded-r-lg transition-colors ${
                activeTab === 'management'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Quản lý đặt lịch
            </button>
          </div>
        </div>

        {/* Court Info */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={court.imageUrl}
                alt={court.name}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{court.name}</h1>
                <Badge variant={court.isIndoor ? 'info' : 'success'}>
                  {court.isIndoor ? 'Trong nhà' : 'Ngoài trời'}
                </Badge>
              </div>
              
              <p className="text-gray-600 mb-6">{court.description}</p>
              
              <div className="mb-6">
                <div className="text-3xl font-bold text-primary-600 mb-1">
                  {court.pricePerHour.toLocaleString('vi-VN')}đ
                </div>
                <div className="text-gray-500">/ giờ</div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Tiện ích:</h3>
                <div className="flex flex-wrap gap-2">
                  {court.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'booking' ? (
          <>
            {/* Time Slot Selection */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Chọn thời gian</h2>
              <TimeSlotGrid
                timeSlots={courtTimeSlots}
                bookings={bookings}
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                onTimeSlotSelect={handleTimeSlotSelect}
                onBookingClick={handleBookingClick}
                selectedTimeSlot={selectedTimeSlot}
              />
            </div>

            {/* Booking Form */}
            {showBookingForm && selectedTimeSlot && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Thông tin đặt sân</h2>
                
                {/* Booking Summary */}
                <div className="bg-primary-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Chi tiết đặt sân:</h3>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p><strong>Sân:</strong> {court.name}</p>
                    <p><strong>Ngày:</strong> {format(parseISO(selectedDate), 'EEEE, dd/MM/yyyy', { locale: vi })}</p>
                    <p><strong>Giờ:</strong> {selectedTimeSlot.startTime} - {selectedTimeSlot.endTime}</p>
                    <p className="text-lg font-bold text-primary-600 mt-2">
                      Tổng tiền: {selectedTimeSlot.price.toLocaleString('vi-VN')}đ
                    </p>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmitBooking} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                      placeholder="Nhập họ và tên"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input-field"
                      placeholder="Nhập số điện thoại"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-field"
                      placeholder="Nhập email (tùy chọn)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ghi chú
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="input-field"
                      placeholder="Thêm ghi chú (tùy chọn)"
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button type="submit" className="flex-1" disabled={isSubmitting}>
                      {isSubmitting ? 'Đang xử lý...' : 'Xác nhận đặt sân'}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setShowBookingForm(false);
                        setSelectedTimeSlot(undefined);
                      }}
                    >
                      Hủy
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </>
        ) : (
          /* Booking Management Tab */
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Quản lý đặt lịch - {court.name}
            </h2>
            <BookingManagement
              bookings={bookings}
              onUpdateBooking={handleUpdateBooking}
              onDeleteBooking={handleDeleteBooking}
            />
          </div>
        )}

        {/* Booking Detail Modal */}
        {showBookingDetail && selectedBooking && editingBooking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Chi tiết & Chỉnh sửa đặt lịch
                  </h3>
                  <button
                    onClick={() => {
                      setShowBookingDetail(false);
                      setSelectedBooking(null);
                      setEditingBooking(null);
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Booking Info Summary */}
                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Thông tin đặt sân:</h4>
                    <div className="space-y-1 text-sm text-gray-700">
                      <p><strong>Sân:</strong> {selectedBooking.courtName}</p>
                      <p><strong>Ngày:</strong> {format(parseISO(selectedBooking.date), 'EEEE, dd/MM/yyyy', { locale: vi })}</p>
                      <p><strong>Giờ:</strong> {selectedBooking.startTime} - {selectedBooking.endTime}</p>
                      <p className="text-lg font-bold text-primary-600 mt-2">
                        Tổng tiền: {selectedBooking.totalPrice.toLocaleString('vi-VN')}đ
                      </p>
                    </div>
                  </div>

                  {/* Customer Info (Read-only) */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Thông tin khách hàng:</h4>
                    <div className="space-y-1 text-sm text-gray-700">
                      <p><strong>Tên:</strong> {selectedBooking.customerName}</p>
                      <p><strong>Số điện thoại:</strong> {selectedBooking.customerPhone}</p>
                      <p><strong>Email:</strong> {selectedBooking.customerEmail}</p>
                    </div>
                  </div>

                  {/* Editable Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Trạng thái đặt lịch
                      </label>
                      <select
                        value={editingBooking.status}
                        onChange={(e) =>
                          setEditingBooking({ ...editingBooking, status: e.target.value as any })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="pending">Chờ xác nhận</option>
                        <option value="confirmed">Đã xác nhận</option>
                        <option value="cancelled">Đã hủy</option>
                        <option value="completed">Hoàn thành</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Trạng thái thanh toán
                      </label>
                      <select
                        value={editingBooking.paymentStatus}
                        onChange={(e) =>
                          setEditingBooking({ ...editingBooking, paymentStatus: e.target.value as any })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="unpaid">Chưa thanh toán</option>
                        <option value="paid">Đã thanh toán</option>
                        <option value="refunded">Đã hoàn tiền</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ghi chú
                    </label>
                    <textarea
                      value={editingBooking.notes || ''}
                      onChange={(e) =>
                        setEditingBooking({ ...editingBooking, notes: e.target.value })
                      }
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Thêm ghi chú..."
                    />
                  </div>
                </div>

                <div className="mt-6 flex justify-between gap-3">
                  <Button 
                    variant="danger" 
                    onClick={handleDeleteBookingFromDetail}
                  >
                    Xóa đặt lịch
                  </Button>
                  <div className="flex gap-3">
                    <Button 
                      variant="secondary" 
                      onClick={() => {
                        setShowBookingDetail(false);
                        setSelectedBooking(null);
                        setEditingBooking(null);
                      }}
                    >
                      Hủy
                    </Button>
                    <Button variant="primary" onClick={handleSaveBookingEdit}>
                      Lưu thay đổi
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};
