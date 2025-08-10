import React from 'react';
import { saveAs } from 'file-saver';
import { toast } from 'sonner';

const ExportButtons = ({ transactions }) => {

    const exportToCsv = () => {
        if (!transactions || transactions.length === 0) {
            toast.info("No transactions to export.");
            return;
        }

        const headers = ["ID", "Description", "Amount", "Type", "Category Name", "Date", "Is Recurring"];
        const rows = transactions.map(t => [
            t.id,
            t.description,
            t.amount,
            t.type,
            t.category_name, // Assuming the category name is available here
            t.date,
            t.is_recurring
        ]);

        let csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        saveAs(blob, "transactions.csv");
        toast.success("Transactions exported to CSV!");
    };

    const exportToJson = () => {
        if (!transactions || transactions.length === 0) {
            toast.info("No transactions to export.");
            return;
        }

        const jsonContent = JSON.stringify(transactions, null, 2);
        const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
        saveAs(blob, "transactions.json");
        toast.success("Transactions exported to JSON!");
    };

    return (
        <div className="flex gap-2">
            <button
                onClick={exportToCsv}
                className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-600 transition-colors"
            >
                Export CSV
            </button>
            <button
                onClick={exportToJson}
                className="bg-green-500 text-white px-3 py-1 rounded-md text-sm hover:bg-green-600 transition-colors"
            >
                Export JSON
            </button>
        </div>
    );
};

export default ExportButtons;