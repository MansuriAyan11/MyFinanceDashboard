import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const { loginUser, user, loading } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [localLoading, setLocalLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ Only here
    console.log("handleSubmit called. Form data:", form); 
    setLocalLoading(true);
    try {
      await loginUser(form.email, form.password); // ✅ Don't pass whole event
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setLocalLoading(false);
    }
  };

  const isLoading = localLoading || loading;
  console.log("Is Loading state:", isLoading);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-6">
        <h2 className="text-2xl font-semibold text-center flex items-center justify-center gap-2 text-gray-800 dark:text-white">
          <Lock className="w-5 h-5" />
          Login to Your Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="w-full mt-1 border border-gray-300 rounded-md p-2 dark:bg-gray-700 dark:text-white"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                className="w-full mt-1 border border-gray-300 rounded-md p-2 dark:bg-gray-700 dark:text-white"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 dark:text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded flex justify-center items-center gap-2 transition-colors ${
              isLoading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full inline-block"></span>
                <span>Logging in...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Login</span>
              </>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="text-green-600 hover:underline"
          >
            Register here
          </button>
        </p>
      </div>
    </div>
  );
}
