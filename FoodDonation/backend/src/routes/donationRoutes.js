const express = require('express');
const router = express.Router();
const {
  createDonation,
  getDonations,
  acceptDonation,
  completeDonation,
} = require('../controllers/donationController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.post('/', authMiddleware, roleMiddleware('donor'), createDonation);
router.get('/', authMiddleware, getDonations);
router.put('/:id/accept', authMiddleware, roleMiddleware('volunteer'), acceptDonation);
router.put('/:id/complete', authMiddleware, roleMiddleware('volunteer'), completeDonation);

module.exports = router;
