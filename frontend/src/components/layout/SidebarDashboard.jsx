// src/components/layout/SidebarDashboard.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  User,
  BarChart,
  LogOut,
  Settings,
  Menu,
  X,
  Wallet,
  BrainCircuit,
} from 'lucide-react';

// ✅ CORRECTED IMPORT: The import path is now correct.
import { useAuth } from '../../hooks/useAuth';

const navLinks = [
  { name: 'Dashboard', path: '/dashboard', icon: <Home size={18} /> },
  { name: 'Profile', path: '/dashboard/profile', icon: <User size={18} /> },
  { name: 'Transactions', path: '/dashboard/transactions', icon: <Wallet size={18} /> },
  { name: 'Finance AI', path: '/dashboard/finance-ai', icon: <BrainCircuit size={18} /> },
  { name: 'Reports', path: '/dashboard/reports', icon: <BarChart size={18} /> },
  { name: 'Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
];

export default function SidebarDashboard({
  collapsed,
  setCollapsed,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const location = useLocation();
  const { user, logoutUser } = useAuth();

  const isActive = (path) => location.pathname === path;

  // IMPORTANT: Add an early return if the user object is not yet loaded
  // This prevents the app from crashing while the auth state is being checked.
  if (!user) {
    return null;
  }

  return (
    <>
      {/* Overlay on mobile */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed z-40 inset-y-0 left-0 transform ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static transition-transform duration-300 ease-in-out
        ${collapsed ? 'md:w-16' : 'md:w-64'} w-64 bg-white dark:bg-gray-800 shadow-lg flex flex-col`}
      >
        {/* Top Logo + Collapse Toggle */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
          <span className="text-lg font-semibold text-gray-800 dark:text-white">
            {!collapsed && 'FinancePro'}
          </span>
          <button
            onClick={() =>
              mobileMenuOpen
                ? setMobileMenuOpen(false)
                : setCollapsed((prev) => !prev)
            }
            className="md:block p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Toggle sidebar"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive(link.path)
                  ? 'bg-blue-100 dark:bg-gray-700 text-blue-600 dark:text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              } ${collapsed ? 'justify-center' : 'justify-start'}`}
            >
              {link.icon}
              {!collapsed && link.name}
            </Link>
          ))}
        </nav>

        {/* User & Logout */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          {!collapsed && user && (
            <div className="flex items-center gap-3 mb-3">
              {/* Fallback for user avatar */}
              <img
                src={user.avatar || 'https://i.pravatar.cc/40'}
                alt="Avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                <p className="text-gray-500 dark:text-gray-400">{user.role}</p>
              </div>
            </div>
          )}
          <button
            onClick={logoutUser}
            className={`w-full flex items-center gap-2 text-sm px-4 py-2 rounded-md text-red-600 hover:bg-red-100 dark:hover:bg-red-900 ${
              collapsed ? 'justify-center' : 'justify-start'
            }`}
          >
            <LogOut size={18} />
            {!collapsed && 'Logout'}
          </button>
        </div>
      </aside>
    </>
  );
}
