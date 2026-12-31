import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MenuFilters from '@/components/MenuFilters';
import MenuGrid from '@/components/MenuGrid';
import CartPanel from '@/components/CartPanel';
import Footer from '@/components/Footer';
import { api } from '@/lib/api';

export default function App() {
  const [menu, setMenu] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    api('/menu').then((data) => {
      if (!Array.isArray(data)) throw new Error('Invalid menu data.');
      if (active) setMenu(data);
    }).catch((error) => { if (active) setError(error.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [reloadKey]);

  const categories = ['All', ...new Set(menu.map((dish) => dish.category))];
  const filtered = menu.filter((dish) => (category === 'All' || dish.category === category) && `${dish.name} ${dish.category} ${dish.description}`.toLowerCase().includes(search.trim().toLowerCase()));

  return <div id="top" className="min-h-screen">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-8">
      <Hero eyebrow="BOLD FLAVOURS. LOCAL SOUL." title="A little street. A lot of flavour." subtitle="Discover our take on the tastes of Karachi, from charcoal-grilled favourites to refreshing street-side classics." />
      <div className="mt-9 grid gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section id="menu" className="min-w-0 scroll-mt-28 space-y-4">
          <MenuFilters categories={categories} category={category} setCategory={setCategory} search={search} setSearch={setSearch} />
          {!loading && !error && <p className="text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'} on the menu</p>}
          <MenuGrid dishes={filtered} loading={loading} error={error} reload={() => setReloadKey((key) => key + 1)} submitting={submitting} />
        </section>
        <CartPanel submitting={submitting} setSubmitting={setSubmitting} menuUnavailable={loading || Boolean(error)} />
      </div>
    </main>
    <Footer />
  </div>;
}
