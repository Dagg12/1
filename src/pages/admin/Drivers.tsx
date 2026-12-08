import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock3, MapPin, Phone, Truck, UserRound } from 'lucide-react';
import { useOrders } from '../../contexts/OrderContext';

const demoDrivers = [
  { name: 'Sipho Dlamini', email: 'driver@demo.com', phone: '083 987 6543', area: 'Vanderbijlpark & nearby' },
];

export default function AdminDrivers() {
  const { orders, driverOnline, setDriverOnline } = useOrders();
  const activeOrders = orders.filter(order => order.driverEmail === 'driver@demo.com' && !['delivered', 'cancelled'].includes(order.status));
  const deliveredCount = orders.filter(order => order.driverEmail === 'driver@demo.com' && order.status === 'delivered').length;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-semibold text-brand-orange">FLEET</p><h1 className="mt-1 font-display text-3xl font-bold">Drivers</h1><p className="mt-1 text-sm text-gray-500">See driver availability and active delivery assignments.</p></div>
        <Link to="/admin/orders" className="inline-flex items-center gap-2 rounded-full bg-brand-charcoal px-5 py-3 text-sm font-semibold text-white hover:bg-brand-orange">Assign from orders <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { title: 'Online now', value: driverOnline ? 1 : 0, note: 'Available for assignments', icon: Check, color: 'bg-green-50 text-green-700' },
          { title: 'Active assignments', value: activeOrders.length, note: 'Orders currently in progress', icon: Truck, color: 'bg-orange-50 text-brand-orange' },
          { title: 'Completed deliveries', value: deliveredCount, note: 'Recorded in this demo', icon: Clock3, color: 'bg-blue-50 text-blue-700' },
        ].map(({ title, value, note, icon: Icon, color }) => <article key={title} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm text-gray-500">{title}</p><span className={`grid h-9 w-9 place-items-center rounded-xl ${color}`}><Icon className="h-4 w-4" /></span></div><p className="mt-3 text-2xl font-bold">{value}</p><p className="mt-1 text-xs text-gray-500">{note}</p></article>)}
      </div>
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-5"><div><h2 className="font-display text-xl font-bold">Team availability</h2><p className="mt-1 text-sm text-gray-500">Availability is shared with the driver portal.</p></div><UserRound className="h-5 w-5 text-brand-orange" /></div>
        <div className="divide-y divide-gray-100">
          {demoDrivers.map(driver => (
            <article key={driver.email} className="flex flex-col gap-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fbf8f3] font-display text-lg font-bold text-brand-charcoal">{driver.name.split(' ').map(part => part[0]).join('')}</span><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold">{driver.name}</h3><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${driverOnline ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}><span className={`h-1.5 w-1.5 rounded-full ${driverOnline ? 'bg-green-500' : 'bg-gray-400'}`} />{driverOnline ? 'Online' : 'Offline'}</span></div><p className="mt-1 text-sm text-gray-500">{driver.email}</p><p className="mt-1 inline-flex items-center gap-1.5 text-xs text-gray-400"><MapPin className="h-3.5 w-3.5" />{driver.area}</p></div></div>
              <div className="flex flex-wrap items-center gap-3"><span className="text-sm text-gray-500">{activeOrders.length} active job{activeOrders.length === 1 ? '' : 's'}</span><a href={`tel:${driver.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold hover:border-brand-orange hover:text-brand-orange"><Phone className="h-4 w-4" /> Call</a><button onClick={() => setDriverOnline(!driverOnline)} className={`rounded-full px-4 py-2 text-sm font-semibold ${driverOnline ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-green-600 text-white hover:bg-green-700'}`}>{driverOnline ? 'Set offline' : 'Set online'}</button></div>
            </article>
          ))}
        </div>
        <div className="rounded-xl bg-[#fbf8f3] p-4 text-sm text-gray-600"><strong className="text-brand-charcoal">Demo fleet:</strong> Add real driver profiles and permissions when connecting your backend. This prototype uses the included driver demo account.</div>
      </section>
    </div>
  );
}
