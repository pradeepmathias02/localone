import { useState } from 'react';

export const TaskTable = ({ tasks, onToggle, onCreate }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (!title || !date) return;
    onCreate({ title, date });
    setTitle('');
    setDate('');
  };

  return (
    <section className="card space-y-4">
      <h2 className="text-xl font-semibold text-yellow-300">Daily Task Table</h2>
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-3">
        <input className="rounded-lg bg-black px-3 py-2" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="rounded-lg bg-black px-3 py-2" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-black hover:bg-yellow-300">Add Task</button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-yellow-300">
            <tr>
              <th className="p-2">Done</th>
              <th className="p-2">Task</th>
              <th className="p-2">Date</th>
              <th className="p-2">Urgency</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id} className="border-t border-yellow-500/20">
                <td className="p-2">
                  <input type="checkbox" checked={task.status === 'completed'} onChange={() => onToggle(task)} />
                </td>
                <td className="p-2">{task.title}</td>
                <td className="p-2">{new Date(task.date).toLocaleDateString()}</td>
                <td className="p-2 capitalize text-yellow-100">{task.urgencyColor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
