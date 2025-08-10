import jsPDF from "jspdf";
import "jspdf-autotable";

export const exportToCSV = (transactions) => {
  const headers = ["Title", "Amount", "Category", "Date", "Recurring"];
  const rows = transactions.map((t) => [
    t.title,
    t.amount,
    t.category || "N/A",
    t.date,
    t.isRecurring ? "Yes" : "No",
  ]);

  const csvContent =
    "data:text/csv;charset=utf-8," +
    [headers, ...rows].map((row) => row.join(",")).join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "transactions.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (transactions) => {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("Transactions", 14, 22);

  const rows = transactions.map((t) => [
    t.title,
    t.amount,
    t.category || "N/A",
    t.date,
    t.isRecurring ? "Yes" : "No",
  ]);

  doc.autoTable({
    startY: 30,
    head: [["Title", "Amount", "Category", "Date", "Recurring"]],
    body: rows,
  });

  doc.save("transactions.pdf");
};
