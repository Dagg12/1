import { useState } from 'react';
import { Check, Clock3, MapPin, PackageCheck, Phone, Truck } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrderContext';
import type { OrderStatus } from '../../contexts/OrderContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';

type DeliveryFilter = 'active' | 'completed';

function getNextStep(status: OrderStatus): { label: string; next: OrderStatus } | null {
  if (status === 'ready') return { label: 'Confirm pickup', next: 'picked_up' };
  if (status === 'picked_up') return { label: 'Start delivery', next: 'out_for_delivery' };
  if (status === 'out_for_delivery') return { label: 'Mark delivered', next: 'delivered' };
  return null;
}

export default function DriverOrders() {
  const { user } = useAuth();
  const { orders, updateOrderStatus } = useOrders();
  const [filter, setFilter] = useState<DeliveryFilter>('active');
  const assignedOrders = orders.filter(order => order.driverEmail === user?.email);
  const visibleOrders = assignedOrders
    .filter(order => filter === 'active' ? !['delivered', 'cancelled'].includes(order.status) : ['delivered', 'cancelled'].includes(order.status))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-semibold text-brand-orange">YOUR ROUTE</p><h1 className="mt-1 font-display text-3xl font-bold">My deliveries</h1><p className="mt-1 text-sm text-gray-500">The latest status is shared with the Asante team.</p></div>
        <div className="inline-flex rounded-full bg-gray-100 p-1">
          {(['active', 'completed'] as const).map(value => (
            <button key={value} onClick={() => setFilter(value)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${filter === value ? 'bg-white text-brand-charcoal shadow-sm' : 'text-gray-500'}`}>
              {value} <span className="ml-1 text-xs text-gray-400">{assignedOrders.filter(order => value === 'active' ? !['delivered', 'cancelled'].includes(order.status) : ['delivered', 'cancelled'].includes(order.status)).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visibleOrders.map(order => {
          const next = getNextStep(order.status);
          return (
            <article key={order.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-brand-orange"><Truck className="h-5 w-5" /></span><div><h2 className="font-bold">{order.id}</h2><p className="text-xs text-gray-500">{formatDistanceToNow(new Date(order.createdAt), { addSuffix: true })}</p></div></div>
                <OrderStatusBadge status={order.status} />
              </div>
              <div className="grid gap-5 py-5 sm:grid-cols-2">
                <div className="flex gap-3"><span className="mt-0.5 text-brand-orange"><PackageCheck className="h-4 w-4" /></span><div><p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Customer</p><p className="mt-1 font-semibold">{order.customerName}</p><p className="mt-1 text-sm text-gray-500">{order.items.map(item => `${item.quantity}× ${item.name}`).join(', ')}</p></div></div>
                <div className="flex gap-3"><span className="mt-0.5 text-brand-orange"><MapPin className="h-4 w-4" /></span><div><p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Drop-off address</p><p className="mt-1 font-semibold">{order.address}</p><a href={`tel:${order.customerPhone.replace(/\s/g, '')}`} className="mt-1 inline-flex items-center gap-1 text-sm text-brand-orange hover:underline"><Phone className="h-3.5 w-3.5" />{order.customerPhone}</a></div></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                <span className="inline-flex items-center gap-2 text-xs text-gray-500"><Clock3 className="h-4 w-4" /> {order.paymentMethod}</span>
                {next && <button onClick={() => updateOrderStatus(order.id, next.next)} className="inline-flex items-center gap-2 rounded-full bg-brand-charcoal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange">{next.label} <Check className="h-4 w-4" /></button>}
              </div>
            </article>
          );
        })}
        {visibleOrders.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            <PackageCheck className="mx-auto h-9 w-9 text-gray-300" />
            <h2 className="mt-3 font-semibold">{filter === 'active' ? 'No active deliveries' : 'No completed deliveries yet'}</h2>
            <p className="mt-1 text-sm text-gray-500">{filter === 'active' ? 'New assignments from the restaurant will appear here.' : 'Delivered orders will be kept here for your records.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}
