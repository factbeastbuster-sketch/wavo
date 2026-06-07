'use client';

import { cn } from '@/lib/utils/cn';
import { forwardRef, ButtonHTMLAttributes } from 'react';

const variants = {
  primary: 'bg-[#F7F7F7] text-[#080808] hover:opacity-85 border-none',
  ghost: 'bg-transparent text-text-secondary border border-border-base hover:bg-bg-hover',
  icon: 'bg-transparent text-text-muted border border-border-dim hover:bg-bg-hover',
  danger: 'bg-transparent text-red border border-red/10 hover:bg-red/10',
} as const;

const sizes = {
  sm: 'h-7 px-3 text-xs',
  default: 'h-8 px-4 text-base',
  lg: 'h-10 px-6 text-md',
} as const;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'ghost', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded transition-all duration-150 font-medium',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, type ButtonProps };