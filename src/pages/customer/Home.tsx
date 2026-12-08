import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowRight, BadgeCheck, Clock3, MapPin, Plus, ShieldCheck, Star, Truck } from 'lucide-react';
import { useCatalog } from '../../contexts/CatalogContext';
import { resolveMenuImage } from '../../data/menu';
import { useCart } from '../../contexts/CartContext';

const categories = [
  { title: 'Seafood boils', category: 'Seafood Boils', image: `${import.meta.env.BASE_URL}images/food/seafood-boil-platter.png`, detail: 'Big flavour, made for sharing' },
  { title: 'Lobster platters', category: 'Lobster Platters', image: `${import.meta.env.BASE_URL}images/food/lobster-for-2.png`, detail: 'A little taste of luxury' },
  { title: 'Prawn favourites', category: 'Prawn Dishes', image: `${import.meta.env.BASE_URL}images/food/prawn-mac-n-cheese.png`, detail: 'Comfort food with a kick' },
];

export default function Home() {
  const { items } = useCatalog();
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const featured = items.filter(item => item.featured && item.available).slice(0, 3);

  const addFeaturedItem = (item: typeof items[number]) => {
    addItem(item);
    setAddedId(item.id);
  };

  return (
    <div className="bg-[#fbf8f3] text-brand-charcoal">
      <section className="relative isolate overflow-hidden bg-[#171817] text-white">
        <div className="absolute inset-0 -z-10">
          <img src={`${import.meta.env.BASE_URL}images/food/dish-hero.png`} alt="" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101110] via-[#101110]/90 to-[#101110]/30" />
        </div>
        <div className="mx-auto grid min-h-[570px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand-gold" />
              Made fresh in the Vaal
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              A seafood feast<br />worth <span className="text-brand-gold">staying in for.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
              Gather around generous seafood boils, buttery lobster and our famously creamy prawn mac. Freshly prepared and brought to your door.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 font-semibold text-white shadow-lg shadow-orange-950/25 transition hover:-translate-y-0.5 hover:bg-orange-600">
                Explore the menu <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/track" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">
                <MapPin className="h-4 w-4" /> Track an order
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75">
              <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-brand-gold text-brand-gold" /> Vaal-made favourites</span>
              <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-brand-gold" /> Prepared to order</span>
              <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-brand-gold" /> Local delivery</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] border border-white/15" />
            <img src={`${import.meta.env.BASE_URL}images/food/prawn-mac-n-cheese.png`} alt="Creamy Asante prawn mac and cheese" className="relative aspect-[4/3] w-full rounded-[1.7rem] object-cover shadow-2xl" />
            <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white p-4 text-brand-charcoal shadow-xl sm:left-8 sm:right-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.16em] text-brand-orange">Asante favourite</p>
                <p className="mt-1 font-display text-lg font-bold">Prawn Mac 'n' Cheese</p>
              </div>
              <Link to="/menu" aria-label="View Prawn Mac 'n' Cheese" className="grid h-11 w-11 place-items-center rounded-full bg-brand-charcoal text-white transition hover:bg-brand-orange">
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-brand-orange">Find your craving</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">What sounds good today?</h2>
          </div>
          <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-charcoal hover:text-brand-orange">
            See the full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {categories.map(category => (
            <Link key={category.category} to={`/menu?category=${encodeURIComponent(category.category)}`} className="group relative isolate min-h-64 overflow-hidden rounded-3xl bg-brand-charcoal">
              <img src={category.image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="flex h-full min-h-64 flex-col justify-end p-6 text-white">
                <p className="text-sm text-white/75">{category.detail}</p>
                <div className="mt-1 flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold">{category.title}</h3>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-brand-orange"><ArrowRight className="h-4 w-4" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-brand-orange">The crowd-pleasers</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">A few local legends</h2>
            </div>
            <Link to="/menu" className="hidden items-center gap-2 text-sm font-semibold hover:text-brand-orange sm:inline-flex">Browse everything <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(item => (
              <article key={item.id} className="overflow-hidden rounded-3xl border border-gray-100 bg-[#fbf8f3] transition hover:-translate-y-1 hover:shadow-xl">
                <Link to="/menu" className="block overflow-hidden">
                  <img src={resolveMenuImage(item.image)} alt={item.name} className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" />
                </Link>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[.15em] text-brand-orange">{item.category}</p>
                  <h3 className="mt-2 font-display text-xl font-bold">{item.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">{item.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500"><BadgeCheck className="h-4 w-4 text-green-700" /> Made to order</span>
                    <button onClick={() => addFeaturedItem(item)} className="inline-flex items-center gap-2 rounded-full bg-brand-charcoal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange">
                      <Plus className="h-4 w-4" /> {addedId === item.id ? 'Added' : 'Add to bag'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Link to="/menu" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 py-3 text-sm font-semibold sm:hidden">
            Browse the full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:py-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-brand-orange">Good food, no guesswork</p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">From our kitchen to your table.</h2>
          <p className="mt-4 leading-7 text-gray-600">Thoughtful portions, bold sauces and a local team that cares about getting your order right.</p>
          <Link to="/menu" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-orange hover:text-orange-700">Order your favourites <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, title: 'Made with care', text: 'Every order is prepared fresh, just for you.' },
            { icon: Clock3, title: 'Know what’s next', text: 'Follow order updates from kitchen to door.' },
            { icon: MapPin, title: 'Proudly local', text: 'Serving Vanderbijlpark and nearby areas.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-[#eee8df] bg-white p-5">
              <Icon className="h-6 w-6 text-brand-orange" />
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-5 mb-16 overflow-hidden rounded-[2rem] bg-brand-charcoal px-6 py-10 text-white sm:mx-8 sm:px-10 lg:mx-auto lg:max-w-7xl lg:px-14">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-brand-gold">Ready when you are</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Make tonight a little saucier.</h2>
            <p className="mt-2 text-white/70">Order online for local delivery across the Vaal.</p>
          </div>
          <Link to="/menu" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-orange px-6 py-3 font-semibold transition hover:bg-orange-600">Start your order <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}
