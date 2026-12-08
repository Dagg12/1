import { useState } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BarChart3, ChevronRight, LayoutDashboard, LogOut, Menu, Settings, ShoppingBag, Truck, Utensils, Users, X } from 'lucide-react';

const links = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/products', label: 'Menu & products', icon: Utensils },
  { to: '/admin/drivers', label: 'Drivers', icon: Truck },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { user, isAdmin, loading, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  if (loading) return <div className="grid min-h-screen place-items-center text-sm text-gray-500">Loading admin workspace…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  const currentPage = links.find(link => link.to === location.pathname)?.label || 'Overview';

  return (
    <div className="min-h-screen bg-[#f5f5f3] lg:flex">
      {sidebarOpen && <button aria-label="Close navigation" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#171817] text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <Link to="/admin" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
            <img src={`${import.meta.env.BASE_URL}logo/icon.svg`} alt="" className="h-10 w-10" />
            <span><span className="block font-display text-lg font-bold">Asante Eatery</span><span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[.15em] text-brand-gold">Management</span></span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} aria-label="Close navigation" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 hover:bg-white/10 lg:hidden"><X className="h-5 w-5" /></button>
        </div>
        <div className="px-5 pt-6"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-white/35">Workspace</p></div>
        <nav className="flex-1 space-y-1 px-3 py-3">
          {links.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link key={to} to={to} onClick={() => setSidebarOpen(false)}               className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition ${active ? 'bg-brand-orange text-white shadow-lg shadow-orange-950/20' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}>
                <span className="flex items-center gap-3"><Icon className="h-[18px] w-[18px]" />{label}</span>
                {active && <ChevronRight className="h-4 w-4" />}
              </Link>
            );
          })}
        </nav>
        <div className="m-4 rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-brand-gold text-sm font-bold text-brand-charcoal">{user.name.split(' ').map(part => part[0]).join('').slice(0, 2)}</span><div className="min-w-0"><p className="truncate text-sm font-semibold">{user.name}</p><p className="text-xs text-white/45">Administrator</p></div></div>
          <button onClick={logout} className="mt-4 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"><LogOut className="h-4 w-4" /> Sign out</button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur sm:px-7">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} aria-label="Open navigation" className="grid h-10 w-10 place-items-center rounded-xl border border-gray-200 text-gray-600 lg:hidden"><Menu className="h-5 w-5" /></button>
            <div><p className="text-xs font-medium text-gray-400">Admin workspace</p><p className="font-semibold">{currentPage}</p></div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500"><BarChart3 className="h-4 w-4 text-brand-orange" /><span className="hidden sm:inline">Demo data · local to this browser</span></div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
