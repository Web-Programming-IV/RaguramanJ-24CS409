import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Protected route accessible to all authenticated QuickBite roles
router.get('/workspace', requireAuth, (req, res) => {
  res.json({
    message: `Welcome ${req.user.name}! Authenticated via JWT as ${req.user.role}.`,
    role: req.user.role,
  });
});

// Protected route: Admin and Manager only (Kitchen & Menu Operations)
router.get('/kitchen-ops', requireAuth, requireRole('admin', 'manager'), (req, res) => {
  res.json({
    allowed: true,
    scope: 'Admin & Manager Kitchen Operations',
    accessedBy: req.user.email,
  });
});

// Protected route: Admin, Manager, and Rider (Delivery Dispatch)
router.get('/deliveries', requireAuth, requireRole('admin', 'manager', 'rider'), (req, res) => {
  res.json({
    allowed: true,
    scope: 'QuickBite Active Delivery Queue',
    deliveries: [
      { id: 'QB-401', customer: 'Elena Rostova', kitchen: 'Urban Grill House', status: 'Out for Delivery' },
      { id: 'QB-402', customer: 'Marcus Vance', kitchen: 'Flame & Herb Kitchen', status: 'Preparing' },
    ],
  });
});

// Protected route: Admin only (RBAC User Management)
router.get('/users', requireAuth, requireRole('admin'), async (_req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({
      users: users.map((u) => ({
        id: u._id.toString(),
        name: u.name,
        email: u.email,
        role: u.role,
        status: u.status,
      })),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/users', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body || {};
    if (!name || !email || !password || !['admin', 'manager', 'rider'].includes(role)) {
      return res.status(400).json({ error: 'Valid name, email, password, and role are required.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(409).json({ error: 'Email already exists.' });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const created = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
      role,
    });

    return res.status(201).json({
      user: {
        id: created._id.toString(),
        name: created.name,
        email: created.email,
        role: created.role,
        status: created.status,
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.patch('/users/:id/role', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const { role, status } = req.body || {};
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    if (role && ['admin', 'manager', 'rider'].includes(role)) {
      user.role = role;
    }
    if (status && ['Active', 'Inactive'].includes(status)) {
      if (user._id.toString() === req.user._id.toString() && status === 'Inactive') {
        return res.status(400).json({ error: 'Cannot deactivate your own admin account.' });
      }
      user.status = status;
    }

    await user.save();
    return res.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
