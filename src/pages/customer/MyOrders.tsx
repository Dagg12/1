import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, ShoppingBag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrderContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';

export default function MyOrders() {
  const { user } = useAuth();
  const { orders } = useOrders();
  const customerOrders = user ? orders.filter(order => order.customerEmail.toLowerCase() === user.email.toLowerCase()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) : [];
  const activeOrders = customerOrders.filter(order => !['delivered', 'cancelled'].includes(order.status));

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-brand-orange"><ShoppingBag className="h-7 w-7" /></div>
        <h1 className="mt-4 font-display text-3xl font-bold">Your orders, all in one place</h1>
        <p className="mt-2 text-sm leading-6 text-gray-500">Sign in to see orders placed with your account, or track a guest order using its reference.</p>
        <div className="mt-6 flex justify-center gap-3"><Link to="/login" className="rounded-full bg-brand-charcoal px-5 py-3 text-sm font-semibold text-white hover:bg-brand-orange">Sign in</Link><Link to="/track" className="rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold">Track an order</Link></div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-bold uppercase tracking-[.15em] text-brand-orange">Your Asante account</p><h1 className="mt-1 font-display text-3xl font-bold">My orders</h1><p className="mt-1 text-sm text-gray-500">Order updates and delivery details, together.</p></div>
        <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-brand-charcoal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-orange">Order again <ArrowRight className="h-4 w-4" /></Link>
      </div>
      {activeOrders.length > 0 && (
        <section className="mt-7 rounded-2xl bg-[#183c2b] p-5 text-white sm:p-6">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><PackageCheck className="h-5 w-5 text-brand-gold" /></span><div><p className="text-xs font-bold uppercase tracking-[.14em] text-white/60">On the move</p><h2 className="font-display text-xl font-bold">{activeOrders.length} order{activeOrders.length === 1 ? '' : 's'} in progress</h2></div></div>
          <div className="mt-4 flex flex-wrap gap-3">{activeOrders.map(order => <Link key={order.id} to={`/track/${order.id}`} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-charcoal hover:bg-brand-gold">{order.id} <ArrowRight className="h-4 w-4" /></Link>)}</div>
        </section>
      )}
      <div className="mt-6 space-y-4">
        {customerOrders.map(order => (
          <article key={order.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{formatDistanceToNow(new Date(order.createdAt), { addSuffix: true })}</p><h2 className="mt-1 text-lg font-bold">{order.id}</h2><p className="mt-1 text-sm text-gray-500">{order.items.map(item => `${item.quantity}× ${item.name}`).join(', ')}</p></div>
              <OrderStatusBadge status={order.status} />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
              <span className="text-sm text-gray-500">{order.address}</span>
              <Link to={`/track/${order.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:text-orange-700">Order details <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </article>
        ))}
        {customerOrders.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            <ShoppingBag className="mx-auto h-9 w-9 text-gray-300" />
            <h2 className="mt-3 font-semibold">No orders just yet</h2>
            <p className="mt-1 text-sm text-gray-500">Your first seafood feast will show up here.</p>
            <Link to="/menu" className="mt-5 inline-flex rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600">Explore the menu</Link>
          </div>
        )}
      </div>
    </div>
  );
}
