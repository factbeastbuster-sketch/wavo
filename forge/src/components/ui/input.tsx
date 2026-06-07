'use client';

import { cn } from '@/lib/utils/cn';
import { forwardRef, InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm text-text-secondary font-medium">{label}</label>
        )}
        <input
          ref={ref}
          className={cn(
            'h-9 px-3 rounded text-base bg-bg-surface border border-border-base',
            'text-text-primary placeholder:text-text-muted',
            'focus:outline-none focus:border-border-white focus:shadow-[0_0_0_3px_rgba(255,255,255,0.04)]',
            'transition-all duration-150',
            error && 'border-red',
            className
          )}
          {...props}
        />
        {error && <span className="text-xs text-red">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };