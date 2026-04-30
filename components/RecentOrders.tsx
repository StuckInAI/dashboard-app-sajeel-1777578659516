import { CheckCircle, Clock, XCircle, Truck } from 'lucide-react';

type OrderStatus = 'Delivered' | 'Pending' | 'Cancelled' | 'Shipped';

const statusConfig: Record<OrderStatus, { icon: React.ElementType; color: string; bg: string }> = {
  Delivered: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  Pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  Cancelled: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
  Shipped: { icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
};

const orders = [
  { id: '#ORD-8821', customer: 'Alice Johnson', product: 'Pro Plan', amount: '$299.00', status: 'Delivered' as OrderStatus, date: 'Jul 12' },
  { id: '#ORD-8820', customer: 'Bob Martinez', product: 'Starter Kit', amount: '$49.00', status: 'Shipped' as OrderStatus, date: 'Jul 12' },
  { id: '#ORD-8819', customer: 'Carol White', product: 'Enterprise', amount: '$899.00', status: 'Pending' as OrderStatus, date: 'Jul 11' },
  { id: '#ORD-8818', customer: 'David Kim', product: 'Pro Plan', amount: '$299.00', status: 'Delivered' as OrderStatus, date: 'Jul 11' },
  { id: '#ORD-8817', customer: 'Eva Chen', product: 'Add-on Pack', amount: '$79.00', status: 'Cancelled' as OrderStatus, date: 'Jul 10' },
  { id: '#ORD-8816', customer: 'Frank Lee', product: 'Starter Kit', amount: '$49.00', status: 'Delivered' as OrderStatus, date: 'Jul 10' },
];

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
        <div>
          <h2 className="text-base font-bold text-gray-900">Recent Orders</h2>
          <p className="text-sm text-gray-400 mt-0.5">Latest 6 transactions</p>
        </div>
        <button className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors">
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Product</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orders.map((order) => {
              const config = statusConfig[order.status];
              const Icon = config.icon;
              return (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium text-gray-700">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {order.customer.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{order.customer}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{order.product}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{order.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
                      <Icon size={12} />
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400 hidden sm:table-cell">{order.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
