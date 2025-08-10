// frontend/src/components/layout/NavbarPublic.jsx

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Repeat, BarChart3, Bot, Info, Mail, UserPlus, LogIn, Menu, X, Sun, Moon
} from 'lucide-react';

export default function NavbarPublic() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );

  const location = useLocation();

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Transactions', path: '/transactions', icon: Repeat },
    { label: 'Reports', path: '/reports', icon: BarChart3 },
    { label: 'FinancAi', path: '/financeai', icon: Bot },
    { label: 'About', path: '/about', icon: Info },
    { label: 'Contact', path: '/contact', icon: Mail },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur shadow-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-700 dark:text-white">
          FinanceApp
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          {navLinks.map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-1 text-sm font-medium transition-colors duration-150 ${
                isActive(path)
                  ? 'text-blue-700 dark:text-blue-400 font-semibold'
                  : 'text-gray-700 dark:text-gray-300 hover:text-blue-600'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex gap-4 items-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/register" className="text-sm text-blue-700 font-semibold flex items-center gap-1">
            <UserPlus size={18} />
            Sign Up
          </Link>
          <Link to="/login" className="text-sm text-gray-700 dark:text-gray-200 flex items-center gap-1">
            <LogIn size={18} />
            Login
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-700 dark:text-gray-200"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Mobile Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 bg-white dark:bg-gray-800 space-y-2 transition-all duration-200 ease-in-out">
          {navLinks.map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={`block py-2 px-2 rounded-md hover:bg-blue-50 dark:hover:bg-gray-700 ${
                isActive(path) ? 'text-blue-700 font-semibold' : 'text-gray-800 dark:text-gray-100'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon size={18} />
                {label}
              </div>
            </Link>
          ))}

          <div className="border-t border-gray-300 dark:border-gray-600 pt-2 flex justify-between items-center">
            <div>
              <Link to="/register" className="block py-1 text-blue-700">
                <UserPlus size={18} className="inline mr-1" />
                Sign Up
              </Link>
              <Link to="/login" className="block py-1 text-gray-700 dark:text-gray-200">
                <LogIn size={18} className="inline mr-1" />
                Login
              </Link>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
              title="Toggle Theme"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
