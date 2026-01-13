import React from 'react';
import { Calendar, Filter } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const HistoryFilters = ({ filters, onFilterChange }) => {
  const dateRanges = [
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'quarter', label: 'Last 3 Months' },
    { id: 'year', label: 'This Year' },
    { id: 'all', label: 'All Time' },
  ];

  const categories = [
    { id: 'all', label: 'All Workouts' },
    { id: 'push', label: 'Push' },
    { id: 'pull', label: 'Pull' },
    { id: 'legs', label: 'Legs' },
    { id: 'upper', label: 'Upper Body' },
    { id: 'lower', label: 'Lower Body' },
  ];

  const sortOptions = [
    { id: 'date', label: 'Most Recent' },
    { id: 'duration', label: 'Longest' },
    { id: 'volume', label: 'Highest Volume' },
    { id: 'rating', label: 'Best Rated' },
  ];

  return (
    <Card padding="lg">
      <div className="space-y-4">
        {/* Date Range */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Calendar size={16} />
            Date Range
          </label>
          <div className="flex flex-wrap gap-2">
            {dateRanges.map(range => (
              <Badge
                key={range.id}
                variant={filters.dateRange === range.id ? 'primary' : 'default'}
                className="cursor-pointer"
                onClick={() => onFilterChange({ dateRange: range.id })}
              >
                {range.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Filter size={16} />
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Badge
                key={category.id}
                variant={filters.category === category.id ? 'primary' : 'default'}
                className="cursor-pointer"
                onClick={() => onFilterChange({ category: category.id })}
              >
                {category.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => onFilterChange({ sortBy: e.target.value })}
            className="w-full md:w-auto px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            {sortOptions.map(option => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </Card>
  );
};

export default HistoryFilters;