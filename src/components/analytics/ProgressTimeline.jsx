import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const ProgressTimeline = ({ timeRange = 'month' }) => {
  const [selectedMetric, setSelectedMetric] = useState('volume');

  const weekData = [
    { date: 'Mon', volume: 8500, duration: 45, calories: 425 },
    { date: 'Tue', volume: 0, duration: 0, calories: 0 },
    { date: 'Wed', volume: 9200, duration: 50, calories: 475 },
    { date: 'Thu', volume: 7800, duration: 40, calories: 400 },
    { date: 'Fri', volume: 10100, duration: 55, calories: 525 },
    { date: 'Sat', volume: 0, duration: 0, calories: 0 },
    { date: 'Sun', volume: 8900, duration: 45, calories: 450 },
  ];

  const monthData = [
    { date: '01/04', volume: 8500, duration: 45, calories: 425 },
    { date: '01/05', volume: 9200, duration: 50, calories: 475 },
    { date: '01/06', volume: 7800, duration: 40, calories: 400 },
    { date: '01/07', volume: 10100, duration: 55, calories: 525 },
    { date: '01/08', volume: 8900, duration: 45, calories: 450 },
    { date: '01/09', volume: 11200, duration: 60, calories: 550 },
    { date: '01/10', volume: 9500, duration: 48, calories: 475 },
  ];

  const quarterData = [
    { date: 'Nov 1-7', volume: 58000, duration: 320, calories: 3200 },
    { date: 'Nov 8-14', volume: 62000, duration: 340, calories: 3400 },
    { date: 'Nov 15-21', volume: 59000, duration: 330, calories: 3300 },
    { date: 'Nov 22-28', volume: 64000, duration: 350, calories: 3500 },
    { date: 'Dec 1-7', volume: 61000, duration: 335, calories: 3350 },
    { date: 'Dec 8-14', volume: 65000, duration: 360, calories: 3600 },
    { date: 'Dec 15-21', volume: 63000, duration: 345, calories: 3450 },
    { date: 'Dec 22-28', volume: 66000, duration: 365, calories: 3650 },
    { date: 'Jan 1-7', volume: 64000, duration: 355, calories: 3550 },
    { date: 'Jan 8-14', volume: 68000, duration: 375, calories: 3750 },
  ];

  const getData = () => {
    switch (timeRange) {
      case 'week':
        return weekData;
      case 'month':
        return monthData;
      case 'quarter':
      case 'year':
        return quarterData;
      default:
        return monthData;
    }
  };

  const data = getData();

  const metrics = [
    { id: 'volume', label: 'Volume (lbs)', color: '#8B5CF6' },
    { id: 'duration', label: 'Duration (min)', color: '#3B82F6' },
    { id: 'calories', label: 'Calories', color: '#F59E0B' },
  ];

  const getMetricValue = (item) => {
    return item[selectedMetric];
  };

  const total = data.reduce((sum, item) => sum + getMetricValue(item), 0);
  const average = (total / data.filter(item => getMetricValue(item) > 0).length).toFixed(0);

  return (
    <Card padding="lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Progress Timeline
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Track your improvement over time
          </p>
        </div>
        
        <div className="flex gap-2">
          {metrics.map(metric => (
            <button
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedMetric === metric.id
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {metric.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                <stop 
                  offset="5%" 
                  stopColor={metrics.find(m => m.id === selectedMetric)?.color} 
                  stopOpacity={0.8}
                />
                <stop 
                  offset="95%" 
                  stopColor={metrics.find(m => m.id === selectedMetric)?.color} 
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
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
            <Area 
              type="monotone" 
              dataKey={selectedMetric} 
              stroke={metrics.find(m => m.id === selectedMetric)?.color}
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorMetric)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {total.toLocaleString()}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">Average</p>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {average}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">Peak</p>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {Math.max(...data.map(d => getMetricValue(d))).toLocaleString()}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">Trend</p>
          <div className="flex items-center justify-center gap-1">
            <TrendingUp size={20} className="text-green-500" />
            <p className="text-xl font-bold text-green-500">+12%</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProgressTimeline;