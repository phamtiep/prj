import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout';
import { CourtList } from '../components/courts';
import { Court } from '../types';
import { Button } from '../components/ui';
import { getCourts, ApiError } from '../services';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [courts, setCourts] = useState<Court[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterIndoor, setFilterIndoor] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    loadCourts();
  }, []);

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

  const handleCourtSelect = (court: Court) => {
    navigate(`/booking/${court.id}`);
  };

  const filteredCourts = filterIndoor === undefined 
    ? courts 
    : courts.filter(court => court.isIndoor === filterIndoor);

  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Đặt Sân Pickleball Dễ Dàng
          </h1>
          <p className="text-lg md:text-xl mb-6 text-primary-100">
            Tìm và đặt sân pickleball ưng ý chỉ với vài cú click
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">{courts.length}+</div>
              <div className="text-sm text-primary-100">Sân đang hoạt động</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-sm text-primary-100">Khách hàng hài lòng</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-primary-100">Hỗ trợ đặt sân</div>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Bộ lọc</h2>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/admin')}
            >
              ⚙️ Quản lý sân
            </Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant={filterIndoor === undefined ? 'primary' : 'outline'}
              onClick={() => setFilterIndoor(undefined)}
            >
              Tất cả sân
            </Button>
            <Button
              variant={filterIndoor === true ? 'primary' : 'outline'}
              onClick={() => setFilterIndoor(true)}
            >
              Sân trong nhà
            </Button>
            <Button
              variant={filterIndoor === false ? 'primary' : 'outline'}
              onClick={() => setFilterIndoor(false)}
            >
              Sân ngoài trời
            </Button>
          </div>
        </div>

        {/* Courts Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Các sân có sẵn ({filteredCourts.length})
            </h2>
          </div>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-pulse space-y-4">
                <div className="h-48 bg-gray-200 rounded-lg"></div>
                <div className="h-48 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={loadCourts}>Thử lại</Button>
            </div>
          ) : filteredCourts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Không tìm thấy sân nào</p>
            </div>
          ) : (
            <CourtList courts={filteredCourts} onCourtSelect={handleCourtSelect} />
          )}
        </div>
      </div>
    </Layout>
  );
};
