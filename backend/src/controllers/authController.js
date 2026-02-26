import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { createToken } from '../utils/jwt.js';

export const signup = async (req, res) => {
  try {
    const { email, username, password } = req.body;
    if (!email || !username || !password) {
      return res.status(400).json({ message: 'email, username and password are required' });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ email, username, passwordHash });
    const token = createToken(user);

    return res.status(201).json({ token, user: { id: user._id, email: user.email, username: user.username } });
  } catch (error) {
    return res.status(500).json({ message: 'Signup failed', detail: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user || !user.passwordHash) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = createToken(user);
    return res.json({ token, user: { id: user._id, email: user.email, username: user.username } });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed', detail: error.message });
  }
};

export const me = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch profile', detail: error.message });
  }
};
