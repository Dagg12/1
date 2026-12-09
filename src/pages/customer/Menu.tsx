import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, formatPrice, resolveMenuImage } from '../../data/menu';
import { useCatalog } from '../../contexts/CatalogContext';
import { useCart } from '../../contexts/CartContext';
import { Plus, Minus, Search } from 'lucide-react';

export default function Menu() {
  const { items } = useCatalog();
  const { addItem } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState(searchParams.get('category') || 'All');
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    setActiveCat(searchParams.get('category') || 'All');
  }, [searchParams]);

  const filtered = items.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCat === 'All' || item.category === activeCat;
    return matchSearch && matchCat && item.available;
  });

  const getQty = (id: string) => quantities[id] || 1;
  const setQty = (id: string, q: number) => setQuantities(prev => ({ ...prev, [id]: Math.max(1, q) }));

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Our Menu</h1>
      <p className="text-gray-600 mb-8">Browse fresh favourites from our kitchen. Menu prices are managed by Asante Eatery.</p>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['All', ...categories].map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCat(cat);
                setSearchParams(cat === 'All' ? {} : { category: cat });
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                activeCat === cat ? 'bg-brand-orange text-white' : 'bg-white border border-gray-200 hover:border-brand-orange'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(item => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="aspect-[4/3] bg-gray-100">
              <img
                src={resolveMenuImage(item.image)}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={event => {
                  const image = event.currentTarget;
                  const filename = item.image.split('/').pop()?.split('?')[0];
                  const repositoryImages = [
                    'dish-2.png',
                    'dish-hero.png',
                    'large-platter-1.png',
                    'lobster-for-1.png',
                    'lobster-for-2.png',
                    'prawn-mac-n-cheese.png',
                    'seafood-boil-platter.png',
                  ];

                  if (filename && repositoryImages.includes(filename) && !image.dataset.fallbackAttempted) {
                    image.dataset.fallbackAttempted = 'true';
                    image.src = `https://raw.githubusercontent.com/Dagg12/1/main/public/images/food/${filename}`;
                  }
                }}
              />
            </div>
            <div className="p-5">
              <div className="text-xs text-brand-orange font-medium mb-1">{item.category}</div>
              <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
              <p className="text-sm text-gray-600 line-clamp-2 mb-4">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-xl text-brand-orange">{formatPrice(item.price)}</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center border rounded-full">
                    <button onClick={() => setQty(item.id, getQty(item.id) - 1)} className="p-1.5 hover:bg-gray-100 rounded-l-full">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-2 text-sm font-medium w-8 text-center">{getQty(item.id)}</span>
                    <button onClick={() => setQty(item.id, getQty(item.id) + 1)} className="p-1.5 hover:bg-gray-100 rounded-r-full">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => addItem(item, getQty(item.id))}
                    className="bg-brand-charcoal text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-brand-orange transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-500">No dishes match your search.</div>
      )}
    </div>
  );
}
