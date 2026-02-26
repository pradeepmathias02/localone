import { CalendarEvent } from '../models/CalendarEvent.js';

export const createEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.create({ ...req.body, userId: req.user.userId });
    return res.status(201).json(event);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create event', detail: error.message });
  }
};

export const getEvents = async (req, res) => {
  try {
    const events = await CalendarEvent.find({ userId: req.user.userId }).sort({ dueDate: 1 });
    return res.json(events);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load events', detail: error.message });
  }
};
