import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Eye } from 'lucide-react';

const stats = [
  {
    label: 'Total Revenue',
    value: '$84,254',
    change: '+12.5%',
    positive: true,
    icon: DollarSign,
    color: 'bg-blue-50 text-blue-600',
    iconBg: 'bg-blue-100',
  },
  {
    label: 'Total Orders',
    value: '3,842',
    change: '+8.2%',
    positive: true,
    icon: ShoppingCart,
    color: 'bg-green-50 text-green-600',
    iconBg: 'bg-green-100',
  },
  {
    label: 'New Customers',
    value: '1,257',
    change: '-3.1%',
    positive: false,
    icon: Users,
    color: 'bg-purple-50 text-purple-600',
    iconBg: 'bg-purple-100',
  },
  {
    label: 'Page Views',
    value: '128.4K',
    change: '+19.7%',
    positive: true,
    icon: Eye,
    color: 'bg-orange-50 text-orange-600',
    iconBg: 'bg-orange-100',
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
            <div className={`w-11 h-11 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
              <stat.icon size={20} className={stat.color.split(' ')[1]} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1">
            {stat.positive ? (
              <TrendingUp size={14} className="text-emerald-500" />
            ) : (
              <TrendingDown size={14} className="text-red-500" />
            )}
            <span
              className={`text-xs font-semibold ${
                stat.positive ? 'text-emerald-500' : 'text-red-500'
              }`}
            >
              {stat.change}
            </span>
            <span className="text-xs text-gray-400 ml-1">vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );
}
