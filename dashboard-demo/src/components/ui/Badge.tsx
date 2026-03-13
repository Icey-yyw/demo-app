import React from 'react';
import { cn } from '../../lib/utils';
import type { CampaignStatus } from '../../data/mockData';

export type BadgeVariant = CampaignStatus | 'info' | 'high' | 'medium' | 'low';

const variantConfig: Record<BadgeVariant, { bg: string; text: string; dot: string; label: string }> = {
  active: {
    bg: 'bg-[#F6FFED]',
    text: 'text-[#389E0D]',
    dot: 'bg-[#52C41A]',
    label: 'Active',
  },
  paused: {
    bg: 'bg-[#FFFBE6]',
    text: 'text-[#D48806]',
    dot: 'bg-[#FAAD14]',
    label: 'Paused',
  },
  ended: {
    bg: 'bg-[#F5F5F5]',
    text: 'text-[#595959]',
    dot: 'bg-[#BFBFBF]',
    label: 'Ended',
  },
  draft: {
    bg: 'bg-[#E6F4FF]',
    text: 'text-[#0958D9]',
    dot: 'bg-[#1677FF]',
    label: 'Draft',
  },
  info: {
    bg: 'bg-[#E6F4FF]',
    text: 'text-[#0958D9]',
    dot: 'bg-[#1677FF]',
    label: 'Info',
  },
  high: {
    bg: 'bg-[#F6FFED]',
    text: 'text-[#389E0D]',
    dot: 'bg-[#52C41A]',
    label: 'High',
  },
  medium: {
    bg: 'bg-[#FFFBE6]',
    text: 'text-[#D48806]',
    dot: 'bg-[#FAAD14]',
    label: 'Medium',
  },
  low: {
    bg: 'bg-[#FFF1F0]',
    text: 'text-[#CF1322]',
    dot: 'bg-[#FF4D4F]',
    label: 'Low',
  },
};

export interface BadgeProps {
  variant: BadgeVariant;
  label?: string;
  showDot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant,
  label,
  showDot = true,
  className,
}) => {
  const config = variantConfig[variant];
  const displayLabel = label ?? config.label;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium',
        config.bg,
        config.text,
        className,
      )}
    >
      {showDot && (
        <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', config.dot)} />
      )}
      {displayLabel}
    </span>
  );
};
