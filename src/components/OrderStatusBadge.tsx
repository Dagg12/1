import type { OrderStatus } from '../contexts/OrderContext';

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: 'New',
  preparing: 'Preparing',
  ready: 'Ready for pickup',
  picked_up: 'Picked up',
  out_for_delivery: 'On the way',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const orderStatusClasses: Record<OrderStatus, string> = {
  pending: 'bg-blue-50 text-blue-700 ring-blue-200',
  preparing: 'bg-amber-50 text-amber-800 ring-amber-200',
  ready: 'bg-violet-50 text-violet-700 ring-violet-200',
  picked_up: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  out_for_delivery: 'bg-orange-50 text-orange-800 ring-orange-200',
  delivered: 'bg-green-50 text-green-700 ring-green-200',
  cancelled: 'bg-gray-100 text-gray-600 ring-gray-200',
};

export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${orderStatusClasses[status]}`}>
      {orderStatusLabels[status]}
    </span>
  );
}
