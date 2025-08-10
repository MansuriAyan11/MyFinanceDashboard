import React from 'react';
import { Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
        <Info className="w-6 h-6 text-blue-500" />
        About FinanceApp
      </h1>

      <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
        FinanceApp is a modern financial management platform that helps you track transactions, analyze spending,
        create budgets, and even predict future expenses using AI. Our mission is to empower individuals with tools
        to take control of their finances confidently and intelligently — all in one place.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow transition-shadow">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">📊 Real-time Tracking</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track your income and expenses effortlessly in one place and stay updated with real-time financial insights.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow transition-shadow">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">🤖 AI-Powered Insights</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Get smart predictions about your spending habits using AI to improve your financial decisions.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow transition-shadow">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">📅 Budget Planning</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Set monthly budgets and goals to keep your finances on track and avoid overspending.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow transition-shadow">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">🔒 Secure & Private</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Your financial data is encrypted and stays confidential — we respect your privacy.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-10 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-xl shadow-lg p-6 text-center">
        <h2 className="text-2xl font-bold">Ready to Take Control of Your Finances?</h2>
        <p className="mt-2 text-blue-100">
          Join thousands of users who are already managing their money smarter.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-blue-700 hover:bg-blue-50 text-sm font-semibold px-6 py-2 rounded-full shadow-md transition"
          >
            Sign Up Free
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-transparent border border-white hover:bg-white hover:bg-opacity-10 text-white text-sm font-semibold px-6 py-2 rounded-full transition"
          >
            View Demo
          </button>
        </div>
      </div>
    </div>
  );
}