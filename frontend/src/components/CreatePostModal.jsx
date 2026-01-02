import { useState, useEffect } from 'react';
import axios from 'axios';

const CreatePostModal = ({
  isOpen,
  onClose,
  onPostCreated,
  currentUser = '',
  theme = 'dark'
}) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General',
    author: {
      username: currentUser || ''
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Update username when currentUser changes or modal opens
  useEffect(() => {
    if (isOpen && currentUser) {
      setFormData(prev => ({
        ...prev,
        author: { ...prev.author, username: currentUser }
      }));
    }
  }, [isOpen, currentUser]);

  const categories = ['General', 'News', 'Announcements', 'Questions', 'Events'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'username') {
      setFormData({
        ...formData,
        author: { ...formData.author, username: value }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }
    if (!formData.content.trim()) {
      setError('Content is required');
      return;
    }
    if (!formData.author.username.trim()) {
      setError('Username is required');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post('/api/posts', formData);
      if (response.data) {
        // Reset form
        setFormData({
          title: '',
          content: '',
          category: 'General',
          author: {
            username: ''
          }
        });
        onPostCreated();
        onClose();
      }
    } catch (error) {
      console.error('Error creating post:', error);
      setError(error.response?.data?.error || 'Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      content: '',
      category: 'General',
      author: {
        username: ''
      }
    });
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className={`rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-lg ${
          theme === 'dark' ? 'bg-gray-800' : 'bg-surface'
        }`}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2
              className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              Create New Post
            </h2>
            <button
              onClick={handleClose}
              className={`transition-colors text-2xl ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              ×
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Author Username */}
            <div>
              <label
                className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Your Username *
              </label>
              <input
                type="text"
                name="username"
                value={formData.author.username}
                onChange={handleChange}
                placeholder="Enter your username"
                readOnly={!!currentUser}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-gray-400 ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-surface border-sand-border text-gray-900'
                } ${
                  currentUser ? 'cursor-not-allowed opacity-75' : ''
                }`}
                required
              />
              {currentUser && (
                <p
                  className={`mt-1 text-xs ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                  }`}
                >
                  Logged in as {currentUser}
                </p>
              )}
            </div>

            {/* Title */}
            <div>
              <label
                className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Post Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter post title"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-gray-400 ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-surface border-sand-border text-gray-900'
                }`}
                required
              />
            </div>

            {/* Category */}
            <div>
              <label
                className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-surface border-sand-border text-gray-900'
                }`}
                required
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Content */}
            <div>
              <label
                className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Post Content *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write your post content here..."
                rows={6}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-gray-400 resize-none ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white'
                    : 'bg-surface border-sand-border text-gray-900'
                }`}
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;

