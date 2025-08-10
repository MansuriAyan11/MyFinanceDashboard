import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightCircle } from 'lucide-react';
import heroImg from '../../assets/finance-hero.svg';

export default function Hero() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <div className="order-2 md:order-1">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
            Take Control of Your <span className="text-teal-600 dark:text-teal-400">Finances</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-md">
            Track, analyze, and optimize your income and expenses effortlessly.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-2xl font-medium shadow-md hover:shadow-lg transition-all transform hover:scale-105"
          >
            Get Started <ArrowRightCircle className="ml-2" />
          </Link>
        </div>

        {/* Right Column */}
        <div className="order-1 md:order-2 flex justify-center relative">
          <div className="relative w-full max-w-md">
            <img
              src={heroImg}
              alt="Finance dashboard illustration"
              className="w-full h-auto object-contain"
              onError={(e) => {
                e.target.src = heroImg;
              }}
            />
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 shadow-lg p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Track expenses, build wealth, and plan for the future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}