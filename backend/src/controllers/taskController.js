import { Task } from '../models/Task.js';
import { resolveUrgencyColor } from '../utils/urgency.js';

export const createTask = async (req, res) => {
  try {
    const { title, date } = req.body;
    const task = await Task.create({
      userId: req.user.userId,
      title,
      date,
      urgencyColor: resolveUrgencyColor(date)
    });
    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create task', detail: error.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId }).sort({ date: 1 });
    return res.json(tasks.map((task) => ({ ...task.toObject(), urgencyColor: resolveUrgencyColor(task.date) })));
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load tasks', detail: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };
    if (payload.date) payload.urgencyColor = resolveUrgencyColor(payload.date);

    const task = await Task.findOneAndUpdate({ _id: id, userId: req.user.userId }, payload, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    return res.json(task);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update task', detail: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, userId: req.user.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete task', detail: error.message });
  }
};
