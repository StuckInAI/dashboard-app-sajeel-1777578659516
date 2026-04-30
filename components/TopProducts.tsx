import { Star } from 'lucide-react';

const products = [
  { name: 'Enterprise Plan', category: 'Subscription', revenue: '$32,450', units: 36, rating: 4.9, progress: 85 },
  { name: 'Pro Plan', category: 'Subscription', revenue: '$28,700', units: 96, rating: 4.7, progress: 72 },
  { name: 'Analytics Add-on', category: 'Add-on', revenue: '$12,300', units: 155, rating: 4.5, progress: 48 },
  { name: 'Starter Kit', category: 'One-time', revenue: '$8,100', units: 165, rating: 4.3, progress: 35 },
  { name: 'API Access', category: 'Add-on', revenue: '$5,600', units: 70, rating: 4.1, progress: 22 },
];

export default function TopProducts() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-gray-900">Top Products</h2>
          <p className="text-sm text-gray-400 mt-0.5">By revenue this month</p>
        </div>
        <button className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors">
          See all
        </button>
      </div>

      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product.name} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500 flex-shrink-0">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-900 truncate">{product.name}</p>
                <span className="text-sm font-bold text-gray-800 ml-2 flex-shrink-0">{product.revenue}</span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-400">{product.units} units</span>
                <div className="flex items-center gap-0.5">
                  <Star size={10} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs font-medium text-gray-500">{product.rating}</span>
                </div>
              </div>
              <div className="mt-1.5 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${product.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
