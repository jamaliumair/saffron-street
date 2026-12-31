import { Check, Plus, Flame, Soup, Sandwich, CupSoda, Utensils } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/cartStore';
import { money } from '@/lib/utils';

const styles = {
  Grill: { Icon: Flame, color: 'bg-[#f4dfcd] text-[#8b492a]' },
  'Rice bowls': { Icon: Soup, color: 'bg-[#f3e6bc] text-[#795710]' },
  'Street bites': { Icon: Sandwich, color: 'bg-[#dce9db] text-[#365e49]' },
  'Sweet & sip': { Icon: CupSoda, color: 'bg-[#f1e0e6] text-[#855066]' },
};
export default function DishCard({ dish, submitting }) {
  const added = useCartStore((state) => state.items.some((item) => item.id === dish.id));
  const full = useCartStore((state) => state.items.length >= 100);
  const addItem = useCartStore((state) => state.addItem);
  const { Icon, color } = styles[dish.category] || { Icon: Utensils, color: 'bg-secondary text-primary' };


  return <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-md">
    <CardHeader className="flex-1 gap-3">
      <div className="flex items-start justify-between gap-2">
        <span className={`grid size-12 place-items-center rounded-xl ${color}`}>
          <Icon size={24} />
        </span>
        {!dish.available ?
          <Badge variant="outline" className="bg-muted text-muted-foreground">Sold out</Badge> :
          <Badge variant="secondary">{dish.category}</Badge>}
      </div>
      <div>
        <CardTitle className="text-base text-primary">{dish.name}</CardTitle>
        <CardDescription className="mt-1 leading-relaxed">
          {dish.description || `Fresh from our ${dish.category.toLowerCase()} menu.`}
        </CardDescription>
      </div>
    </CardHeader>
    <CardFooter className="flex-wrap justify-between gap-2">
      <span className="font-bold text-primary">
        {money(dish.price)}
      </span>
      <Button size="sm" variant={added ? 'secondary' : 'default'}
        disabled={added || !dish.available || submitting || full}
        onClick={() => addItem(dish)}>
        {!dish.available ? 'Sold out' : added ?
          <><Check /> Added</> : full ? 'Cart full' : <><Plus /> Add to order</>}
      </Button>
    </CardFooter>
  </Card>;
}
