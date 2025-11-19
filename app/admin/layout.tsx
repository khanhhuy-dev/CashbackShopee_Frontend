'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/src/store/authStore';
import { toast } from 'react-hot-toast';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Wallet,
  Upload,
  Settings,
  Menu,
  LogOut,
  User,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user, isHydrated, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

  // Close sidebar on route change on mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [pathname, isMobile]);

  if (!isHydrated || !isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Đang kiểm tra quyền truy cập...</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      href: '/admin/dashboard',
    },
    {
      icon: Users,
      label: 'Quản lý Users',
      href: '/admin/users',
    },
    {
      icon: ShoppingBag,
      label: 'Quản lý Orders',
      href: '/admin/orders',
    },
    {
      icon: Wallet,
      label: 'Rút tiền',
      href: '/admin/withdrawals',
    },
    {
      icon: Upload,
      label: 'Import CSV',
      href: '/admin/import',
    },
    {
      icon: Settings,
      label: 'Cài đặt',
      href: '/admin/settings',
    },
  ];

  const sidebarVariants = {
    open: { width: 280, x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 30 } },
    closed: { width: isMobile ? 0 : 80, x: isMobile ? -280 : 0, transition: { type: "spring" as const, stiffness: 300, damping: 30 } }
  };

  return (
    <div className="min-h-screen bg-base-200 flex font-sans relative">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={sidebarOpen ? "open" : "closed"}
        variants={sidebarVariants}
        className={`bg-white border-r border-gray-200 h-screen sticky top-0 z-50 flex flex-col shadow-xl ${isMobile ? 'fixed left-0' : ''}`}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b border-gray-100 relative px-4">
          <div className="flex items-center gap-3 overflow-hidden w-full">
            <div className="w-10 h-10 min-w-[40px] bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-xl">⚡</span>
            </div>
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="whitespace-nowrap"
                >
                  <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Admin Panel
                  </h1>
                  <p className="text-xs text-gray-500 font-medium">Management System</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!isMobile && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors z-50"
            >
              {sidebarOpen ? (
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-600" />
              )}
            </button>
          )}
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                  }`}
              >
                <item.icon className={`w-6 h-6 min-w-[24px] ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-primary'}`} />

                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {!isActive && !isMobile && !sidebarOpen && (
                  <div className="absolute left-14 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="dropdown dropdown-top w-full">
            <div
              tabIndex={0}
              role="button"
              className={`flex items-center gap-3 p-2 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer ${!sidebarOpen && 'justify-center'}`}
            >
              <div className="w-10 h-10 min-w-[40px] rounded-full bg-gradient-to-r from-primary to-secondary p-[2px]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <span className="font-bold text-primary">{user?.fullName?.charAt(0)}</span>
                </div>
              </div>

              <AnimatePresence>
                {sidebarOpen && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="overflow-hidden text-left"
                  >
                    <p className="text-sm font-bold text-gray-900 truncate max-w-[120px]">{user?.fullName}</p>
                    <p className="text-xs text-gray-500 truncate max-w-[120px]">{user?.email}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow-lg bg-white rounded-xl w-full mb-2 border border-gray-100">
              <li>
                <button onClick={() => router.push('/profile')} className="flex items-center gap-2 text-gray-700 hover:text-primary hover:bg-primary/5 active:bg-primary/10">
                  <User className="w-4 h-4" />
                  {sidebarOpen ? 'Hồ sơ cá nhân' : 'Hồ sơ'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    useAuthStore.getState().logout();
                    router.push('/login');
                  }}
                  className="flex items-center gap-2 text-red-600 hover:bg-red-50 active:bg-red-100"
                >
                  <LogOut className="w-4 h-4" />
                  {sidebarOpen ? 'Đăng xuất' : 'Thoát'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
            )}
            <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-64">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="bg-transparent border-none outline-none text-sm w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <Link href="/dashboard" className="btn btn-ghost btn-sm gap-2 normal-case hidden sm:flex">
              <User className="w-4 h-4" />
              Về trang User
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
