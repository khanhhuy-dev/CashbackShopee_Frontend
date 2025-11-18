'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/src/store/authStore';
import api from '@/src/services/api';
import toast from 'react-hot-toast';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  DollarSign,
  Calendar,
  Search,
  Filter,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShoppingBag
} from 'lucide-react';

interface Order {
  _id: string;
  shopeeOrderId: string;
  productName: string;
  productUrl?: string;
  productImage?: string;
  productPrice: number;
  quantity: number;
  totalAmount: number;
  commission: number;
  cashbackAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'refunded';
  internalStatus: string;
  cashbackStatus: 'pending' | 'calculated' | 'approved' | 'paid';
  orderedAt: string;
  clickedAt: string;
  createdAt: string;
  updatedAt: string;
}

interface OrdersResponse {
  orders: Order[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated, isHydrated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const limit = 10;

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [cashbackFilter, setCashbackFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Bảo vệ route - chỉ cho phép truy cập khi đã đăng nhập
  useEffect(() => {
    if (!isHydrated) return;
    
    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để xem đơn hàng');
      router.push('/login');
    }
  }, [isHydrated, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated, currentPage, statusFilter, cashbackFilter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.getOrders(currentPage, limit);
      
      if (response.data.success) {
        const data = response.data.data as OrdersResponse;
        setOrders(data.orders || []);
        setTotalPages(data.pagination.totalPages);
        setTotalOrders(data.pagination.total);
      }
    } catch (error: any) {
      console.error('Error fetching orders:', error);
      toast.error(error.response?.data?.message || 'Không thể tải danh sách đơn hàng');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchOrders();
    setRefreshing(false);
    toast.success('Đã làm mới danh sách');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { text: 'Chờ xác nhận', class: 'badge-warning', icon: Clock },
      confirmed: { text: 'Đã xác nhận', class: 'badge-success', icon: CheckCircle2 },
      cancelled: { text: 'Đã hủy', class: 'badge-error', icon: XCircle },
      refunded: { text: 'Hoàn tiền', class: 'badge-info', icon: RefreshCw },
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const Icon = config.icon;
    
    return (
      <span className={`badge ${config.class} gap-1`}>
        <Icon className="w-3 h-3" />
        {config.text}
      </span>
    );
  };

  const getCashbackBadge = (status: string) => {
    const statusConfig = {
      pending: { text: 'Chờ duyệt', class: 'badge-ghost' },
      calculated: { text: 'Đã tính', class: 'badge-info' },
      approved: { text: 'Đã duyệt', class: 'badge-success' },
      paid: { text: 'Đã chi trả', class: 'badge-primary' },
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    
    return (
      <span className={`badge ${config.class} badge-sm`}>
        {config.text}
      </span>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const filteredOrders = orders.filter(order => {
    // Status filter
    if (statusFilter !== 'all' && order.status !== statusFilter) return false;
    
    // Cashback filter
    if (cashbackFilter !== 'all' && order.cashbackStatus !== cashbackFilter) return false;
    
    // Search filter
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return (
        order.productName.toLowerCase().includes(search) ||
        order.shopeeOrderId.toLowerCase().includes(search)
      );
    }
    
    return true;
  });

  const totalEarnings = orders.reduce((sum, order) => {
    if (order.cashbackStatus === 'approved' || order.cashbackStatus === 'paid') {
      return sum + order.cashbackAmount;
    }
    return sum;
  }, 0);

  const pendingEarnings = orders.reduce((sum, order) => {
    if (order.cashbackStatus === 'pending' || order.cashbackStatus === 'calculated') {
      return sum + order.cashbackAmount;
    }
    return sum;
  }, 0);

  if (loading && orders.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-gray-600">Đang tải đơn hàng...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/dashboard')}
                className="btn btn-ghost btn-sm gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Quay lại
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <ShoppingBag className="w-7 h-7 text-primary" />
                  Đơn Hàng Của Tôi
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Tổng {totalOrders} đơn hàng
                </p>
              </div>
            </div>
            
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn btn-ghost btn-sm gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Tổng đơn hàng</p>
                <p className="text-3xl font-bold text-gray-800">{totalOrders}</p>
              </div>
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                <Package className="w-7 h-7 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Đã được duyệt</p>
                <p className="text-3xl font-bold text-green-600">{formatCurrency(totalEarnings)}</p>
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-7 h-7 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Chờ duyệt</p>
                <p className="text-3xl font-bold text-orange-600">{formatCurrency(pendingEarnings)}</p>
              </div>
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center">
                <Clock className="w-7 h-7 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm theo tên sản phẩm hoặc mã đơn hàng..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input input-bordered w-full pl-10"
                />
              </div>
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="select select-bordered w-full lg:w-48"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="pending">Chờ xác nhận</option>
              <option value="confirmed">Đã xác nhận</option>
              <option value="cancelled">Đã hủy</option>
              <option value="refunded">Hoàn tiền</option>
            </select>

            {/* Cashback Filter */}
            <select
              value={cashbackFilter}
              onChange={(e) => setCashbackFilter(e.target.value)}
              className="select select-bordered w-full lg:w-48"
            >
              <option value="all">Tất cả cashback</option>
              <option value="pending">Chờ duyệt</option>
              <option value="calculated">Đã tính</option>
              <option value="approved">Đã duyệt</option>
              <option value="paid">Đã chi trả</option>
            </select>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-xl p-12 shadow-md border border-gray-100 text-center">
            <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Chưa có đơn hàng nào
            </h3>
            <p className="text-gray-500 mb-6">
              Bạn chưa có đơn hàng nào. Hãy bắt đầu chia sẻ link affiliate để kiếm thưởng!
            </p>
            <button
              onClick={() => router.push('/affiliate')}
              className="btn btn-primary"
            >
              Tạo Link Affiliate
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-200"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Product Image */}
                  {order.productImage && (
                    <div className="w-full lg:w-32 h-32 flex-shrink-0">
                      <img
                        src={order.productImage}
                        alt={order.productName}
                        className="w-full h-full object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/150?text=No+Image';
                        }}
                      />
                    </div>
                  )}

                  {/* Order Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-2">
                          {order.productName}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {getStatusBadge(order.status)}
                          {getCashbackBadge(order.cashbackStatus)}
                        </div>
                        <p className="text-sm text-gray-500">
                          Mã đơn: <span className="font-mono font-medium text-gray-700">{order.shopeeOrderId}</span>
                        </p>
                      </div>
                      
                      {order.productUrl && (
                        <a
                          href={order.productUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-sm gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Xem
                        </a>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Số lượng</p>
                        <p className="font-semibold text-gray-800">x{order.quantity}</p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Tổng tiền</p>
                        <p className="font-semibold text-gray-800">{formatCurrency(order.totalAmount)}</p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Hoa hồng</p>
                        <p className="font-semibold text-orange-600">{formatCurrency(order.commission)}</p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Cashback</p>
                        <p className="font-semibold text-green-600">{formatCurrency(order.cashbackAmount)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>Đặt hàng: {formatDate(order.orderedAt)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>Click: {formatDate(order.clickedAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 mt-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Trang {currentPage} / {totalPages}
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="btn btn-outline btn-sm gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Trước
                </button>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="btn btn-outline btn-sm gap-2"
                >
                  Sau
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
