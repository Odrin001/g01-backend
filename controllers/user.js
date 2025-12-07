import { UserModel } from '../models/user.js';
import bcrypt from 'bcryptjs';

// CREATE / REGISTER
export async function register(body) {
  if (!body || !body.username || !body.email || !body.password) {
    return { success: false, error: 'Missing required fields' };
  }
  try {
    const existing = await UserModel.findOne({ email: body.email });
    if (existing) return { success: false, error: 'Email already registered' };

    const hashed = await bcrypt.hash(body.password, 10);

    const newUser = new UserModel({
      username: body.username,
      email: body.email,
      password: hashed,
    });

    await newUser.save();
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// GET ALL USERS (exclude soft-deleted)
export async function getUsers() {
  try {
    const users = await UserModel.find({ isDeleted: false }).select('-password');
    return { success: true, users };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// UPDATE USER
export async function updateUser(id, data) {
  try {
    const updated = await UserModel.findByIdAndUpdate(id, data, { new: true });
    if (!updated) return { success: false, error: 'User not found' };
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// SOFT DELETE USER
export async function deleteUser(id) {
  try {
    const deleted = await UserModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    if (!deleted) return { success: false, error: 'User not found' };
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// RESET PASSWORD
export async function resetPassword(email, newPassword) {
  if (!email || !newPassword) return { success: false, error: 'Email and new password required' };
  try {
    const user = await UserModel.findOne({ email, isDeleted: false });
    if (!user) return { success: false, error: 'User not found' };

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
