import { useEffect, useState } from 'react';
import { TaskTable } from '../components/TaskTable';
import { apiRequest } from '../api/client';

export const TasksPage = () => {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const result = await apiRequest('/tasks');
    setTasks(result);
  };

  useEffect(() => {
    loadTasks().catch(() => {});
  }, []);

  const createTask = async (payload) => {
    await apiRequest('/tasks', { method: 'POST', body: JSON.stringify(payload) });
    await loadTasks();
  };

  const toggleTask = async (task) => {
    await apiRequest(`/tasks/${task._id}`, {
      method: 'PUT',
      body: JSON.stringify({ status: task.status === 'completed' ? 'pending' : 'completed' })
    });
    await loadTasks();
  };

  return <TaskTable tasks={tasks} onCreate={createTask} onToggle={toggleTask} />;
};
