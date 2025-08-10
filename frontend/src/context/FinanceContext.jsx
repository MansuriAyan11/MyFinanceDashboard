// FinanceContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  // Add new transaction (fixed with parseFloat)
  const addTransaction = (newTransaction) => {
    const updated = [
      ...transactions,
      {
        ...newTransaction,
        id: Date.now(),
        amount: parseFloat(newTransaction.amount),
        isRecurring: !!newTransaction.isRecurring,
      },
    ];
    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
  };

  // Update transaction
  const updateTransaction = (id, updatedTransaction) => {
    const updatedList = transactions.map((t) =>
      t.id === id ? { ...t, ...updatedTransaction } : t
    );
    setTransactions(updatedList);
    localStorage.setItem("transactions", JSON.stringify(updatedList));
  };

  // Optional: Keep syncing to localStorage (already handled)
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        setTransactions,
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
