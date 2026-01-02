import { useState } from 'react';

const Navbar = ({ 
  currentPage = 'Home',
  onNavigate,
  onShowMyPosts,
  onCreatePost,
  onShowProfile,
  onLogin,
  isLoggedIn = false,
  currentUser = '',
  theme = 'dark',
  onToggleTheme
}) => {
  const handleClick = (e, action) => {
    e.preventDefault();
    if (action === 'home' && onNavigate) {
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'myposts' && onShowMyPosts) {
      onShowMyPosts();
    } else if (action === 'create' && onCreatePost) {
      onCreatePost();
    } else if (action === 'profile' && onShowProfile) {
      onShowProfile();
    } else if (action === 'login' && onLogin) {
      onLogin();
    }
  };

  return (
    <nav
      className={`border-b animate-slide-down ${
        theme === 'dark'
          ? 'bg-gray-800 border-gray-700'
          : 'bg-surface border-sand-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={(e) => handleClick(e, 'home')}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <span className="text-2xl">📋</span>
            <span
              className={`text-xl font-semibold ${
                theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'
              }`}
            >
              Community Bulletin Board
            </span>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={(e) => handleClick(e, 'home')}
              className={`transition-colors ${
                currentPage === 'Home'
                  ? theme === 'dark'
                    ? 'text-cyan-400 hover:text-cyan-300'
                    : 'text-cyan-600 hover:text-cyan-500'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Home
            </button>
            <button
              onClick={(e) => handleClick(e, 'myposts')}
              className={`transition-colors ${
                currentPage === 'My Posts'
                  ? theme === 'dark'
                    ? 'text-cyan-400 hover:text-cyan-300'
                    : 'text-cyan-600 hover:text-cyan-500'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              My Posts
            </button>
            <button
              onClick={(e) => handleClick(e, 'create')}
              className={`transition-colors ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Create Post
            </button>
            <button
              onClick={(e) => handleClick(e, 'profile')}
              className={`transition-colors ${
                currentPage === 'Profile'
                  ? theme === 'dark'
                    ? 'text-cyan-400 hover:text-cyan-300'
                    : 'text-cyan-600 hover:text-cyan-500'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Profile
            </button>
          </div>

          {/* Theme Toggle, Login/Logout Button and User Info */}
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className={`w-10 h-10 flex items-center justify-center rounded-full border text-sm transition-colors focus:outline-none ${
                theme === 'dark'
                  ? 'border-gray-600 text-yellow-300 hover:bg-gray-700'
                  : 'border-sand-border text-gray-700 hover:bg-amber-50'
              }`}
              aria-label="Toggle light/dark mode"
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>
            {isLoggedIn && currentUser && (
              <span
                className={`text-sm hidden md:block ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                Welcome,{' '}
                <span
                  className={`font-medium ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'
                  }`}
                >
                  {currentUser.username}
                </span>
              </span>
            )}
            <button
              onClick={(e) => handleClick(e, 'login')}
              className={`px-6 py-2 rounded-lg transition-colors font-medium ${
                isLoggedIn
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-cyan-500 hover:bg-cyan-600 text-white'
              }`}
            >
              {isLoggedIn ? 'Logout' : 'Login'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

