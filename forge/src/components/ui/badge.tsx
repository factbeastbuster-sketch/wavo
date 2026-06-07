import { cn } from '@/lib/utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono border',
        variant === 'default' && 'bg-bg-elevated border-border-base text-text-secondary',
        variant === 'success' && 'bg-green/10 border-green/20 text-green',
        variant === 'warning' && 'bg-yellow/10 border-yellow/20 text-yellow',
        variant === 'error' && 'bg-red/10 border-red/20 text-red',
        className
      )}
    >
      {children}
    </span>
  );
}