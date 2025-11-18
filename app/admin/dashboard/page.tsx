'use client';

import React, { useEffect, useState } from 'react';
import { getDashboardStats, getChartData, DashboardStats, ChartDataPoint } from '@/services/adminApi';
import StatsCard from '@/components/admin/StatsCard';
import StatusBadge from '@/components/admin/StatusBadge';
import { toast } from 'react-hot-toast';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenueData, setRevenueData] = useState<ChartDataPoint[]>([]);
  const [ordersData, setOrdersData] = useState<ChartDataPoint[]>([]);
  const [usersData, setUsersData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsData, revenue, orders, users] = await Promise.all([
        getDashboardStats(),
        getChartData('revenue', 30),
        getChartData('orders', 7),
        getChartData('users', 30),
      ]);

      setStats(statsData);
      setRevenueData(revenue);
      setOrdersData(orders);
      setUsersData(users);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể tải dữ liệu dashboard');
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-base-content">📊 Dashboard</h1>
          <p className="text-base-content/70 mt-1">Tổng quan hệ thống Cashback Shopee</p>
        </div>
        <button className="btn btn-primary" onClick={fetchDashboardData}>
          <span>🔄</span> Làm mới
        </button>
      </div>

      {/* Stats Cards - Users */}
      <div>
        <h2 className="text-xl font-semibold mb-3 text-base-content">👥 Người dùng</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatsCard
            title="Tổng Users"
            value={stats.users.total.toLocaleString()}
            subtitle="Tất cả người dùng"
            icon="👥"
            color="primary"
          />
          <StatsCard
            title="Users Hoạt động"
            value={stats.users.active.toLocaleString()}
            subtitle={`${((stats.users.active / stats.users.total) * 100).toFixed(1)}% tổng số`}
            icon="✅"
            color="success"
          />
          <StatsCard
            title="User Mới Hôm Nay"
            value={stats.users.newToday.toLocaleString()}
            subtitle="Đăng ký trong 24h"
            icon="🆕"
            color="info"
          />
        </div>
      </div>

      {/* Stats Cards - Orders */}
      <div>
        <h2 className="text-xl font-semibold mb-3 text-base-content">📦 Đơn hàng</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatsCard
            title="Tổng Orders"
            value={stats.orders.total.toLocaleString()}
            subtitle="Tất cả đơn hàng"
            icon="📦"
            color="primary"
          />
          <StatsCard
            title="Đã Giao"
            value={stats.orders.delivered.toLocaleString()}
            subtitle={`${((stats.orders.delivered / stats.orders.total) * 100).toFixed(1)}%`}
            icon="✅"
            color="success"
          />
          <StatsCard
            title="Chờ Xử Lý"
            value={stats.orders.pending.toLocaleString()}
            subtitle="Đang theo dõi"
            icon="⏳"
            color="warning"
          />
          <StatsCard
            title="Tổng Doanh Thu"
            value={formatCurrency(stats.orders.revenue)}
            subtitle="Tổng giá trị đơn"
            icon="💰"
            color="success"
          />
        </div>
      </div>

      {/* Stats Cards - Withdrawals & Cashback */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Withdrawals */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-base-content">💸 Rút tiền</h2>
          <div className="grid grid-cols-2 gap-4">
            <StatsCard
              title="Tổng Yêu Cầu"
              value={stats.withdrawals.total.toLocaleString()}
              subtitle={formatCurrency(stats.withdrawals.totalAmount)}
              icon="📋"
              color="primary"
            />
            <StatsCard
              title="Chờ Duyệt"
              value={stats.withdrawals.pending.toLocaleString()}
              subtitle={formatCurrency(stats.withdrawals.pendingAmount)}
              icon="⏳"
              color="warning"
            />
            <StatsCard
              title="Đã Duyệt"
              value={stats.withdrawals.approved.toLocaleString()}
              subtitle="Đã phê duyệt"
              icon="✅"
              color="info"
            />
            <StatsCard
              title="Đã Chi Trả"
              value={stats.withdrawals.paid.toLocaleString()}
              subtitle="Hoàn tất"
              icon="💰"
              color="success"
            />
          </div>
        </div>

        {/* Cashback */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-base-content">🎁 Cashback</h2>
          <div className="grid grid-cols-1 gap-4">
            <StatsCard
              title="Tổng Cashback"
              value={formatCurrency(stats.cashback.total)}
              subtitle="Tổng hoàn tiền"
              icon="💎"
              color="primary"
            />
            <StatsCard
              title="Chờ Xử Lý"
              value={formatCurrency(stats.cashback.pending)}
              subtitle="Đang chờ duyệt"
              icon="⏳"
              color="warning"
            />
            <StatsCard
              title="Đã Duyệt"
              value={formatCurrency(stats.cashback.approved)}
              subtitle="Đã phê duyệt"
              icon="✅"
              color="success"
            />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-base-content">📈 Doanh thu 30 ngày</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={formatDate} />
                <YAxis />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  labelFormatter={formatDate}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="commission"
                  stroke="#10b981"
                  name="Hoa hồng"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="orderValue"
                  stroke="#3b82f6"
                  name="Giá trị đơn"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders Chart */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-base-content">📦 Đơn hàng 7 ngày</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ordersData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={formatDate} />
                <YAxis />
                <Tooltip labelFormatter={formatDate} />
                <Legend />
                <Bar dataKey="count" fill="#8b5cf6" name="Số đơn hàng" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* User Growth Chart */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-base-content">👥 Tăng trưởng người dùng (30 ngày)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={usersData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={formatDate} />
              <YAxis />
              <Tooltip labelFormatter={formatDate} />
              <Legend />
              <Bar dataKey="count" fill="#06b6d4" name="Đăng ký mới" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-base-content">📦 Đơn hàng gần đây</h2>
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Mã đơn</th>
                    <th>Giá trị</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders?.length > 0 ? (
                    stats.recentOrders.map((order) => (
                      <tr key={order._id}>
                        <td>
                          <div className="text-sm">
                            <div className="font-semibold">{order.userId.fullName}</div>
                            <div className="text-xs opacity-70">{order.userId.email}</div>
                          </div>
                        </td>
                        <td className="text-xs">{order.shopeeOrderId || 'Đang theo dõi'}</td>
                        <td className="font-semibold">{formatCurrency(order.commission)}</td>
                        <td>
                          <StatusBadge status={order.status} size="sm" />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="text-center text-base-content/50">
                        Chưa có đơn hàng
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Recent Withdrawals */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-base-content">💸 Rút tiền gần đây</h2>
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Số tiền</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentWithdrawals?.length > 0 ? (
                    stats.recentWithdrawals.map((withdrawal) => (
                      <tr key={withdrawal._id}>
                        <td>
                          <div className="text-sm">
                            <div className="font-semibold">{withdrawal.userId.fullName}</div>
                            <div className="text-xs opacity-70">{withdrawal.userId.email}</div>
                          </div>
                        </td>
                        <td className="font-semibold">{formatCurrency(withdrawal.amount)}</td>
                        <td>
                          <StatusBadge status={withdrawal.status} size="sm" />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="text-center text-base-content/50">
                        Chưa có yêu cầu rút tiền
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
