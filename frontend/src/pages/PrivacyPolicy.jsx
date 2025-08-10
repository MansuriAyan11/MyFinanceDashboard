import React from 'react';

const PrivacyPolicy = () => {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12 text-gray-800 dark:text-gray-200">
      <h1 className="text-4xl font-extrabold text-teal-600 mb-10 text-center">Privacy Policy</h1>

      <p className="text-lg mb-10 leading-relaxed text-center max-w-3xl mx-auto">
        At <span className="font-semibold text-teal-500">FinanceApp</span>, your privacy matters. This policy explains how we collect,
        use, and protect your information while you use our services.
      </p>

      <div className="space-y-8">
        {/* Section */}
        <section className="bg-white/5 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm transition">
          <h2 className="text-2xl font-semibold text-teal-500 mb-3">1. Information We Collect</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Name, email address, and password during registration</li>
            <li>Transaction records you input manually</li>
            <li>Technical data like IP, device info, and usage behavior</li>
          </ul>
        </section>

        {/* Section */}
        <section className="bg-white/5 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm transition">
          <h2 className="text-2xl font-semibold text-teal-500 mb-3">2. How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Personalize your dashboard and insights</li>
            <li>Enable reminders and smart predictions</li>
            <li>Improve application performance and analytics</li>
          </ul>
        </section>

        {/* Section */}
        <section className="bg-white/5 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm transition">
          <h2 className="text-2xl font-semibold text-teal-500 mb-3">3. Data Security</h2>
          <p className="leading-relaxed">
            We use industry-standard practices to protect your data. However, no online system is perfectly secure. We recommend using strong passwords and keeping your devices safe.
          </p>
        </section>

        {/* Section */}
        <section className="bg-white/5 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm transition">
          <h2 className="text-2xl font-semibold text-teal-500 mb-3">4. Your Rights</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Access, edit, or delete your personal data</li>
            <li>Request a copy of your data (data portability)</li>
            <li>Withdraw your consent anytime</li>
          </ul>
        </section>

        {/* Section */}
        <section className="bg-white/5 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm transition">
          <h2 className="text-2xl font-semibold text-teal-500 mb-3">5. Contact Us</h2>
          <p>
            Questions or concerns? Reach out at{' '}
            <a href="mailto:support@financeapp.com" className="text-teal-500 underline hover:text-teal-600">
              support@financeapp.com
            </a>.
          </p>
        </section>
      </div>

      <p className="mt-10 text-sm text-center text-gray-500 dark:text-gray-400">
        Last updated: July 26, 2025
      </p>
    </main>
  );
};

export default PrivacyPolicy;
