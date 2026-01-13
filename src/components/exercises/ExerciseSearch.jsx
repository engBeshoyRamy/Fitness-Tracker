import React from 'react';
import { Search, X } from 'lucide-react';
import Input from '../common/Input';

const ExerciseSearch = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="relative">
      <Input
        icon={Search}
        placeholder="Search exercises or muscle groups..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchTerm && (
        <button
          onClick={() => onSearchChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          title="Clear search"
        >
          <X size={18} className="text-gray-400" />
        </button>
      )}
    </div>
  );
};

export default ExerciseSearch;