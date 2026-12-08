import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, CircleHelp, MapPin, PackageCheck, Search, Truck } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useOrders } from '../../contexts/OrderContext';
import type { Order, OrderStatus } from '../../contexts/OrderContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';

const progressSteps: { status: OrderStatus; title: string; detail: string }[] = [
  { status: 'pending', title: 'Order received', detail: 'The kitchen has your order.' },
  { status: 'preparing', title: 'Being prepared', detail: 'Freshly made by our kitchen team.' },
  { status: 'ready', title: 'Ready to go', detail: 'Your order is packed and ready.' },
  { status: 'out_for_delivery', title: 'Out for delivery', detail: 'Your driver is on the way.' },
  { status: 'delivered', title: 'Delivered', detail: 'Enjoy your Asante favourites.' },
];

function stepIndex(status: OrderStatus) {
  if (status === 'cancelled') return -1;
  if (status === 'picked_up') return 2;
  return progressSteps.findIndex(step => step.status === status);
}

export default function TrackOrder() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { orders } = useOrders();
  const [reference, setReference] = useState(orderId || '');
  const [searched, setSearched] = useState(Boolean(orderId));
  const [order, setOrder] = useState<Order | undefined>();

  useEffect(() => {
    setReference(orderId || '');
    setSearched(Boolean(orderId));
    if (orderId) setOrder(orders.find(item => item.id.toLowerCase() === orderId.toLowerCase()));
  }, [orderId, orders]);

  const trackOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const match = orders.find(item => item.id.toLowerCase() === reference.trim().toLowerCase());
    setOrder(match);
    setSearched(true);
    if (match) navigate(`/track/${match.id}`, { replace: true });
  };

  const currentStep = order ? stepIndex(order.status) : -1;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[.15em] text-brand-orange">Kitchen to doorstep</p>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Track your order</h1>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-gray-500">Enter your order reference to see its latest update. Signed-in customers can also find it in order history.</p>
      </div>
      <form onSubmit={trackOrder} className="mx-auto mt-7 flex max-w-xl gap-2 rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Order reference</span>
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input value={reference} onChange={event => setReference(event.target.value)} placeholder="e.g. AS-1042" className="w-full rounded-xl py-3 pl-10 pr-3 text-sm outline-none" />
        </label>
        <button type="submit" className="shrink-0 rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-orange">Track</button>
      </form>

      {searched && !order && (
        <div role="alert" className="mx-auto mt-5 flex max-w-xl items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <CircleHelp className="mt-0.5 h-4 w-4 shrink-0" />
          <p>We couldn’t find that reference in this demo. Check the code and try again, or <Link to="/orders" className="font-semibold underline">view your orders</Link>.</p>
        </div>
      )}

      {order && (
        <section className="mt-8 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 bg-[#183c2b] p-5 text-white sm:p-7">
            <div><p className="text-xs font-bold uppercase tracking-[.15em] text-white/60">Order reference</p><h2 className="mt-1 font-display text-2xl font-bold">{order.id}</h2><p className="mt-1 text-sm text-white/70">Placed {formatDistanceToNow(new Date(order.createdAt), { addSuffix: true })}</p></div>
            <OrderStatusBadge status={order.status} />
          </div>
          {order.status === 'cancelled' ? (
            <div className="p-6 text-sm text-gray-600">This order has been cancelled. Please contact Asante Eatery if you need help.</div>
          ) : (
            <div className="p-5 sm:p-7">
              <ol className="space-y-0">
                {progressSteps.map((step, index) => {
                  const complete = index <= currentStep;
                  const current = index === currentStep && order.status !== 'delivered';
                  return (
                    <li key={step.status} className="relative flex gap-4 pb-7 last:pb-0">
                      {index < progressSteps.length - 1 && <span className={`absolute left-[17px] top-9 h-[calc(100%-12px)] w-px ${index < currentStep ? 'bg-green-500' : 'bg-gray-200'}`} />}
                      <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full ${complete ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>{complete ? <Check className="h-4 w-4" /> : <span className="text-xs font-bold">{index + 1}</span>}</span>
                      <span className="min-w-0 flex-1 pt-0.5"><span className={`block text-sm font-bold ${complete ? 'text-brand-charcoal' : 'text-gray-400'}`}>{step.title}{current && <span className="ml-2 rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-green-700">Current</span>}</span><span className="mt-1 block text-sm text-gray-500">{step.detail}</span></span>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
          <div className="grid gap-5 border-t border-gray-100 bg-[#fbf8f3] p-5 sm:grid-cols-2 sm:p-6">
            <div className="flex gap-3"><PackageCheck className="mt-0.5 h-4 w-4 text-brand-orange" /><div><p className="text-xs font-bold uppercase tracking-wide text-gray-400">Order contents</p><p className="mt-1 text-sm font-medium">{order.items.map(item => `${item.quantity}× ${item.name}`).join(', ')}</p></div></div>
            <div className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand-orange" /><div><p className="text-xs font-bold uppercase tracking-wide text-gray-400">Delivery to</p><p className="mt-1 text-sm font-medium">{order.address}</p></div></div>
          </div>
        </section>
      )}
      {!order && !searched && (
        <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
          {[
            { icon: PackageCheck, label: 'Order confirmed', copy: 'We’ve got your order.' },
            { icon: Truck, label: 'Made & moving', copy: 'Follow every handoff.' },
            { icon: MapPin, label: 'At your door', copy: 'Ready to enjoy.' },
          ].map(({ icon: Icon, label, copy }) => <div key={label} className="rounded-2xl border border-gray-100 bg-white p-5 text-center"><Icon className="mx-auto h-5 w-5 text-brand-orange" /><p className="mt-3 text-sm font-bold">{label}</p><p className="mt-1 text-xs text-gray-500">{copy}</p></div>)}
        </div>
      )}
      <p className="mt-8 text-center text-xs text-gray-400">Demo tracking updates are simulated and saved in this browser.</p>
    </div>
  );
}
