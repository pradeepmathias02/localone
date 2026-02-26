import { useState } from 'react';

const views = ['Daily', 'Weekly', 'Monthly', 'Yearly'];

export const AnalyticsPanel = ({ analytics }) => {
  const [view, setView] = useState('Daily');

  return (
    <section className="card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-yellow-300">Analytics Dashboard</h2>
        <div className="flex gap-2">
          {views.map((option) => (
            <button
              key={option}
              onClick={() => setView(option)}
              className={`rounded-lg px-3 py-1 text-sm ${view === option ? 'bg-yellow-400 text-black' : 'bg-zinc-900 text-yellow-200 hover:bg-zinc-800'}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl bg-black p-3">
          <p className="text-sm text-yellow-200">Completed Tasks</p>
          <p className="text-2xl font-bold text-yellow-400">{analytics.completed}</p>
        </div>
        <div className="rounded-xl bg-black p-3">
          <p className="text-sm text-yellow-200">Pending Tasks</p>
          <p className="text-2xl font-bold text-yellow-400">{analytics.pending}</p>
        </div>
      </div>

      <div className="rounded-xl bg-black p-3">
        <p className="mb-2 text-sm text-yellow-200">Productivity Trend ({view})</p>
        <div className="space-y-2">
          {analytics.productivityTrend?.slice(-7).map((point) => (
            <div key={point.date} className="flex items-center justify-between rounded-lg bg-zinc-900 px-3 py-2 text-sm">
              <span>{point.date}</span>
              <span className="text-yellow-400">{point.completed} done / {point.pending} pending</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
