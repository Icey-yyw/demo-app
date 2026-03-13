import React from 'react';
import { cn } from '../../lib/utils';

interface PageContainerProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  title,
  subtitle,
  actions,
  children,
  className,
}) => {
  return (
    <div className={cn('p-6 space-y-6', className)}>
      {(title || actions) && (
        <div className="flex items-start justify-between gap-4">
          {title && (
            <div>
              <h1
                className="text-xl font-bold"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {title}
              </h1>
              {subtitle && (
                <p
                  className="text-sm mt-0.5"
                  style={{ color: 'var(--color-text-tertiary)' }}
                >
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {actions && (
            <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>
          )}
        </div>
      )}
      {children}
    </div>
  );
};
