const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  author: {
    username: {
      type: String,
      required: true
    }
  },
  category: {
    type: String,
    required: true,
    enum: ['General', 'News', 'Announcements', 'Questions', 'Events']
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  likedBy: [{
    type: String // Array of usernames who liked this post
  }],
  comments: {
    type: Number,
    default: 0
  },
  commentsList: [{
    author: {
      username: {
        type: String,
        required: true
      }
    },
    content: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Update comments count when commentsList changes
postSchema.pre('save', function(next) {
  if (this.commentsList) {
    this.comments = this.commentsList.length;
  }
  // Sync likes count with likedBy array length
  if (this.likedBy) {
    this.likes = this.likedBy.length;
  }
  next();
});

// Format date for display
postSchema.virtual('formattedDate').get(function() {
  const date = this.createdAt;
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
});

postSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Post', postSchema);

