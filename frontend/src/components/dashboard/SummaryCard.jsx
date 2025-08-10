import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

const SummaryCards = ({ transactions }) => {
  const totalIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome + totalExpense;

  return (
    <div className="flex flex-col sm:flex-row gap-6 mb-6">
      {/* Income */}
      <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded shadow w-full sm:w-1/3">
        <h4 className="font-bold text-black dark:text-white">Total Income</h4>
        <p className="text-green-600 dark:text-green-300 font-semibold text-lg mt-1">
          {formatCurrency(totalIncome)}
        </p>
      </div>

      {/* Expense */}
      <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded shadow w-full sm:w-1/3">
        <h4 className="font-bold text-black dark:text-white">Total Expense</h4>
        <p className="text-red-600 dark:text-red-300 font-semibold text-lg mt-1">
          {formatCurrency(Math.abs(totalExpense))}
        </p>
      </div>

      {/* Net Balance */}
      <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded shadow w-full sm:w-1/3">
        <h4 className="font-bold text-black dark:text-white">Net Balance</h4>
        <p
          className={`font-semibold text-lg mt-1 ${
            netBalance >= 0
              ? 'text-blue-600 dark:text-blue-300'
              : 'text-red-600 dark:text-red-300'
          }`}
        >
          {formatCurrency(netBalance, true)}
        </p>
      </div>
    </div>
  );
};

export default SummaryCards;
