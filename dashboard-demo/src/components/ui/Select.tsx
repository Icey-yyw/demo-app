import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select...',
  disabled = false,
  fullWidth = false,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={cn('flex flex-col gap-1', fullWidth && 'w-full')}>
      {label && (
        <label className="text-sm font-medium text-[#262626]">{label}</label>
      )}
      <div ref={ref} className={cn('relative', fullWidth && 'w-full', className)}>
        <button
          type="button"
          disabled={disabled}
          onClick={() => !disabled && setOpen((o) => !o)}
          className={cn(
            'flex items-center justify-between gap-2 h-8 px-3 w-full',
            'bg-white border rounded-md text-sm transition-all duration-150',
            !disabled && !open && 'border-[#D9D9D9] hover:border-[#FF8044]',
            open && 'border-[#FF6B2B]',
            disabled && 'bg-[#F5F5F5] cursor-not-allowed text-[#BFBFBF]',
          )}
          style={open ? { boxShadow: '0 0 0 2px rgba(255, 107, 43, 0.1)' } : {}}
        >
          <span className={cn(selected ? 'text-[#262626]' : 'text-[#BFBFBF]')}>
            {selected?.label ?? placeholder}
          </span>
          <ChevronDown
            size={14}
            className={cn('text-[#8C8C8C] flex-shrink-0 transition-transform duration-150', open && 'rotate-180')}
          />
        </button>

        {open && (
          <div className="absolute top-full mt-1 left-0 right-0 bg-white border border-[#D9D9D9] rounded-lg shadow-lg z-50 py-1 fade-in">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange?.(option.value);
                  setOpen(false);
                }}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2 text-sm transition-colors duration-100',
                  option.value === value
                    ? 'text-[#FF6B2B] bg-[#FFF2EC]'
                    : 'text-[#262626] hover:bg-[#F5F5F5]',
                )}
              >
                {option.label}
                {option.value === value && <Check size={14} />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
