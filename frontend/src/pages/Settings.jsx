import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from '../hooks/useAuth';
import { listCategories, createCategory, deleteCategory } from "../services/finance";

export default function Settings() {
  const { user, loading: authLoading } = useAuth();
  const [theme, setTheme] = useState("light");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [newCategory, setNewCategory] = useState({ name: "", type: "expense" });

  const fetchCategories = async () => {
    if (!user || authLoading) return;

    try {
      setLoadingCategories(true);
      const data = await listCategories();
      setCategories(Array.isArray(data) ? data : data?.results || []);
    } catch (e) {
      console.error("Error fetching categories:", e);
      toast.error("Failed to load categories.");
    } finally {
      setLoadingCategories(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [user, authLoading]);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.name.trim()) {
      toast.error("Category name cannot be empty.");
      return;
    }
    if (!user) {
      toast.error("Please log in to add categories.");
      return;
    }

    try {
      await createCategory(newCategory);
      toast.success("Category added successfully!");
      setNewCategory({ name: "", type: "expense" });
      await fetchCategories(); // Refresh categories
    } catch (e) {
      console.error("Error adding category:", e);
      const errorMessage = e.response?.data?.name?.[0] || e.message || "Failed to add category.";
      toast.error(errorMessage);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!user) {
      toast.error("Please log in to delete categories.");
      return;
    }
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await deleteCategory(id);
        toast.success("Category deleted!");
        await fetchCategories(); // Refresh categories
      } catch (e) {
        console.error("Error deleting category:", e);
        toast.error("Failed to delete category.");
      }
    }
  };
  
  if (authLoading) {
    return (
      <div className="p-6">
        <p className="text-gray-600 dark:text-gray-300">Loading settings...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <p className="text-red-500 dark:text-red-400">Please log in to manage settings.</p>
      </div>
    );
  }


  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Settings</h1>

      {/* Profile Settings */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
          />
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Preferences</h2>
        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-300 mb-1">Theme</label>
          <select
            className="border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Default</option>
          </select>
        </div>
        <div className="flex items-center">
          <input
            id="notifications"
            type="checkbox"
            checked={notificationsEnabled}
            onChange={(e) => setNotificationsEnabled(e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="notifications" className="text-gray-600 dark:text-gray-300">
            Enable Notifications
          </label>
        </div>
      </div>

      {/* Security */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Security</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="password"
            placeholder="New Password"
            className="border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
          />
        </div>
        <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
          Update Password
        </button>
      </div>
      
      {/* Category Management */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Manage Categories</h2>
        <form onSubmit={handleAddCategory} className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Category Name"
            value={newCategory.name}
            onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
            className="flex-grow border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
          />
          <select
            value={newCategory.type}
            onChange={(e) => setNewCategory({ ...newCategory, type: e.target.value })}
            className="border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Add
          </button>
        </form>
        {loadingCategories ? (
          <p className="text-gray-500">Loading categories...</p>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Expense Categories */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">Expense Categories</h3>
              <ul className="space-y-2">
                {categories.filter(cat => cat.type === 'expense').map(cat => (
                  <li key={cat.id} className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-2 rounded">
                    <span className="text-gray-800 dark:text-gray-200">{cat.name}</span>
                    <button onClick={() => handleDeleteCategory(cat.id)} className="text-red-500 hover:text-red-700">
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {/* Income Categories */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">Income Categories</h3>
              <ul className="space-y-2">
                {categories.filter(cat => cat.type === 'income').map(cat => (
                  <li key={cat.id} className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-2 rounded">
                    <span className="text-gray-800 dark:text-gray-200">{cat.name}</span>
                    <button onClick={() => handleDeleteCategory(cat.id)} className="text-red-500 hover:text-red-700">
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}