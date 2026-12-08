import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { formatPrice, resolveMenuImage } from '../../data/menu';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">Add some delicious seafood to get started.</p>
        <Link to="/menu" className="inline-block bg-brand-orange text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold mb-8">Your Cart</h1>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {items.map(({ item, quantity }) => (
          <div key={item.id} className="flex gap-4 p-4 border-b last:border-0">
            <img src={resolveMenuImage(item.image)} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500">{formatPrice(item.price)} each</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center border rounded-full">
                  <button onClick={() => updateQuantity(item.id, quantity - 1)} className="p-1"><Minus className="w-3.5 h-3.5" /></button>
                  <span className="px-2 text-sm">{quantity}</span>
                  <button onClick={() => updateQuantity(item.id, quantity + 1)} className="p-1"><Plus className="w-3.5 h-3.5" /></button>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-red-500 text-sm flex items-center gap-1">
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
            <div className="font-semibold">{formatPrice(item.price * quantity)}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between mb-2 text-sm text-gray-600">
          <span>Delivery fee</span>
          <span>Configured by admin</span>
        </div>
        <div className="border-t pt-3 flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-brand-orange">{formatPrice(subtotal)}</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">Items without a configured price are shown as “Price pending” in this demo.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/menu" className="flex-1 text-center border border-gray-300 py-3 rounded-full font-medium hover:bg-gray-50">
            Continue Shopping
          </Link>
          <Link to="/checkout" className="flex-1 text-center bg-brand-orange text-white py-3 rounded-full font-medium hover:bg-orange-600">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
