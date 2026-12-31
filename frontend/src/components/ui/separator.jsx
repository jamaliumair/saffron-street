import { cn } from '@/lib/utils';
export function Separator({ className, ...props }) { return <div role="separator" aria-orientation="horizontal" data-slot="separator" className={cn('h-px w-full bg-border', className)} {...props} />; }
