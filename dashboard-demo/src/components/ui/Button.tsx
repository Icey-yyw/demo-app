import React from 'react';
import { cn } from '../../lib/utils';

export type ButtonVariant = 'primary' | 'default' | 'ghost' | 'danger' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'text-white border-transparent',
  default: 'bg-white text-[#262626] border-[#D9D9D9] hover:border-[#FF6B2B] hover:text-[#FF6B2B]',
  ghost: 'bg-transparent text-[#595959] border-transparent hover:bg-gray-100 hover:text-[#262626]',
  danger: 'text-white border-transparent',
  link: 'bg-transparent text-[#FF6B2B] border-transparent hover:text-[#FF8044] underline-offset-2 hover:underline p-0 h-auto',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-7 px-3 text-xs gap-1.5',
  md: 'h-8 px-4 text-sm gap-2',
  lg: 'h-10 px-5 text-sm gap-2',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  fullWidth = false,
  disabled,
  children,
  className,
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center font-medium border rounded-md cursor-pointer select-none',
        'transition-all duration-150',
        variantStyles[variant],
        sizeStyles[variant === 'link' ? size : size],
        variant === 'primary' && !isDisabled && [
          'shadow-sm',
        ],
        variant === 'danger' && !isDisabled && 'shadow-sm',
        fullWidth && 'w-full',
        isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className,
      )}
      style={{
        ...(variant === 'primary' && !isDisabled
          ? { backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary)' }
          : {}),
        ...(variant === 'danger' && !isDisabled
          ? { backgroundColor: 'var(--color-danger)', borderColor: 'var(--color-danger)' }
          : {}),
      }}
      onMouseEnter={(e) => {
        if (variant === 'primary' && !isDisabled) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-primary-hover)';
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-primary-hover)';
        }
        props.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary' && !isDisabled) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-primary)';
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-primary)';
        }
        props.onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        if (variant === 'primary' && !isDisabled) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-primary-active)';
        }
        props.onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        if (variant === 'primary' && !isDisabled) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-primary-hover)';
        }
        props.onMouseUp?.(e);
      }}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : icon ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}
      {children && <span>{children}</span>}
      {iconRight && !loading && <span className="flex-shrink-0">{iconRight}</span>}
    </button>
  );
};
