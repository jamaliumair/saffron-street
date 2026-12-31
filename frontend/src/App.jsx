import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MenuFilters from '@/components/MenuFilters';
import MenuGrid from '@/components/MenuGrid';
import CartPanel from '@/components/CartPanel';
import Footer from '@/components/Footer';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RefreshCw } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import AdminPortal from '@/components/admin/AdminPortal';

function UserPortal({ submitting, setSubmitting }) {
  const [menu, setMenu] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [cartNotice, setCartNotice] = useState('');
  const syncMenu = useCartStore(state => state.syncMenu);
  function refreshMenu() { setLoading(true); setReloadKey(key => key + 1); }

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    api('/menu').then((data) => {
      if (!Array.isArray(data)) throw new Error('Invalid menu data.');
      if (active) {
        setMenu(data);
        if (syncMenu(data)) 
          setCartNotice('Your cart was updated because prices, names or availability changed. Please review your order.');
        setCategory(
          current => current === 'All' || data.some(dish => dish.category === current) ? 
        current : 'All'
      );
      }
    }).catch((error) => { if (active) setError(error.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [reloadKey, syncMenu]);

  const categories = ['All', ...new Set(menu.map((dish) => dish.category))];
  const filtered = menu.filter((dish) => (
    category === 'All' || dish.category === category
  ) 
    && `${dish.name} ${dish.category} ${dish.description}`.toLowerCase().includes(search.trim().toLowerCase()));

  return <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-8">
      <Hero eyebrow="BOLD FLAVOURS. LOCAL SOUL." title="A little street. A lot of flavour." subtitle="Discover our take on the tastes of Karachi, from charcoal-grilled favourites to refreshing street-side classics." />
      <div className="mt-9 grid gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section id="menu" className="min-w-0 scroll-mt-28 space-y-4">
          <MenuFilters categories={categories} category={category} 
          setCategory={setCategory} search={search} setSearch={setSearch} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              {!loading && !error ? `${filtered.length} ${filtered.length === 1 ? 
                'dish' : 'dishes'} on the menu` : 'Menu from MySQL'}
                </p>
                <Button size="sm" variant="outline" disabled={loading || submitting} 
                onClick={refreshMenu}>
                  <RefreshCw /> 
                  Refresh menu
                  </Button>
                  </div>
          {cartNotice && <Alert className="border-amber-200 bg-amber-50 text-amber-900">
            <AlertDescription>{cartNotice}</AlertDescription>
            <Button size="sm" variant="ghost" onClick={() => setCartNotice('')}>Dismiss</Button>
            </Alert>}
          <MenuGrid dishes={filtered} loading={loading} error={error} 
          reload={refreshMenu} submitting={submitting} />
        </section>
        <CartPanel submitting={submitting} setSubmitting={setSubmitting} 
        menuUnavailable={loading || Boolean(error)} />
      </div>
    </main>;
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [adminBusy, setAdminBusy] = useState(false);
  function togglePortal() {
    if (submitting || adminBusy) return;
    setIsAdmin(value => !value);
    window.scrollTo({ top: 0 });
  }
  return <div id="top" className="min-h-screen">
    <Navbar isAdmin={isAdmin} onToggle={togglePortal} disabled={submitting || adminBusy} />
    {isAdmin ? <AdminPortal busy={adminBusy} setBusy={setAdminBusy} /> 
    : <UserPortal submitting={submitting} setSubmitting={setSubmitting} />}
    <Footer />
  </div>;
}
