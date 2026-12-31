import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function MenuFilters({ categories, category, setCategory, search, setSearch }) {
  return <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold tracking-[.18em] text-muted-foreground uppercase">Made fresh, served local</p><h2 className="display-font mt-1 text-3xl font-bold text-primary">Explore our menu</h2></div>
      <div className="relative w-full sm:w-60"><Search className="absolute top-3 left-3 size-4 text-muted-foreground" /><Input aria-label="Search dishes" placeholder="Find your favourite..." value={search} onChange={(event) => setSearch(event.target.value)} className="pr-10 pl-9" />{search && <Button type="button" variant="ghost" size="icon" className="absolute top-0.5 right-0.5" aria-label="Clear search" onClick={() => setSearch('')}><X /></Button>}</div>
    </div>
    <div className="flex flex-wrap gap-2" aria-label="Filter by category">{categories.map((name) => <Button key={name} variant={name === category ? 'default' : 'outline'} size="sm" className="rounded-full" aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</Button>)}</div>
  </div>;
}
