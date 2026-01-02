import { useState, useEffect } from 'react';
import axios from 'axios';
import CommentsSection from './CommentsSection';
import EditPostModal from './EditPostModal';
import PostModal from './PostModal';

const PostCard = ({ post, onUpdate, currentUser, theme = 'dark' }) => {
  const API_URL = '/api';
  const [likes, setLikes] = useState(post.likes || 0);
  const [isLiked, setIsLiked] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [commentCount, setCommentCount] = useState(post.comments || 0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Check if current user is the post owner
  const isOwner = currentUser && currentUser.username && 
    post.author?.username?.toLowerCase() === currentUser.username.toLowerCase();

  // Check if user has liked this post
  useEffect(() => {
    if (currentUser && currentUser.username && post.likedBy && Array.isArray(post.likedBy)) {
      setIsLiked(post.likedBy.includes(currentUser.username));
    } else {
      setIsLiked(false);
    }
  }, [currentUser, post.likedBy]);

  // Sync comment count and likes when post updates
  useEffect(() => {
    setCommentCount(post.comments || 0);
    setLikes(post.likes || 0);
    setIsExpanded(false); // Reset expanded state when post changes
    if (currentUser && currentUser.username && post.likedBy && Array.isArray(post.likedBy)) {
      setIsLiked(post.likedBy.includes(currentUser.username));
    } else {
      setIsLiked(false);
    }
  }, [post.comments, post.likes, post.likedBy, post._id, currentUser]);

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

  const getCategoryIcon = (category) => {
    const icons = {
      Announcements: '📢',
      Questions: '❓',
      Events: '📅'
    };
    return icons[category] || '';
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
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

  const handleLike = async () => {
    if (!currentUser || !currentUser.username) {
      alert('Please login to like posts');
      return;
    }

    if (isLiking) return;
    
    try {
      setIsLiking(true);
      const wasLiked = isLiked;
      const newLikes = wasLiked ? likes - 1 : likes + 1;
      setIsLiked(!wasLiked);
      setLikes(newLikes);
      
      await axios.patch(`${API_URL}/posts/${post._id}`, { 
        action: 'like',
        username: currentUser.username
      });
      
      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.error('Error liking post:', error);
      // Revert on error
      setIsLiked(!isLiked);
      setLikes(likes);
      alert(error.response?.data?.error || 'Failed to like post');
    } finally {
      setIsLiking(false);
    }
  };

  const shouldShowReadMore = post.content && post.content.length > 150;

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return;
    }

    setIsDeleting(true);
    try {
      await axios.delete(`${API_URL}/posts/${post._id}`, {
        params: { username: currentUser.username }
      });
      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert(error.response?.data?.error || 'Failed to delete post');
    } finally {
      setIsDeleting(false);
    }
  };

  const handlePostUpdated = () => {
    if (onUpdate) {
      onUpdate();
    }
  };

  const handleCommentClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowComments(!showComments);
  };

  const handleCardClick = (e) => {
    // Don't trigger modal if clicking on interactive elements
    if (
      e.target.closest('button') || 
      e.target.closest('a') || 
      e.target.closest('.comments-section')
    ) {
      return;
    }
    setShowPostModal(true);
  };

  return (
    <div
      className={`rounded-xl border overflow-hidden transition-all duration-300 hover:shadow-lg p-6 ${
        theme === 'dark' 
          ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
          : 'bg-white border-gray-200 hover:border-gray-300'
      }`}
      onClick={handleCardClick}
      style={{ cursor: 'pointer' }}
    >
      {/* Author Info */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {/* Avatar */}
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm ${getAvatarColor(
              post.author?.username || 'Unknown'
            )}`}
          >
            {getAvatarLetter(post.author?.username || 'Unknown')}
          </div>
          <div>
            <p
              className={`text-sm font-medium ${
                theme === 'dark' ? 'text-gray-200' : 'text-gray-900'
              }`}
            >
              {post.author?.username || 'Unknown'}
            </p>
            <p
              className={`text-xs ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
              }`}
            >
              {formatDate(post.createdAt) || post.formattedDate}
            </p>
          </div>
        </div>
        {/* Edit/Delete Buttons - Only show for post owner */}
        {isOwner && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowEditModal(true)}
              className="px-2 py-1 text-sm text-gray-400 transition-colors hover:text-cyan-400"
              title="Edit post"
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-2 py-1 text-sm text-gray-400 transition-colors hover:text-red-400 disabled:opacity-50"
              title="Delete post"
            >
              🗑️
            </button>
          </div>
        )}
      </div>

      {/* Category Tag */}
      <div className="mb-4">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(
            post.category
          )}`}
        >
          {getCategoryIcon(post.category)}
          {getCategoryIcon(post.category) && ' '}
          {post.category}
        </span>
      </div>

      {/* Post Title */}
      <h3
        className={`text-xl font-bold mb-4 ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}
      >
        {post.title}
      </h3>

      {/* Post Content */}
      <div className="mb-6">
        <div 
          className={`text-base leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          } ${!isExpanded && shouldShowReadMore ? 'line-clamp-4' : 'space-y-4'}`}
        >
          {post.content.split('\n').map((paragraph, i) => (
            <p key={i}>{paragraph || <br />}</p>
          ))}
        </div>
        {shouldShowReadMore && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`text-sm mt-3 font-medium transition-colors ${
              theme === 'dark'
                ? 'text-cyan-400 hover:text-cyan-300'
                : 'text-cyan-600 hover:text-cyan-700'
            }`}
          >
            {isExpanded ? 'Read less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Engagement Stats */}
      <div className="flex items-center space-x-6 text-sm pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleLike}
          disabled={isLiking || !currentUser}
          className={`flex items-center space-x-1 transition-colors disabled:opacity-50 ${
            isLiked 
              ? 'text-red-500 hover:text-red-400' 
              : currentUser 
                ? 'hover:text-red-400' 
                : 'opacity-50 cursor-not-allowed'
          }`}
          title={!currentUser ? 'Login to like posts' : ''}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span>
          <span>{likes}</span>
        </button>
        <button
          onClick={handleCommentClick}
          className={`comment-button flex items-center space-x-1 transition-colors ${
            currentUser 
              ? 'hover:text-cyan-400' 
              : 'opacity-50 cursor-not-allowed'
          }`}
          title={!currentUser ? 'Login to comment' : ''}
        >
          <span>💬</span>
          <span>{commentCount}</span>
        </button>
      </div>

      {/* Comments Section Modal */}
      <CommentsSection
        postId={post._id}
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        onCommentAdded={() => {
          setCommentCount(commentCount + 1);
          if (onUpdate) {
            onUpdate();
          }
        }}
        currentUser={currentUser}
        theme={theme}
      />

      {showEditModal && (
        <EditPostModal
          isOpen={showEditModal}
          post={post}
          onClose={() => setShowEditModal(false)}
          onPostUpdated={handlePostUpdated}
          theme={theme}
        />
      )}
      
      {showPostModal && (
        <PostModal
          post={post}
          onClose={() => setShowPostModal(false)}
          onUpdate={onUpdate}
          currentUser={currentUser}
          theme={theme}
        />
      )}
    </div>
  );
};

export default PostCard;
