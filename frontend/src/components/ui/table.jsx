// shadcn/ui table pattern, adapted to the existing JavaScript theme.
import { cn } from '@/lib/utils';
export function Table({ className, ...props }) { return <div className="relative w-full overflow-x-auto"><table data-slot="table" className={cn('w-full caption-bottom text-sm', className)} {...props} /></div>; }
export function TableHeader({ className, ...props }) { return <thead data-slot="table-header" className={cn('[&_tr]:border-b', className)} {...props} />; }
export function TableBody({ className, ...props }) { return <tbody data-slot="table-body" className={cn('[&_tr:last-child]:border-0', className)} {...props} />; }
export function TableRow({ className, ...props }) { return <tr data-slot="table-row" className={cn('border-b transition-colors hover:bg-muted/50', className)} {...props} />; }
export function TableHead({ className, ...props }) { return <th scope="col" data-slot="table-head" className={cn('h-11 px-4 text-left align-middle font-semibold whitespace-nowrap text-muted-foreground', className)} {...props} />; }
export function TableCell({ className, ...props }) { return <td data-slot="table-cell" className={cn('p-4 align-middle', className)} {...props} />; }
