import React, { useEffect, useState } from "react";
import { toast } from "sonner";

// NOTE: relative import so it works even if aliases (@) are not set
import {
  listCategories,
  createCategory,
} from "../../services/finance"; // adjust path if this file is elsewhere

export default function Categories() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // form state
  const [form, setForm] = useState({ name: "", type: "income" });

  // UI filters
  const [filterType, setFilterType] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      setLoading(true);
      const data = await listCategories(); // paginated: {count, results, ...}
      setItems(data?.results || []);
    } catch (e) {
      console.error(e);
      toast.error("Failed to load categories. Make sure you are logged in.");
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.name?.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!["income", "expense"].includes(form.type)) {
      toast.error("Type must be income or expense");
      return;
    }

    try {
      await createCategory({ name: form.name.trim(), type: form.type });
      toast.success("Category created");
      setForm({ name: "", type: "income" });
      await load();
    } catch (err) {
      console.error(err);
      // Uniqueness error or validation from backend
      const msg =
        err?.response?.data?.detail ||
        Object.values(err?.response?.data || {})?.[0]?.[0] ||
        "Failed to create category";
      toast.error(msg);
    }
  }

  // filter + search on client (fast)
  const visible = items
    .filter((c) => (filterType === "all" ? true : c.type === filterType))
    .filter((c) =>
      c.name.toLowerCase().includes(search.trim().toLowerCase())
    );

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-semibold">Categories</h1>

      {/* Add category */}
      <form
        onSubmit={handleAdd}
        className="bg-gray-50 dark:bg-gray-800 p-4 rounded shadow flex flex-col md:flex-row gap-3"
      >
        <input
          type="text"
          placeholder="Category name"
          value={form.name}
          onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
          className="border rounded p-2 flex-1 dark:bg-gray-700"
        />
        <select
          value={form.type}
          onChange={(e) => setForm((s) => ({ ...s, type: e.target.value }))}
          className="border rounded p-2 dark:bg-gray-700"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </form>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border rounded p-2 dark:bg-gray-700"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          type="text"
          placeholder="Search name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded p-2 flex-1 dark:bg-gray-700"
        />
      </div>

      {/* List */}
      <div className="border rounded dark:border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-0 bg-gray-100 dark:bg-gray-800 font-medium">
          <div className="p-2">Name</div>
          <div className="p-2">Type</div>
          <div className="hidden md:block p-2">Actions</div>
        </div>

        {loading ? (
          <div className="p-4 text-gray-500">Loading…</div>
        ) : visible.length === 0 ? (
          <div className="p-4 text-gray-500">No categories found.</div>
        ) : (
          visible.map((c) => (
            <div
              key={`${c.id}-${c.name}`}
              className="grid grid-cols-2 md:grid-cols-3 gap-0 border-t dark:border-gray-700"
            >
              <div className="p-2">{c.name}</div>
              <div className="p-2">
                <span
                  className={
                    c.type === "income" ? "text-green-600" : "text-red-600"
                  }
                >
                  {c.type.toUpperCase()}
                </span>
              </div>
              <div className="hidden md:flex items-center gap-2 p-2">
                {/* For MVP we only create & list. 
                   If you want edit/delete, we can add it later.
                   (Note: global categories from backend should not be deleted) */}
                <button
                  disabled
                  className="px-3 py-1 rounded border opacity-50 cursor-not-allowed"
                  title="Edit coming soon"
                >
                  Edit
                </button>
                <button
                  disabled
                  className="px-3 py-1 rounded border opacity-50 cursor-not-allowed"
                  title="Delete coming soon"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
