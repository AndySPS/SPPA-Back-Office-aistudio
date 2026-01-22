import React from 'react';
import StatsCard from './StatsCard';
import SessionsChart from './SessionsChart';
import RecentUsers from './RecentUsers';
import { StatMetric } from '../types';

const Dashboard: React.FC = () => {
  const stats: StatMetric[] = [
    {
      title: 'Total Users',
      value: '100',
      increase: 10,
      iconType: 'users'
    },
    {
      title: 'Subscriptions',
      value: '200',
      increase: 20,
      iconType: 'subscriptions'
    },
    {
      title: 'Revenue',
      value: '10,000',
      increase: 60.5,
      iconType: 'revenue'
    }
  ];

  return (
    <>
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--space-lg)] mb-[var(--space-xl)]">
        {stats.map((stat, index) => (
          <StatsCard key={index} data={stat} />
        ))}
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-[var(--space-lg)]">
        {/* Chart Section - Takes up 2 columns on large screens */}
        <div className="xl:col-span-2 min-h-[400px]">
          <SessionsChart />
        </div>

        {/* Recent Users Section - Takes up 1 column on large screens */}
        <div className="xl:col-span-1 min-h-[400px]">
          <RecentUsers />
        </div>
      </div>
    </>
  );
};

export default Dashboard;