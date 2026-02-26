export const resolveUrgencyColor = (targetDate) => {
  const now = new Date();
  const due = new Date(targetDate);
  const dayDiff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (dayDiff <= 2) return 'red';
  if (dayDiff <= 5) return 'orange';
  if (dayDiff <= 10) return 'yellow';
  return 'green';
};
