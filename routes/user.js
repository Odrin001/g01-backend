import express from 'express';
import { register } from '../controllers/user.js';
import { login } from '../controllers/auth.js';
import { UserModel } from '../models/user.js';

const router = express.Router();

// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const result = await register(req.body);
    if (result.success) return res.status(201).json({ isAdded: true });
    return res.status(400).json({ isAdded: false, error: result.error });
  } catch (err) {
    return res.status(500).json({ isAdded: false, error: 'Server error' });
  }
});

// POST /api/users/student/login
router.post('/student/login', login);

// GET  (exclude soft-deleted users)
router.get('/', async (req, res) => {
  try {
    const users = await UserModel.find({ isDeleted: false }).select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// PUT (update user)
router.put('/:id', async (req, res) => {
  try {
    const user = await UserModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

// DELETE /api/users/:id (soft-delete)
router.delete('/:id', async (req, res) => {
  try {
    const user = await UserModel.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

export { router as userRoutes };
