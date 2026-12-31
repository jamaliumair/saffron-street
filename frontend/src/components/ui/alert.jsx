import { cn } from '@/lib/utils';
export function Alert({ className, variant, ...props }) { return <div data-slot="alert" role="alert" className={cn('relative w-full rounded-lg border bg-card p-4 text-sm', variant === 'destructive' && 'border-destructive/35 text-destructive', className)} {...props} />; }
export function AlertTitle({ className, ...props }) { return <h3 className={cn('mb-1 font-semibold', className)} {...props} />; }
export function AlertDescription({ className, ...props }) { return <div className={cn('text-sm leading-relaxed', className)} {...props} />; }
