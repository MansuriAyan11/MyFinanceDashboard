import React from 'react';
import {
  Facebook,
  Linkedin,
  Github,
  ArrowUp,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  // Optional: Show error message if social links are down
  const handleSocialLinkError = (e) => {
    e.preventDefault();
    alert('This link is currently unavailable.');
  };

  return (
    <footer className="bg-white dark:bg-gray-900 py-10 border-t dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-1 md:grid-cols-3 gap-8">
        {/* Social */}
        <div>
          <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Follow Us</h4>
          <div className="flex gap-4 text-gray-600 dark:text-gray-300">
            <a
              href="https://facebook.com "
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              onClick={handleSocialLinkError}
              className="hover:text-blue-600 transition-colors duration-200"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://linkedin.com "
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onClick={handleSocialLinkError}
              className="hover:text-blue-700 transition-colors duration-200"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com "
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-gray-800 dark:hover:text-white transition-colors duration-200"
            >
              <Github size={20} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            <li>
              <Link to="/about" className="hover:underline hover:text-teal-600 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline hover:text-teal-600 transition-colors">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:underline hover:text-teal-600 transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:underline hover:text-teal-600 transition-colors">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Back to Top */}
        <div className="flex flex-col items-start md:items-end">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1 text-teal-600 hover:text-teal-800 hover:underline transition-colors"
            aria-label="Back to top"
          >
            Back to Top <ArrowUp size={18} />
          </button>

          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            © FinanceApp {new Date().getFullYear()}
          </p>

          {/* Optional: Error Message for Social Links */}
          <div className="mt-2 flex items-center text-xs text-gray-400 dark:text-gray-500">
            <AlertCircle size={12} className="mr-1" />
            <span>Social links are placeholders</span>
          </div>
        </div>
      </div>
    </footer>
  );
}