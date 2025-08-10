import React, { useState } from 'react';
import { UserCog, Mail, Camera } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import defaultAvatar from '../assets/finance-hero.svg'; // ✅ Import the image properly

export default function Profile() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold">Loading user data...</h2>
        <p>Please wait or try refreshing the page.</p>
      </div>
    );
  }

  const [editMode, setEditMode] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'User',
    email: user?.email || 'user@example.com',
  });
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
    if (error) setError('');
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
    if (error) setError('');
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatar(e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      toast.error('Please upload a valid image file.');
    }
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify(profileData));
    setMessage('Profile updated successfully!');
    toast.success('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Passwords do not match');
      toast.error('Passwords do not match');
      return;
    }

    setMessage('Password changed successfully!');
    toast.success('Password changed successfully!');
    setPasswordData({ newPassword: '', confirmPassword: '' });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      logoutUser();
      navigate('/login');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-6">
        <UserCog className="w-6 h-6" />
        Profile Settings
      </h1>

      {message && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</div>}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <img
              src={avatar || defaultAvatar}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
            />
            <label className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1 cursor-pointer flex items-center justify-center w-7 h-7">
              <Camera className="w-4 h-4 text-white" />
              <input
                type="file"
                className="hidden"
                onChange={handleAvatarChange}
                accept="image/*"
              />
            </label>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-xl font-semibold">{profileData.name}</h2>
            <p className="text-gray-600 dark:text-gray-400">{profileData.email}</p>
            <button
              type="button"
              onClick={() => setEditMode(!editMode)}
              className="text-blue-600 hover:underline text-sm mt-1"
            >
              {editMode ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {editMode && (
          <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
            >
              Save Changes
            </button>
          </form>
        )}

        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-3">Change Password</h3>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
              <input
                type="password"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition-colors"
            >
              Update Password
            </button>
          </form>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="bg-blue-100 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800">Total Points</h3>
            <p className="text-2xl text-blue-900">1200</p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-700 dark:text-gray-300">Membership</h3>
            <p className="text-gray-800 dark:text-gray-200">Premium</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-6 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 w-full md:w-auto"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
