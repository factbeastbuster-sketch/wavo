import { cn } from '@/lib/utils/cn';

interface DividerProps {
  className?: string;
}

export function Divider({ className }: DividerProps) {
  return <div className={cn('h-px bg-border-dim my-4', className)} />;
}