const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// Get comments for a post
router.get('/:postId', async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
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

// Add a comment to a post
router.post('/:postId', async (req, res) => {
  try {
    const { author, content } = req.body;
    
    if (!author || !author.username || !content) {
      return res.status(400).json({ error: 'Author and content are required' });
    }

    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const newComment = {
      author: {
        username: author.username
      },
      content: content.trim(),
      createdAt: new Date()
    };

    post.commentsList.push(newComment);
    post.comments = post.commentsList.length;
    await post.save();

    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

