import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Clock3, DollarSign, ShoppingBag, Users, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useOrders } from '../../contexts/OrderContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import { useCatalog } from '../../contexts/CatalogContext';
import { formatPrice } from '../../data/menu';

export default function AdminDashboard() {
  const { orders, driverOnline } = useOrders();
  const { items } = useCatalog();
  const todayOrders = orders.filter(order => new Date(order.createdAt).toDateString() === new Date().toDateString());
  const activeOrders = orders.filter(order => !['delivered', 'cancelled'].includes(order.status));
  const customerCount = new Set(orders.map(order => order.customerEmail)).size;
  const todayRevenue = todayOrders.reduce((total, order) => total + order.total, 0);
  const stats = [
    { label: "Today's orders", value: todayOrders.length, note: `${activeOrders.length} still in progress`, icon: ShoppingBag, tone: 'bg-orange-50 text-brand-orange' },
    { label: "Today's sales", value: todayRevenue > 0 ? formatPrice(todayRevenue) : 'Not set', note: todayRevenue > 0 ? 'From today’s demo orders' : 'Set menu prices to calculate sales', icon: DollarSign, tone: 'bg-green-50 text-green-700' },
    { label: 'Active deliveries', value: activeOrders.length, note: `${items.filter(item => item.available).length} menu items available`, icon: Truck, tone: 'bg-violet-50 text-violet-700' },
    { label: 'Customers served', value: customerCount, note: 'Based on demo orders', icon: Users, tone: 'bg-blue-50 text-blue-700' },
  ];
  const pipeline = [
    { status: 'pending', label: 'New orders' },
    { status: 'preparing', label: 'In the kitchen' },
    { status: 'ready', label: 'Ready to dispatch' },
    { status: 'out_for_delivery', label: 'On the way' },
  ] as const;
  const maxCount = Math.max(1, ...pipeline.map(stage => orders.filter(order => order.status === stage.status).length));
  const recentOrders = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-orange">ASANTE EATERY · OPERATIONS</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-brand-charcoal">Good day, team</h1>
          <p className="mt-1 text-sm text-gray-500">A live view of today’s kitchen and delivery activity.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm">
          <span className={`h-2 w-2 rounded-full ${driverOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
          {driverOnline ? 'Driver online' : 'No drivers online'}
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon, tone }) => (
          <article key={label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-gray-500">{label}</span>
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-brand-charcoal">{value}</p>
            <p className="mt-1 text-xs text-gray-500">{note}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
        <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold">Order pipeline</h2>
              <p className="mt-1 text-sm text-gray-500">See where the active orders are right now.</p>
            </div>
            <Activity className="h-5 w-5 text-brand-orange" />
          </div>
          <div className="mt-7 space-y-5">
            {pipeline.map(({ status, label }) => {
              const count = orders.filter(order => order.status === status).length;
              return (
                <div key={status}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700">{label}</span>
                    <span className="font-bold text-brand-charcoal">{count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-brand-orange transition-all" style={{ width: `${(count / maxCount) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-between rounded-xl bg-[#fbf8f3] p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-brand-orange"><Clock3 className="h-4 w-4" /></span>
              <div><p className="text-sm font-semibold">Menu availability</p><p className="text-xs text-gray-500">{items.filter(item => item.available).length} of {items.length} dishes currently orderable.</p></div>
            </div>
            <ArrowDownRight className="h-4 w-4 text-gray-400" />
          </div>
        </article>

        <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between">
            <div><h2 className="font-display text-xl font-bold">Recent orders</h2><p className="mt-1 text-sm text-gray-500">Latest activity from your customers.</p></div>
            <Link to="/admin/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:text-orange-700">All orders <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-5 divide-y divide-gray-100">
            {recentOrders.map(order => (
              <Link key={order.id} to="/admin/orders" className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0 hover:bg-[#fcfbf8]">
                <div className="min-w-0">
                  <p className="font-semibold">{order.id} <span className="font-normal text-gray-400">· {order.customerName}</span></p>
                  <p className="mt-1 truncate text-xs text-gray-500">{order.items.map(item => `${item.quantity}× ${item.name}`).join(', ')}</p>
                </div>
                <OrderStatusBadge status={order.status} />
              </Link>
            ))}
            {recentOrders.length === 0 && <p className="py-8 text-center text-sm text-gray-500">Orders you receive will show up here.</p>}
          </div>
        </article>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-charcoal px-6 py-5 text-white">
        <div><p className="font-semibold">Keep service moving</p><p className="mt-1 text-sm text-white/60">Update menu availability or assign a driver from the workspace.</p></div>
        <div className="flex gap-2">
          <Link to="/admin/products" className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold transition hover:bg-white/20">Manage menu</Link>
          <Link to="/admin/orders" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-4 py-2 text-sm font-semibold transition hover:bg-orange-600">Open orders <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <p className="text-center text-xs text-gray-400">Demo workspace · updates are saved in this browser.</p>
    </div>
  );
}
