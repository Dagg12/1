import { useMemo, useState } from 'react';
import { Search, ShoppingBag, SlidersHorizontal, UserRound } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useOrders } from '../../contexts/OrderContext';
import type { OrderStatus } from '../../contexts/OrderContext';
import OrderStatusBadge, { orderStatusLabels } from '../../components/OrderStatusBadge';

const filters = ['All', 'pending', 'preparing', 'ready', 'picked_up', 'out_for_delivery', 'delivered', 'cancelled'] as const;
const statusChoices: OrderStatus[] = ['pending', 'preparing', 'ready', 'picked_up', 'out_for_delivery', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const { orders, updateOrderStatus, assignDriver } = useOrders();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const filteredOrders = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return [...orders]
      .filter(order => filter === 'All' || order.status === filter)
      .filter(order => !searchTerm || [order.id, order.customerName, order.customerEmail, order.address].some(value => value.toLowerCase().includes(searchTerm)))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [orders, query, filter]);

  const activeCount = orders.filter(order => !['delivered', 'cancelled'].includes(order.status)).length;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-orange">OPERATIONS</p>
          <h1 className="mt-1 font-display text-3xl font-bold">Orders</h1>
          <p className="mt-1 text-sm text-gray-500">Review incoming orders, coordinate the kitchen and dispatch deliveries.</p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm shadow-sm"><span className="font-bold">{activeCount}</span><span className="ml-2 text-gray-500">active orders</span></div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search order, customer or area" className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100" />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-gray-400" />
            {filters.map(status => (
              <button key={status} onClick={() => setFilter(status)} className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition ${filter === status ? 'bg-brand-charcoal text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
                {status === 'All' ? 'All orders' : orderStatusLabels[status]}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[880px] text-left">
            <thead>
              <tr className="border-y border-gray-100 text-[11px] font-bold uppercase tracking-[.12em] text-gray-400">
                <th className="py-3 pr-4">Order</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Items</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Driver</th>
                <th className="py-3">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map(order => (
                <tr key={order.id} className="align-top text-sm">
                  <td className="py-4 pr-4">
                    <p className="font-bold text-brand-charcoal">{order.id}</p>
                    <p className="mt-1 text-xs text-gray-500">{formatDistanceToNow(new Date(order.createdAt), { addSuffix: true })}</p>
                  </td>
                  <td className="py-4 pr-4">
                    <p className="font-semibold">{order.customerName}</p>
                    <p className="mt-1 text-xs text-gray-500">{order.address}</p>
                    <p className="mt-1 text-xs text-gray-400">{order.customerPhone}</p>
                  </td>
                  <td className="py-4 pr-4 text-gray-600">{order.items.map(item => <p key={item.id}>{item.quantity} × {item.name}</p>)}</td>
                  <td className="py-4 pr-4"><OrderStatusBadge status={order.status} /></td>
                  <td className="py-4 pr-4">
                    <select aria-label={`Assign driver for ${order.id}`} value={order.driverEmail || ''} onChange={event => assignDriver(order.id, event.target.value || null)} className="max-w-[170px] rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs font-medium outline-none focus:border-brand-orange">
                      <option value="">Unassigned</option>
                      <option value="driver@demo.com">Sipho Dlamini</option>
                    </select>
                  </td>
                  <td className="py-4">
                    <select aria-label={`Update status for ${order.id}`} value={order.status} onChange={event => updateOrderStatus(order.id, event.target.value as OrderStatus)} className="max-w-[170px] rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs font-medium outline-none focus:border-brand-orange">
                      {statusChoices.map(status => <option key={status} value={status}>{orderStatusLabels[status]}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredOrders.length === 0 && (
            <div className="py-14 text-center">
              <ShoppingBag className="mx-auto h-8 w-8 text-gray-300" />
              <p className="mt-3 font-semibold text-gray-700">No matching orders</p>
              <p className="mt-1 text-sm text-gray-500">Try another search or status filter.</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-xs text-gray-500">
          <span>Showing {filteredOrders.length} of {orders.length} orders</span>
          <span className="inline-flex items-center gap-1"><UserRound className="h-3.5 w-3.5" /> Demo orders are saved in this browser</span>
        </div>
      </div>
    </div>
  );
}
