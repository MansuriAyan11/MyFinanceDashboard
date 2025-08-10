import React, { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import jsPDF from 'jspdf';
import autoTable from "jspdf-autotable"; 
import { toast } from 'sonner';

import { listTransactions, listCategories } from '../services/finance';
import { useAuth } from '../hooks/useAuth';

// Utility: Extract year-month from date
const getMonthFromDate = (dateStr) => {
  const date = new Date(dateStr);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

// Utility: Format currency
const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);

// Colors for Pie chart
const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#a4de6c'];

export default function Reports() {
  const { user, loading: authLoading } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState("all");

  useEffect(() => {
    if (!user || authLoading) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const [transactionsData, categoriesData] = await Promise.all([
          listTransactions({ year: new Date().getFullYear() }),
          listCategories(),
        ]);
        setTransactions(Array.isArray(transactionsData) ? transactionsData : transactionsData?.results || []);
        setCategories(Array.isArray(categoriesData) ? categoriesData : categoriesData?.results || []);
      } catch (e) {
        console.error("Error fetching data for reports:", e);
        toast.error("Failed to load reports data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, authLoading]);

  // Filter transactions by month
  const filtered = selectedMonth === "all"
    ? transactions
    : transactions.filter((t) => getMonthFromDate(t.date) === selectedMonth);

  // Group expenses by category
  const expenseByCategory = filtered.reduce((acc, t) => {
    if (t.type === "expense") {
      const categoryName = categories.find(c => c.id === t.category)?.name || "Uncategorized";
      acc[categoryName] = (acc[categoryName] || 0) + Number(t.amount);
    }
    return acc;
  }, {});

  const categoryData = Object.entries(expenseByCategory).map(([name, value]) => ({
    name,
    value,
  }));

  // Group income vs expense by month
  const monthlySummary = transactions.reduce((acc, t) => {
    const month = getMonthFromDate(t.date);
    if (!acc[month]) acc[month] = { income: 0, expense: 0 };

    if (t.type === "income") {
      acc[month].income += Number(t.amount);
    } else if (t.type === "expense") {
      acc[month].expense += Number(t.amount);
    }
    return acc;
  }, {});

  const monthlyData = Object.entries(monthlySummary).map(([name, values]) => ({
    name,
    Income: values.income,
    Expense: values.expense,
  }));
  
  // Sort monthlyData by month-year
  monthlyData.sort((a, b) => new Date(a.name) - new Date(b.name));

  const months = ["all", ...new Set(transactions.map((t) => getMonthFromDate(t.date)))].sort();

  const handleExportPDF = () => {
  if (!categoryData || categoryData.length === 0) {
    alert("No data available to export");
    return;
  }

  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Expense Report", 14, 16);

  doc.autoTable({
    startY: 20,
    head: [["Category", "Amount"]],
    body: categoryData.map((c) => [c.name, formatCurrency(c.value)]),
  });

  doc.save("expense-report.pdf");
};

  const handleExportCSV = () => {
    const header = ["Category,Amount"];
    const rows = categoryData.map((c) => `${c.name},${c.value}`);
    const csvContent = [...header, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "expense-report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  if (authLoading || loading) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Reports</h2>
        <p className="text-gray-600 dark:text-gray-300">Loading reports...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Reports</h2>
        <p className="text-red-500 dark:text-red-400">Please log in to view reports.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Spending Report
      </h1>

      {/* Filters & Export Buttons */}
      <div className="flex justify-between mb-6 flex-wrap gap-4">
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="border rounded p-2 dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Months</option>
          {months.map((m, i) => (
            <option key={i} value={m}>
              {m}
            </option>
          ))}
        </select>

        <div className="space-x-2 flex gap-2 flex-wrap">
          <button
            onClick={handleExportPDF}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Export PDF
          </button>
          <button
            onClick={handleExportCSV}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 flex justify-center items-center">
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-400">
              <p className="mb-2">No expense data for this month</p>
              <p className="text-sm">Add expense transactions to see the chart</p>
            </div>
          )}
        </div>

        {/* Bar Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4">
          <h2 className="text-lg font-semibold mb-4">Monthly Income vs Expense</h2>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(value) => formatCurrency(value)} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Bar dataKey="Income" fill="#4ade80" />
                <Bar dataKey="Expense" fill="#f87171" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
              <p>No monthly data available</p>
            </div>
          )}
        </div>
      </div>

      {/* Expense Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4">
        <h2 className="text-lg font-semibold mb-4">Expense Breakdown</h2>
        {categoryData.length > 0 ? (
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="text-left p-2">Category</th>
                <th className="text-right p-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.map((c, i) => (
                <tr
                  key={i}
                  className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="p-2">{c.name}</td>
                  <td className="p-2 text-right">{formatCurrency(c.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">
            <p>No expense data available</p>
          </div>
        )}
      </div>
    </div>
  );
}