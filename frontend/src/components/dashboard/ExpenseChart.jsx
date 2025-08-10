import { PieChart as RePieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useFinance } from '@/context/FinanceContext';

const COLORS = ['#34d399', '#f87171', '#facc15', '#60a5fa', '#c084fc', '#fb923c'];

export default function ExpenseChart() {
  const { transactions } = useFinance();

  // Group transactions by category
  const categoryMap = {};

  transactions.forEach((tx) => {
    const key = tx.category || 'Uncategorized';
    categoryMap[key] = (categoryMap[key] || 0) + tx.amount;
  });

  const data = Object.keys(categoryMap).map((cat) => ({
    name: cat,
    value: categoryMap[cat],
  }));

  return (
    <div className="w-full h-[300px] bg-white shadow rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-2">Spending by Category</h2>
      {data.length === 0 ? (
        <p className="text-gray-500">No transactions to display.</p>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <RePieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </RePieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
