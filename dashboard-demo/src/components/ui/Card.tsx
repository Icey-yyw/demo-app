import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  noPadding?: boolean;
  border?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  actions,
  children,
  className,
  bodyClassName,
  noPadding = false,
  border = true,
}) => {
  const hasHeader = title || subtitle || actions;

  return (
    <div
      className={cn(
        'bg-white rounded-xl',
        border && 'border border-[#E8E8E8]',
        'shadow-sm',
        className,
      )}
    >
      {hasHeader && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F0]">
          <div>
            {title && (
              <h3 className="text-sm font-semibold text-[#262626] leading-tight">{title}</h3>
            )}
            {subtitle && (
              <p className="text-xs text-[#8C8C8C] mt-0.5">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={cn(!noPadding && 'p-5', bodyClassName)}>{children}</div>
    </div>
  );
};
