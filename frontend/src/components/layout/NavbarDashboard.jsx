// src/components/layout/NavbarDashboard.jsx
import React from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
// ✅ CORRECTED IMPORT: The useAuth hook is in its own file.
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function NavbarDashboard({ mobileMenuOpen, setMobileMenuOpen }) {
  // It appears the `theme` and `toggleTheme` variables are also missing from your context.
  // I will assume you will add them later. For now, I've commented them out to prevent errors.
  const { /* theme, toggleTheme, */ logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    // navigate('/login'); // The logoutUser function already handles navigation
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm z-20 w-full">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
            Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-4">
          {/*
            I've commented out the theme toggle for now, as `theme` and `toggleTheme`
            are not defined in the `useAuth` hook you've shown.
            You can uncomment this and add the functionality when you implement it.
          */}
          {/*
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          */}

          <button
            onClick={handleLogout}
            className="text-sm font-medium text-red-600 hover:text-red-800 transition"
            aria-label="Logout"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
