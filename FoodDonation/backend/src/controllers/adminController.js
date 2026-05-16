const User = require('../models/User');
const Donation = require('../models/Donation');

// GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const [totalUsers, totalDonations, pendingDonations, completedDonations] = await Promise.all([
      User.countDocuments({ isAdmin: false }),
      Donation.countDocuments(),
      Donation.countDocuments({ status: 'pending' }),
      Donation.countDocuments({ status: 'completed' }),
    ]);

    return res.status(200).json({
      totalUsers,
      totalDonations,
      pendingDonations,
      completedDonations,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch stats', error: error.message });
  }
};

// GET /api/admin/users
const getUsers = async (req, res) => {
  try {
    const users = await User.find({ isAdmin: false }).sort({ createdAt: -1 });
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};

// GET /api/admin/donations
const getDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('donor', 'name email picture')
      .populate('acceptedBy', 'name email picture')
      .sort({ createdAt: -1 });
    return res.status(200).json({ donations });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch donations', error: error.message });
  }
};

module.exports = { getStats, getUsers, getDonations };
