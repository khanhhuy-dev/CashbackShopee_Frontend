'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/src/store/authStore';
import { toast } from 'react-hot-toast';

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
  message?: string;
}

/**
 * Component bảo vệ route - chỉ cho phép truy cập khi đã đăng nhập
 * 
 * Usage:
 * ```tsx
 * <ProtectedRoute message="Vui lòng đăng nhập để truy cập tính năng này">
 *   <YourPageContent />
 * </ProtectedRoute>
 * ```
 */
export default function ProtectedRoute({ 
  children, 
  redirectTo = '/login',
  message = 'Vui lòng đăng nhập để truy cập tính năng này'
}: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, isHydrated } = useAuthStore();

  useEffect(() => {
    // Chờ hydrate xong trước khi kiểm tra
    if (!isHydrated) return;
    
    // Nếu chưa đăng nhập, redirect về login
    if (!isAuthenticated) {
      toast.error(message);
      router.push(redirectTo);
    }
  }, [isHydrated, isAuthenticated, router, redirectTo, message]);

  // Hiển thị loading trong khi hydrate
  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading loading-spinner loading-lg text-primary"></div>
          <p className="mt-4 text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  // Nếu chưa đăng nhập, không render nội dung (sẽ redirect)
  if (!isAuthenticated) {
    return null;
  }

  // Đã đăng nhập, render nội dung
  return <>{children}</>;
}
