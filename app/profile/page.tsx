'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/src/store/authStore';
import { User, CreditCard, Lock, ArrowLeft, Save, Phone, MapPin, Edit2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '@/src/services/api';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'bank' | 'password'>('profile');

  // Edit mode states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingBank, setIsEditingBank] = useState(false);

  // Profile form
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // Bank form
  const [bankName, setBankName] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [bankOwner, setBankOwner] = useState('');

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    // Wait for hydration before checking auth
    if (!isHydrated) return;
    
    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để xem hồ sơ');
      router.push('/login');
      return;
    }

    // Load user data only if state is still empty
    if (user) {
      console.log('=== USER DATA ===', user);
      console.log('Current state:', { bankName, bankAccount, bankOwner });
      
      if (!fullName && user.fullName) {
        console.log('Setting fullName:', user.fullName);
        setFullName(user.fullName);
      }
      if (!phone && user.phone) {
        console.log('Setting phone:', user.phone);
        setPhone(user.phone);
      }
      if (!address && user.address) {
        console.log('Setting address:', user.address);
        setAddress(user.address);
      }
      if (!bankName && user.bankName) {
        console.log('Setting bankName:', user.bankName);
        setBankName(user.bankName);
      }
      if (!bankAccount && user.bankAccount) {
        console.log('Setting bankAccount:', user.bankAccount);
        setBankAccount(user.bankAccount);
      }
      if (!bankOwner && user.bankAccountName) {
        console.log('Setting bankOwner:', user.bankAccountName);
        setBankOwner(user.bankAccountName);
      }
      
      console.log('After update state:', { 
        bankName: user.bankName, 
        bankAccount: user.bankAccount, 
        bankOwner: user.bankAccountName 
      });
    }
  }, [isHydrated, isAuthenticated, user, router, fullName, phone, address, bankName, bankAccount, bankOwner]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await api.updateProfile({ fullName, phone, address });
      toast.success('Cập nhật thông tin cá nhân thành công!');
      
      // Update user in store with response data
      if (response.data.success && response.data.data) {
        useAuthStore.getState().setUser(response.data.data);
        
        // Update local state to reflect changes immediately
        setFullName(response.data.data.fullName || '');
        setPhone(response.data.data.phone || '');
        setAddress(response.data.data.address || '');
        
        // Exit edit mode
        setIsEditingProfile(false);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể cập nhật thông tin');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateBank = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!bankName || !bankAccount || !bankOwner) {
      toast.error('Vui lòng điền đầy đủ thông tin ngân hàng');
      return;
    }

    console.log('Updating bank info:', { bankName, bankAccount, bankOwner });

    setIsLoading(true);
    try {
      const response = await api.updateBankInfo({ bankName, bankAccount, bankOwner });
      console.log('Bank update response:', response.data);
      
      toast.success('Cập nhật thông tin ngân hàng thành công!');
      
      // Update user in store with response data
      if (response.data.success && response.data.data) {
        console.log('Updated user data:', response.data.data);
        const updatedUser = response.data.data;
        useAuthStore.getState().setUser(updatedUser);
        
        // IMPORTANT: Update local state from the response to prevent reset
        const newBankName = updatedUser.bankName || '';
        const newBankAccount = updatedUser.bankAccount || '';
        const newBankOwner = updatedUser.bankAccountName || '';
        
        setBankName(newBankName);
        setBankAccount(newBankAccount);
        setBankOwner(newBankOwner);
        
        console.log('Local state updated:', {
          bankName: newBankName,
          bankAccount: newBankAccount,
          bankAccountName: newBankOwner
        });
        
        // Exit edit mode
        setIsEditingBank(false);
      }
    } catch (error: any) {
      console.error('Bank update error:', error);
      toast.error(error.response?.data?.message || 'Không thể cập nhật thông tin ngân hàng');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Mật khẩu mới không khớp');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('Mật khẩu mới phải có ít nhất 6 ký tự');
      return;
    }

    setIsLoading(true);
    try {
      await api.changePassword({ currentPassword, newPassword });
      toast.success('Đổi mật khẩu thành công!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể đổi mật khẩu');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Thông Tin Cá Nhân</h1>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="px-4 py-2 text-sm text-primary hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'profile'
                  ? 'text-primary border-b-2 border-primary bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <User className="w-5 h-5" />
              Thông Tin Cá Nhân
            </button>
            <button
              onClick={() => setActiveTab('bank')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'bank'
                  ? 'text-primary border-b-2 border-primary bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              Ngân Hàng
            </button>
            <button
              onClick={() => setActiveTab('password')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'password'
                  ? 'text-primary border-b-2 border-primary bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Lock className="w-5 h-5" />
              Đổi Mật Khẩu
            </button>
          </div>

          <div className="p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Họ và Tên *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số Điện Thoại
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0123456789"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Địa Chỉ
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Nhập địa chỉ của bạn"
                      rows={3}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  {isLoading ? 'Đang lưu...' : 'Lưu Thay Đổi'}
                </button>
              </form>
            )}

            {/* Bank Tab */}
            {activeTab === 'bank' && (
              <form onSubmit={handleUpdateBank} className="space-y-6">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl mb-6">
                  <p className="text-sm text-yellow-800">
                    🔒 Thông tin ngân hàng được mã hóa và bảo mật. Chỉ dùng để nhận thanh toán hoa hồng.
                  </p>
                </div>

                {/* Edit Button */}
                {!isEditingBank && (bankName || bankAccount || bankOwner) && (
                  <button
                    type="button"
                    onClick={() => setIsEditingBank(true)}
                    className="w-full py-3 bg-blue-50 text-blue-600 border-2 border-blue-200 rounded-xl font-semibold hover:bg-blue-100 transition-all flex items-center justify-center gap-2"
                  >
                    <Edit2 className="w-5 h-5" />
                    Chỉnh Sửa Thông Tin Ngân Hàng
                  </button>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên Ngân Hàng *
                  </label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    disabled={!isEditingBank && !!(bankName || bankAccount || bankOwner)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    required
                  >
                    <option value="">Chọn ngân hàng</option>
                    <option value="Vietcombank">Vietcombank</option>
                    <option value="VietinBank">VietinBank</option>
                    <option value="BIDV">BIDV</option>
                    <option value="Agribank">Agribank</option>
                    <option value="Techcombank">Techcombank</option>
                    <option value="MBBank">MBBank</option>
                    <option value="ACB">ACB</option>
                    <option value="VPBank">VPBank</option>
                    <option value="TPBank">TPBank</option>
                    <option value="Sacombank">Sacombank</option>
                    <option value="HDBank">HDBank</option>
                    <option value="VIB">VIB</option>
                    <option value="SHB">SHB</option>
                    <option value="Eximbank">Eximbank</option>
                    <option value="MSB">MSB</option>
                    <option value="OCB">OCB</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số Tài Khoản *
                  </label>
                  <input
                    type="text"
                    value={bankAccount}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      setBankAccount(value);
                    }}
                    placeholder="123456789"
                    readOnly={!isEditingBank && !!(bankName || bankAccount || bankOwner)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all read-only:bg-gray-100 read-only:cursor-not-allowed"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chủ Tài Khoản *
                  </label>
                  <input
                    type="text"
                    value={bankOwner}
                    onChange={(e) => setBankOwner(e.target.value.toUpperCase())}
                    placeholder="NGUYEN VAN A"
                    disabled={!isEditingBank && !!(bankName || bankAccount || bankOwner)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed uppercase"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    * Nhập chính xác như trên thẻ ATM (không dấu, viết hoa)
                  </p>
                </div>

                {/* Show Save/Cancel buttons only in edit mode or when no data exists */}
                {(isEditingBank || !bankName) && (
                  <div className="flex gap-3">
                    {isEditingBank && (
                      <button
                        type="button"
                        onClick={() => {
                          // Reset to original values
                          setBankName(user?.bankName || '');
                          setBankAccount(user?.bankAccount || '');
                          setBankOwner(user?.bankAccountName || '');
                          setIsEditingBank(false);
                        }}
                        className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                      >
                        Hủy
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      {isLoading ? 'Đang lưu...' : 'Lưu Thông Tin Ngân Hàng'}
                    </button>
                  </div>
                )}
              </form>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <form onSubmit={handleChangePassword} className="space-y-6">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl mb-6">
                  <p className="text-sm text-blue-800">
                    🔐 Mật khẩu mới phải có ít nhất 6 ký tự
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mật Khẩu Hiện Tại *
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mật Khẩu Mới *
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Xác Nhận Mật Khẩu Mới *
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Lock className="w-5 h-5" />
                  {isLoading ? 'Đang xử lý...' : 'Đổi Mật Khẩu'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
