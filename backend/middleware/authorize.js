module.exports = (roles = []) => {
  return (req, res, next) => {
    if (!req.member) return res.status(401).json({ message: 'Unauthorized' });
    if (!roles.includes(req.member.role)) return res.status(403).json({ message: 'Access forbidden' });
    next();
  };
};
