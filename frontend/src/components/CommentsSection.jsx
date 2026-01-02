import { useState, useEffect } from 'react';
import axios from 'axios';

const CommentsSection = ({
  postId,
  isOpen,
  onClose,
  onCommentAdded,
  currentUser,
  theme = 'dark'
}) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [commentForm, setCommentForm] = useState({
    username: '',
    content: ''
  });
  const [error, setError] = useState('');

  // Set username from currentUser if logged in
  useEffect(() => {
    if (currentUser && currentUser.username) {
      setCommentForm(prev => ({
        ...prev,
        username: currentUser.username
      }));
    }
  }, [currentUser]);

  useEffect(() => {
    if (isOpen) {
      fetchComments();
    }
  }, [isOpen, postId]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/posts/${postId}/comments`);
      setComments(response.data || []);
    } catch (error) {
      console.error('Error fetching comments:', error);
      setComments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!currentUser || !currentUser.username) {
      setError('Please login to add comments');
      return;
    }

    if (!commentForm.content.trim()) {
      setError('Comment content is required');
      return;
    }

    setSubmitting(true);

    try {
      await axios.post(`/api/comments/${postId}`, {
        author: {
          username: currentUser.username
        },
        content: commentForm.content
      });

      setCommentForm({
        username: currentUser.username,
        content: ''
      });
      setError('');
      await fetchComments();
      if (onCommentAdded) {
        onCommentAdded();
      }
    } catch (error) {
      console.error('Error adding comment:', error);
      setError(error.response?.data?.error || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  };

  // Get first letter of username for avatar
  const getAvatarLetter = (username) => {
    if (!username) return '?';
    return username.charAt(0).toUpperCase();
  };

  // Generate a color based on username for consistent avatar colors
  const getAvatarColor = (username) => {
    if (!username) return 'bg-gray-500';
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500',
      'bg-indigo-500', 'bg-yellow-500', 'bg-red-500', 'bg-teal-500',
      'bg-orange-500', 'bg-cyan-500'
    ];
    const index = username.charCodeAt(0) % colors.length;
    return colors[index];
  };

  if (!isOpen) return null;

  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  const handleFormClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black bg-opacity-50 overflow-y-auto"
      onClick={onClose} // Close when clicking on the overlay
    >
      <div
        className={`rounded-lg w-full max-w-4xl my-8 flex flex-col border ${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-surface border-sand-border'
        }`}
        style={{ maxHeight: 'calc(100vh - 4rem)' }}
        onClick={handleModalClick}
      >
        {/* Header */}
        <div className={`p-6 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-sand-border'}`}>
          <div className="flex items-center justify-between">
            <h2
              className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              Comments
            </h2>
            <button
              onClick={onClose}
              className={`transition-colors text-2xl ${
                theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              ×
            </button>
          </div>
        </div>

        {/* Comments List */}
        <div className="flex-1 p-6 overflow-y-auto" style={{ minHeight: '200px' }}>
          {loading ? (
            <div className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Loading comments...
            </div>
          ) : comments.length === 0 ? (
            <div className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              No comments yet. Be the first to comment!
            </div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-4 border ${
                    theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-surface border-sand-border'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center mb-2 space-x-3">
                      {/* Avatar */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs flex-shrink-0 ${getAvatarColor(
                          comment.author?.username || 'Unknown'
                        )}`}
                      >
                        {getAvatarLetter(comment.author?.username || 'Unknown')}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`font-medium text-sm ${
                            theme === 'dark' ? 'text-white' : 'text-gray-900'
                          }`}
                        >
                          {comment.author?.username || 'Unknown'}
                        </span>
                        {comment.createdAt && (
                          <span className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                            {formatDate(comment.createdAt)}
                          </span>
                        )}
                      </div>
                    </div>
                    <p
                      className={`text-sm whitespace-pre-wrap ml-11 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-800'
                      }`}
                    >
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Comment Form */}
        <div className={`p-6 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-sand-border'}`}>
          {error && (
            <div className="p-3 mb-4 text-sm text-red-400 border rounded-lg bg-red-500/20 border-red-500/50">
              {error}
            </div>
          )}
          {!currentUser ? (
            <div className="p-4 text-sm text-center text-yellow-500 border rounded-lg bg-yellow-500/20 border-yellow-500/50">
              Please login to add comments
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Commenting as:{' '}
                <span className={theme === 'dark' ? 'text-cyan-400 font-medium' : 'text-cyan-600 font-medium'}>
                  {currentUser.username}
                </span>
              </div>
            <div className="flex space-x-2">
              <textarea
                placeholder="Write a comment..."
                value={commentForm.content}
                onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })}
                rows={2}
                className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none text-sm ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-surface border-sand-border text-gray-900 placeholder-gray-500'
                }`}
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2 text-sm font-medium text-white transition-colors rounded-lg bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentsSection;

