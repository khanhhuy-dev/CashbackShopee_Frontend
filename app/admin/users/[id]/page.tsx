'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getUserById, updateUserStatus, deleteUser, UserDetail } from '@/services/adminApi';
import StatusBadge from '@/components/admin/StatusBadge';
import StatsCard from '@/components/admin/StatsCard';
import { toast } from 'react-hot-toast';

export default function UserDetailPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetchUser();
    }
  }, [userId]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const userData = await getUserById(userId);
      setUser(userData);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể tải thông tin user');
      console.error('User detail error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (status: 'active' | 'inactive' | 'suspended') => {
    if (!confirm(`Bạn có chắc muốn ${status === 'suspended' ? 'tạm khóa' : status === 'active' ? 'kích hoạt' : 'vô hiệu hóa'} user này?`)) {
      return;
    }

    try {
      await updateUserStatus(userId, status);
      toast.success('Cập nhật trạng thái thành công!');
      fetchUser();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể cập nhật trạng thái');
    }
  };

  const handleDeleteUser = async () => {
    if (!confirm('Bạn có chắc muốn xóa user này? Hành động này không thể hoàn tác!')) {
      return;
    }

    try {
      await deleteUser(userId);
      toast.success('Xóa user thành công!');
      router.push('/admin/users');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể xóa user');
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <button
            className="btn btn-ghost btn-sm mb-2"
            onClick={() => router.back()}
          >
            ← Quay lại
          </button>
          <h1 className="text-3xl font-bold text-base-content">👤 Chi tiết User</h1>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-primary" onClick={fetchUser}>
            <span>🔄</span> Làm mới
          </button>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-error">
              <span>⚙️</span> Hành động
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
            >
              {user.status !== 'active' && (
                <li>
                  <button onClick={() => handleStatusChange('active')}>
                    <span>✅</span> Kích hoạt
                  </button>
                </li>
              )}
              {user.status !== 'inactive' && (
                <li>
                  <button onClick={() => handleStatusChange('inactive')}>
                    <span>⏸️</span> Vô hiệu hóa
                  </button>
                </li>
              )}
              {user.status !== 'suspended' && (
                <li>
                  <button onClick={() => handleStatusChange('suspended')}>
                    <span>🚫</span> Tạm khóa
                  </button>
                </li>
              )}
              <li className="menu-title">
                <span>Nguy hiểm</span>
              </li>
              <li>
                <button onClick={handleDeleteUser} className="text-error">
                  <span>🗑️</span> Xóa user
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* User Info Card */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex items-start gap-6">
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content rounded-full w-24">
                <span className="text-4xl">{user.fullName?.charAt(0).toUpperCase() || '?'}</span>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-base-content">{user.fullName}</h2>
              <div className="flex flex-wrap gap-2 mt-2">
                <StatusBadge status={user.status} size="lg" />
                <StatusBadge status={user.role} size="lg" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-sm text-base-content/70">📧 Email</p>
                  <p className="font-semibold">{user.email}</p>
                </div>
                {user.phone && (
                  <div>
                    <p className="text-sm text-base-content/70">📱 Số điện thoại</p>
                    <p className="font-semibold">{user.phone}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-base-content/70">🔗 Mã Affiliate</p>
                  <code className="badge badge-lg badge-primary">{user.affiliateCode}</code>
                </div>
                {user.referralCode && (
                  <div>
                    <p className="text-sm text-base-content/70">👥 Mã giới thiệu</p>
                    <code className="badge badge-lg badge-secondary">{user.referralCode}</code>
                  </div>
                )}
                <div>
                  <p className="text-sm text-base-content/70">📅 Ngày tạo</p>
                  <p className="font-semibold">{formatDate(user.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Stats */}
      <div>
        <h2 className="text-xl font-semibold mb-3 text-base-content">💰 Ví điện tử</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatsCard
            title="Số dư khả dụng"
            value={formatCurrency(user.wallet.balance)}
            subtitle="Có thể rút"
            icon="💵"
            color="success"
          />
          <StatsCard
            title="Số dư chờ duyệt"
            value={formatCurrency(user.wallet.pendingBalance)}
            subtitle="Đang xử lý"
            icon="⏳"
            color="warning"
          />
          <StatsCard
            title="Tổng đã kiếm"
            value={formatCurrency(user.wallet.totalEarned)}
            subtitle="Tất cả thời gian"
            icon="💎"
            color="info"
          />
        </div>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders Stats */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-base-content">📦 Đơn hàng</h2>
          <div className="grid grid-cols-1 gap-4">
            <StatsCard
              title="Tổng đơn hàng"
              value={user.stats.orders.total}
              subtitle="Tất cả đơn"
              icon="📦"
              color="primary"
            />
            <StatsCard
              title="Đã giao"
              value={user.stats.orders.delivered}
              subtitle={`${((user.stats.orders.delivered / user.stats.orders.total) * 100).toFixed(1)}% tổng số`}
              icon="✅"
              color="success"
            />
            <StatsCard
              title="Chờ xử lý"
              value={user.stats.orders.pending}
              subtitle="Đang theo dõi"
              icon="⏳"
              color="warning"
            />
          </div>
        </div>

        {/* Withdrawals & Referrals */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-base-content">💸 Rút tiền & Giới thiệu</h2>
          <div className="grid grid-cols-1 gap-4">
            <StatsCard
              title="Tổng lần rút"
              value={user.stats.withdrawals.total}
              subtitle="Yêu cầu rút tiền"
              icon="📋"
              color="primary"
            />
            <StatsCard
              title="Chờ duyệt"
              value={user.stats.withdrawals.pending}
              subtitle="Đang xử lý"
              icon="⏳"
              color="warning"
            />
            <StatsCard
              title="Đã chi trả"
              value={user.stats.withdrawals.paid}
              subtitle="Hoàn tất"
              icon="💰"
              color="success"
            />
            <StatsCard
              title="Người giới thiệu"
              value={user.stats.referrals}
              subtitle="F1 downline"
              icon="👥"
              color="info"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
