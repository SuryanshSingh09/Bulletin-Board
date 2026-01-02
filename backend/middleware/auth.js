// Middleware to check if user is authenticated
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    // Attach user to request object for easy access
    req.user = req.session.user;
    next();
  } else {
    res.status(401).json({ error: 'Authentication required' });
  }
};

module.exports = { requireAuth };

