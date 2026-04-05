import React from 'react';
import { cn } from '@/utils/classes';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'danger' | 'outline';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-primary text-primary-foreground": variant === 'default',
          "border-transparent bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400": variant === 'success',
          "border-transparent bg-red-500/15 text-red-600 dark:bg-red-500/20 dark:text-red-400": variant === 'danger',
          "text-foreground": variant === 'outline',
        },
        className
      )}
      {...props}
    />
  );
}
