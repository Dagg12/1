import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock3, MapPin, PackageCheck, Phone, Power, Truck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrderContext';
import type { Order, OrderStatus } from '../../contexts/OrderContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';

function getNextStep(status: OrderStatus): { label: string; next: OrderStatus } | null {
  if (status === 'ready') return { label: 'Confirm pickup', next: 'picked_up' };
  if (status === 'picked_up') return { label: 'Start delivery', next: 'out_for_delivery' };
  if (status === 'out_for_delivery') return { label: 'Mark delivered', next: 'delivered' };
  return null;
}

function sortByDeliveryPriority(a: Order, b: Order) {
  const priority: Record<OrderStatus, number> = {
    ready: 0,
    picked_up: 1,
    out_for_delivery: 2,
    preparing: 3,
    pending: 4,
    delivered: 5,
    cancelled: 6,
  };
  return priority[a.status] - priority[b.status] || a.createdAt.localeCompare(b.createdAt);
}

export default function DriverDashboard() {
  const { user } = useAuth();
  const { orders, driverOnline, setDriverOnline, updateOrderStatus } = useOrders();
  const myOrders = orders.filter(order => order.driverEmail === user?.email);
  const activeOrders = myOrders
    .filter(order => !['delivered', 'cancelled'].includes(order.status))
    .sort(sortByDeliveryPriority);
  const completedToday = myOrders.filter(order =>
    order.status === 'delivered' &&
    new Date(order.createdAt).toDateString() === new Date().toDateString()
  ).length;

  const stats = [
    { label: 'Active deliveries', value: activeOrders.length, icon: PackageCheck, tone: 'bg-violet-50 text-violet-700' },
    { label: 'Completed today', value: completedToday, icon: Check, tone: 'bg-green-50 text-green-700' },
    { label: 'Shift status', value: driverOnline ? 'Online' : 'Offline', icon: Clock3, tone: driverOnline ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-7 sm:space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-orange">Driver workspace</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-charcoal sm:text-4xl">Your shift, at a glance</h1>
          <p className="mt-2 text-sm text-gray-500 sm:text-base">Manage your availability and keep each delivery moving.</p>
        </div>
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold ${driverOnline ? 'bg-green-50 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
          <span className={`h-2 w-2 rounded-full ${driverOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
          {driverOnline ? 'Available for assignments' : 'Not receiving assignments'}
        </span>
      </div>

      <section className="relative overflow-hidden rounded-[28px] bg-[#183c2b] p-6 text-white shadow-lg shadow-emerald-950/10 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[32px] border-white/[.04]" />
        <div className="relative flex items-start gap-4 sm:gap-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 sm:h-14 sm:w-14">
            <Truck className="h-6 w-6 text-brand-gold sm:h-7 sm:w-7" />
          </span>
          <div className="max-w-2xl">
            <p className="text-sm text-white/65">Welcome back, {user?.name.split(' ')[0]}</p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              {driverOnline ? 'Ready when you are.' : 'Taking a break?'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              {driverOnline
                ? 'You’re available for new assignments. Switch off availability whenever you need a break.'
                : 'You won’t receive new assignments while offline. Your current deliveries are still listed below.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDriverOnline(!driverOnline)}
          aria-pressed={driverOnline}
          className={`relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto lg:mt-0 ${driverOnline ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-brand-orange text-white hover:bg-orange-600'}`}
        >
          <Power className="h-4 w-4" />
          {driverOnline ? 'Go offline' : 'Go online'}
        </button>
      </section>

      <section aria-label="Shift summary" className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <article key={label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-gray-500">{label}</p>
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-brand-charcoal">{value}</p>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-brand-orange">Your route</p>
            <h2 className="mt-1 font-display text-2xl font-bold">Active deliveries</h2>
          </div>
          <Link to="/driver/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:text-orange-700">
            View delivery history <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {activeOrders.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {activeOrders.map(order => {
              const next = getNextStep(order.status);
              return (
                <article key={order.id} className="flex min-w-0 flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-brand-orange"><PackageCheck className="h-5 w-5" /></span>
                      <div><p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Order</p><h3 className="mt-0.5 font-bold">{order.id}</h3></div>
                    </div>
                    <OrderStatusBadge status={order.status} />
                  </div>

                  <div className="grid flex-1 gap-4 py-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Customer</p>
                      <p className="mt-1 truncate font-semibold">{order.customerName}</p>
                      <a href={`tel:${order.customerPhone.replace(/\s/g, '')}`} className="mt-1 inline-flex items-center gap-1.5 text-sm text-brand-orange hover:underline">
                        <Phone className="h-3.5 w-3.5" />{order.customerPhone}
                      </a>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Drop-off</p>
                      <p className="mt-1 flex items-start gap-1.5 text-sm font-medium leading-5 text-gray-700">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                        <span className="break-words">{order.address}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">Order contents</p>
                      <p className="mt-1 break-words text-sm text-gray-700">{order.items.map(item => `${item.quantity}× ${item.name}`).join(', ')}</p>
                    </div>
                    {next ? (
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, next.next)}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-charcoal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                      >
                        {next.label}<ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
                        <Clock3 className="h-3.5 w-3.5" />Waiting for kitchen
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
            <PackageCheck className="mx-auto h-9 w-9 text-gray-300" />
            <h3 className="mt-3 font-semibold">No active deliveries</h3>
            <p className="mt-1 text-sm text-gray-500">New assignments from the restaurant will appear here.</p>
          </div>
        )}
      </section>

      <p className="text-center text-xs text-gray-400">Demo mode · delivery updates are shared with the restaurant workspace in this browser.</p>
    </div>
  );
}
