import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, PackageCheck, Phone, UserRound } from 'lucide-react';
import { useOrders } from '../../contexts/OrderContext';

export default function Account() {
  const { user } = useAuth();
  const { orders } = useOrders();
  const myOrders = user ? orders.filter(order => order.customerEmail.toLowerCase() === user.email.toLowerCase()) : [];
  const activeOrders = myOrders.filter(order => !['delivered', 'cancelled'].includes(order.status));
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-bold mb-4">Account</h1>
        <Link to="/login" className="text-brand-orange">Sign in</Link>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
      <p className="text-sm font-bold uppercase tracking-[.15em] text-brand-orange">Your Asante account</p>
      <h1 className="mt-1 font-display text-3xl font-bold">Welcome, {user.name.split(' ')[0]}</h1>
      <p className="mt-1 text-sm text-gray-500">Your profile and recent orders, in one place.</p>
      <div className="mt-7 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-5"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-brand-orange"><UserRound className="h-6 w-6" /></span><div><h2 className="font-display text-xl font-bold">{user.name}</h2><p className="text-sm text-gray-500">Customer account</p></div></div>
          <div className="mt-5 space-y-4 text-sm">
            <p className="flex items-center gap-3"><Mail className="h-4 w-4 text-gray-400" />{user.email}</p>
            <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-gray-400" />{user.phone || 'Phone not added'}</p>
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-gray-400" />Vanderbijlpark delivery area</p>
          </div>
          <Link to="/orders" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:text-orange-700">View order history <ArrowRight className="h-4 w-4" /></Link>
        </section>
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3"><div><h2 className="font-display text-xl font-bold">Your order activity</h2><p className="mt-1 text-sm text-gray-500">A quick snapshot of your Asante orders.</p></div><PackageCheck className="h-5 w-5 text-brand-orange" /></div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#fbf8f3] p-4"><p className="text-xs font-medium text-gray-500">Total orders</p><p className="mt-1 text-2xl font-bold">{myOrders.length}</p></div>
            <div className="rounded-xl bg-[#fbf8f3] p-4"><p className="text-xs font-medium text-gray-500">In progress</p><p className="mt-1 text-2xl font-bold">{activeOrders.length}</p></div>
          </div>
          <div className="mt-5 space-y-3">
            {myOrders.slice(0, 3).map(order => (
              <Link key={order.id} to={`/track/${order.id}`} className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-orange-200">
                <span><span className="block text-sm font-semibold">{order.id}</span><span className="mt-0.5 block text-xs text-gray-500">{order.items.map(item => `${item.quantity}× ${item.name}`).join(', ')}</span></span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-orange" />
              </Link>
            ))}
            {myOrders.length === 0 && <p className="rounded-xl bg-[#fbf8f3] p-4 text-sm text-gray-500">Place your first order and updates will show here.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
