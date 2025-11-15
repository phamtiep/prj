import { Court, TimeSlot, Booking } from '../types';

export const mockCourts: Court[] = [
  {
    id: '1',
    name: 'Sân Pickleball A1',
    description: 'Sân ngoài trời với bề mặt acrylic chất lượng cao, ánh sáng tốt. Phù hợp cho cả người mới và chuyên nghiệp.',
    pricePerHour: 200000,
    imageUrl: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format&fit=crop',
    ],
    amenities: ['Đèn chiếu sáng', 'Phòng thay đồ', 'Bãi đỗ xe', 'Nước uống miễn phí'],
    isIndoor: false,
    address: {
      street: '123 Nguyễn Văn Linh',
      ward: 'Phường Tân Phú',
      district: 'Quận 7',
      city: 'Hồ Chí Minh',
      fullAddress: '123 Nguyễn Văn Linh, Phường Tân Phú, Quận 7, Hồ Chí Minh',
      coordinates: {
        lat: 10.7323,
        lng: 106.7196,
      },
    },
    phone: '028 3838 0001',
    email: 'contact@pickleballA1.com',
    openTime: '06:00',
    closeTime: '22:00',
    surfaceType: 'acrylic',
    maxPlayers: 4,
    rating: 4.5,
    totalReviews: 128,
    status: 'active',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-10-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Sân Pickleball B2',
    description: 'Sân trong nhà có điều hòa, mát mẻ quanh năm. Tiêu chuẩn thi đấu quốc tế.',
    pricePerHour: 300000,
    imageUrl: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&auto=format&fit=crop',
    ],
    amenities: ['Điều hòa', 'Phòng thay đồ', 'Bãi đỗ xe', 'Wifi miễn phí', 'Tủ đồ'],
    isIndoor: true,
    address: {
      street: '456 Võ Văn Tần',
      ward: 'Phường 5',
      district: 'Quận 3',
      city: 'Hồ Chí Minh',
      fullAddress: '456 Võ Văn Tần, Phường 5, Quận 3, Hồ Chí Minh',
      coordinates: {
        lat: 10.7769,
        lng: 106.6906,
      },
    },
    phone: '028 3838 0002',
    email: 'info@pickleballB2.com',
    openTime: '07:00',
    closeTime: '23:00',
    surfaceType: 'wood',
    maxPlayers: 4,
    rating: 4.8,
    totalReviews: 245,
    status: 'active',
    createdAt: '2025-02-10T10:00:00Z',
    updatedAt: '2025-10-20T10:00:00Z',
  },
  {
    id: '3',
    name: 'Sân Pickleball C3',
    description: 'Sân ngoài trời rộng rãi, view đẹp, thích hợp cho nhóm. Không gian thoáng đáng, thoải mái.',
    pricePerHour: 250000,
    imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format&fit=crop',
    ],
    amenities: ['Đèn chiếu sáng', 'Phòng thay đồ', 'Bãi đỗ xe', 'Khu vực nghỉ ngơi'],
    isIndoor: false,
    address: {
      street: '789 Lê Văn Việt',
      ward: 'Phường Hiệp Phú',
      district: 'Quận 9',
      city: 'Hồ Chí Minh',
      fullAddress: '789 Lê Văn Việt, Phường Hiệp Phú, Quận 9, Hồ Chí Minh',
      coordinates: {
        lat: 10.8509,
        lng: 106.7718,
      },
    },
    phone: '028 3838 0003',
    email: 'hello@pickleballC3.com',
    openTime: '06:00',
    closeTime: '21:00',
    surfaceType: 'concrete',
    maxPlayers: 6,
    rating: 4.3,
    totalReviews: 89,
    status: 'active',
    createdAt: '2025-03-05T10:00:00Z',
    updatedAt: '2025-10-10T10:00:00Z',
  },
  {
    id: '4',
    name: 'Sân Pickleball D4',
    description: 'Sân trong nhà tiêu chuẩn thi đấu, bề mặt cao cấp. Được các VĐV chuyên nghiệp tin dùng.',
    pricePerHour: 350000,
    imageUrl: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=800&auto=format&fit=crop',
    ],
    amenities: ['Điều hòa', 'Phòng thay đồ VIP', 'Bãi đỗ xe', 'Wifi miễn phí', 'Canteen'],
    isIndoor: true,
    address: {
      street: '321 Nguyễn Thị Minh Khai',
      ward: 'Phường Đa Kao',
      district: 'Quận 1',
      city: 'Hồ Chí Minh',
      fullAddress: '321 Nguyễn Thị Minh Khai, Phường Đa Kao, Quận 1, Hồ Chí Minh',
      coordinates: {
        lat: 10.7892,
        lng: 106.7008,
      },
    },
    phone: '028 3838 0004',
    email: 'vip@pickleballD4.com',
    openTime: '07:00',
    closeTime: '23:00',
    surfaceType: 'sport-court',
    maxPlayers: 4,
    rating: 4.9,
    totalReviews: 312,
    status: 'active',
    createdAt: '2025-01-20T10:00:00Z',
    updatedAt: '2025-10-25T10:00:00Z',
  },
];

