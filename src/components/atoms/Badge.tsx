import { cn } from '@/utils/cn';

interface BadgeProps {
  variant?: 'new' | 'bestseller' | 'limited' | 'green' | 'gray';
  children: React.ReactNode;
  className?: string;
}

const variantStyles = {
  new: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  bestseller: 'bg-primary/20 text-primary border-primary/30',
  limited: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  green: 'bg-primary/20 text-primary border-primary/30',
  gray: 'bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 border-neutral-300 dark:border-neutral-600',
};

export default function Badge({ variant = 'gray', children, className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide uppercase',
      variantStyles[variant],
      className
    )}>
      {children}
    </span>
  );
}
