import { useEffect, useState } from 'react';
import { AnalyticsPanel } from '../components/AnalyticsPanel';
import { apiRequest } from '../api/client';

export const DashboardPage = () => {
  const [analytics, setAnalytics] = useState({ completed: 0, pending: 0, productivityTrend: [] });

  useEffect(() => {
    apiRequest('/analytics').then(setAnalytics).catch(() => {});
  }, []);

  return <AnalyticsPanel analytics={analytics} />;
};
