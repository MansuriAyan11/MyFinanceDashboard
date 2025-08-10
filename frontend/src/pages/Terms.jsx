import React from 'react';

const Terms = () => {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl shadow-lg">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-center text-teal-600">
        Terms & Conditions
      </h1>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 border-b-2 border-teal-500 inline-block hover:underline transition">
          1. Acceptance of Terms
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          By accessing or using FinanceApp, you agree to be bound by these terms and all applicable laws.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 border-b-2 border-teal-500 inline-block hover:underline transition">
          2. User Responsibilities
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 leading-relaxed">
          <li>Provide accurate and up-to-date account information</li>
          <li>Maintain the confidentiality of login credentials</li>
          <li>Use the app for lawful financial tracking purposes</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 border-b-2 border-teal-500 inline-block hover:underline transition">
          3. Limitation of Liability
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          FinanceApp is provided “as is” without warranties of any kind. We are not liable for financial losses, data issues,
          or unexpected errors.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 border-b-2 border-teal-500 inline-block hover:underline transition">
          4. Changes to Terms
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          We may modify these terms at any time. Continued use of the app implies acceptance of the updated terms.
        </p>
      </section>

      <footer className="text-sm text-center text-gray-500 dark:text-gray-400 mt-12">
        Last updated: July 26, 2025
      </footer>
    </main>
  );
};

export default Terms;
