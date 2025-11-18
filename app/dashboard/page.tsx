'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/src/store/authStore';
import { 
  Wallet, 
  TrendingUp, 
  ShoppingBag, 
  Copy, 
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  XCircle,
  Gift,
  Users,
  BarChart3,
  Plus
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '@/src/services/api';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, isHydrated } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    if (!isHydrated) return;
    if (!isLoading && !isAuthenticated) {
      toast.error('Vui lòng đăng nhập để xem dashboard');
      router.push('/login');
    }
  }, [isHydrated, isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  const loadDashboardData = async () => {
    try {
      setLoadingStats(true);
      // Load user stats and recent orders
      const [statsRes, ordersRes] = await Promise.all([
        api.getProfile(),
        api.getOrders(1, 5)
      ]);
      
      setStats(statsRes.data.data);
      setOrders(ordersRes.data.data?.orders || []);
    } catch (error: any) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoadingStats(false);
    }
  };

  const copyAffiliateCode = () => {
    if (user?.affiliateCode) {
      navigator.clipboard.writeText(user.affiliateCode);
      toast.success('Đã sao chép mã giới thiệu!');
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  if (isLoading || loadingStats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <span className="text-2xl">🛒</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CashBack Shopee</h1>
                <p className="text-sm text-gray-600">Xin chào, {user?.fullName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/profile')}
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Hồ Sơ
              </button>
              <button
                onClick={() => useAuthStore.getState().logout()}
                className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Số dư */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                Khả dụng
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Số dư hiện tại</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(user?.totalEarned || 0)}
            </p>
          </div>

          {/* Tổng thu nhập */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Tổng thu nhập</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(user?.totalEarned || 0)}
            </p>
          </div>

          {/* Đã rút */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <ArrowDownRight className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1">Đã rút</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(user?.totalWithdrawn || 0)}
            </p>
          </div>

          {/* Tổng đơn */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1">Tổng đơn hàng</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats?.orders?.total || 0}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Affiliate Code Card */}
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Mã giới thiệu của bạn</h3>
                  <p className="text-sm opacity-90">Chia sẻ để nhận thêm hoa hồng</p>
                </div>
                <Gift className="w-8 h-8 opacity-80" />
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between">
                <code className="text-2xl font-bold tracking-wider">
                  {user?.affiliateCode || 'XXXXXXXX'}
                </code>
                <button
                  onClick={copyAffiliateCode}
                  className="px-4 py-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  <span className="text-sm font-medium">Sao chép</span>
                </button>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Đơn hàng gần đây</h3>
                <button
                  onClick={() => router.push('/orders')}
                  className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1"
                >
                  Xem tất cả
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Chưa có đơn hàng nào</p>
                  <p className="text-sm text-gray-500 mb-4">
                    Bắt đầu mua sắm để nhận cashback ngay!
                  </p>
                  <button
                    onClick={() => router.push('/affiliate')}
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Tạo link affiliate
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order: any) => (
                    <div
                      key={order._id || order.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                          <ShoppingBag className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 line-clamp-1">
                            {order.productName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatCurrency(order.totalAmount)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-green-600">
                          +{formatCurrency(order.cashbackAmount)}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                          {order.cashbackStatus === 'paid' && (
                            <CheckCircle className="w-3 h-3 text-green-500" />
                          )}
                          {order.cashbackStatus === 'pending' && (
                            <Clock className="w-3 h-3 text-yellow-500" />
                          )}
                          {order.cashbackStatus === 'rejected' && (
                            <XCircle className="w-3 h-3 text-red-500" />
                          )}
                          <span className="capitalize">{order.cashbackStatus}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thao tác nhanh</h3>
              <div className="space-y-3">
                <button
                  onClick={() => router.push('/affiliate')}
                  className="w-full px-4 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-between group"
                >
                  <span className="font-medium">Tạo link affiliate</span>
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => router.push('/orders')}
                  className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-between group"
                >
                  <span className="font-medium">Đơn hàng của tôi</span>
                  <ShoppingBag className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => router.push('/withdraw')}
                  className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-between group"
                >
                  <span className="font-medium">Rút tiền</span>
                  <Wallet className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Stats Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thống kê</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Tổng click</p>
                      <p className="font-semibold text-gray-900">{user?.totalClicks || 0}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Người giới thiệu</p>
                      <p className="font-semibold text-gray-900">0</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Card */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Cần trợ giúp?</h3>
              <p className="text-sm opacity-90 mb-4">
                Liên hệ với chúng tôi để được hỗ trợ tốt nhất
              </p>
              <button className="w-full px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Liên hệ hỗ trợ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
