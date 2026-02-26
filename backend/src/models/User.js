import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, default: null },
    googleId: { type: String, default: null }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const User = mongoose.model('User', userSchema);
