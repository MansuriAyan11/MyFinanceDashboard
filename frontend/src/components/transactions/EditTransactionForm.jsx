import { useState, useEffect } from "react";
import { useFinance } from "@/context/FinanceContext";
import { toast } from "sonner";

export default function EditTransactionForm({ transaction, onClose }) {
  const { updateTransaction } = useFinance();

  const [formData, setFormData] = useState({
    id: transaction.id || "",
    title: transaction.title || "",
    amount: transaction.amount || "",
    category: transaction.category || "",
    date: transaction.date || "",
    isRecurring: transaction.isRecurring || false,
  });

  useEffect(() => {
    setFormData({
      id: transaction.id || "",
      title: transaction.title || "",
      amount: transaction.amount || "",
      category: transaction.category || "",
      date: transaction.date || "",
      isRecurring: transaction.isRecurring || false,
    });
  }, [transaction]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updated = {
      ...formData,
      amount: Number(formData.amount),
    };

    if (!updated.title || !updated.amount || !updated.date) {
      toast.error("Please fill all required fields.");
      return;
    }

    updateTransaction(updated);
    toast.success("Transaction updated!");
    onClose(); // Close modal or hide form after saving
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white shadow-md rounded-xl space-y-4"
    >
      <h2 className="text-lg font-bold">Edit Transaction</h2>

      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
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

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded-md"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
        >
          Update
        </button>
      </div>
    </form>
  );
}
