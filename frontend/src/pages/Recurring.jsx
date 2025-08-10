import React, { useEffect, useState } from "react";
import { toast } from "sonner";

// ✅ Backend service (adjust path if your services folder is elsewhere)
import { listReminders } from "../services/reminders";

export default function Recurring() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      setLoading(true);
      const data = await listReminders();
      // API may return array or {results: [...]}; normalize to array
      const items = Array.isArray(data) ? data : data?.results || [];
      setReminders(items);
    } catch (e) {
      console.error(e);
      toast.error("Failed to load reminders. Please log in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Recurring Reminders</h2>
        <button
          onClick={load}
          className="px-3 py-1 rounded border hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : reminders.length === 0 ? (
        <p className="text-gray-500">No reminders found.</p>
      ) : (
        <ul className="space-y-2">
          {reminders.map((r) => (
            <li key={r.id} className="p-3 border rounded shadow-sm dark:border-gray-700">
              <div className="font-semibold">{r.title}</div>
              <div className="text-sm">
                ₹{Number(r.amount).toLocaleString()} •{" "}
                <span className="capitalize">{r.frequency}</span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Next due:{" "}
                {r.next_due
                  ? new Date(r.next_due).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : "—"}
              </div>
              {!r.active && (
                <div className="mt-1 text-xs text-yellow-700 dark:text-yellow-400">
                  Inactive
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
