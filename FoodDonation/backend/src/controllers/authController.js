const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * Generate a JWT. activeRole is included so the backend can enforce
 * role-based access without a DB lookup on every request.
 * activeRole is NOT stored in the DB — it's session-scoped.
 */
const generateToken = (user, activeRole = null) => {
  return jwt.sign(
    {
      id: user._id,
      isAdmin: user.isAdmin,
      activeRole, // null until user picks a role on the SelectRole page
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

/** Serialize a user object for API responses */
const serializeUser = (user, activeRole = null) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  picture: user.picture,
  isAdmin: user.isAdmin,
  roles: user.roles,
  activeRole,          // current session role
  completedDeliveries: user.completedDeliveries,
  isAvailable: user.isAvailable,
  location: user.location,
  phone: user.phone,
});

// POST /api/auth/google
const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ message: 'Google credential is required' });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;

    let user = await User.findOne({ googleId });

    if (!user) {
      user = await User.findOne({ email });
      if (user) {
        user.googleId = googleId;
        user.picture = picture || user.picture;
        await user.save();
      } else {
        user = await User.create({ googleId, email, name, picture: picture || '' });
      }
    }

    // No activeRole yet — user must pick on SelectRole page
    const token = generateToken(user, null);

    return res.status(200).json({
      token,
      user: serializeUser(user, null),
    });
  } catch (error) {
    console.error('Google auth error:', error);
    return res.status(500).json({ message: 'Authentication failed', error: error.message });
  }
};

// GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const user = req.user;
    // activeRole comes from the decoded JWT (req.activeRole set by authMiddleware)
    return res.status(200).json({
      user: {
        ...serializeUser(user, req.activeRole),
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to get user', error: error.message });
  }
};

/**
 * PUT /api/auth/select-role
 * Sets the active role for this session by issuing a new JWT.
 * Also appends the role to the user's roles[] array if not already there
 * (for history / admin visibility), but does NOT lock the user into it.
 */
const selectRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!['donor', 'volunteer'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role. Choose donor or volunteer.' });
    }

    // Track that this user has used this role before (non-destructive)
    const user = await User.findById(req.user._id);
    if (!user.roles.includes(role)) {
      user.roles.push(role);
      await user.save();
    }

    const token = generateToken(user, role);

    return res.status(200).json({
      token,
      user: serializeUser(user, role),
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to select role', error: error.message });
  }
};

module.exports = { googleAuth, getMe, selectRole };
