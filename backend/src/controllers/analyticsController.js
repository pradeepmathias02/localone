import { Task } from '../models/Task.js';

export const getAnalytics = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId });
    const completed = tasks.filter((task) => task.status === 'completed').length;
    const pending = tasks.length - completed;

    const byDate = tasks.reduce((acc, task) => {
      const key = new Date(task.date).toISOString().slice(0, 10);
      if (!acc[key]) acc[key] = { completed: 0, pending: 0 };
      acc[key][task.status === 'completed' ? 'completed' : 'pending'] += 1;
      return acc;
    }, {});

    return res.json({
      completed,
      pending,
      productivityTrend: Object.entries(byDate).map(([date, stats]) => ({ date, ...stats }))
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load analytics', detail: error.message });
  }
};
