import { useMemo, useState } from 'react';
import { Mail, MapPin, Search, Users } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useOrders } from '../../contexts/OrderContext';

export default function AdminCustomers() {
  const { orders } = useOrders();
  const [query, setQuery] = useState('');
  const customers = useMemo(() => {
    const grouped = new Map<string, { name: string; email: string; phone: string; orders: typeof orders }>();
    for (const order of orders) {
      const email = order.customerEmail.toLowerCase();
      const customer = grouped.get(email) || { name: order.customerName, email: order.customerEmail, phone: order.customerPhone, orders: [] };
      customer.orders.push(order);
      grouped.set(email, customer);
    }
    return [...grouped.values()]
      .filter(customer => `${customer.name} ${customer.email} ${customer.phone}`.toLowerCase().includes(query.trim().toLowerCase()))
      .sort((a, b) => b.orders[0].createdAt.localeCompare(a.orders[0].createdAt));
  }, [orders, query]);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div><p className="text-sm font-semibold text-brand-orange">COMMUNITY</p><h1 className="mt-1 font-display text-3xl font-bold">Customers</h1><p className="mt-1 text-sm text-gray-500">A privacy-conscious view of customers who have placed demo orders.</p></div>
      <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search name or email" className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-orange" /></div>
          <span className="inline-flex items-center gap-2 text-sm text-gray-500"><Users className="h-4 w-4 text-brand-orange" />{customers.length} customer{customers.length === 1 ? '' : 's'}</span>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead><tr className="border-y border-gray-100 text-[11px] font-bold uppercase tracking-[.12em] text-gray-400"><th className="py-3 pr-4">Customer</th><th className="py-3 pr-4">Orders</th><th className="py-3 pr-4">Last activity</th><th className="py-3 pr-4">Last delivery area</th><th className="py-3">Contact</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map(customer => {
                const latestOrder = customer.orders[0];
                return (
                  <tr key={customer.email} className="text-sm">
                    <td className="py-4 pr-4"><p className="font-semibold">{customer.name}</p><p className="mt-1 text-xs text-gray-500">{customer.email}</p></td>
                    <td className="py-4 pr-4"><span className="rounded-full bg-[#fbf8f3] px-3 py-1 text-xs font-bold">{customer.orders.length}</span></td>
                    <td className="py-4 pr-4 text-gray-500">{formatDistanceToNow(new Date(latestOrder.createdAt), { addSuffix: true })}</td>
                    <td className="py-4 pr-4"><span className="inline-flex items-center gap-1.5 text-gray-600"><MapPin className="h-3.5 w-3.5 text-brand-orange" />{latestOrder.address}</span></td>
                    <td className="py-4"><a href={`mailto:${customer.email}`} aria-label={`Email ${customer.name}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:underline"><Mail className="h-3.5 w-3.5" /> Email</a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {customers.length === 0 && <div className="py-12 text-center"><Users className="mx-auto h-8 w-8 text-gray-300" /><p className="mt-3 font-semibold">No customers found</p><p className="mt-1 text-sm text-gray-500">Try another search. New orders create customer entries here.</p></div>}
        </div>
      </section>
      <p className="text-center text-xs text-gray-400">Customer details are only shown here because this is a local demo workspace.</p>
    </div>
  );
}
