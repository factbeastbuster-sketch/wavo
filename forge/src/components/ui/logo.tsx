import { cn } from '@/lib/utils/cn';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'default' | 'lg';
}

export function Logo({ className, showText = true, size = 'default' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    default: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex items-center justify-center w-7 h-7 rounded border border-border-strong bg-bg-surface">
        <span className={cn('font-mono font-medium text-text-primary', size === 'sm' ? 'text-xs' : 'text-sm')}>F</span>
      </div>
      {showText && (
        <span className={cn('font-medium tracking-tight text-text-primary', sizeClasses[size])}>
          Forge
        </span>
      )}
    </div>
  );
}