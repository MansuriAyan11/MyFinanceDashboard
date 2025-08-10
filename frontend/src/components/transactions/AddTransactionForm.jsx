import { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { toast } from "sonner";

export default function AddTransactionForm() {
  const { addTransaction } = useFinance();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    isRecurring: false, // ✅ Recurring field
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      ...formData,
      amount: Number(formData.amount),
    };

    if (!newTransaction.title || !newTransaction.amount || !newTransaction.date) {
      toast.error("Please fill all required fields.");
      return;
    }

    addTransaction(newTransaction);
    toast.success("Transaction added!");

    // Reset form after submission
    setFormData({
      title: "",
      amount: "",
      category: "",
      date: "",
      isRecurring: false,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white shadow-md rounded-xl space-y-4"
    >
      <h2 className="text-lg font-bold">Add Transaction</h2>

      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title (e.g., Salary, Food)"
        className="w-full p-2 border rounded-md"
      />

      <input
        type="number"
        name="amount"
        value={formData.amount}
        onChange={handleChange}
        placeholder="Amount (₹)"
        className="w-full p-2 border rounded-md"
      />

      <input
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="Category (optional)"
        className="w-full p-2 border rounded-md"
      />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
      />

      {/* ✅ Recurring Checkbox */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          name="isRecurring"
          checked={formData.isRecurring}
          onChange={handleChange}
          id="recurring"
        />
        <label htmlFor="recurring" className="text-sm">
          Mark as Recurring
        </label>
      </div>

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        Add
      </button>
    </form>
  );
}
