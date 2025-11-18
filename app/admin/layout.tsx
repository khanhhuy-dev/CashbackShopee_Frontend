'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'react-hot-toast';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, user, isHydrated } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!isHydrated) return;

    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để truy cập trang Admin');
      router.push('/login');
      return;
    }

    if (user?.role !== 'admin') {
      toast.error('Bạn không có quyền truy cập trang Admin');
      router.push('/dashboard');
      return;
    }
  }, [isAuthenticated, user, isHydrated, router]);

  if (!isHydrated || !isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  const menuItems = [
    {
      icon: '📊',
      label: 'Dashboard',
      href: '/admin/dashboard',
    },
    {
      icon: '👥',
      label: 'Quản lý Users',
      href: '/admin/users',
    },
    {
      icon: '📦',
      label: 'Quản lý Orders',
      href: '/admin/orders',
    },
    {
      icon: '💰',
      label: 'Rút tiền',
      href: '/admin/withdrawals',
    },
    {
      icon: '📤',
      label: 'Import CSV',
      href: '/admin/import',
    },
    {
      icon: '⚙️',
      label: 'Cài đặt',
      href: '/admin/settings',
    },
  ];

  return (
    <div className="min-h-screen bg-base-200">
      {/* Top Navigation */}
      <div className="navbar bg-base-100 shadow-lg sticky top-0 z-50">
        <div className="flex-none">
          <button
            className="btn btn-square btn-ghost"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block w-5 h-5 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
        <div className="flex-1">
          <Link href="/admin/dashboard" className="btn btn-ghost normal-case text-xl">
            <span className="text-2xl mr-2">⚡</span>
            <span className="font-bold">Admin Panel</span>
          </Link>
        </div>
        <div className="flex-none gap-2">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
              <div className="bg-primary text-primary-content rounded-full w-10">
                <span className="text-xl">👤</span>
              </div>
            </div>
            <ul
              tabIndex={0}
              className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
            >
              <li className="menu-title">
                <span>{user?.fullName || user?.email}</span>
                <span className="text-xs text-primary">{user?.email}</span>
              </li>
              <li>
                <Link href="/dashboard">
                  <span>👤</span> User Dashboard
                </Link>
              </li>
              <li>
                <Link href="/profile">
                  <span>⚙️</span> Cài đặt
                </Link>
              </li>
              <li>
                <button onClick={() => {
                  useAuthStore.getState().logout();
                  router.push('/login');
                }}>
                  <span>🚪</span> Đăng xuất
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`bg-base-100 min-h-screen shadow-xl transition-all duration-300 ${
            sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'
          }`}
        >
          <ul className="menu p-4 space-y-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 hover:bg-primary hover:text-primary-content transition-colors"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
