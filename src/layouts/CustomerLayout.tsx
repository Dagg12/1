import { Link, Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { ArrowRight, MapPin, Menu as MenuIcon, ShoppingBag, UserRound, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/track', label: 'Track order' },
  { to: '/orders', label: 'My orders' },
];

export default function CustomerLayout() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf8f3]">
      <div className="bg-brand-charcoal px-4 py-2 text-center text-xs font-medium tracking-wide text-white/85">
        <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-brand-gold" /> Serving Vanderbijlpark and the Vaal</span>
      </div>
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Asante Eatery home">
            <img src={`${import.meta.env.BASE_URL}logo/icon.svg`} alt="" className="h-11 w-11" />
            <span>
              <span className="block font-display text-lg font-bold leading-tight text-brand-charcoal">Asante Eatery</span>
              <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[.16em] text-brand-orange sm:block">Saucy. Cheesy. Irresistible.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navigation.map(item => (
              <Link key={item.to} to={item.to} className={`text-sm font-semibold transition hover:text-brand-orange ${location.pathname === item.to ? 'text-brand-orange' : 'text-gray-600'}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {user ? (
              <div className="hidden items-center gap-3 sm:flex">
                <Link to="/account" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-brand-orange">
                  <UserRound className="h-4 w-4" /> {user.name.split(' ')[0]}
                </Link>
                <button onClick={logout} className="text-xs font-medium text-gray-500 hover:text-brand-orange">Log out</button>
              </div>
            ) : (
              <Link to="/login" className="hidden rounded-full px-3 py-2 text-sm font-semibold text-gray-700 hover:text-brand-orange sm:inline-flex">Sign in</Link>
            )}
            <Link to="/cart" aria-label={`Shopping bag, ${itemCount} items`} className="relative inline-flex h-11 items-center gap-2 rounded-full bg-brand-charcoal px-4 text-sm font-semibold text-white transition hover:bg-brand-orange">
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-gold px-1 text-[11px] font-bold text-brand-charcoal">{itemCount}</span>
            </Link>
            <button type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-gray-200 text-brand-charcoal md:hidden">
              {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="border-t border-gray-100 bg-white px-5 py-3 md:hidden">
            {navigation.map(item => (
              <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className={`block border-b border-gray-100 py-3 text-sm font-semibold last:border-0 ${location.pathname === item.to ? 'text-brand-orange' : 'text-gray-700'}`}>
                {item.label}
              </Link>
            ))}
            {user ? (
              <Link to="/account" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-semibold text-gray-700">My account</Link>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-semibold text-gray-700">Sign in</Link>
            )}
          </nav>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="bg-[#171817] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.3fr_.8fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={`${import.meta.env.BASE_URL}logo/icon.svg`} alt="" className="h-10 w-10" />
              <span className="font-display text-xl font-bold">Asante Eatery</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">Seafood feasts, comfort-food favourites and local hospitality, prepared fresh in the Vaal.</p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/75"><MapPin className="h-4 w-4 text-brand-gold" /> CE1, Vanderbijlpark, Gauteng</p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.14em] text-white/50">Explore</h2>
            <div className="mt-4 grid gap-3 text-sm text-white/80">
              <Link to="/menu" className="hover:text-brand-gold">Our menu</Link>
              <Link to="/orders" className="hover:text-brand-gold">Order history</Link>
              <Link to="/track" className="hover:text-brand-gold">Track an order</Link>
              <Link to="/account" className="hover:text-brand-gold">My account</Link>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.14em] text-white/50">Let’s talk food</h2>
            <p className="mt-4 text-sm text-white/80">WhatsApp: 068 231 1109</p>
            <a href="https://wa.me/27682311109" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:text-white">Message the team <ArrowRight className="h-4 w-4" /></a>
            <p className="mt-3 text-sm text-white/60">@asante_eatery</p>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-white/45">
          © {new Date().getFullYear()} Asante Eatery. Local demo store — prices and delivery fees are not configured.
        </div>
      </footer>
    </div>
  );
}
