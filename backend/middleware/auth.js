const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async function(req, res, next) {
  // Get the Token from the Header
  const token = req.header('Authorization')?.replace('Bearer ','');
  // Check if the Token Exists
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    // Verify the Token
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // Get the User from the Database
    req.user = await User.findById(payload.id).select('-passwordHash');
    // Check if the User Still Exists
    if (!req.user) return res.status(401).json({ error: 'Invalid user' });
    // Call the Next Middleware
    next();
  } catch (err) { 
    // Handle Invalid Tokens
    res.status(401).json({ error: 'Invalid token' }); }
};
