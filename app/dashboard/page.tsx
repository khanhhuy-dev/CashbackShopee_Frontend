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
  Plus,
  Bell,
  Search,
  Menu,
  ArrowRight,
  LogOut
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '@/src/services/api';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, isHydrated } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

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
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-base-200 font-sans pb-20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-2xl">🛒</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">CashBack Shopee</h1>
                <p className="text-xs text-gray-500 font-medium">Dashboard</p>
              </div>
              <div className="md:hidden">
                <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">CashBack</h1>
              </div>
            </div>

            <div className="flex items-center gap-3 md:gap-4">
              {/* Mobile Search Toggle */}
              <button
                className="md:hidden w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                onClick={() => setShowMobileSearch(!showMobileSearch)}
              >
                <Search className="w-5 h-5 text-gray-600" />
              </button>

              <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="bg-transparent border-none outline-none text-sm w-48"
                />
              </div>

              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              <div className="dropdown dropdown-end pl-2 md:pl-4 border-l border-gray-200">
                <div tabIndex={0} role="button" className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-xl transition-colors cursor-pointer">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-gray-900">{user?.fullName}</p>
                    <p className="text-xs text-gray-500">Member</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary p-[2px]">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                      <span className="font-bold text-primary">{user?.fullName?.charAt(0)}</span>
                    </div>
                  </div>
                </div>
                <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow-lg bg-white rounded-xl w-52 mt-2 border border-gray-100">
                  <li>
                    <button onClick={() => router.push('/profile')} className="flex items-center gap-2 text-gray-700 hover:text-primary hover:bg-primary/5 active:bg-primary/10">
                      <Users className="w-4 h-4" />
                      Hồ sơ cá nhân
                    </button>
                  </li>
                  <li>
                    <button onClick={() => useAuthStore.getState().logout()} className="flex items-center gap-2 text-red-600 hover:bg-red-50 active:bg-red-100">
                      <LogOut className="w-4 h-4" />
                      Đăng xuất
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar */}
          {showMobileSearch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden pb-4 overflow-hidden"
            >
              <div className="flex items-center bg-gray-100 rounded-full px-4 py-3">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="bg-transparent border-none outline-none text-sm w-full"
                  autoFocus
                />
              </div>
            </motion.div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {/* Welcome Section */}
          <motion.div variants={item} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Tổng quan tài chính</h2>
              <p className="text-gray-500">Cập nhật lần cuối: Vừa xong</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => router.push('/affiliate')}
                className="btn btn-primary text-white gap-2 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all flex-1 md:flex-none"
              >
                <Plus className="w-5 h-5" />
                Tạo Link Mới
              </button>
              <button
                onClick={() => router.push('/withdraw')}
                className="btn bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300 gap-2 flex-1 md:flex-none"
              >
                <Wallet className="w-5 h-5 text-gray-600" />
                Rút Tiền
              </button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Số dư */}
            <motion.div variants={item} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <Wallet className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    +12.5%
                  </span>
                </div>
                <p className="text-sm text-gray-500 font-medium mb-1">Số dư khả dụng</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {formatCurrency(user?.totalEarned || 0)}
                </h3>
              </div>
            </motion.div>

            {/* Tổng thu nhập */}
            <motion.div variants={item} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-blue-500" />
                </div>
                <p className="text-sm text-gray-500 font-medium mb-1">Tổng thu nhập</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {formatCurrency(user?.totalEarned || 0)}
                </h3>
              </div>
            </motion.div>

            {/* Đã rút */}
            <motion.div variants={item} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <ArrowDownRight className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <p className="text-sm text-gray-500 font-medium mb-1">Đã rút về</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {formatCurrency(user?.totalWithdrawn || 0)}
                </h3>
              </div>
            </motion.div>

            {/* Tổng đơn */}
            <motion.div variants={item} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <ShoppingBag className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <p className="text-sm text-gray-500 font-medium mb-1">Tổng đơn hàng</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {stats?.orders?.total || 0}
                </h3>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Affiliate Code Card */}
              <motion.div variants={item} className="bg-gradient-to-r from-primary to-secondary rounded-3xl shadow-xl shadow-primary/20 p-6 md:p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 rounded-full -ml-10 -mb-10 blur-2xl"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <Gift className="w-6 h-6" />
                      <h3 className="text-xl font-bold">Mã giới thiệu của bạn</h3>
                    </div>
                    <p className="text-white/80 max-w-md">
                      Chia sẻ mã này với bạn bè để nhận thêm 10% hoa hồng từ mỗi đơn hàng thành công của họ.
                    </p>
                  </div>

                  <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 min-w-full md:min-w-[280px]">
                    <code className="text-2xl font-bold tracking-wider flex-1 text-center font-mono">
                      {user?.affiliateCode || 'LOADING'}
                    </code>
                    <button
                      onClick={copyAffiliateCode}
                      className="w-10 h-10 bg-white text-primary rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Recent Orders */}
              <motion.div variants={item} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">Đơn hàng gần đây</h3>
                  <button
                    onClick={() => router.push('/orders')}
                    className="text-sm text-primary hover:text-primary/80 font-semibold flex items-center gap-1 transition-colors"
                  >
                    Xem tất cả
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-6">
                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShoppingBag className="w-10 h-10 text-gray-300" />
                      </div>
                      <h4 className="text-gray-900 font-medium mb-1">Chưa có đơn hàng nào</h4>
                      <p className="text-sm text-gray-500 mb-6">
                        Bắt đầu mua sắm để nhận cashback ngay!
                      </p>
                      <button
                        onClick={() => router.push('/affiliate')}
                        className="btn btn-outline btn-primary btn-sm gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Tạo link ngay
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order: any, index) => (
                        <div
                          key={order._id || order.id}
                          className="group flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg hover:shadow-gray-100 transition-all duration-300 border border-transparent hover:border-gray-100"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                              <ShoppingBag className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">
                                {order.productName}
                              </p>
                              <p className="text-sm text-gray-500 font-medium">
                                {formatCurrency(order.totalAmount)}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full inline-block mb-1">
                              +{formatCurrency(order.cashbackAmount)}
                            </p>
                            <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-gray-500">
                              {order.cashbackStatus === 'paid' && (
                                <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                              )}
                              {order.cashbackStatus === 'pending' && (
                                <Clock className="w-3.5 h-3.5 text-yellow-500" />
                              )}
                              {order.cashbackStatus === 'rejected' && (
                                <XCircle className="w-3.5 h-3.5 text-red-500" />
                              )}
                              <span className="capitalize">{order.cashbackStatus}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <motion.div variants={item} className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Thao tác nhanh</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push('/affiliate')}
                    className="w-full px-4 py-4 bg-primary text-white rounded-2xl hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <Plus className="w-5 h-5" />
                      </div>
                      <span className="font-bold">Tạo link affiliate</span>
                    </div>
                    <ExternalLink className="w-5 h-5 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => router.push('/orders')}
                    className="w-full px-4 py-4 bg-gray-50 text-gray-900 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <ShoppingBag className="w-5 h-5 text-gray-600" />
                      </div>
                      <span className="font-medium">Đơn hàng của tôi</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => router.push('/withdraw')}
                    className="w-full px-4 py-4 bg-gray-50 text-gray-900 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <Wallet className="w-5 h-5 text-gray-600" />
                      </div>
                      <span className="font-medium">Rút tiền</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Stats Summary */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Thống kê chi tiết</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Tổng click</p>
                        <p className="font-bold text-gray-900">{user?.totalClicks || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Users className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Người giới thiệu</p>
                        <p className="font-bold text-gray-900">0</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Help Card */}
              <div className="bg-gradient-to-br from-dark to-gray-900 rounded-3xl shadow-lg p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-2">Cần trợ giúp?</h3>
                  <p className="text-sm text-gray-400 mb-4">
                    Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giải đáp mọi thắc mắc của bạn 24/7.
                  </p>
                  <button className="w-full px-4 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl transition-colors font-medium text-sm border border-white/10">
                    Liên hệ hỗ trợ
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
