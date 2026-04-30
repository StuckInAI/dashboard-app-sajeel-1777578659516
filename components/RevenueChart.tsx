'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { month: 'Jan', revenue: 42000, expenses: 28000 },
  { month: 'Feb', revenue: 38000, expenses: 25000 },
  { month: 'Mar', revenue: 51000, expenses: 32000 },
  { month: 'Apr', revenue: 47000, expenses: 29000 },
  { month: 'May', revenue: 63000, expenses: 38000 },
  { month: 'Jun', revenue: 58000, expenses: 35000 },
  { month: 'Jul', revenue: 72000, expenses: 41000 },
  { month: 'Aug', revenue: 68000, expenses: 39000 },
  { month: 'Sep', revenue: 79000, expenses: 44000 },
  { month: 'Oct', revenue: 84000, expenses: 47000 },
  { month: 'Nov', revenue: 91000, expenses: 52000 },
  { month: 'Dec', revenue: 96000, expenses: 55000 },
];

function formatCurrency(value: number) {
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
  return `$${value}`;
}

export default function RevenueChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-bold text-gray-900">Revenue Overview</h2>
          <p className="text-sm text-gray-400 mt-0.5">Monthly revenue vs expenses</p>
        </div>
        <div className="flex gap-2">
          {['1M', '3M', '6M', '1Y'].map((period) => (
            <button
              key={period}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                period === '1Y'
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f6ef7" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4f6ef7" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatCurrency}
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            width={45}
          />
          <Tooltip
            formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value: string) =>
              value.charAt(0).toUpperCase() + value.slice(1)
            }
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#4f6ef7"
            strokeWidth={2.5}
            fill="url(#revGradient)"
          />
          <Area
            type="monotone"
            dataKey="expenses"
            stroke="#f97316"
            strokeWidth={2.5}
            fill="url(#expGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
