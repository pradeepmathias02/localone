import { motion } from 'framer-motion';

const urgencyStyles = {
  green: 'bg-green-500/25 border-green-400',
  yellow: 'bg-yellow-500/25 border-yellow-400',
  orange: 'bg-orange-500/25 border-orange-400',
  red: 'bg-red-500/25 border-red-400'
};

export const CalendarBoard = ({ tasks, events }) => (
  <section className="card space-y-4">
    <h2 className="text-xl font-semibold text-yellow-300">Smart Calendar Timeline</h2>
    <div className="grid gap-3">
      {[...tasks, ...events]
        .sort((a, b) => new Date(a.date || a.dueDate) - new Date(b.date || b.dueDate))
        .map((item) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl border p-3 ${urgencyStyles[item.urgencyColor || 'yellow'] || urgencyStyles.yellow}`}
          >
            <p className="font-medium">{item.title || item.eventName}</p>
            <p className="text-sm text-yellow-100">{new Date(item.date || item.dueDate).toDateString()}</p>
          </motion.div>
        ))}
    </div>
  </section>
);
