// src/components/layout/SideNavbar.jsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Repeat,
  BarChart3,
  Bot,
  UserCog,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Transactions', icon: Repeat, path: '/dashboard/transactions' },
  { name: 'Reports', icon: BarChart3, path: '/dashboard/reports' },
  { name: 'FinancAI', icon: Bot, path: '/dashboard/finance-ai' },
  { name: 'Profile', icon: UserCog, path: '/dashboard/profile' },
];

export default function Sidebar({
  collapsed = false,
  setCollapsed = () => {},
  mobileMenuOpen = false,
  setMobileMenuOpen = () => {},
}) {
  const { user, logoutUser, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      // Prefer context logout if provided
      if (typeof logoutUser === 'function') {
        logoutUser();
      } else {
        // Fallback: clear tokens locally
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
      }
      toast.success('Logged out successfully');
    } catch (e) {
      // Even if something fails, ensure tokens are cleared
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      toast.success('Logged out successfully');
    } finally {
      // Close mobile menu (if open) and navigate away
      setMobileMenuOpen(false);
      navigate('/login', { replace: true });
    }
  };

  const renderNavItems = () =>
    navItems.map(({ name, icon: Icon, path }) => (
      <NavLink
        key={name}
        to={path}
        className={({ isActive }) =>
          `flex items-center gap-3 p-3 rounded-lg transition-all ${
            isActive
              ? 'bg-teal-600 text-white'
              : 'text-gray-700 dark:text-gray-200 hover:bg-teal-100 dark:hover:bg-teal-800'
          }`
        }
        onClick={() => setMobileMenuOpen(false)}
      >
        <Icon size={20} />
        {!collapsed && <span>{name}</span>}
      </NavLink>
    ));

  return (
    <>
      {/* Mobile Trigger Button */}
      <div className="md:hidden p-4">
        <button onClick={() => setMobileMenuOpen(true)} aria-label="Open sidebar">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } bg-white dark:bg-gray-900 shadow-lg`}
      >
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="text-xl font-bold text-teal-600">Menu</h2>
          <button onClick={() => setMobileMenuOpen(false)} aria-label="Close sidebar">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {renderNavItems()}
          <hr className="my-2 border-gray-200 dark:border-gray-700" />
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 p-3 rounded-lg w-full text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg w-full"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </nav>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex md:flex-col h-screen shadow-lg sticky top-0 transition-all duration-300 ease-in-out ${
          collapsed ? 'w-16' : 'w-64'
        } ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
      >
        <div className="p-4 border-b dark:border-gray-700">
          <h2 className={`text-xl font-bold ${collapsed ? 'text-center' : ''}`}>
            {!collapsed ? 'FinanceApp' : '💼'}
          </h2>
        </div>

        <nav className="flex-1 p-4 space-y-2">{renderNavItems()}</nav>

        <div className="p-4 space-y-2 border-t dark:border-gray-700">
          {user && !collapsed && (
            <div className="text-sm text-gray-600 dark:text-gray-400 truncate">
              <p>{user.name}</p>
              <p className="text-xs text-gray-400">{user.email}</p>
            </div>
          )}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 p-3 rounded-lg w-full text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            {!collapsed && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg w-full"
          >
            <LogOut size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
