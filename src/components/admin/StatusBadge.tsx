'use client';

import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const statusConfig: Record<
    string,
    { color: string; label: string; icon?: string }
  > = {
    active: { color: 'badge-success', label: 'Hoạt động', icon: '✓' },
    inactive: { color: 'badge-ghost', label: 'Không hoạt động', icon: '○' },
    suspended: { color: 'badge-error', label: 'Tạm khóa', icon: '✕' },
    pending: { color: 'badge-warning', label: 'Chờ xử lý', icon: '⏳' },
    delivered: { color: 'badge-success', label: 'Đã giao', icon: '✓' },
    tracking: { color: 'badge-info', label: 'Đang theo dõi', icon: '👁' },
    approved: { color: 'badge-success', label: 'Đã duyệt', icon: '✓' },
    rejected: { color: 'badge-error', label: 'Từ chối', icon: '✕' },
    paid: { color: 'badge-primary', label: 'Đã chi trả', icon: '💰' },
    user: { color: 'badge-ghost', label: 'User', icon: '👤' },
    admin: { color: 'badge-accent', label: 'Admin', icon: '⚡' },
  };

  const config = statusConfig[status.toLowerCase()] || {
    color: 'badge-ghost',
    label: status,
  };

  const sizeClass = {
    sm: 'badge-sm',
    md: 'badge-md',
    lg: 'badge-lg',
  }[size];

  return (
    <span className={`badge ${config.color} ${sizeClass} gap-1 font-medium`}>
      {config.icon && <span>{config.icon}</span>}
      {config.label}
    </span>
  );
};

export default StatusBadge;
