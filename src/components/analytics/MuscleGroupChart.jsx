import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Activity } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const MuscleGroupChart = ({ timeRange = 'month' }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const muscleGroupData = [
    { name: 'Chest', value: 22, sets: 88, color: '#8B5CF6' },
    { name: 'Back', value: 20, sets: 80, color: '#3B82F6' },
    { name: 'Legs', value: 25, sets: 100, color: '#10B981' },
    { name: 'Shoulders', value: 15, sets: 60, color: '#F59E0B' },
    { name: 'Arms', value: 12, sets: 48, color: '#EF4444' },
    { name: 'Core', value: 6, sets: 24, color: '#6366F1' },
  ];

  const totalSets = muscleGroupData.reduce((sum, item) => sum + item.sets, 0);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-semibold text-gray-900 dark:text-gray-100">
            {payload[0].name}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {payload[0].value}% ({payload[0].payload.sets} sets)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card padding="lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Muscle Group Distribution
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Training volume by muscle group
          </p>
        </div>
        <Badge variant="primary" icon={Activity}>
          {totalSets} sets
        </Badge>
      </div>

      <div className="h-80 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={muscleGroupData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              innerRadius={60}
              fill="#8884d8"
              dataKey="value"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
            >
              {muscleGroupData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  opacity={activeIndex === null || activeIndex === index ? 1 : 0.6}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend with Progress Bars */}
      <div className="space-y-2 mt-4">
        {muscleGroupData.map((group, index) => (
          <div 
            key={group.name}
            className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            <div 
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: group.color }}
            />
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {group.name}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {group.sets} sets ({group.value}%)
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{ 
                    width: `${group.value}%`,
                    backgroundColor: group.color
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Balance Indicator */}
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>💡 Balance Check:</strong> {
            muscleGroupData.some(g => g.value > 30) 
              ? 'Consider adding more variety to balance your training.'
              : 'Great balance across muscle groups!'
          }
        </p>
      </div>
    </Card>
  );
};

export default MuscleGroupChart;