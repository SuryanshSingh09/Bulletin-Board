const express = require('express');
const router = express.Router();

// Get all categories
router.get('/', (req, res) => {
  const categories = [
    { name: 'All Categories', value: 'All Categories' },
    { name: 'General', value: 'General' },
    { name: 'News', value: 'News' },
    { name: 'Announcements', value: 'Announcements' },
    { name: 'Questions', value: 'Questions' },
    { name: 'Events', value: 'Events' }
  ];
  res.json(categories);
});

module.exports = router;

