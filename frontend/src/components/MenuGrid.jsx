import { AlertCircle, LoaderCircle, SearchX } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import DishCard from './DishCard';

export default function MenuGrid({ dishes, loading, error, reload, submitting }) {
  if (loading)
    return <div role="status" className="flex min-h-48 items-center justify-center gap-2 rounded-xl border bg-card text-muted-foreground">
      <LoaderCircle className="size-5 animate-spin" />
      Loading menu from the kitchen...
    </div>;
  if (error)
    return <Alert variant="destructive">
      <AlertTitle className="flex items-center gap-2">
        <AlertCircle size={18} /> Menu unavailable</AlertTitle>
      <AlertDescription>{error}</AlertDescription>
      <Button variant="outline" className="mt-4 text-foreground" onClick={reload}>
        Try again
      </Button>
    </Alert>;
  if (!dishes.length)
    return <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border bg-card text-sm text-muted-foreground">
      <SearchX size={24} /> No dishes match your selection.</div>;
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {dishes.map((dish) => <DishCard key={dish.id} dish={dish} submitting={submitting} />)}
  </div>;
}
