'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/src/store/authStore';
import api from '@/src/services/api';
import toast from 'react-hot-toast';
import { 
  Wallet, 
  ArrowUpRight,
  CreditCard,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  ChevronLeft,
  DollarSign,
  TrendingUp,
  Calendar,
  Filter,
  RefreshCw,
  ChevronRight,
  Info
} from 'lucide-react';

interface Withdrawal {
  _id: string;
  userId: string;
  amount: number;
  status: 'pending' | 'processing' | 'approved' | 'rejected' | 'paid';
  paymentMethod: string;
  bankName?: string;
  bankAccount?: string;
  bankAccountName?: string;
  description?: string;
  rejectionReason?: string;
  requestedAt: string;
  processedAt?: string;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
}

interface WithdrawalsResponse {
  withdrawals: Withdrawal[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

const VIETNAM_BANKS = [
  'Vietcombank',
  'VietinBank',
  'BIDV',
  'Agribank',
  'Techcombank',
  'MB Bank',
  'ACB',
  'VPBank',
  'TPBank',
  'Sacombank',
  'HDBank',
  'VIB',
  'SHB',
  'OCB',
  'MSB',
  'SeABank'
];

export default function WithdrawPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, isHydrated } = useAuthStore();
  
  // Balance info
  const [availableBalance, setAvailableBalance] = useState(0);
  const [pendingBalance, setPendingBalance] = useState(0);
  const [totalWithdrawn, setTotalWithdrawn] = useState(0);
  
