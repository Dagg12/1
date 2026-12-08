import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import type { FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useOrders } from '../../contexts/OrderContext';
import { formatPrice, resolveMenuImage } from '../../data/menu';

export default function Checkout() {
  const { user } = useAuth();
  const { items, itemCount, clearCart } = useCart();
  const { createOrder } = useOrders();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  if (itemCount === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-brand-orange"><CheckCircle2 className="h-7 w-7" /></div>
        <h1 className="mt-4 font-display text-2xl font-bold">Your bag is ready when you are</h1>
        <p className="mt-2 text-sm text-gray-500">Add something delicious from the menu to start checkout.</p>
        <Link to="/menu" className="mt-6 inline-flex rounded-full bg-brand-charcoal px-5 py-3 text-sm font-semibold text-white hover:bg-brand-orange">Browse the menu</Link>
      </div>
    );
  }

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitted) return;
    const formData = new FormData(event.currentTarget);
    const order = createOrder({
      customerName: String(formData.get('name') || ''),
      customerEmail: String(formData.get('email') || ''),
      customerPhone: String(formData.get('phone') || ''),
      address: String(formData.get('address') || ''),
      paymentMethod: String(formData.get('payment') || 'Cash on delivery'),
      items: items.map(({ item, quantity }) => ({
        id: item.id,
        name: item.name,
        image: resolveMenuImage(item.image),
        quantity,
        price: item.price,
      })),
      total: items.reduce((total, entry) => total + entry.item.price * entry.quantity, 0),
    });
    setSubmitted(true);
    clearCart();
    navigate(`/track/${order.id}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-brand-orange"><ArrowLeft className="h-4 w-4" /> Back to bag</Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-bold uppercase tracking-[.15em] text-brand-orange">Almost there</p><h1 className="mt-1 font-display text-3xl font-bold">Delivery details</h1></div>
        <p className="inline-flex items-center gap-2 text-xs text-gray-500"><ShieldCheck className="h-4 w-4 text-green-700" /> Demo checkout · no payment is processed</p>
      </div>
      <form onSubmit={placeOrder} className="mt-7 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="space-y-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="font-display text-xl font-bold">Who’s receiving the order?</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-gray-700">Full name
                <input required name="name" defaultValue={user?.name || ''} autoComplete="name" className="mt-2 w-full rounded-xl border border-gray-200 px-3.5 py-3 font-normal outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100" placeholder="Your name" />
              </label>
              <label className="text-sm font-semibold text-gray-700">Mobile number
                <input required name="phone" defaultValue={user?.phone || ''} autoComplete="tel" className="mt-2 w-full rounded-xl border border-gray-200 px-3.5 py-3 font-normal outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100" placeholder="e.g. 082 123 4567" />
              </label>
              <label className="text-sm font-semibold text-gray-700 sm:col-span-2">Email address
                <input required type="email" name="email" defaultValue={user?.email || ''} autoComplete="email" className="mt-2 w-full rounded-xl border border-gray-200 px-3.5 py-3 font-normal outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100" placeholder="you@example.com" />
              </label>
            </div>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="font-display text-xl font-bold">Where should we bring it?</h2>
            <label className="mt-5 block text-sm font-semibold text-gray-700">Delivery address
              <span className="relative mt-2 block"><MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-orange" /><input required name="address" autoComplete="street-address" className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3.5 font-normal outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100" placeholder="Street address, suburb, city" /></span>
            </label>
            <p className="mt-2 text-xs text-gray-500">Currently serving Vanderbijlpark and nearby Vaal areas.</p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="font-display text-xl font-bold">Payment preference</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {['Cash on delivery', 'Card on delivery'].map((method, index) => (
                <label key={method} className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 transition has-[:checked]:border-brand-orange has-[:checked]:bg-orange-50">
                  <input type="radio" name="payment" value={method} defaultChecked={index === 0} className="accent-[#f47b20]" />
                  <span className="text-sm font-semibold">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </section>
        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:sticky lg:top-28">
          <h2 className="font-display text-xl font-bold">Your order</h2>
          <p className="mt-1 text-sm text-gray-500">{itemCount} item{itemCount === 1 ? '' : 's'}</p>
          <div className="mt-5 space-y-4 border-y border-gray-100 py-4">
            {items.map(({ item, quantity }) => (
              <div key={item.id} className="flex gap-3">
                <img src={resolveMenuImage(item.image)} alt="" className="h-14 w-14 rounded-lg object-cover" />
                <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.name}</p><p className="mt-1 text-xs text-gray-500">Qty {quantity}</p></div>
                <span className="text-xs font-semibold text-gray-500">{formatPrice(item.price * quantity)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 py-4 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-semibold">{formatPrice(items.reduce((total, entry) => total + entry.item.price * entry.quantity, 0))}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Delivery</span><span className="text-xs text-gray-500">Confirmed by the team</span></div>
          </div>
          <div className="flex justify-between border-t border-gray-100 pt-4 font-bold"><span>Total</span><span className="text-brand-orange">{formatPrice(items.reduce((total, entry) => total + entry.item.price * entry.quantity, 0))}</span></div>
          <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">Prices and delivery fees are demo placeholders. Your order is recorded locally for this prototype.</p>
          <button type="submit" disabled={submitted} className="mt-5 w-full rounded-full bg-brand-orange px-5 py-3.5 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60">Place demo order</button>
        </aside>
      </form>
    </div>
  );
}
