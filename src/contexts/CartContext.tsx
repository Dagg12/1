import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { resolveMenuImage } from '../data/menu';
import type { MenuItem } from '../data/menu';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, qty?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function readCart(): CartItem[] {
  try {
    const saved = localStorage.getItem('asante_cart');
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry): entry is CartItem =>
      !!entry && typeof entry === 'object' &&
      !!(entry as CartItem).item && typeof (entry as CartItem).item.id === 'string' &&
      Number.isFinite((entry as CartItem).quantity) && (entry as CartItem).quantity > 0
    ).map(entry => ({
      ...entry,
      item: { ...entry.item, image: resolveMenuImage(entry.item.image) },
    }));
  } catch (error) {
    console.error('Could not read saved cart; starting with an empty cart.', error);
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart);

  useEffect(() => {
    localStorage.setItem('asante_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (item: MenuItem, qty = 1) => {
    const normalizedItem = { ...item, image: resolveMenuImage(item.image) };
    setItems(prev => {
      const existing = prev.find(i => i.item.id === normalizedItem.id);
      if (existing) {
        return prev.map(i => i.item.id === normalizedItem.id ? { ...i, item: normalizedItem, quantity: i.quantity + qty } : i);
      }
      return [...prev, { item: normalizedItem, quantity: qty }];
    });
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.item.id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    setItems(prev => prev.map(i => i.item.id === id ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, i) => sum + (i.item.price || 0) * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, subtotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
