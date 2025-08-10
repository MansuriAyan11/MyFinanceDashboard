import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';

export default function Budgets() {
  const { budgets, addBudget } = useFinance();
  const [form, setForm] = useState({ name: '', limit: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.limit) return;
    addBudget({ ...form, id: Date.now(), limit: parseFloat(form.limit) });
    setForm({ name: '', limit: '' });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Manage Budgets</h2>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="Budget Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Limit Amount"
          value={form.limit}
          onChange={(e) => setForm({ ...form, limit: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Add Budget
        </button>
      </form>

      <div>
        <h3 className="text-xl font-medium">Your Budgets</h3>
        <ul className="mt-2 space-y-2">
          {budgets.map((b) => (
            <li key={b.id} className="bg-gray-100 p-3 rounded shadow">
              <div className="flex justify-between">
                <span className="font-semibold">{b.name}</span>
                <span>₹{b.limit}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
