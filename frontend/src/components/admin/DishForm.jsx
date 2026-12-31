import { useState } from 'react';
import { LoaderCircle, Save, X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function DishForm({ dish, categories, busy, onSave, onCancel }) {
  const [name, setName] = useState(dish?.name ?? '');
  const [category, setCategory] = useState(dish?.category ?? '');
  const [price, setPrice] = useState(dish?.price ?? '');
  const [available, setAvailable] = useState(Boolean(dish?.available ?? true));
  const [description, setDescription] = useState(dish?.description ?? '');
  async function submit(event) {
    event.preventDefault();
    const saved = await onSave({ name: name.trim(), category: category.trim(), price: Number(price), available, description: description.trim() });
    if (saved && !dish) { setName(''); setCategory(''); setPrice(''); setAvailable(true); setDescription(''); }
  }
  return <Card id="dish-form" className="scroll-mt-28">
    <CardHeader><CardTitle className="text-xl text-primary">{dish ? 'Edit dish' : 'Add a dish'}</CardTitle><CardDescription>{dish ? `Editing #${dish.id} — ${dish.name}` : 'Create something delicious for the menu.'}</CardDescription></CardHeader>
    <CardContent><form onSubmit={submit} className="space-y-4">
      <fieldset disabled={busy} className="space-y-4">
        <div className="space-y-1.5"><label htmlFor="dish-name" className="text-sm font-medium">Dish name</label><Input id="dish-name" required maxLength={120} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Charcoal Chicken Wrap" /></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="space-y-1.5"><label htmlFor="dish-category" className="text-sm font-medium">Category</label><Input id="dish-category" required maxLength={60} list="dish-categories" value={category} onChange={e => setCategory(e.target.value)} placeholder="e.g. Grill" /><datalist id="dish-categories">{categories.map(c => <option key={c} value={c} />)}</datalist></div>
          <div className="space-y-1.5"><label htmlFor="dish-price" className="text-sm font-medium">Price (Rs.)</label><Input id="dish-price" type="number" required min={1} max={10000000} step={1} value={price} onChange={e => setPrice(e.target.value)} placeholder="450" /></div>
        </div>
        <div className="space-y-1.5"><label htmlFor="dish-description" className="text-sm font-medium">Description (optional)</label><textarea id="dish-description" className="min-h-20 w-full rounded-md border bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" maxLength={255} value={description} onChange={e => setDescription(e.target.value)} placeholder="What makes it special?" /></div>
        <label className="flex items-center gap-3 rounded-lg border p-3 text-sm"><input type="checkbox" className="size-4 accent-primary" checked={available} onChange={e => setAvailable(e.target.checked)} /> Available for ordering</label>
        <div className="flex flex-wrap gap-2"><Button type="submit" disabled={busy || !name.trim() || !category.trim() || !price}>{busy ? <LoaderCircle className="animate-spin" /> : <Save />}{dish ? 'Save changes' : 'Save to menu'}</Button>{dish && <Button type="button" variant="outline" onClick={onCancel}><X /> Cancel</Button>}</div>
      </fieldset>
    </form></CardContent>
  </Card>;
}
