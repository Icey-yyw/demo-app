import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface KPICardProps {
  title: string;
  value: string;
  change: number;
  changeLabel?: string;
  icon: React.ReactNode;
  iconBg?: string;
  iconColor?: string;
  className?: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  change,
  changeLabel,
  icon,
  iconBg = '#FFF2EC',
  iconColor = '#FF6B2B',
  className,
}) => {
  const isPositive = change >= 0;

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-[#E8E8E8] shadow-sm p-5',
        'hover:shadow-md transition-shadow duration-200',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-[#8C8C8C] uppercase tracking-wide mb-2">{title}</p>
          <p className="text-2xl font-bold text-[#262626] leading-none mb-3">{value}</p>
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                'inline-flex items-center gap-0.5 text-xs font-semibold',
                isPositive ? 'text-[#52C41A]' : 'text-[#FF4D4F]',
              )}
            >
              {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {isPositive ? '+' : ''}{change.toFixed(1)}%
            </span>
            {changeLabel && (
              <span className="text-xs text-[#8C8C8C]">{changeLabel}</span>
            )}
          </div>
        </div>
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};
