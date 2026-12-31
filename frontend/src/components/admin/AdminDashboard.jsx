import { UtensilsCrossed, ReceiptText, Wallet } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { money } from '@/lib/utils';

export default function AdminDashboard({ menu, orders }) {
  const revenue = orders.reduce((sum, order) => sum + Number(order.total), 0);
  const stats = [
    {
      label: 'Total dishes',
      value: menu.length,
      detail: `${menu.filter(d => d.available).length} available today`,
      Icon: UtensilsCrossed
    },
    {
      label: 'Total orders',
      value: orders.length,
      detail: `${orders.filter(o => o.status === 'pending').length} pending`,
      Icon: ReceiptText
    },
    {
      label: 'Total revenue',
      value: money(revenue),
      detail: 'Total value of all placed orders',
      Icon: Wallet
    },
  ];
  return <section aria-label="Dashboard statistics" className="grid gap-4 sm:grid-cols-3">
    {stats.map(({ label, value, detail, Icon }) => <Card key={label}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
        <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
          <Icon size={19} />
        </span>
      </CardHeader>
      <CardContent>
        <p className="display-font break-words text-3xl font-bold text-primary">{value}</p>
        <CardDescription className="mt-2">{detail}</CardDescription>
      </CardContent>
    </Card>)}
  </section>;
}