  // Withdrawal form
  const [amount, setAmount] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [bankOwner, setBankOwner] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Withdrawals list
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loadingWithdrawals, setLoadingWithdrawals] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const limit = 10;

  // Tab state
  const [activeTab, setActiveTab] = useState<'withdraw' | 'history'>('withdraw');

  useEffect(() => {
    if (!isHydrated) return;
    if (!isLoading && !isAuthenticated) {
      toast.error('Vui lòng đăng nhập để thực hiện rút tiền');
      router.push('/login');
    }
  }, [isHydrated, isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadWalletInfo();
      loadWithdrawals();
    }
  }, [isAuthenticated, currentPage, statusFilter]);

  useEffect(() => {
    // Pre-fill from user profile if available
    if (user?.bankName) setBankName(user.bankName);
    if (user?.bankAccount) setBankAccount(user.bankAccount);
    if (user?.bankAccountName) setBankOwner(user.bankAccountName);
  }, [user]);

  const loadWalletInfo = async () => {
    try {
      const response = await api.getProfile();
      if (response.data.success) {
        const userData = response.data.data;
        setAvailableBalance(userData.totalEarned - userData.totalWithdrawn);
        setTotalWithdrawn(userData.totalWithdrawn);
        
        // Load wallet details if available
        if (userData.wallet) {
          setAvailableBalance(userData.wallet.balance || 0);
          setPendingBalance(userData.wallet.pendingBalance || 0);
        }
      }
    } catch (error: any) {
      console.error('Error loading wallet:', error);
    }
  };

  const loadWithdrawals = async () => {
    try {
      setLoadingWithdrawals(true);
      const response = await api.getWithdrawals(
        currentPage, 
        limit, 
        statusFilter !== 'all' ? statusFilter : undefined
      );
      
      if (response.data.success) {
        const data = response.data.data as WithdrawalsResponse;
        setWithdrawals(data.withdrawals || []);
        setTotalPages(data.pagination.totalPages);
      }
    } catch (error: any) {
      console.error('Error loading withdrawals:', error);
    } finally {
      setLoadingWithdrawals(false);
    }
  };

  const handleSubmitWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const withdrawAmount = parseFloat(amount);
    
    // Validation
    if (!withdrawAmount || withdrawAmount <= 0) {
      toast.error('Vui lòng nhập số tiền hợp lệ');
      return;
    }
    
    if (withdrawAmount < 50000) {
      toast.error('Số tiền rút tối thiểu là 50,000đ');
      return;
    }
    
    if (withdrawAmount > availableBalance) {
      toast.error('Số dư không đủ');
      return;
    }
    
    if (!bankName || !bankAccount || !bankOwner) {
      toast.error('Vui lòng điền đầy đủ thông tin ngân hàng');
      return;
    }

    try {
      setIsSubmitting(true);
      
      const response = await api.createWithdrawal({
        amount: withdrawAmount,
        bankName,
        bankAccount,
        bankOwner,
        paymentMethod: 'bank_transfer'
      });

      if (response.data.success) {
        toast.success('Yêu cầu rút tiền đã được gửi!');
        setAmount('');
        setActiveTab('history');
        await loadWalletInfo();
        await loadWithdrawals();
      }
    } catch (error: any) {
      console.error('Error creating withdrawal:', error);
      toast.error(error.response?.data?.message || 'Không thể tạo yêu cầu rút tiền');
    } finally {
      setIsSubmitting(false);
    }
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

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { text: 'Chờ xử lý', class: 'badge-warning', icon: Clock },
      processing: { text: 'Đang xử lý', class: 'badge-info', icon: RefreshCw },
      approved: { text: 'Đã duyệt', class: 'badge-success', icon: CheckCircle2 },
      paid: { text: 'Đã chi trả', class: 'badge-primary', icon: CheckCircle2 },
      rejected: { text: 'Từ chối', class: 'badge-error', icon: XCircle },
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

  const handleQuickAmount = (percent: number) => {
    const quickAmount = availableBalance * (percent / 100);
    setAmount(quickAmount.toString());
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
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
                  <Wallet className="w-7 h-7 text-green-600" />
                  Rút Tiền
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Rút tiền về tài khoản ngân hàng
                </p>
              </div>
            </div>
            
            <button
              onClick={() => {
                loadWalletInfo();
                loadWithdrawals();
                toast.success('Đã làm mới');
              }}
              className="btn btn-ghost btn-sm gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Làm mới
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 shadow-lg text-white">
            <div className="flex items-center justify-between mb-3">
              <p className="text-green-100 text-sm">Số dư khả dụng</p>
              <Wallet className="w-8 h-8 text-green-200" />
            </div>
            <p className="text-3xl font-bold mb-1">{formatCurrency(availableBalance)}</p>
            <p className="text-green-100 text-xs">Có thể rút ngay</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <p className="text-gray-600 text-sm">Chờ duyệt</p>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1">{formatCurrency(pendingBalance)}</p>
            <p className="text-gray-500 text-xs">Đang xử lý</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <p className="text-gray-600 text-sm">Đã rút</p>
              <TrendingUp className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1">{formatCurrency(totalWithdrawn)}</p>
            <p className="text-gray-500 text-xs">Tổng cộng</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs tabs-boxed bg-white p-1 rounded-xl shadow-sm mb-6 inline-flex">
          <button 
            className={`tab gap-2 ${activeTab === 'withdraw' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('withdraw')}
          >
            <ArrowUpRight className="w-4 h-4" />
            Rút tiền
          </button>
          <button 
            className={`tab gap-2 ${activeTab === 'history' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <Calendar className="w-4 h-4" />
            Lịch sử
          </button>
        </div>

        {/* Withdraw Form Tab */}
        {activeTab === 'withdraw' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-primary" />
                  Thông tin rút tiền
                </h2>

                <form onSubmit={handleSubmitWithdrawal} className="space-y-6">
                  {/* Amount */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Số tiền rút</span>
                      <span className="label-text-alt text-gray-500">
                        Tối thiểu: 50,000đ
                      </span>
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        placeholder="Nhập số tiền"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="input input-bordered w-full pl-10 text-lg font-semibold"
                        min="50000"
                        step="1000"
                        required
                      />
                    </div>
                    
                    {/* Quick Amount Buttons */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() => handleQuickAmount(25)}
                        className="btn btn-sm btn-outline"
                      >
                        25%
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAmount(50)}
                        className="btn btn-sm btn-outline"
                      >
                        50%
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAmount(75)}
                        className="btn btn-sm btn-outline"
                      >
                        75%
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAmount(100)}
                        className="btn btn-sm btn-outline"
                      >
                        Tất cả
                      </button>
                    </div>
                  </div>

                  {/* Bank Name */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Ngân hàng</span>
                    </label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="select select-bordered w-full"
                      required
                    >
                      <option value="">Chọn ngân hàng</option>
                      {VIETNAM_BANKS.map((bank) => (
                        <option key={bank} value={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Bank Account */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Số tài khoản</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Nhập số tài khoản"
                      value={bankAccount}
                      onChange={(e) => setBankAccount(e.target.value.replace(/\D/g, ''))}
                      className="input input-bordered w-full font-mono"
                      required
                    />
                  </div>

                  {/* Bank Owner */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Tên chủ tài khoản</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Nhập tên chủ tài khoản"
                      value={bankOwner}
                      onChange={(e) => setBankOwner(e.target.value.toUpperCase())}
                      className="input input-bordered w-full uppercase"
                      required
                    />
                    <label className="label">
                      <span className="label-text-alt text-gray-500">
                        Nhập đúng như trên thẻ ngân hàng (không dấu)
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || availableBalance < 50000}
                    className="btn btn-primary w-full btn-lg gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="loading loading-spinner"></span>
                        Đang xử lý...
                      </>
                    ) : (
                      <>
                        <ArrowUpRight className="w-5 h-5" />
                        Rút {amount ? formatCurrency(parseFloat(amount)) : '0đ'}
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              {/* Instructions */}
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <div className="flex items-start gap-3 mb-4">
                  <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-2">Hướng dẫn rút tiền</h3>
                    <ul className="text-sm text-blue-800 space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">1.</span>
                        <span>Số tiền rút tối thiểu là 50,000đ</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">2.</span>
                        <span>Kiểm tra kỹ thông tin tài khoản</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">3.</span>
                        <span>Thời gian xử lý: 1-3 ngày làm việc</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">4.</span>
                        <span>Tiền sẽ được chuyển vào tài khoản ngân hàng</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Alert */}
              <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-yellow-900 mb-2">Lưu ý quan trọng</h3>
                    <ul className="text-sm text-yellow-800 space-y-1">
                      <li>• Không nhập sai thông tin tài khoản</li>
                      <li>• Tên phải khớp với thẻ ngân hàng</li>
                      <li>• Không rút khi số dư chưa đủ</li>
                      <li>• Mỗi yêu cầu được xử lý riêng</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Support */}
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-3">Cần hỗ trợ?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Liên hệ với chúng tôi nếu gặp vấn đề về rút tiền
                </p>
                <button className="btn btn-outline btn-sm w-full">
                  Liên hệ hỗ trợ
                </button>
              </div>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div>
            {/* Filters */}
            <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 mb-6">
              <div className="flex items-center gap-4">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="select select-bordered flex-1"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="pending">Chờ xử lý</option>
                  <option value="processing">Đang xử lý</option>
                  <option value="approved">Đã duyệt</option>
                  <option value="paid">Đã chi trả</option>
                  <option value="rejected">Từ chối</option>
                </select>
              </div>
            </div>

            {/* Withdrawals List */}
            {loadingWithdrawals ? (
              <div className="bg-white rounded-xl p-12 shadow-md border border-gray-100 text-center">
                <span className="loading loading-spinner loading-lg text-primary"></span>
                <p className="mt-4 text-gray-600">Đang tải lịch sử...</p>
              </div>
            ) : withdrawals.length === 0 ? (
              <div className="bg-white rounded-xl p-12 shadow-md border border-gray-100 text-center">
                <Wallet className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Chưa có lịch sử rút tiền
                </h3>
                <p className="text-gray-500 mb-6">
                  Bạn chưa thực hiện yêu cầu rút tiền nào
                </p>
                <button
                  onClick={() => setActiveTab('withdraw')}
                  className="btn btn-primary"
                >
                  Rút tiền ngay
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {withdrawals.map((withdrawal) => (
                  <div
                    key={withdrawal._id}
                    className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <ArrowUpRight className="w-6 h-6 text-green-600" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-gray-800">
                              {formatCurrency(withdrawal.amount)}
                            </p>
                            {getStatusBadge(withdrawal.status)}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Ngân hàng</p>
                            <p className="font-semibold text-gray-800">
                              {withdrawal.bankName} - {withdrawal.bankAccount}
                            </p>
                            <p className="text-sm text-gray-600">{withdrawal.bankAccountName}</p>
                          </div>
                          
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Thời gian</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(withdrawal.requestedAt)}</span>
                            </div>
                            {withdrawal.paidAt && (
                              <div className="flex items-center gap-2 text-sm text-green-600 mt-1">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Đã chi trả: {formatDate(withdrawal.paidAt)}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {withdrawal.rejectionReason && (
                          <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                            <p className="text-sm text-red-800">
                              <strong>Lý do từ chối:</strong> {withdrawal.rejectionReason}
                            </p>
                          </div>
                        )}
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
        )}
      </div>
    </div>
  );
}
