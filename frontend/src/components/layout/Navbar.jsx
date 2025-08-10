import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Repeat,
  BarChart3,
  Bot,
  Info,
  Mail,
  UserPlus,
  LogIn,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser, theme, toggleTheme } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
  };

  // Protected nav items
  const protectedItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Transactions', path: '/transactions', icon: <Repeat size={18} /> },
    { label: 'Reports', path: '/reports', icon: <BarChart3 size={18} /> },
    { label: 'FinancAI', path: '/financai', icon: <Bot size={18} /> },
    { label: 'Settings', path: '/settings', icon: <UserPlus size={18} /> },
  ];

  // Public nav items
  const publicItems = [
    { label: 'About', path: '/about', icon: <Info size={18} /> },
    { label: 'Contact', path: '/contact', icon: <Mail size={18} /> },
  ];

  return (
    <header className="sticky top-0 bg-white dark:bg-gray-900 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold text-teal-600">FinanceApp</Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          {user && protectedItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? 'flex items-center gap-1 text-teal-600'
                  : 'flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-teal-600'
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          {publicItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? 'flex items-center gap-1 text-teal-600'
                  : 'flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-teal-600'
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Desktop Auth Buttons + Theme Toggle */}
        <div className="hidden md:flex gap-4 items-center">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-red-600 hover:text-red-800"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          ) : (
            <>
              <Link to="/register" className="text-sm font-medium text-teal-600 hover:underline">
                Sign Up
              </Link>
              <Link to="/login" className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline">
                Login
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-4 pb-4">
          {/* Protected Links */}
          {user &&
            protectedItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? 'flex items-center gap-2 py-2 text-teal-600'
                    : 'flex items-center gap-2 py-2 text-gray-700 dark:text-gray-200'
                }
                onClick={() => setOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}

          {/* Public Links */}
          {publicItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? 'flex items-center gap-2 py-2 text-teal-600'
                  : 'flex items-center gap-2 py-2 text-gray-700 dark:text-gray-200'
              }
              onClick={() => setOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={() => {
              toggleTheme();
              setOpen(false);
            }}
            className="flex items-center gap-2 py-2 text-gray-700 dark:text-gray-200"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {/* Auth Buttons */}
          {user ? (
            <button
              onClick={() => {
                handleLogout();
                setOpen(false);
              }}
              className="flex items-center gap-2 py-2 text-red-600 w-full"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          ) : (
            <>
              <Link
                to="/register"
                className="flex items-center gap-2 py-2 text-teal-600"
                onClick={() => setOpen(false)}
              >
                <UserPlus size={18} />
                <span>Sign Up</span>
              </Link>
              <Link
                to="/login"
                className="flex items-center gap-2 py-2 text-gray-700 dark:text-gray-200"
                onClick={() => setOpen(false)}
              >
                <LogIn size={18} />
                <span>Login</span>
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}