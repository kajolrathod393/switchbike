import { cn } from '@/utils/cn';

interface SkeletonProps {
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export default function Skeleton({ className, rounded = 'md' }: SkeletonProps) {
  const roundedMap = { sm: 'rounded', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' };
  return (
    <div className={cn(
      'animate-pulse bg-neutral-200 dark:bg-neutral-700',
      roundedMap[rounded],
      className
    )} />
  );
}

export function BikeCardSkeleton() {
  return (
    <div className="card p-0 overflow-hidden">
      <Skeleton className="h-56" rounded="lg" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <div className="flex justify-between items-center pt-2">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-9 w-28" rounded="full" />
        </div>
      </div>
    </div>
  );
}
