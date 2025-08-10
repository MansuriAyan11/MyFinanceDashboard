import React, { useEffect, useMemo, useState } from "react";
import { formatCurrency } from "../utils/formatCurrency";
import ExportButtons from "../components/dashboard/ExportButtons";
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
import { getDashboardSummary, getMonthlySummary } from "../services/finance";
import { listReminders } from "../services/reminders";
import { useAuth } from '../hooks/useAuth';

// Helper functions defined locally to ensure they are available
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

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const [summary, setSummary] = useState({ income: 0, expenses: 0, balance: 0 });
  const [reminders, setReminders] = useState([]);
  const [monthlyChartData, setMonthlyChartData] = useState([]); // New state for chart data

  const [loadingSummary, setLoadingSummary] = useState(true);
  const [loadingReminders, setLoadingReminders] = useState(true);
  const [loadingMonthlySummary, setLoadingMonthlySummary] = useState(true);

  const monthOptions = getMonthOptions();
  const yearOptions = getYearOptions();

  // Effect for fetching Dashboard Summary
  useEffect(() => {
    if (!user || authLoading) {
      setLoadingSummary(false);
      return;
    }

    (async () => {
      try {
        setLoadingSummary(true);
        console.log("Fetching dashboard summary for user:", user.id); // Debug log
        const data = await getDashboardSummary({
          month: selectedMonth + 1,
          year: selectedYear,
        });
        setSummary(data);
      } catch (e) {
        console.error("Dashboard summary error:", e);
        toast.error("Failed to load dashboard summary.");
      } finally {
        setLoadingSummary(false);
      }
    })();
  }, [selectedMonth, selectedYear, user, authLoading]);

  // Effect for fetching Reminders
  useEffect(() => {
    if (!user || authLoading) {
      setLoadingReminders(false);
      return;
    }

    (async () => {
      try {
        setLoadingReminders(true);
        console.log("Fetching reminders for user:", user.id); // Debug log
        const data = await listReminders();
        setReminders(Array.isArray(data) ? data : data?.results || []);
      } catch (e) {
        console.error("Reminders error:", e);
        toast.error("Failed to load reminders.");
      } finally {
        setLoadingReminders(false);
      }
    })();
  }, [user, authLoading]);

  // Effect for fetching Monthly Summary for the chart
  useEffect(() => {
    if (!user || authLoading) {
      setLoadingMonthlySummary(false);
      return;
    }
    (async () => {
      try {
        setLoadingMonthlySummary(true);
        console.log("Fetching monthly summary for user:", user.id); // Debug log
        // Assuming getMonthlySummary now takes a year and returns monthly data
        const data = await getMonthlySummary({ year: selectedYear });
        setMonthlyChartData(data); // Assuming data is an array of objects
      } catch (e) {
        console.error("Monthly summary error:", e);
        toast.error("Failed to load monthly summary.");
      } finally {
        setLoadingMonthlySummary(false);
      }
    })();
  }, [selectedYear, user, authLoading]);

  const { income, expenses, balance } = summary;

  // Use monthlyChartData for the chart instead of creating it on the fly
  const hasAnyDataThisMonth = income !== 0 || expenses !== 0;

  const recurringThisMonth = useMemo(() => {
    return (reminders || []).filter((r) => {
      // Logic from your code
      // ...
    });
  }, [reminders, selectedMonth, selectedYear]);

  // ... (rest of the component)
  // ...

  if (authLoading || loadingSummary || loadingReminders || loadingMonthlySummary) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Welcome to Your Dashboard</h2>
        <p className="text-gray-600 dark:text-gray-300">Loading dashboard data...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Welcome to Your Dashboard</h2>
        <p className="text-red-500 dark:text-red-400">Please log in to view dashboard data.</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-bold mb-4">Welcome to Your Dashboard</h2>

      <div className="mb-4 flex flex-wrap gap-4">
        <div>
          <label htmlFor="month" className="font-medium mr-2">
            Filter Month:
          </label>
          <select
            id="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="border px-2 py-1 rounded-md"
          >
            {monthOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="year" className="font-medium mr-2">
            Filter Year:
          </label>
          <select
            id="year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="border px-2 py-1 rounded-md"
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-100 dark:bg-green-900/20 p-4 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold">💰 Income</h3>
          <p className="text-xl font-bold">{formatCurrency(income)}</p>
        </div>
        <div className="bg-red-100 dark:bg-red-900/20 p-4 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold">💸 Expenses</h3>
          <p className="text-xl font-bold">{formatCurrency(expenses)}</p>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900/20 p-4 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold">🧾 Balance</h3>
          <p className="text-xl font-bold">{formatCurrency(balance)}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-6">
        <h3 className="text-lg font-semibold mb-4">📊 Income vs Expense</h3>
        {loadingMonthlySummary ? (
          <p className="text-center text-gray-500 dark:text-gray-300 mt-12">
            Loading chart data...
          </p>
        ) : monthlyChartData.length > 0 ? (
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyChartData} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#8884d8" />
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
            No data available for this year.
          </p>
        )}
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">
          🧾 Recurring (Reminders) for {monthOptions[selectedMonth].label} {selectedYear}
        </h3>
        <ExportButtons
          transactions={recurringThisMonth.map((r) => ({
            id: r.id,
            title: r.title,
            amount: r.amount,
            category: r.frequency,
            date: r.next_due || r.start_date,
            isRecurring: true,
          }))}
        />
        {loadingReminders ? (
          <p className="text-gray-500">Loading reminders…</p>
        ) : recurringThisMonth.length === 0 ? (
          <p className="text-gray-500">No reminders due this month.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto text-sm text-left">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Amount</th>
                  <th className="px-4 py-2">Frequency</th>
                  <th className="px-4 py-2">Next Due</th>
                  <th className="px-4 py-2">Active</th>
                </tr>
              </thead>
              <tbody>
                {recurringThisMonth.slice(0, 5).map((r) => (
                  <tr
                    key={r.id}
                    className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                  >
                    <td className="px-4 py-2 max-w-[180px] truncate">{r.title}</td>
                    <td
                      className={`px-4 py-2 font-medium ${Number(r.amount) > 0
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                        }`}
                    >
                      {formatCurrency(Number(r.amount))}
                    </td>
                    <td className="px-4 py-2">{r.frequency}</td>
                    <td className="px-4 py-2 text-gray-500 dark:text-gray-400">
                      {r.next_due
                        ? new Date(r.next_due).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                        : "—"}
                    </td>
                    <td className="px-4 py-2">{r.active ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}