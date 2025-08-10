// src/components/dashboard/RecentTransactionsTable.jsx
import React from 'react';
import useFinance from '../../hooks/useFinance';

export default function RecentTransactionsTable() {
  const { transactions } = useFinance();
  const recent = [...transactions].reverse().slice(0, 5);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="p-6 rounded-2xl shadow-lg bg-white dark:bg-gray-800">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Recent Transactions</h3>

      {recent.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left border-collapse">
            <thead>
              <tr className="text-sm text-gray-600 dark:text-gray-300 border-b border-gray-300 dark:border-gray-700">
                <th className="py-2 px-4">Date</th>
                <th className="py-2 px-4">Description</th>
                <th className="py-2 px-4">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((txn, idx) => (
                <tr
                  key={idx}
                  className="text-sm border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="py-2 px-4">{formatDate(txn.date)}</td>
                  <td className="py-2 px-4">{txn.description}</td>
                  <td
                    className={`py-2 px-4 font-semibold ${
                      txn.type === 'expense' ? 'text-red-500' : 'text-green-600'
                    }`}
                  >
                    ₹{txn.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">No recent transactions.</p>
      )}
    </div>
  );
}
