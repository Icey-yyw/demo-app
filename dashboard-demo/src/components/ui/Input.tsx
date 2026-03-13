import React, { useState } from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  hint,
  prefixIcon,
  suffixIcon,
  fullWidth = false,
  disabled,
  className,
  id,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={cn('flex flex-col gap-1', fullWidth && 'w-full')}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-[#262626]"
        >
          {label}
        </label>
      )}
      <div
        className={cn(
          'flex items-center gap-2 h-8 px-3 bg-white border rounded-md transition-all duration-150',
          !disabled && !error && !focused && 'border-[#D9D9D9] hover:border-[#FF8044]',
          focused && !error && 'border-[#FF6B2B]',
          error && 'border-[#FF4D4F]',
          disabled && 'bg-[#F5F5F5] cursor-not-allowed',
          fullWidth && 'w-full',
        )}
        style={focused && !error ? { boxShadow: '0 0 0 2px rgba(255, 107, 43, 0.1)' } : {}}
      >
        {prefixIcon && (
          <span className="text-[#8C8C8C] flex-shrink-0 flex items-center">{prefixIcon}</span>
        )}
        <input
          id={inputId}
          disabled={disabled}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          className={cn(
            'flex-1 min-w-0 text-sm bg-transparent outline-none',
            'text-[#262626] placeholder:text-[#BFBFBF]',
            disabled && 'cursor-not-allowed text-[#BFBFBF]',
            className,
          )}
          {...props}
        />
        {suffixIcon && (
          <span className="text-[#8C8C8C] flex-shrink-0 flex items-center">{suffixIcon}</span>
        )}
      </div>
      {error && (
        <p className="text-xs text-[#FF4D4F]">{error}</p>
      )}
      {hint && !error && (
        <p className="text-xs text-[#8C8C8C]">{hint}</p>
      )}
    </div>
  );
};
