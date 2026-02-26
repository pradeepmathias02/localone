import mongoose from 'mongoose';

const calendarEventSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    eventName: { type: String, required: true, trim: true },
    dueDate: { type: Date, required: true },
    priorityLevel: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' }
  },
  { timestamps: true }
);

export const CalendarEvent = mongoose.model('CalendarEvent', calendarEventSchema);
