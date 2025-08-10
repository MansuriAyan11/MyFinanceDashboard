// frontend/src/pages/Register.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../hooks/useAuth';
// ✅ FIX: Use globalAxiosInstance from AuthContext instead of old auth service
import { globalAxiosInstance } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (error) setError('');
    if (name === 'password' || name === 'confirmPassword') {
      setPasswordError('');
    }
  };

  const validatePassword = (password) => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return 'Password must contain at least one lowercase letter.';
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return 'Password must contain at least one uppercase letter.';
    }
    if (!/(?=.*\d)/.test(password)) {
      return 'Password must contain at least one number.';
    }
    if (!/(?=.*[\W_])/.test(password)) {
      return 'Password must contain at least one special character.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      toast.error('All fields are required');
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    const validationMessage = validatePassword(form.password);
    if (validationMessage) {
      setPasswordError(validationMessage);
      return;
    }

    setLoading(true);

    try {
      // ✅ FIX: Use globalAxiosInstance directly for registration
      await globalAxiosInstance.post("auth/registration/", {
        username: form.username,
        email: form.email,
        password: form.password,
        confirm_password: form.confirmPassword,
      });

      toast.success('Registration successful! You can now log in.');
      navigate('/login');
    } catch (err) {
      const data = err?.response?.data;
      let message = 'Registration failed. Please check your inputs.';

      if (data?.username) message = `Username: ${data.username[0]}`;
      else if (data?.email) message = `Email: ${data.email[0]}`;
      else if (data?.password) {
        message = `Password: ${data.password[0]}`;
        setPasswordError(data.password[0]);
      } else if (data?.detail) message = data.detail;

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-6">
        <h2 className="text-2xl font-semibold text-center flex items-center justify-center gap-2 text-gray-800 dark:text-white">
          <UserPlus className="w-5 h-5" />
          Create Your Account
        </h2>
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded-md flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Username
            </label>
            <input
              id="username"
              type="text"
              name="username"
              className="w-full mt-1 border border-gray-300 rounded-md p-2 dark:bg-gray-700 dark:text-white"
              value={form.username}
              onChange={handleChange}
              placeholder="john_doe"
              required
              disabled={loading}
            />
          </div>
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
              disabled={loading}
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
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 dark:text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordError && (
              <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {passwordError}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                className="w-full mt-1 border border-gray-300 rounded-md p-2 dark:bg-gray-700 dark:text-white"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                required
                disabled={loading}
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
            className={`w-full bg-green-600 hover:bg-green-700 text-white p-2 rounded flex justify-center items-center gap-2 transition-colors ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full inline-block"></span>
                <span>Registering...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Register</span>
              </>
            )}
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="text-blue-600 hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}