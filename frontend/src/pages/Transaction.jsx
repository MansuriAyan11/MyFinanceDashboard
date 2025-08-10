import React, { useEffect, useMemo, useState } from "react";
import { formatCurrency } from "../utils/formatCurrency";
import { toast } from "sonner";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  listTransactions,
  createTransaction,
  deleteTransaction,
  listCategories,
} from "../services/finance";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../hooks/useAuth';
import ExportButtons from "../components/dashboard/ExportButtons"; // Assuming you have this component

// Helper functions
const getMonthOptions = () => {
  const months = [];
  for (let i = 0; i < 12; i++) {
    const date = new Date(null, i + 1, 0);
    months.push({
      value: i,
      label: date.toLocaleString('default', { month: 'long' }),
    });
  }
  return months;
};

const getYearOptions = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 5; i <= currentYear + 5; i++) {
    years.push(i);
  }
  return years;
};

export default function TransactionsPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'

  const [loadingTransactions, setLoadingTransactions] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const [newTransaction, setNewTransaction] = useState({
    description: "", // Renamed 'title' to 'description'
    amount: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
    type: "income",
    is_recurring: false, // Renamed 'recurring' to 'is_recurring'
  });

  const monthOptions = getMonthOptions();
  const yearOptions = getYearOptions();

  const fetchTransactions = async () => {
    if (!user || authLoading) {
      setLoadingTransactions(false);
      return;
    }

    try {
      setLoadingTransactions(true);
      console.log("Fetching transactions for user:", user.id); // Debug log
      const params = {
        month: selectedMonth + 1,
        year: selectedYear,
      };
      if (filterType !== 'all') {
        params.type = filterType;
      }
      const data = await listTransactions(params);
      setTransactions(Array.isArray(data) ? data : data?.results || []);
    } catch (e) {
      console.error("Error fetching transactions:", e);
      toast.error("Failed to load transactions.");
    } finally {
      setLoadingTransactions(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [selectedMonth, selectedYear, user, authLoading, filterType]);

  // Fetch Categories
  useEffect(() => {
    if (!user || authLoading) {
      setLoadingCategories(false);
      return;
    }

    (async () => {
      try {
        setLoadingCategories(true);
        console.log("Fetching categories for user:", user.id); // Debug log
        const data = await listCategories();
        const fetchedCategories = Array.isArray(data) ? data : data?.results || [];
        setCategories(fetchedCategories);
        if (fetchedCategories.length > 0 && !newTransaction.category) {
          setNewTransaction((prev) => ({ ...prev, category: fetchedCategories[0].id }));
        }
      } catch (e) {
        console.error("Error fetching categories:", e);
        toast.error("Failed to load categories.");
      } finally {
        setLoadingCategories(false);
      }
    })();
  }, [user, authLoading]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewTransaction((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to add transactions.");
      return;
    }

    // Validate required fields
    if (!newTransaction.description || !newTransaction.amount || !newTransaction.category) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      const payload = {
        ...newTransaction,
        amount: parseFloat(newTransaction.amount),
        category: parseInt(newTransaction.category, 10),
      };

      if (isNaN(payload.amount) || isNaN(payload.category)) {
        toast.error("Invalid amount or category. Please check your input.");
        return;
      }

      await createTransaction(payload);
      toast.success("Transaction added!");
      setNewTransaction({
        description: "",
        amount: "",
        category: "",
        date: new Date().toISOString().split("T")[0],
        type: "income",
        is_recurring: false,
      });

      await fetchTransactions(); // Refresh transactions
    } catch (e) {
      console.error("Error adding transaction:", e);
      const errorMessage = e.response?.data?.detail || e.message || "Failed to add transaction.";
      toast.error(errorMessage);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (!user) {
      toast.error("Please log in to delete transactions.");
      return;
    }
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      try {
        await deleteTransaction(id);
        toast.success("Transaction deleted!");
        await fetchTransactions(); // Refresh transactions
      } catch (e) {
        console.error("Error deleting transaction:", e);
        toast.error("Failed to delete transaction.");
      }
    }
  };
  
  const chartData = useMemo(() => {
    // This chart logic seems more suited for a dashboard. Let's keep it simple for transactions page.
    // We will show a simple bar chart of income vs expense for the selected month.
    const incomeForMonth = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const expensesForMonth = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 0);

    return [{
      name: monthOptions[selectedMonth].label,
      Income: incomeForMonth,
      Expense: expensesForMonth
    }];
  }, [transactions, selectedMonth, monthOptions]);


  if (authLoading || loadingTransactions || loadingCategories) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Transactions</h2>
        <p className="text-gray-600 dark:text-gray-300">Loading transactions...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Transactions</h2>
        <p className="text-red-500 dark:text-red-400">Please log in to view transactions.</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-bold mb-4">Transactions</h2>

      {/* Add New Transaction Form */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-6">
        <h3 className="text-lg font-semibold mb-4">Add New Transaction</h3>
        <form onSubmit={handleAddTransaction} className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[120px] max-w-[200px]">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Description
            </label>
            <input
              type="text"
              id="description"
              name="description"
              value={newTransaction.description}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>
          <div className="flex-1 min-w-[100px] max-w-[150px]">
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Amount
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={newTransaction.amount}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>
          <div className="flex-1 min-w-[140px] max-w-[180px]">
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={newTransaction.date}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>
          <div className="flex-1 min-w-[100px] max-w-[150px]">
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Type
            </label>
            <select
              id="type"
              name="type"
              value={newTransaction.type}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-white"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="flex-1 min-w-[120px] max-w-[180px]">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={newTransaction.category}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-white"
              required
            >
              <option value="">Select Category</option>
              {categories.length === 0 ? (
                <option value="" disabled>No categories available. Please create categories first.</option>
              ) : (
                categories
                  .filter(cat => cat.type === newTransaction.type)
                  .map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))
              )}
            </select>
          </div>
          <div className="flex items-center min-w-[100px] max-w-[120px] h-full pt-6">
            <input
              type="checkbox"
              id="is_recurring"
              name="is_recurring"
              checked={newTransaction.is_recurring}
              onChange={handleInputChange}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <label htmlFor="is_recurring" className="ml-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Recurring
            </label>
          </div>
          <div className="w-full">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md shadow-sm"
            >
              Add
            </button>
          </div>
        </form>
      </div>

      {/* Transactions List */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Transactions List</h3>
          <ExportButtons transactions={transactions} />
        </div>
        <div className="mb-4 flex flex-wrap gap-4 items-center">
          <div className="flex items-center">
            <label htmlFor="month" className="font-medium mr-2 text-gray-700 dark:text-gray-300">
              Filter Month:
            </label>
            <select
              id="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="border px-2 py-1 rounded-md dark:bg-gray-700 dark:text-white"
            >
              {monthOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center">
            <label htmlFor="year" className="font-medium mr-2 text-gray-700 dark:text-gray-300">
              Filter Year:
            </label>
            <select
              id="year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="border px-2 py-1 rounded-md dark:bg-gray-700 dark:text-white"
            >
              {yearOptions.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center">
            <label htmlFor="filterType" className="font-medium mr-2 text-gray-700 dark:text-gray-300">
              Filter Type:
            </label>
            <select
              id="filterType"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border px-2 py-1 rounded-md dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>
        {loadingTransactions ? (
          <p className="text-gray-500">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p className="text-gray-500">No transactions found for selected month.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto text-sm text-left">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-2">Description</th>
                  <th className="px-4 py-2">Amount</th>
                  <th className="px-4 py-2">Category</th>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Recurring</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr
                    key={t.id}
                    className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                  >
                    <td className="px-4 py-2 max-w-[180px] truncate">{t.description}</td>
                    <td
                      className={`px-4 py-2 font-medium ${t.type === "income"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                        }`}
                    >
                      {formatCurrency(t.amount)}
                    </td>
                    <td className="px-4 py-2">
                      {categories.find((cat) => cat.id === t.category)?.name || "N/A"}
                    </td>
                    <td className="px-4 py-2 text-gray-500 dark:text-gray-400">
                      {new Date(t.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2">{t.is_recurring ? "Yes" : "No"}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleDeleteTransaction(t.id)}
                        className="text-red-600 hover:underline mr-2"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Income vs Expense Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">Income vs Expense Summary</h3>
        {chartData.length > 0 ? (
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#8884d8" />
                <YAxis tickFormatter={(value) => formatCurrency(value)} />
                <Tooltip
                  formatter={(value, name) => [formatCurrency(value), name]}
                  contentStyle={{ backgroundColor: "#1f2937", borderRadius: "6px", color: "white" }}
                />
                <Legend />
                <Bar dataKey="Income" fill="#10B981" name="Income" />
                <Bar dataKey="Expense" fill="#EF4444" name="Expense" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-300 mt-12">
            No data available for this month.
          </p>
        )}
      </div>
    </div>
  );
}