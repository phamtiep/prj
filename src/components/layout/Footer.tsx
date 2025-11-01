import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Pickleball Booking</h3>
            <p className="text-gray-400 text-sm">
              Hệ thống đặt sân pickleball trực tuyến hàng đầu Việt Nam
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Liên kết</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Điều khoản</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Chính sách</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Liên hệ</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📞 0123 456 789</li>
              <li>📧 contact@pickleballbooking.vn</li>
              <li>📍 Hà Nội, Việt Nam</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          © 2025 Pickleball Booking. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
