import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { Toaster } from 'sonner';
import { BrowserRouter } from 'react-router-dom'; // 👈 Added this import
import './index.css';

import AuthProvider from './context/AuthContext.jsx';
import { FinanceProvider } from './context/FinanceContext.jsx'; // 👈 Corrected file extension

const theme = localStorage.getItem('theme');
if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.documentElement.classList.add('dark');
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* The BrowserRouter component MUST wrap all components that use routing hooks. */}
    <BrowserRouter>
      <AuthProvider>
        <FinanceProvider>
          <App />
          <Toaster richColors position="top-right" />
        </FinanceProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
