// src/components/dashboard/Cards.jsx
import React from 'react';
import SummaryCard from './SummaryCard';
import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';
import useFinance from '../../hooks/useFinance';

export default function Cards() {
  const { transactions } = useFinance();

  const income = transactions
    .filter((txn) => txn.type === 'income')
    .reduce((acc, txn) => acc + txn.amount, 0);

  const expenses = transactions
    .filter((txn) => txn.type === 'expense')
    .reduce((acc, txn) => acc + txn.amount, 0);

  const balance = income - expenses;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <SummaryCard
        title="Total Balance"
        amount={balance}
        icon={Wallet}
        color="bg-blue-600"
      />
      <SummaryCard
        title="Total Income"
        amount={income}
        icon={ArrowDownCircle}
        color="bg-green-600"
      />
      <SummaryCard
        title="Total Expenses"
        amount={expenses}
        icon={ArrowUpCircle}
        color="bg-red-500"
      />
    </div>
  );
}
