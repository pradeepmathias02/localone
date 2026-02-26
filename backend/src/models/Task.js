import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
    date: { type: Date, required: true },
    urgencyColor: { type: String, enum: ['green', 'yellow', 'orange', 'red'], default: 'green' }
  },
  { timestamps: true }
);

export const Task = mongoose.model('Task', taskSchema);
