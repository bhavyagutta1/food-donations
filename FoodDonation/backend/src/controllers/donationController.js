const Donation = require('../models/Donation');
const User = require('../models/User');

// POST /api/donations - Create donation (donor only)
const createDonation = async (req, res) => {
  try {
    const { title, quantity, location, pickupTime, notes } = req.body;

    if (!title || !quantity || !location || !pickupTime) {
      return res.status(400).json({ message: 'title, quantity, location, and pickupTime are required' });
    }

    const donation = await Donation.create({
      title,
      quantity,
      location,
      pickupTime,
      notes: notes || '',
      donor: req.user._id,
      status: 'pending',
    });

    await donation.populate('donor', 'name email picture');

    return res.status(201).json({ donation });
  } catch (error) {
    console.error('Create donation error:', error);
    return res.status(500).json({ message: 'Failed to create donation', error: error.message });
  }
};

// GET /api/donations - Get donations filtered by activeRole
const getDonations = async (req, res) => {
  try {
    let donations;
    const activeRole = req.activeRole;

    if (req.user.isAdmin) {
      donations = await Donation.find()
        .populate('donor', 'name email picture')
        .populate('acceptedBy', 'name email picture')
        .sort({ createdAt: -1 });
    } else if (activeRole === 'donor') {
      donations = await Donation.find({ donor: req.user._id })
        .populate('donor', 'name email picture')
        .populate('acceptedBy', 'name email picture')
        .sort({ createdAt: -1 });
    } else if (activeRole === 'volunteer') {
      donations = await Donation.find({
        $or: [
          { status: 'pending' },
          { acceptedBy: req.user._id },
        ],
      })
        .populate('donor', 'name email picture')
        .populate('acceptedBy', 'name email picture')
        .sort({ createdAt: -1 });
    } else {
      return res.status(403).json({ message: 'No active role selected. Please select a role first.' });
    }

    return res.status(200).json({ donations });
  } catch (error) {
    console.error('Get donations error:', error);
    return res.status(500).json({ message: 'Failed to get donations', error: error.message });
  }
};

// PUT /api/donations/:id/accept - Volunteer accepts a donation
const acceptDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    if (donation.status !== 'pending') {
      return res.status(400).json({ message: 'Donation is not available for acceptance' });
    }

    donation.status = 'accepted';
    donation.acceptedBy = req.user._id;
    await donation.save();

    await donation.populate('donor', 'name email picture');
    await donation.populate('acceptedBy', 'name email picture');

    return res.status(200).json({ donation });
  } catch (error) {
    console.error('Accept donation error:', error);
    return res.status(500).json({ message: 'Failed to accept donation', error: error.message });
  }
};

// PUT /api/donations/:id/complete - Volunteer marks donation completed
const completeDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    if (donation.status !== 'accepted') {
      return res.status(400).json({ message: 'Donation must be accepted before completing' });
    }

    if (donation.acceptedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only complete donations you accepted' });
    }

    donation.status = 'completed';
    await donation.save();

    await User.findByIdAndUpdate(req.user._id, { $inc: { completedDeliveries: 1 } });

    await donation.populate('donor', 'name email picture');
    await donation.populate('acceptedBy', 'name email picture');

    return res.status(200).json({ donation });
  } catch (error) {
    console.error('Complete donation error:', error);
    return res.status(500).json({ message: 'Failed to complete donation', error: error.message });
  }
};

module.exports = { createDonation, getDonations, acceptDonation, completeDonation };