// Generate time slots for the next 30 days (1 month)
const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const today = new Date();
  
  for (let day = 0; day < 30; day++) {
    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() + day);
    const dateStr = currentDate.toISOString().split('T')[0];
    
    // Generate slots from 6:00 to 22:00 (every 1 hour)
    const timeRanges = [
      { start: '06:00', end: '07:00' },
      { start: '07:00', end: '08:00' },
      { start: '08:00', end: '09:00' },
      { start: '09:00', end: '10:00' },
      { start: '10:00', end: '11:00' },
      { start: '11:00', end: '12:00' },
      { start: '12:00', end: '13:00' },
      { start: '13:00', end: '14:00' },
      { start: '14:00', end: '15:00' },
      { start: '15:00', end: '16:00' },
      { start: '16:00', end: '17:00' },
      { start: '17:00', end: '18:00' },
      { start: '18:00', end: '19:00' },
      { start: '19:00', end: '20:00' },
      { start: '20:00', end: '21:00' },
      { start: '21:00', end: '22:00' },
    ];
    
    mockCourts.forEach((court) => {
      timeRanges.forEach((range, index) => {
        const slotId = `${court.id}-${dateStr}-${index}`;
        
        // Deterministic availability based on slot ID (not random)
        // This ensures consistent state across page refreshes
        // Mark specific slots as booked (matching our mockBookings)
        const bookedSlots = [
          '1-2025-11-01-0',  // booking-1
          '2-2025-11-01-4',  // booking-2
          '1-2025-11-02-8',  // booking-3
          '4-2025-11-03-12', // booking-4
          '3-2025-11-01-6',  // booking-5
        ];
        const isAvailable = !bookedSlots.includes(slotId);
        
        slots.push({
          id: slotId,
          courtId: court.id,
          date: dateStr,
          startTime: range.start,
          endTime: range.end,
          isAvailable,
          price: court.pricePerHour,
        });
      });
    });
  }
  
  return slots;
};

export const mockTimeSlots: TimeSlot[] = generateTimeSlots();

// Mock bookings data
export const mockBookings: Booking[] = [
  {
    id: 'booking-1',
    courtId: '1',
    courtName: 'Sân Pickleball A1',
    timeSlotId: '1-2025-11-01-0',
    customerName: 'Nguyễn Văn A',
    customerPhone: '0901234567',
    customerEmail: 'nguyenvana@email.com',
    date: '2025-11-01',
    startTime: '06:00',
    endTime: '07:00',
    totalPrice: 200000,
    paymentStatus: 'paid',
    status: 'confirmed',
    notes: 'Cần chuẩn bị vợt',
    createdAt: '2025-10-28T10:00:00Z',
    updatedAt: '2025-10-28T10:30:00Z',
  },
  {
    id: 'booking-2',
    courtId: '2',
    courtName: 'Sân Pickleball B2',
    timeSlotId: '2-2025-11-01-4',
    customerName: 'Trần Thị B',
    customerPhone: '0912345678',
    customerEmail: 'tranthib@email.com',
    date: '2025-11-01',
    startTime: '10:00',
    endTime: '11:00',
    totalPrice: 300000,
    paymentStatus: 'unpaid',
    status: 'pending',
    createdAt: '2025-10-29T14:00:00Z',
  },
  {
    id: 'booking-3',
    courtId: '1',
    courtName: 'Sân Pickleball A1',
    timeSlotId: '1-2025-11-02-8',
    customerName: 'Lê Văn C',
    customerPhone: '0923456789',
    customerEmail: 'levanc@email.com',
    date: '2025-11-02',
    startTime: '14:00',
    endTime: '15:00',
    totalPrice: 200000,
    paymentStatus: 'paid',
    status: 'confirmed',
    notes: 'Đặt cho nhóm 4 người',
    createdAt: '2025-10-30T09:00:00Z',
    updatedAt: '2025-10-30T09:15:00Z',
  },
  {
    id: 'booking-4',
    courtId: '4',
    courtName: 'Sân Pickleball D4',
    timeSlotId: '4-2025-11-03-12',
    customerName: 'Phạm Thị D',
    customerPhone: '0934567890',
    customerEmail: 'phamthid@email.com',
    date: '2025-11-03',
    startTime: '18:00',
    endTime: '19:00',
    totalPrice: 350000,
    paymentStatus: 'paid',
    status: 'confirmed',
    createdAt: '2025-10-30T16:00:00Z',
    updatedAt: '2025-10-30T16:10:00Z',
  },
  {
    id: 'booking-5',
    courtId: '3',
    courtName: 'Sân Pickleball C3',
    timeSlotId: '3-2025-11-01-6',
    customerName: 'Hoàng Văn E',
    customerPhone: '0945678901',
    customerEmail: 'hoangvane@email.com',
    date: '2025-11-01',
    startTime: '12:00',
    endTime: '13:00',
    totalPrice: 250000,
    paymentStatus: 'unpaid',
    status: 'cancelled',
    notes: 'Khách hủy do mưa',
    createdAt: '2025-10-29T11:00:00Z',
    updatedAt: '2025-10-31T08:00:00Z',
  },
];
