'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getUsers, UsersResponse, updateUserStatus, deleteUser } from '@/services/adminApi';
import StatusBadge from '@/components/admin/StatusBadge';
import { toast } from 'react-hot-toast';

export default function UsersPage() {
  const [data, setData] = useState<UsersResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    status: '',
    role: '',
    search: '',
  });

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const result = await getUsers(filters);
      setData(result);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể tải danh sách users');
      console.error('Users error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (userId: string, status: 'active' | 'inactive' | 'suspended') => {
    if (!confirm(`Bạn có chắc muốn ${status === 'suspended' ? 'tạm khóa' : status === 'active' ? 'kích hoạt' : 'vô hiệu hóa'} user này?`)) {
      return;
    }

    try {
      await updateUserStatus(userId, status);
      toast.success('Cập nhật trạng thái thành công!');
      fetchUsers();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể cập nhật trạng thái');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Bạn có chắc muốn xóa user này? Hành động này không thể hoàn tác!')) {
      return;
    }

    try {
      await deleteUser(userId);
      toast.success('Xóa user thành công!');
      fetchUsers();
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
    return new Date(dateString).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-base-content">👥 Quản lý Users</h1>
          <p className="text-base-content/70 mt-1">
            {data?.pagination.total || 0} người dùng trong hệ thống
          </p>
        </div>
        <button className="btn btn-primary" onClick={fetchUsers}>
          <span>🔄</span> Làm mới
        </button>
      </div>

      {/* Filters */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">🔍 Tìm kiếm</span>
              </label>
              <input
                type="text"
                placeholder="Email, tên, SĐT, mã affiliate..."
                className="input input-bordered"
                value={filters.search}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value, page: 1 })
                }
              />
            </div>

            {/* Status Filter */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">📊 Trạng thái</span>
              </label>
              <select
                className="select select-bordered"
                value={filters.status}
                onChange={(e) =>
                  setFilters({ ...filters, status: e.target.value, page: 1 })
                }
              >
                <option value="">Tất cả</option>
                <option value="active">Hoạt động</option>
                <option value="inactive">Không hoạt động</option>
                <option value="suspended">Tạm khóa</option>
              </select>
            </div>

            {/* Role Filter */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">👤 Vai trò</span>
              </label>
              <select
                className="select select-bordered"
                value={filters.role}
                onChange={(e) =>
                  setFilters({ ...filters, role: e.target.value, page: 1 })
                }
              >
                <option value="">Tất cả</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Limit */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">📄 Hiển thị</span>
              </label>
              <select
                className="select select-bordered"
                value={filters.limit}
                onChange={(e) =>
                  setFilters({ ...filters, limit: Number(e.target.value), page: 1 })
                }
              >
                <option value="10">10 / trang</option>
                <option value="20">20 / trang</option>
                <option value="50">50 / trang</option>
                <option value="100">100 / trang</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          {loading ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
          ) : data?.users.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-base-content/70 text-lg">Không tìm thấy user nào</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>User Info</th>
                      <th>Mã Affiliate</th>
                      <th>Ví</th>
                      <th>Trạng thái</th>
                      <th>Vai trò</th>
                      <th>Ngày tạo</th>
                      <th className="text-center">Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.users.map((user) => (
                      <tr key={user._id} className="hover">
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar placeholder">
                              <div className="bg-primary text-primary-content rounded-full w-10">
                                <span className="text-lg">
                                  {user.fullName?.charAt(0).toUpperCase() || '?'}
                                </span>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold">{user.fullName}</div>
                              <div className="text-sm opacity-70">{user.email}</div>
                              {user.phone && (
                                <div className="text-xs opacity-60">📱 {user.phone}</div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <code className="badge badge-ghost">{user.affiliateCode}</code>
                          {user.referralCode && (
                            <div className="text-xs mt-1">
                              Ref: <code className="text-primary">{user.referralCode}</code>
                            </div>
                          )}
                        </td>
                        <td>
                          {user.wallet ? (
                            <div className="text-sm">
                              <div className="font-semibold text-success">
                                {formatCurrency(user.wallet.balance)}
                              </div>
                              <div className="text-xs opacity-70">
                                Chờ: {formatCurrency(user.wallet.pendingBalance)}
                              </div>
                            </div>
                          ) : (
                            <span className="text-base-content/50">-</span>
                          )}
                        </td>
                        <td>
                          <StatusBadge status={user.status} />
                        </td>
                        <td>
                          <StatusBadge status={user.role} />
                        </td>
                        <td className="text-sm">{formatDate(user.createdAt)}</td>
                        <td>
                          <div className="flex gap-2 justify-center">
                            <Link
                              href={`/admin/users/${user._id}`}
                              className="btn btn-ghost btn-sm"
                              title="Xem chi tiết"
                            >
                              👁️
                            </Link>
                            <div className="dropdown dropdown-end">
                              <div
                                tabIndex={0}
                                role="button"
                                className="btn btn-ghost btn-sm"
                              >
                                ⚙️
                              </div>
                              <ul
                                tabIndex={0}
                                className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
                              >
                                {user.status !== 'active' && (
                                  <li>
                                    <button
                                      onClick={() =>
                                        handleStatusChange(user._id, 'active')
                                      }
                                    >
                                      <span>✅</span> Kích hoạt
                                    </button>
                                  </li>
                                )}
                                {user.status !== 'inactive' && (
                                  <li>
                                    <button
                                      onClick={() =>
                                        handleStatusChange(user._id, 'inactive')
                                      }
                                    >
                                      <span>⏸️</span> Vô hiệu hóa
                                    </button>
                                  </li>
                                )}
                                {user.status !== 'suspended' && (
                                  <li>
                                    <button
                                      onClick={() =>
                                        handleStatusChange(user._id, 'suspended')
                                      }
                                    >
                                      <span>🚫</span> Tạm khóa
                                    </button>
                                  </li>
                                )}
                                <li className="menu-title">
                                  <span>Nguy hiểm</span>
                                </li>
                                <li>
                                  <button
                                    onClick={() => handleDeleteUser(user._id)}
                                    className="text-error"
                                  >
                                    <span>🗑️</span> Xóa user
                                  </button>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {data && data.pagination.totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                  <button
                    className="btn btn-sm"
                    disabled={filters.page === 1}
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page - 1 })
                    }
                  >
                    « Trước
                  </button>

                  <div className="join">
                    {Array.from(
                      { length: Math.min(data.pagination.totalPages, 5) },
                      (_, i) => {
                        const page = i + 1;
                        return (
                          <button
                            key={page}
                            className={`join-item btn btn-sm ${
                              filters.page === page ? 'btn-active' : ''
                            }`}
                            onClick={() => setFilters({ ...filters, page })}
                          >
                            {page}
                          </button>
                        );
                      }
                    )}
                  </div>

                  <button
                    className="btn btn-sm"
                    disabled={filters.page === data.pagination.totalPages}
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page + 1 })
                    }
                  >
                    Sau »
                  </button>

                  <span className="text-sm text-base-content/70 ml-4">
                    Trang {filters.page} / {data.pagination.totalPages} (
                    {data.pagination.total} users)
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
