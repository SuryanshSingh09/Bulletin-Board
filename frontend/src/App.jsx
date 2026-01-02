import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PostsPage from './components/PostsPage';
import ProfilePage from './components/ProfilePage';
import CreatePostModal from './components/CreatePostModal';
import AuthModal from './components/AuthModal';
import axios from 'axios';

const API_URL = '/api';

// Configure axios to send credentials (cookies) with all requests
axios.defaults.withCredentials = true;

function App() {
  const [posts, setPosts] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('Latest');
  const [currentPage, setCurrentPage] = useState('Home');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // Check session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await axios.get(`${API_URL}/auth/me`);
        if (response.data && response.data.user) {
          setIsLoggedIn(true);
          setCurrentUser(response.data.user);
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('currentUser', JSON.stringify(response.data.user));
        }
      } catch (error) {
        // No active session
        setIsLoggedIn(false);
        setCurrentUser(null);
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
      }
    };
    checkSession();
  }, []);

  // Apply theme to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Debounce search term to avoid too many API calls
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (currentPage === 'My Posts' && currentUser && currentUser.username) {
        fetchPosts(true);
      } else if (currentPage === 'Home') {
        fetchPosts(false);
      }
    }, searchTerm ? 500 : 0); // 500ms delay for search, immediate for other changes

    return () => clearTimeout(timeoutId);
  }, [selectedCategory, sortBy, searchTerm, currentPage, currentUser]);

  const fetchPosts = async (filterByUser = false) => {
    try {
      setLoading(true);
      const params = {
        category: selectedCategory || 'All Categories',
        sortBy: sortBy || 'Latest',
        ...(searchTerm && searchTerm.trim() && { search: searchTerm.trim() })
      };
      const response = await axios.get(`${API_URL}/posts`, { params });
      const fetchedPosts = response.data || [];
      setAllPosts(fetchedPosts);
      
      if (filterByUser && currentUser && currentUser.username) {
        // Filter posts by current user
        const userPosts = fetchedPosts.filter(
          post => post.author?.username?.toLowerCase() === currentUser.username.toLowerCase()
        );
        setPosts(userPosts);
      } else {
        setPosts(fetchedPosts);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    if (page === 'home') {
      setSearchTerm('');
      setSelectedCategory('All Categories');
      setSortBy('Latest');
      fetchPosts(false);
    }
  };

  const handleShowMyPosts = () => {
    if (!isLoggedIn || !currentUser) {
      setShowAuthModal(true);
      return;
    }
    setCurrentPage('My Posts');
    fetchPosts(true);
  };

  const handleCreatePost = () => {
    if (!isLoggedIn || !currentUser) {
      setShowAuthModal(true);
      return;
    }
    setShowCreateModal(true);
  };

  const handlePostCreated = () => {
    // Refresh posts after creating a new one
    if (currentPage === 'My Posts' && currentUser && currentUser.username) {
      fetchPosts(true);
    } else {
      fetchPosts(false);
    }
  };

  const handleShowProfile = () => {
    if (!isLoggedIn || !currentUser) {
      setShowAuthModal(true);
      return;
    }
    setCurrentPage('Profile');
  };

  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  const handleLogin = async () => {
    if (isLoggedIn) {
      // Logout functionality
      const confirmLogout = window.confirm('Are you sure you want to logout?');
      if (confirmLogout) {
        try {
          await axios.post(`${API_URL}/auth/logout`);
          setIsLoggedIn(false);
          setCurrentUser(null);
          localStorage.removeItem('isLoggedIn');
          localStorage.removeItem('currentUser');
          if (currentPage === 'My Posts') {
            setCurrentPage('Home');
            fetchPosts(false);
          }
        } catch (error) {
          console.error('Logout error:', error);
          // Still clear local state even if API call fails
          setIsLoggedIn(false);
          setCurrentUser(null);
          localStorage.removeItem('isLoggedIn');
          localStorage.removeItem('currentUser');
        }
      }
    } else {
      setShowAuthModal(true);
    }
  };

  const handleLoginSuccess = (user) => {
    setIsLoggedIn(true);
    setCurrentUser(user);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(user));
    setShowAuthModal(false);
  };

  return (
    <div
      className={`relative overflow-hidden min-h-screen transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-gray-900 text-gray-100'
          : 'bg-sand text-gray-900'
      }`}
    >
      {/* Decorative animated background blobs */}
      <div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-30 blur-3xl animate-blob pointer-events-none"
        style={{ background: `linear-gradient(135deg, var(--blob-a), var(--blob-b))` }}
      />
      <div
        className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-22 blur-3xl animate-blob pointer-events-none"
        style={{ background: `linear-gradient(135deg, var(--blob-c), var(--blob-d))`, animationDelay: '2s' }}
      />
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onShowMyPosts={handleShowMyPosts}
        onCreatePost={handleCreatePost}
        onShowProfile={handleShowProfile}
        onLogin={handleLogin}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      {currentPage === 'Profile' ? (
        <ProfilePage
          currentUser={currentUser}
          onUpdateUser={handleUpdateUser}
          theme={theme}
        />
      ) : (
        <PostsPage
          posts={posts}
          loading={loading}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          fetchPosts={fetchPosts}
          currentUser={currentUser}
          theme={theme}
          isMyPosts={currentPage === 'My Posts'}
        />
      )}
      <CreatePostModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onPostCreated={handlePostCreated}
        currentUser={currentUser?.username || ''}
        theme={theme}
      />
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
        theme={theme}
      />

      {/* Floating Create Post Button */}
      <button
        onClick={handleCreatePost}
        className="fixed bottom-6 right-6 z-40 rounded-full shadow-lg px-5 py-3 font-semibold transition-transform transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 bg-cyan-500 hover:bg-cyan-600 text-white dark:focus:ring-offset-gray-900 flex items-center space-x-2"
        aria-label="Create a new post"
      >
        <span className="text-xl leading-none">＋</span>
        <span className="text-sm hidden sm:inline">Create</span>
      </button>
    </div>
  );
}

export default App;
