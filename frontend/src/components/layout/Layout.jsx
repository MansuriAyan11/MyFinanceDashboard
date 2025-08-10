// src/components/layout/Layout.jsx
import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
        {children}
      </main>
    </div>
  );
}
