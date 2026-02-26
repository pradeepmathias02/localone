import { useEffect, useState } from 'react';
import { CalendarBoard } from '../components/CalendarBoard';
import { apiRequest } from '../api/client';

export const CalendarPage = () => {
  const [tasks, setTasks] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    Promise.all([apiRequest('/tasks'), apiRequest('/calendar-events')])
      .then(([taskItems, eventItems]) => {
        setTasks(taskItems);
        setEvents(eventItems);
      })
      .catch(() => {});
  }, []);

  return <CalendarBoard tasks={tasks} events={events} />;
};
