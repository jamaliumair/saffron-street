import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, LoaderCircle, RefreshCw, LayoutDashboard, ReceiptText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import AdminDashboard from './AdminDashboard';
import MenuTable from './MenuTable';
import DishForm from './DishForm';
import OrdersList from './OrdersList';

export default function AdminPortal({ busy, setBusy }) {
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState('menu');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [success, setSuccess] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true); setLoadError('');
    Promise.all([api('/menu'), api('/orders')]).then(([dishes, savedOrders]) => {
      if (!Array.isArray(dishes) || !Array.isArray(savedOrders)) throw new Error('Unexpected database response.');
      if (active) { setMenu(dishes); setOrders(savedOrders); }
    }).catch(error => { if (active) setLoadError(error.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [reloadKey]);

  function refresh() { setLoading(true); setReloadKey(k => k + 1); }

  async function mutate(path, method, body) {
    if (busy || loading || loadError) return false;
    setBusy(true); setActionError(''); setSuccess('');
    try {
      const result = await api(path, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
      setSuccess(result.message);
      refresh();
      return true;
    } catch (error) {
      setActionError(error.message);
      return false;
    } finally { setBusy(false); }
  }

  async function saveDish(values) {
    const saved = await mutate(editing ? `/menu/${editing.id}` : '/menu', editing ? 'PUT' : 'POST', values);
    if (saved) setEditing(null);
    return saved;
  }
  function editDish(dish) {
    setEditing(dish); setActionError(''); setSuccess('');
    requestAnimationFrame(() => document.getElementById('dish-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
  async function deleteDish(dish) {
    if (!window.confirm(`Delete ${dish.name} from the menu? Past orders will be preserved.`)) return;
    const deleted = await mutate(`/menu/${dish.id}`, 'DELETE');
    if (deleted && editing?.id === dish.id) setEditing(null);
  }
  function changeStatus(order) {
    return mutate(`/orders/${order.id}/status`, 'PUT', { status: order.status === 'pending' ? 'delivered' : 'pending' });
  }

  return <main id="admin" className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-8">
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
      <div><Badge className="mb-3 border-[#efc178]/40 bg-[#efc178]/15 text-[#efc178]" variant="outline">RESTAURANT WORKSPACE</Badge><h1 className="display-font text-4xl font-bold sm:text-5xl">Admin dashboard.</h1><p className="mt-2 text-sm text-primary-foreground/80">Manage the kitchen, update your menu and track customer orders.</p></div>
      <Button variant="secondary" onClick={() => { setActionError(''); refresh(); }} disabled={busy || loading}><RefreshCw className={loading ? 'animate-spin' : ''} /> Refresh data</Button>
    </section>
    {success && <Alert className="border-emerald-200 bg-emerald-50 text-emerald-900"><AlertTitle className="flex items-center gap-2"><CheckCircle2 size={18} />{success}</AlertTitle><AlertDescription>Changes are saved in MySQL.</AlertDescription></Alert>}
    {actionError && <Alert variant="destructive"><AlertTitle className="flex items-center gap-2"><AlertCircle size={18} />Action failed</AlertTitle><AlertDescription>{actionError} Refresh data before retrying if the connection was interrupted.</AlertDescription></Alert>}
    {loading ? <div role="status" className="flex min-h-48 items-center justify-center gap-2 rounded-xl border bg-card text-muted-foreground"><LoaderCircle className="animate-spin" /> Loading restaurant data...</div> : loadError ? <Alert variant="destructive"><AlertTitle className="flex items-center gap-2"><AlertCircle size={18} />Admin data unavailable</AlertTitle><AlertDescription>{loadError}</AlertDescription><Button variant="outline" className="mt-4 text-foreground" onClick={refresh}>Try again</Button></Alert> : <>
      <AdminDashboard menu={menu} orders={orders} />
      <nav aria-label="Admin sections" className="flex flex-wrap gap-2 rounded-xl border bg-card p-2">
        <Button variant={tab === 'menu' ? 'default' : 'ghost'} aria-pressed={tab === 'menu'} disabled={busy} onClick={() => setTab('menu')}><LayoutDashboard /> Menu management</Button>
        <Button variant={tab === 'orders' ? 'default' : 'ghost'} aria-pressed={tab === 'orders'} disabled={busy} onClick={() => setTab('orders')}><ReceiptText /> Orders <Badge variant="secondary">{orders.length}</Badge></Button>
      </nav>
      {tab === 'menu' ? <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_365px]">
        <MenuTable menu={menu} busy={busy} onEdit={editDish} onDelete={deleteDish} />
        <DishForm key={editing?.id ?? 'new'} dish={editing} categories={[...new Set(menu.map(d => d.category))]} busy={busy} onSave={saveDish} onCancel={() => setEditing(null)} />
      </div> : <OrdersList orders={orders} busy={busy} onStatus={changeStatus} />}
    </>}
  </main>;
}
