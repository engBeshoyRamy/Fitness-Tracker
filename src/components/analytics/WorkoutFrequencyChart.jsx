import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const WorkoutFrequencyChart = ({ timeRange = 'month' }) => {
  const weekData = [
    { day: 'Mon', workouts: 1 },
    { day: 'Tue', workouts: 0 },
    { day: 'Wed', workouts: 1 },
    { day: 'Thu', workouts: 1 },
    { day: 'Fri', workouts: 1 },
    { day: 'Sat', workouts: 0 },
    { day: 'Sun', workouts: 1 },
  ];

  const monthData = [
    { week: 'Week 1', workouts: 4 },
    { week: 'Week 2', workouts: 5 },
    { week: 'Week 3', workouts: 3 },
    { week: 'Week 4', workouts: 4 },
  ];

  const quarterData = [
    { month: 'Nov', workouts: 14 },
    { month: 'Dec', workouts: 16 },
    { month: 'Jan', workouts: 18 },
  ];

  const yearData = [
    { month: 'Jan', workouts: 18 },
    { month: 'Feb', workouts: 16 },
    { month: 'Mar', workouts: 20 },
    { month: 'Apr', workouts: 17 },
    { month: 'May', workouts: 19 },
    { month: 'Jun', workouts: 21 },
    { month: 'Jul', workouts: 18 },
    { month: 'Aug', workouts: 22 },
    { month: 'Sep', workouts: 19 },
    { month: 'Oct', workouts: 20 },
    { month: 'Nov', workouts: 23 },
    { month: 'Dec', workouts: 21 },
  ];

  const getData = () => {
    switch (timeRange) {
      case 'week':
        return weekData;
      case 'month':
        return monthData;
      case 'quarter':
        return quarterData;
      case 'year':
        return yearData;
      default:
        return monthData;
    }
  };

  const data = getData();
  const total = data.reduce((sum, item) => sum + item.workouts, 0);
  const average = (total / data.length).toFixed(1);

  return (
    <Card padding="lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Workout Frequency
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Workouts per {timeRange === 'week' ? 'day' : timeRange === 'year' ? 'month' : 'period'}
          </p>
        </div>
        <Badge variant="success" icon={TrendingUp}>
          {average} avg
        </Badge>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {timeRange === 'week' ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey={timeRange === 'week' ? 'day' : timeRange === 'year' ? 'month' : 'week'} 
                tick={{ fontSize: 12 }}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="workouts" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey={timeRange === 'week' ? 'day' : timeRange === 'year' ? 'month' : 'week'} 
                tick={{ fontSize: 12 }}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="workouts" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', r: 6 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{total}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">Average</p>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{average}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">Best</p>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {Math.max(...data.map(d => d.workouts))}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default WorkoutFrequencyChart;