// src/components/layout/DashboardLayout.jsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import SidebarDashboard from './SidebarDashboard';
import NavbarDashboard from './NavbarDashboard';

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Sidebar */}
      <SidebarDashboard
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1 min-w-0 transition-all duration-300">
        {/* Top Navbar */}
        <NavbarDashboard
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          collapsed={collapsed}
        />

        {/* Page Content */}
        <main
          className={`flex-1 px-4 py-6 md:px-8 md:py-10 transition-all duration-300 ${
            collapsed ? 'md:ml-16' : 'md:ml-64'
          }`}
        >
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
