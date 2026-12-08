import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'picked_up' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface OrderLine {
  id: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  paymentMethod: string;
  items: OrderLine[];
  total: number;
  status: OrderStatus;
  driverEmail: string | null;
}

interface NewOrder {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  paymentMethod: string;
  items: OrderLine[];
  total: number;
}

interface OrderContextValue {
  orders: Order[];
  driverOnline: boolean;
  createOrder: (data: NewOrder) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  assignDriver: (id: string, email: string | null) => void;
  setDriverOnline: (online: boolean) => void;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);
const ORDERS_KEY = 'asante_orders';
const DRIVER_STATUS_KEY = 'asante_driver_online';

const demoOrders: Order[] = [
  {
    id: 'AS-1042',
    createdAt: new Date(Date.now() - 18 * 60_000).toISOString(),
    customerName: 'Thabo Molefe',
    customerEmail: 'customer@demo.com',
    customerPhone: '082 123 4567',
    address: 'CE1, Vanderbijlpark',
    paymentMethod: 'Cash on delivery',
    items: [{ id: 'prawn-mac', name: "Prawn Mac 'n' Cheese", image: '/images/food/prawn-mac-n-cheese.png', quantity: 2, price: 0 }],
    total: 0,
    status: 'preparing',
    driverEmail: null,
  },
  {
    id: 'AS-1041',
    createdAt: new Date(Date.now() - 42 * 60_000).toISOString(),
    customerName: 'Lerato Khumalo',
    customerEmail: 'lerato@example.com',
    customerPhone: '082 444 0198',
    address: 'Bedworth Park, Vanderbijlpark',
    paymentMethod: 'Card on delivery',
    items: [{ id: 'seafood-boil', name: 'Seafood Boil Platter for One', image: '/images/food/seafood-boil-platter.png', quantity: 1, price: 0 }],
    total: 0,
    status: 'ready',
    driverEmail: 'driver@demo.com',
  },
  {
    id: 'AS-1040',
    createdAt: new Date(Date.now() - 95 * 60_000).toISOString(),
    customerName: 'Johan Pretorius',
    customerEmail: 'johan@example.com',
    customerPhone: '083 555 0214',
    address: 'Vereeniging, Gauteng',
    paymentMethod: 'Cash on delivery',
    items: [{ id: 'lobster-1', name: 'Lobster Boil Platter for One', image: '/images/food/lobster-for-1.png', quantity: 1, price: 0 }],
    total: 0,
    status: 'out_for_delivery',
    driverEmail: 'driver@demo.com',
  },
];

function readOrders(): Order[] {
  try {
    const saved = localStorage.getItem(ORDERS_KEY);
    if (!saved) return demoOrders;
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter((order): order is Order =>
      !!order && typeof order === 'object' && typeof (order as Order).id === 'string' &&
      Array.isArray((order as Order).items)
    ) : demoOrders;
  } catch (error) {
    console.error('Could not read saved demo orders; loading sample orders instead.', error);
    return demoOrders;
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(readOrders);
  const [driverOnline, setDriverOnlineState] = useState(() => localStorage.getItem(DRIVER_STATUS_KEY) !== 'false');

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const createOrder = (data: NewOrder) => {
    const order: Order = {
      ...data,
      id: `AS-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
      driverEmail: null,
    };
    setOrders(previous => [order, ...previous]);
    return order;
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(previous => previous.map(order => order.id === id ? { ...order, status } : order));
  };

  const assignDriver = (id: string, email: string | null) => {
    setOrders(previous => previous.map(order => order.id === id ? { ...order, driverEmail: email } : order));
  };

  const setDriverOnline = (online: boolean) => {
    setDriverOnlineState(online);
    localStorage.setItem(DRIVER_STATUS_KEY, String(online));
  };

  return (
    <OrderContext.Provider value={{ orders, driverOnline, createOrder, updateOrderStatus, assignDriver, setDriverOnline }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrders must be used within OrderProvider');
  return context;
}
