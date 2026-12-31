import { ShoppingBag, UtensilsCrossed, LayoutDashboard, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';

export default function Navbar({ isAdmin, onToggle, disabled }) {
  const count = useCartStore((state) => state.items.length);
  return <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
    <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
      <a href="#top" className="flex items-center gap-3" aria-label="Saffron Street home">
        <span className="grid size-10 place-items-center rounded-xl bg-primary text-[#efc178]"><UtensilsCrossed size={21} /></span>
        <span><span className="display-font block text-2xl font-bold text-primary">Saffron Street.</span><span className="block text-[10px] font-semibold tracking-[.18em] text-muted-foreground">KARACHI STREET KITCHEN</span></span>
      </a>
      <div className="flex flex-wrap items-center gap-2">
        {!isAdmin && <><a className="hidden text-sm font-medium text-primary sm:block" href="#menu">Menu</a><Button asChild variant="outline"><a href="#order"><ShoppingBag /> My order <Badge aria-live="polite">{count}</Badge></a></Button></>}
        <Button type="button" disabled={disabled} onClick={onToggle}>{isAdmin ? <><ArrowLeft /> User Portal</> : <><LayoutDashboard /> Admin Portal</>}</Button>
      </div>
    </nav>
  </header>;
}
