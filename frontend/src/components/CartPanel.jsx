import { useState } from 'react';
import { CheckCircle2, LoaderCircle, ShoppingBag, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { useCartStore, selectCartTotal } from '@/store/cartStore';
import { api } from '@/lib/api';
import { money } from '@/lib/utils';

export default function CartPanel({ submitting, setSubmitting, menuUnavailable }) {
  const items = useCartStore((state) => state.items);
  const total = useCartStore(selectCartTotal);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const [customerName, setCustomerName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function placeOrder(event) {
    event.preventDefault();
    if (submitting || menuUnavailable || !items.length) return;
    setError(''); setSuccess('');
    if (!customerName.trim()) { setError('Please enter your name.'); return; }
    setSubmitting(true);
    try {
      const result = await api('/orders', { method: 'POST', body: JSON.stringify({ customer_name: customerName.trim(), items: items.map((dish) => ({ dish_id: dish.id })), total }) });
      clearCart();
      setCustomerName('');
      setSuccess(result.message);
    } catch (error) { setError(error.message); }
    finally { setSubmitting(false); }
  }

  return <aside id="order" className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start">
    <Card>
      <CardHeader><div className="flex items-center justify-between"><CardTitle className="flex items-center gap-2 text-xl text-primary"><ShoppingBag size={20} /> My order</CardTitle><Badge variant="secondary">{items.length} items</Badge></div><CardDescription>Your picks, all in one place.</CardDescription></CardHeader>
      <CardContent className="space-y-4">
        {success && <Alert className="border-[#94b69c] bg-[#e8f1e7] text-[#183b32]"><AlertTitle className="flex items-center gap-2"><CheckCircle2 size={17} />{success}</AlertTitle><AlertDescription>Thank you for ordering from Saffron Street.</AlertDescription></Alert>}
        {items.length ? <div className="max-h-72 space-y-2 overflow-y-auto">{items.map((dish) => <div key={dish.id} className="flex items-center justify-between gap-2 rounded-lg bg-muted p-3"><div className="min-w-0"><p className="text-sm font-semibold">{dish.name}</p><p className="text-xs text-muted-foreground">{money(dish.price)}</p></div><Button type="button" variant="ghost" size="sm" aria-label={`Remove ${dish.name}`} disabled={submitting} onClick={() => removeItem(dish.id)} className="text-destructive"><Trash2 /> Remove</Button></div>)}</div> : <div className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground"><ShoppingBag className="mx-auto mb-2 size-7" /> Your bag is empty.<p className="mt-1 text-xs">Add something delicious from the menu.</p></div>}
        <Separator />
        <div className="flex items-center justify-between"><span className="font-medium">Total</span><span className="text-xl font-bold text-primary" aria-live="polite">{money(total)}</span></div>
        <form onSubmit={placeOrder} className="space-y-3"><label htmlFor="customerName" className="block text-sm font-medium">Customer name</label><Input id="customerName" placeholder="Enter your name" maxLength={120} value={customerName} onChange={(event) => setCustomerName(event.target.value)} required disabled={submitting} />
          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
          {menuUnavailable && items.length > 0 && <p className="text-xs text-muted-foreground">Reconnect to the menu before placing your order.</p>}
          <Button type="submit" size="lg" className="w-full" disabled={!items.length || submitting || menuUnavailable}>{submitting ? <><LoaderCircle className="animate-spin" /> Placing order...</> : 'Place order'}</Button>
        </form>
        <p className="text-center text-xs text-muted-foreground">Your order is saved when you place it.</p>
      </CardContent>
    </Card>
  </aside>;
}
