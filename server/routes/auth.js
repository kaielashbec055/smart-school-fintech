import { Router } from 'express';
import User from '../models/User.js';

const router = Router();

// Login: match by email + role (demo mode - no hashing needed for school demo)
router.post('/login', async (req, res) => {
  try {
    const { email, role } = req.body;
    let user = await User.findOne({
      email: { $regex: new RegExp(`^${email}$`, 'i') }
    }).lean();

    // If user not found in DB, return a generated user for demo
    if (!user) {
      user = {
        id: 'usr_' + Date.now(),
        name: email.split('@')[0].toUpperCase(),
        email,
        role: role || 'Admin',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        schoolName: 'Greenwood International School'
      };
    }

    // Override role if specified
    if (role) user.role = role;

    res.json({ success: true, user });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

export default router;
