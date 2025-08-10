// src/pages/RecurringTransactions.jsx
import { useFinance } from "../context/FinanceContext";


export default function RecurringTransactions() {
  const { transactions } = useFinance();

  const recurring = transactions.filter((t) => t.isRecurring);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">🔁 Recurring Transactions</h1>

      {recurring.length === 0 ? (
        <p className="text-gray-500">No recurring transactions yet.</p>
      ) : (
        <ul className="space-y-3">
          {recurring.map((t, idx) => (
            <li
              key={idx}
              className="bg-white p-3 rounded-lg shadow border-l-4 border-blue-500"
            >
              <div className="font-semibold">{t.title}</div>
              <div className="text-sm text-gray-600">
                ₹{t.amount} • {t.category || "Uncategorized"} • {t.date}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
