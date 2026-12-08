import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useOrders } from '../contexts/OrderContext';
import { LogOut, PackageCheck, Truck } from 'lucide-react';

export default function DriverLayout() {
  const { user, isDriver, loading, logout } = useAuth();
  const { driverOnline } = useOrders();
  const location = useLocation();
  if (loading) return <div className="grid min-h-screen place-items-center text-sm text-gray-500">Loading driver workspace…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!isDriver) return <Navigate to="/" replace />;

  const navigation = [
    { to: '/driver', label: 'Dashboard', icon: Truck },
    { to: '/driver/orders', label: 'My deliveries', icon: PackageCheck },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f5f3]">
      <header className="bg-[#171817] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <Link to="/driver" className="flex items-center gap-3"><img src={`${import.meta.env.BASE_URL}logo/icon.svg`} alt="" className="h-10 w-10" /><span><span className="block font-display text-lg font-bold">Asante Eatery</span><span className="text-xs text-white/55">Driver workspace</span></span></Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-white/75 sm:inline">{user.name}</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold"><span className={`h-2 w-2 rounded-full ${driverOnline ? 'bg-green-400' : 'bg-gray-400'}`} />{driverOnline ? 'Online' : 'Offline'}</span>
            <button onClick={logout} aria-label="Sign out" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"><LogOut className="h-4 w-4" /></button>
          </div>
        </div>
      </header>
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl gap-2 px-4 sm:px-8">
          {navigation.map(({ to, label, icon: Icon }) => <Link key={to} to={to} className={`inline-flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold transition ${location.pathname === to ? 'border-brand-orange text-brand-orange' : 'border-transparent text-gray-500 hover:text-brand-charcoal'}`}><Icon className="h-4 w-4" />{label}</Link>)}
        </div>
      </nav>
      <main className="mx-auto w-full max-w-7xl flex-1 p-4 py-7 sm:px-8"><Outlet /></main>
      <footer className="border-t border-gray-200 bg-white px-4 py-4 text-center text-xs text-gray-400">Delivery progress is shared with Asante Eatery · Demo workspace</footer>
    </div>
  );
}
