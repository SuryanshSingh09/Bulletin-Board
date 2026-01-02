import React from 'react';
import CommentsSection from './CommentsSection';

const PostModal = ({ post, onClose, onUpdate, currentUser, theme = 'dark' }) => {
  if (!post) return null;

  const getCategoryColor = (category) => {
    const colors = {
      General: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      News: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      Announcements: 'bg-red-500/20 text-red-400 border-red-500/30',
      Questions: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      Events: 'bg-green-500/20 text-green-400 border-green-500/30'
    };
    return colors[category] || colors.General;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <div 
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 ${
          theme === 'dark' ? 'bg-gray-800' : 'bg-white'
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-700/50 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className={`text-sm px-2 py-1 rounded-full border ${getCategoryColor(post.category)}`}>
                  {post.category}
                </span>
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
              <div className="flex items-center space-x-4 text-sm mb-4">
                <span className={`font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {post.author?.name || 'Unknown'}
                </span>
                <span className={`${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                  @{post.author?.username || 'user'}
                </span>
              </div>
            </div>
          </div>

          <div className={`prose max-w-none ${
            theme === 'dark' ? 'prose-invert' : ''
          }`}>
            <p className="whitespace-pre-line">{post.content}</p>
          </div>

          {post.image && (
            <div className="rounded-lg overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-auto max-h-[400px] object-cover"
              />
            </div>
          )}

          <div className="pt-4 border-t border-gray-700/50">
            <CommentsSection
              postId={post._id}
              currentUser={currentUser}
              theme={theme}
              onCommentAdded={() => onUpdate()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
