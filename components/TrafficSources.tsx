'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Organic Search', value: 38, color: '#4f6ef7' },
  { name: 'Direct', value: 22, color: '#10b981' },
  { name: 'Social Media', value: 18, color: '#f97316' },
  { name: 'Referral', value: 13, color: '#8b5cf6' },
  { name: 'Email', value: 9, color: '#f43f5e' },
];

export default function TrafficSources() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
      <div className="mb-4">
        <h2 className="text-base font-bold text-gray-900">Traffic Sources</h2>
        <p className="text-sm text-gray-400 mt-0.5">Visitor acquisition breakdown</p>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [`${value}%`, 'Share']}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-4 space-y-2.5">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-600">{item.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${item.value}%`, backgroundColor: item.color }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-800 w-8 text-right">
                {item.value}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
