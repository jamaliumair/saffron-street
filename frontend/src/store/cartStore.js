import { create } from 'zustand';

// Shared cart state: no Context Provider and no prop drilling.
// This is deliberately in memory, so refreshing clears the unplaced cart.
export const useCartStore = create((set, get) => ({
  items: [],
  addItem: (dish) => set((state) => {
    if (!dish.available || state.items.some((item) => item.id === dish.id) || state.items.length >= 100) 
      return state;
    return { items: [...state.items, dish] };
  }),
  removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  clearCart: () => set({ items: [] }),
  // Reconcile the cart with the latest menu whenever the user view refetches.
  syncMenu: (menu) => {
    const previous = get().items;
    const byId = new Map(menu.map(dish => [dish.id, dish]));
    const items = previous.map(dish => byId.get(dish.id)).filter(dish => dish?.available);
    const changed = items.length !== previous.length || items.some((dish, i) =>
      Number(dish.price) !== Number(previous[i]?.price) || dish.name !== previous[i]?.name);
    set({ items });
    return changed;
  },
}));

export const selectCartTotal = (state) => 
  state.items.reduce((total, item) => total + Number(item.price), 0);
