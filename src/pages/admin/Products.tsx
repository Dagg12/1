import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Edit3, Eye, EyeOff, Plus, Search, Trash2, Utensils } from 'lucide-react';
import { useCatalog } from '../../contexts/CatalogContext';
import { formatPrice, resolveMenuImage } from '../../data/menu';
import type { MenuItem } from '../../data/menu';

type StockFilter = 'all' | 'available' | 'paused';

const blankForm = { name: '', description: '', category: 'Seafood Boils', image: `${import.meta.env.BASE_URL}images/food/dish-2.png`, price: '0' };

export default function AdminProducts() {
  const { items, saveItem, deleteItem, toggleAvailability } = useCatalog();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StockFilter>('all');
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formValues, setFormValues] = useState(blankForm);
  const [notice, setNotice] = useState('');
  const filteredItems = useMemo(() => items.filter(item => {
    const matchesText = `${item.name} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesStock = filter === 'all' || (filter === 'available' ? item.available : !item.available);
    return matchesText && matchesStock;
  }), [items, query, filter]);

  const openNew = () => {
    setEditing(null);
    setFormValues(blankForm);
    setFormOpen(true);
    setNotice('');
  };

  const openEdit = (item: MenuItem) => {
    setEditing(item);
    setFormValues({ name: item.name, description: item.description, category: item.category, image: item.image, price: String(item.price) });
    setFormOpen(true);
    setNotice('');
  };

  const saveProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const item: MenuItem = {
      id: editing?.id || `dish-${Date.now()}`,
      name: formValues.name.trim(),
      description: formValues.description.trim(),
      category: formValues.category,
      image: formValues.image.trim(),
      price: Number(formValues.price) || 0,
      available: editing?.available ?? true,
      featured: editing?.featured ?? false,
    };
    saveItem(item);
    setFormOpen(false);
    setNotice(`${item.name} ${editing ? 'updated' : 'added'} to the menu.`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-semibold text-brand-orange">CATALOG</p><h1 className="mt-1 font-display text-3xl font-bold">Menu management</h1><p className="mt-1 text-sm text-gray-500">Keep dishes, descriptions, prices and availability up to date.</p></div>
        <button onClick={openNew} className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"><Plus className="h-4 w-4" /> Add menu item</button>
      </div>

      {notice && <p role="status" className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-800"><Check className="h-4 w-4" />{notice}</p>}

      {formOpen && (
        <form onSubmit={saveProduct} className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-3"><div><h2 className="font-display text-xl font-bold">{editing ? 'Edit menu item' : 'New menu item'}</h2><p className="mt-1 text-sm text-gray-500">Saved to this browser’s demo catalog.</p></div><button type="button" onClick={() => setFormOpen(false)} className="text-sm font-semibold text-gray-500 hover:text-brand-orange">Close</button></div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">Dish name<input required value={formValues.name} onChange={event => setFormValues({ ...formValues, name: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
            <label className="text-sm font-semibold">Category<select value={formValues.category} onChange={event => setFormValues({ ...formValues, category: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-brand-orange">{['Seafood Boils', 'Lobster Platters', 'Prawn Dishes', 'Specials'].map(category => <option key={category}>{category}</option>)}</select></label>
            <label className="text-sm font-semibold sm:col-span-2">Description<textarea required rows={2} value={formValues.description} onChange={event => setFormValues({ ...formValues, description: event.target.value })} className="mt-2 w-full resize-y rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
            <label className="text-sm font-semibold">Image URL / path<input required value={formValues.image} onChange={event => setFormValues({ ...formValues, image: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" placeholder="/1/images/food/dish-2.png" /></label>
            <label className="text-sm font-semibold">Price (ZAR)<input type="number" min="0" step="0.01" value={formValues.price} onChange={event => setFormValues({ ...formValues, price: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
          </div>
          <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setFormOpen(false)} className="rounded-full border border-gray-200 px-4 py-2.5 text-sm font-semibold">Cancel</button><button type="submit" className="rounded-full bg-brand-charcoal px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange">{editing ? 'Save changes' : 'Add to menu'}</button></div>
        </form>
      )}

      <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search menu items" className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-orange" /></div>
          <div className="flex gap-2">{(['all', 'available', 'paused'] as const).map(value => <button key={value} onClick={() => setFilter(value)} className={`rounded-full px-4 py-2 text-xs font-semibold capitalize ${filter === value ? 'bg-brand-charcoal text-white' : 'bg-gray-50 text-gray-600'}`}>{value === 'all' ? `All (${items.length})` : value === 'available' ? `Available (${items.filter(item => item.available).length})` : `Paused (${items.filter(item => !item.available).length})`}</button>)}</div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map(item => (
            <article key={item.id} className={`overflow-hidden rounded-2xl border ${item.available ? 'border-gray-100' : 'border-gray-200 opacity-75'}`}>
              <div className="relative"><img src={resolveMenuImage(item.image)} alt={item.name} className="aspect-[16/9] w-full bg-gray-100 object-cover" /><span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${item.available ? 'bg-green-600 text-white' : 'bg-gray-800 text-white'}`}>{item.available ? 'Available' : 'Paused'}</span></div>
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-orange">{item.category}</p><h2 className="mt-1 font-display text-lg font-bold">{item.name}</h2><p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">{item.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3"><span className="text-sm font-bold">{formatPrice(item.price)}</span><span className="text-xs text-gray-400">{item.featured ? 'Featured' : 'Standard item'}</span></div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => toggleAvailability(item.id)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold hover:bg-gray-100">{item.available ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}{item.available ? 'Pause' : 'Publish'}</button>
                  <button onClick={() => openEdit(item)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold hover:bg-gray-100"><Edit3 className="h-3.5 w-3.5" /> Edit</button>
                  <button onClick={() => { deleteItem(item.id); setNotice(`${item.name} removed from the menu.`); }} aria-label={`Delete ${item.name}`} className="grid h-8 w-8 place-items-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {filteredItems.length === 0 && <div className="py-12 text-center"><Utensils className="mx-auto h-8 w-8 text-gray-300" /><p className="mt-3 font-semibold">No items found</p><p className="mt-1 text-sm text-gray-500">Try another search or add your first dish.</p></div>}
      </section>
      <p className="text-center text-xs text-gray-400">Changes update the customer menu and are stored locally in demo mode.</p>
    </div>
  );
}
