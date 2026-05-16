const express = require('express');
const router = express.Router();
const { getStats, getUsers, getDonations } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

// Admin check middleware using isAdmin flag
const adminOnly = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ message: 'Access forbidden: admins only' });
  }
  next();
};

router.use(authMiddleware, adminOnly);

router.get('/stats', getStats);
router.get('/users', getUsers);
router.get('/donations', getDonations);

module.exports = router;
