import PostCard from './PostCard';

const PostsPage = ({
  posts,
  loading,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  fetchPosts,
  currentUser,
  theme = 'dark',
  isMyPosts = false
}) => {
  const categories = [
    { value: 'All Categories', label: 'All' },
    { value: 'General', label: 'General' },
    { value: 'Events', label: 'Events' },
    { value: 'Announcements', label: 'Announcements' },
    { value: 'News', label: 'News' },
    { value: 'Questions', label: 'Questions' }
  ];

  const sortOptions = ['Latest', 'Oldest', 'Most Liked'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside
          className={`h-fit rounded-lg border px-4 py-5 shadow-sm lg:sticky lg:top-24 ${
            theme === 'dark'
              ? 'bg-gray-800/80 border-gray-700'
              : 'bg-surface border-sand-border'
          }`}
        >
          <h2 className="text-lg font-semibold mb-4">Categories</h2>
          <div className="flex lg:flex-col gap-3 overflow-x-auto pb-1">
            {categories.map((category) => {
              const isActive = selectedCategory === category.value;
              return (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`flex-1 lg:w-full text-left px-4 py-2 rounded-lg border transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-cyan-500 text-white border-cyan-500'
                      : theme === 'dark'
                        ? 'bg-gray-900/60 border-gray-700 text-gray-200 hover:border-cyan-500/60'
                        : 'bg-white border-sand-border text-gray-800 hover:border-cyan-500/60'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Header Section */}
          <div>
            <h1 className="text-4xl font-bold mb-2">Community Posts</h1>
            <p
              className={`mb-6 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              This is your shared space to post announcements, discover local events, share opportunities, and stay connected. 
            </p>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    theme === 'dark'
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500'
                      : 'bg-surface border-sand-border text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>

              {/* Mobile category selector, sidebar handles desktop */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 lg:hidden ${
                  theme === 'dark'
                    ? 'bg-gray-800 border-gray-700 text-white'
                    : 'bg-surface border-sand-border text-gray-900'
                }`}
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  theme === 'dark'
                      ? 'bg-gray-800 border-gray-700 text-white'
                      : 'bg-surface border-sand-border text-gray-900'
                }`}
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Posts Grid / States */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg p-6 border animate-pulse ${
                    theme === 'dark'
                      ? 'bg-gray-800 border-gray-700'
                      : 'bg-surface border-sand-border'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="space-y-2">
                      <div className="h-3 w-24 rounded bg-gray-600/60" />
                      <div className="h-2 w-32 rounded bg-gray-600/40" />
                    </div>
                    <div className="h-6 w-20 rounded-full bg-gray-600/40" />
                  </div>
                  <div className="h-5 w-3/4 rounded bg-gray-600/60 mb-3" />
                  <div className="space-y-2 mb-4">
                    <div className="h-3 w-full rounded bg-gray-600/40" />
                    <div className="h-3 w-5/6 rounded bg-gray-600/30" />
                  </div>
                  <div className="flex space-x-4">
                    <div className="h-4 w-16 rounded bg-gray-600/40" />
                    <div className="h-4 w-16 rounded bg-gray-600/30" />
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16">
              <h2
                className={`text-2xl font-semibold mb-3 ${
                  theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
                }`}
              >
                {isMyPosts ? "You haven't created any posts yet" : 'No posts found'}
              </h2>
              <p
                className={`mb-4 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {isMyPosts
                  ? 'Use the + Create button in the bottom-right corner to share your first bulletin.'
                  : 'Try adjusting your search or filters, or create a new post using the + Create button.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard 
                  key={post._id} 
                  post={post} 
                  onUpdate={fetchPosts}
                  currentUser={currentUser}
                  theme={theme}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostsPage;

