import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import useFinance from '../../hooks/useFinance';

// Format date nicely
const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

export default function OverviewChart() {
  const { transactions } = useFinance();

  // Aggregate net total per day
  const dataByDate = {};
  transactions.forEach((txn) => {
    if (!dataByDate[txn.date]) dataByDate[txn.date] = 0;
    dataByDate[txn.date] += txn.type === 'expense' ? -txn.amount : txn.amount;
  });

  const sorted = Object.entries(dataByDate)
    .sort(([a], [b]) => new Date(a) - new Date(b))
    .map(([date, net]) => ({ date, balance: net }));

  const cumulative = [];
  sorted.reduce((acc, curr) => {
    acc += curr.balance;
    cumulative.push({ date: formatDate(curr.date), balance: acc });
    return acc;
  }, 0);

  return (
    <div className="p-6 rounded-2xl shadow-lg bg-white dark:bg-gray-800">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
        Net Balance Over Time
      </h3>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={cumulative} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickFormatter={(v) => `₹${v}`}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                fontSize: '0.85rem',
                border: '1px solid #e5e7eb',
              }}
              formatter={(value) => [`₹${value.toLocaleString()}`, 'Balance']}
              labelStyle={{ fontWeight: 'bold', color: '#4B5563' }}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#4F46E5" // Indigo-600
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
