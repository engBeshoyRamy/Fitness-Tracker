import React, { useState } from 'react';
import { Calendar, Download, Filter } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import StatisticsGrid from './StatisticsGrid';
import WorkoutFrequencyChart from './WorkoutFrequencyChart';
import MuscleGroupChart from './MuscleGroupChart';
import ProgressTimeline from './ProgressTimeline';
import ConsistencyHeatmap from './ConsistencyHeatmap';

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const timeRanges = [
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
    { id: 'quarter', label: '3 Months' },
    { id: 'year', label: 'Year' },
  ];

  const metrics = [
    { id: 'all', label: 'All Metrics' },
    { id: 'volume', label: 'Volume' },
    { id: 'frequency', label: 'Frequency' },
    { id: 'duration', label: 'Duration' },
  ];

  const handleExport = () => {
    // Export functionality
    alert('Exporting analytics data...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Detailed insights into your fitness journey
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Download} onClick={handleExport}>
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card padding="default">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Time Range */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time Range
            </label>
            <div className="flex gap-2">
              {timeRanges.map(range => (
                <button
                  key={range.id}
                  onClick={() => setTimeRange(range.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    timeRange === range.id
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Filter */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Focus Metric
            </label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              {metrics.map(metric => (
                <option key={metric.id} value={metric.id}>
                  {metric.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Statistics Grid */}
      <StatisticsGrid timeRange={timeRange} />

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <WorkoutFrequencyChart timeRange={timeRange} />
        <MuscleGroupChart timeRange={timeRange} />
      </div>

      {/* Progress Timeline */}
      <ProgressTimeline timeRange={timeRange} />

      {/* Consistency Heatmap */}
      <ConsistencyHeatmap timeRange={timeRange} />

      {/* Insights Summary */}
      <Card padding="lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Key Insights
        </h2>
        <div className="space-y-3">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-sm text-green-800 dark:text-green-200">
              <strong>✅ Great Progress!</strong> Your workout frequency increased by 25% this month.
            </p>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>💡 Tip:</strong> You're focusing heavily on chest and legs. Consider adding more back exercises for balance.
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
            <p className="text-sm text-purple-800 dark:text-purple-200">
              <strong>🎯 Goal Alert:</strong> You're on track to hit your 50-workout milestone this month!
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;