import { useState, useEffect } from 'react';
import axios from 'axios';

const ProfilePage = ({ currentUser, onUpdateUser, theme = 'dark' }) => {
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [profileData, setProfileData] = useState({
    username: '',
    email: '',
    createdAt: ''
  });
  const [formData, setFormData] = useState({
    newUsername: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (currentUser && currentUser.username) {
      fetchProfile();
    }
  }, [currentUser?.username]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get(`/api/profile/${currentUser.username}`);
      setProfileData(response.data);
      setFormData({
        newUsername: response.data.username,
        email: response.data.email,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      setError(error.response?.data?.error || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUpdating(true);

    try {
      // Validate password change if new password is provided
      if (formData.newPassword) {
        if (!formData.currentPassword) {
          setError('Current password is required to change password');
          setUpdating(false);
          return;
        }
        if (formData.newPassword.length < 6) {
          setError('New password must be at least 6 characters');
          setUpdating(false);
          return;
        }
        if (formData.newPassword !== formData.confirmPassword) {
          setError('New passwords do not match');
          setUpdating(false);
          return;
        }
      }

      const updateData = {
        email: formData.email,
        ...(formData.newUsername !== profileData.username && {
          newUsername: formData.newUsername
        }),
        ...(formData.newPassword && {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        })
      };

      const response = await axios.put(`/api/profile/${currentUser.username}`, updateData);

      if (response.data && response.data.user) {
        setSuccess('Profile updated successfully!');
        
        const updatedUser = response.data.user;
        
        // Update current user in parent component first (important if username changed)
        if (onUpdateUser) {
          onUpdateUser(updatedUser);
        }
        
        // Update local state immediately
        setProfileData({
          username: updatedUser.username,
          email: updatedUser.email,
          createdAt: profileData.createdAt // Keep existing createdAt
        });
        
        // Update form data
        setFormData({
          newUsername: updatedUser.username,
          email: updatedUser.email,
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setError(error.response?.data?.error || 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div
        className={`rounded-lg p-6 border ${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-surface border-sand-border'
        }`}
      >
        <h1
          className={`text-3xl font-bold mb-6 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}
        >
          Profile Settings
        </h1>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-500/15 border border-green-500/40 rounded-lg text-green-600">
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/15 border border-red-500/40 rounded-lg text-red-600">
            {error}
          </div>
        )}

        {/* Profile Information */}
        <div className="mb-8">
          <h2
            className={`text-xl font-semibold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
          >
            Account Information
          </h2>
          <div
            className={`rounded-lg p-4 space-y-3 border ${
              theme === 'dark'
                ? 'bg-gray-700 border-gray-600'
                : 'bg-surface border-sand-border'
            }`}
          >
            <div>
              <label
                className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Username
              </label>
              <p className={theme === 'dark' ? 'text-white font-medium' : 'text-gray-900 font-medium'}>
                {profileData.username}
              </p>
            </div>
            <div>
              <label
                className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Email
              </label>
              <p className={theme === 'dark' ? 'text-white font-medium' : 'text-gray-900 font-medium'}>
                {profileData.email}
              </p>
            </div>
            <div>
              <label
                className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Member Since
              </label>
              <p className={theme === 'dark' ? 'text-white font-medium' : 'text-gray-900 font-medium'}>
                {formatDate(profileData.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Update Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <h2
            className={`text-xl font-semibold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
          >
            Update Profile
          </h2>

          {/* Username */}
          <div>
            <label
              className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Username
            </label>
            <input
              type="text"
              name="newUsername"
              value={formData.newUsername}
              onChange={handleChange}
              placeholder="Enter new username"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                theme === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-surface border-sand-border text-gray-900 placeholder-gray-500'
              }`}
              minLength={3}
            />
            <p className={`mt-1 text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
              Minimum 3 characters
            </p>
          </div>

          {/* Email */}
          <div>
            <label
              className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter new email"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                theme === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-surface border-sand-border text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>

          {/* Password Section */}
          <div className={`pt-6 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-sand-border'}`}>
            <h3
              className={`text-lg font-semibold mb-4 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              Change Password
            </h3>
            
            {/* Current Password */}
            <div className="mb-4">
              <label
                className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Current Password
              </label>
              <input
                type="password"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                placeholder="Enter current password"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-surface border-sand-border text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>

            {/* New Password */}
            <div className="mb-4">
              <label
                className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                New Password
              </label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Enter new password (leave blank to keep current)"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-surface border-sand-border text-gray-900 placeholder-gray-500'
                }`}
                minLength={6}
              />
              <p className={`mt-1 text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                Minimum 6 characters (leave blank to keep current password)
              </p>
            </div>

            {/* Confirm Password */}
            {formData.newPassword && (
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Confirm New Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm new password"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-surface border-sand-border text-gray-900 placeholder-gray-500'
                  }`}
                  minLength={6}
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={updating}
              className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {updating ? 'Updating...' : 'Update Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;

