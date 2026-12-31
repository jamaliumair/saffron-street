import { Pencil, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { money } from '@/lib/utils';

export default function MenuTable({ menu, busy, onEdit, onDelete }) {
  return <Card>
    <CardHeader>
      <CardTitle className="text-xl text-primary">Menu management</CardTitle>
      <CardDescription>
        {menu.length} dishes from MySQL · edit prices and availability or remove a dish.
      </CardDescription>
    </CardHeader>
    <CardContent className="px-0 pb-2">
      <Table>
        <TableHeader className="bg-muted/60">
          <TableRow>
            <TableHead>Dish</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {menu.length ? menu.map((dish, index) => <TableRow key={dish.id}>
            <TableCell className="min-w-44 font-medium">
              <p>{dish.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">#{index + 1}</p>
            </TableCell>
            <TableCell className="whitespace-nowrap">{dish.category}</TableCell>
            <TableCell className="whitespace-nowrap font-semibold">{money(dish.price)}</TableCell>
            <TableCell>
              <Badge variant="outline" className={dish.available ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-stone-200 bg-stone-100 text-stone-700'}>
                {dish.available ? 'Available' : 'Sold out'}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex gap-1">
                <Button size="sm" variant="outline" disabled={busy}
                  onClick={() => onEdit(dish)} aria-label={`Edit ${dish.name}`}>
                  <Pencil /> Edit
                </Button>
                <Button size="sm" variant="ghost" className="text-destructive" disabled={busy}
                  onClick={() => onDelete(dish)} aria-label={`Delete ${dish.name}`}>
                  <Trash2 /> Delete
                </Button>
              </div>
            </TableCell>
          </TableRow>) : <TableRow>
            <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
              No dishes yet. Add one using the form.
            </TableCell>
          </TableRow>}
        </TableBody>
      </Table>
    </CardContent>
  </Card>;
}
