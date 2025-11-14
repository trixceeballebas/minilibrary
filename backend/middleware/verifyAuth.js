const jwt = require('jsonwebtoken');
const Member = require('../model/Member');

module.exports = async (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access denied. No token.' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.member = await Member.findById(decoded.id).select('-passwordHash');
    if (!req.member) return res.status(401).json({ message: 'Member not found.' });
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token.' });
  }
};
