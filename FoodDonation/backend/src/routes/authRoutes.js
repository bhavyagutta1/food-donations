const express = require('express');
const router = express.Router();
const { googleAuth, getMe, selectRole } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/google', googleAuth);
router.get('/me', authMiddleware, getMe);
router.put('/select-role', authMiddleware, selectRole);

module.exports = router;
