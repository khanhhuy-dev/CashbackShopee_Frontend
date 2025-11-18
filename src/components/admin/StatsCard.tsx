'use client';

import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = 'primary',
}) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    error: 'bg-error/10 text-error',
    info: 'bg-info/10 text-info',
  };

  return (
    <div className="stats shadow bg-base-100 border border-base-300 hover:shadow-lg transition-shadow">
      <div className="stat">
        <div className="stat-figure text-3xl">
          {icon && <div className={`p-3 rounded-lg ${colorClasses[color]}`}>{icon}</div>}
        </div>
        <div className="stat-title text-base-content/70">{title}</div>
        <div className="stat-value text-base-content">{value}</div>
        {subtitle && <div className="stat-desc text-base-content/60">{subtitle}</div>}
        {trend && (
          <div className={`stat-desc mt-1 ${trend.isPositive ? 'text-success' : 'text-error'}`}>
            {trend.isPositive ? '↗︎' : '↘︎'} {Math.abs(trend.value)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
