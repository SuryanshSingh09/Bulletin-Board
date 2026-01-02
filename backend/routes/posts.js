const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// Get all posts with optional filtering and sorting
router.get('/', async (req, res) => {
  try {
    const { category, sortBy, search } = req.query;
    
    let query = {};
    const andConditions = [];
    
    // Filter by category
    if (category && category !== 'All Categories' && category.trim() !== '') {
      andConditions.push({ category: category.trim() });
    }
    
    // Search functionality - search in title and content
    if (search && search.trim() !== '') {
      const searchRegex = { $regex: search.trim(), $options: 'i' };
      andConditions.push({
        $or: [
          { title: searchRegex },
          { content: searchRegex }
        ]
      });
    }
    
    // Combine conditions with $and if we have multiple conditions
    if (andConditions.length > 0) {
      if (andConditions.length === 1) {
        query = andConditions[0];
      } else {
        query.$and = andConditions;
      }
    }
    
    // Find posts with query
    let posts = await Post.find(query);
    
    // Sort posts
    if (sortBy === 'Latest') {
      posts = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'Oldest') {
      posts = posts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === 'Most Liked') {
      posts = posts.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    }
    
    res.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get single post
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get comments for a post
router.get('/:id/comments', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    // Sort comments by date (newest first)
    const sortedComments = (post.commentsList || []).sort((a, b) => {
      const dateA = a.createdAt || a._id?.getTimestamp?.() || new Date(0);
      const dateB = b.createdAt || b._id?.getTimestamp?.() || new Date(0);
      return new Date(dateB) - new Date(dateA);
    });
    res.json(sortedComments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new post
router.post('/', async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update post (like, comment, etc.)
router.patch('/:id', async (req, res) => {
  try {
    const { action, username } = req.body;
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    if (action === 'like') {
      if (!username) {
        return res.status(400).json({ error: 'Username is required to like a post' });
      }
      
      // Initialize likedBy array if it doesn't exist
      if (!post.likedBy) {
        post.likedBy = [];
      }
      
      // Check if user has already liked
      const userIndex = post.likedBy.indexOf(username);
      if (userIndex > -1) {
        // Unlike: remove from array
        post.likedBy.splice(userIndex, 1);
      } else {
        // Like: add to array
        post.likedBy.push(username);
      }
      
      // Update likes count
      post.likes = post.likedBy.length;
    } else if (action === 'comment') {
      post.comments += 1;
    }
    
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update post (edit)
router.put('/:id', async (req, res) => {
  try {
    const { username, title, content, category } = req.body;
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    // Check if user is the author
    if (post.author.username !== username) {
      return res.status(403).json({ error: 'You can only edit your own posts' });
    }
    
    // Update post fields
    if (title) post.title = title;
    if (content) post.content = content;
    if (category) post.category = category;
    
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete post
router.delete('/:id', async (req, res) => {
  try {
    const { username } = req.query; // Get username from query params
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    // Check if user is the author
    if (post.author.username !== username) {
      return res.status(403).json({ error: 'You can only delete your own posts' });
    }
    
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

