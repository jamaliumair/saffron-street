import { create } from 'zustand';

// Shared cart state: no Context Provider and no prop drilling.
// This is deliberately in memory, so refreshing clears the unplaced cart.
export const useCartStore = create((set) => ({
  items: [],
  addItem: (dish) => set((state) => {
    if (!dish.available 
      || state.items.some((item) => item.id === dish.id) 
      || state.items.length >= 100) 
    return state;
    return { items: [...state.items, dish] };
  }),
  removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  clearCart: () => set({ items: [] }),
}));

export const selectCartTotal = (state) => 
  state.items.reduce((total, item) => total + Number(item.price), 0);
