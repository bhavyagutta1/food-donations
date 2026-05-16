/**
 * roleMiddleware checks req.activeRole (set from JWT by authMiddleware).
 * Role enforcement is session-based — same user can be donor or volunteer
 * across different sessions without needing separate accounts.
 */
const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    // Admin bypass
    if (req.user.isAdmin) {
      return next();
    }

    if (!req.activeRole || !roles.includes(req.activeRole)) {
      return res.status(403).json({
        message: `Access forbidden: requires [${roles.join(', ')}] role`,
      });
    }

    next();
  };
};

module.exports = roleMiddleware;
