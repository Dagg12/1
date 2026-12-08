import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { menuItems, resolveMenuImage } from '../data/menu';
import type { MenuItem } from '../data/menu';

interface CatalogContextValue {
  items: MenuItem[];
  saveItem: (item: MenuItem) => void;
  deleteItem: (id: string) => void;
  toggleAvailability: (id: string) => void;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);
const CATALOG_KEY = 'asante_catalog';

function readItems(): MenuItem[] {
  try {
    const saved = localStorage.getItem(CATALOG_KEY);
    if (!saved) return menuItems;
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return menuItems;
    return parsed.filter((item): item is MenuItem =>
      !!item && typeof item === 'object' && typeof (item as MenuItem).id === 'string' &&
      typeof (item as MenuItem).name === 'string'
    ).map(item => ({ ...item, image: resolveMenuImage(item.image) }));
  } catch (error) {
    console.error('Could not read the saved demo menu; loading the starter menu instead.', error);
    return menuItems;
  }
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MenuItem[]>(readItems);

  useEffect(() => {
    localStorage.setItem(CATALOG_KEY, JSON.stringify(items));
  }, [items]);

  const saveItem = (item: MenuItem) => {
    setItems(previous => {
      const exists = previous.some(existing => existing.id === item.id);
      return exists ? previous.map(existing => existing.id === item.id ? item : existing) : [item, ...previous];
    });
  };

  const deleteItem = (id: string) => setItems(previous => previous.filter(item => item.id !== id));
  const toggleAvailability = (id: string) => {
    setItems(previous => previous.map(item => item.id === id ? { ...item, available: !item.available } : item));
  };

  return (
    <CatalogContext.Provider value={{ items, saveItem, deleteItem, toggleAvailability }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) throw new Error('useCatalog must be used within CatalogProvider');
  return context;
}
