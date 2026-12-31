import { ReceiptText, ArrowRightLeft } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { money } from '@/lib/utils';

export default function OrdersList({ orders, busy, onStatus }) {
  return <Card>
    <CardHeader>
      <CardTitle className="text-xl text-primary">Orders</CardTitle>
      <CardDescription>
        Every customer order, newest first. Prices are the amounts recorded at checkout.
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-3">
      {orders.length ? orders.map(order =>
        <article key={order.id} className="rounded-xl border p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground">
                ORDER #{order.id}
              </p>
              <h3 className="mt-1 font-semibold text-primary">
                {order.customer_name}
              </h3>
              <time dateTime={order.created_at} className="text-xs text-muted-foreground">
                {new Date(order.created_at).toLocaleString('en-PK')}
              </time>
            </div>
            <Badge variant="outline" className={order.status === 'delivered' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-900'}>{order.status === 'delivered' ? 'Delivered' : 'Pending'}</Badge></div>
          <ul className="my-4 space-y-2 border-y py-3">
            {order.items.map(item =>
              <li key={item.id} className="flex justify-between gap-3 text-sm">
                <span>{item.dish_name}</span>
                <span className="shrink-0 text-muted-foreground">{money(item.price)}</span>
              </li>)}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-bold text-primary">Total: {money(order.total)}</p>
            <Button size="sm" variant="outline" disabled={busy}
              onClick={() => onStatus(order)}>
              <ArrowRightLeft /> Mark {order.status === 'pending' ? 'delivered' : 'pending'}
            </Button>
          </div>
        </article>) :
        <div className="rounded-lg border border-dashed py-10 text-center text-sm text-muted-foreground">
          <ReceiptText className="mx-auto mb-2 size-8" />
          No orders yet. Place one from the User Portal.</div>}
    </CardContent>
  </Card>;
}
