import React from 'react';
import Hero from '../components/layout/Hero';
import Testimonials from '../components/layout/Testimonials';
import { useAuth } from '../hooks/useAuth';  // ✅ Fixed this line
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <main className="flex-1">
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Manage Your Finance Like a Pro</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Track, Analyze, and Grow your finances with our intuitive dashboard.
            </p>

            <div className="flex justify-center gap-4">
              {user ? (
                <button
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
                >
                  Go to Dashboard
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/register')}
                    className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg shadow-md transition"
                  >
                    Get Started
                  </button>
                  <button
                    onClick={() => navigate('/login')}
                    className="px-6 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-lg shadow-md hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                  >
                    Login
                  </button>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <Testimonials />

        {/* Features Section */}
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-10">Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
                <h3 className="text-xl font-semibold mb-3">Track Transactions</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Add, edit, and delete income and expense transactions with ease.
                </p>
              </div>
              <div className="p-6 rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
                <h3 className="text-xl font-semibold mb-3">Visual Reports</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Generate monthly reports and see where your money is going.
                </p>
              </div>
              <div className="p-6 rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
                <h3 className="text-xl font-semibold mb-3">AI-Powered Insights</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Get smart suggestions to improve your financial health.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}