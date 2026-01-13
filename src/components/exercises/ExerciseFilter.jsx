import React from 'react';
import Badge from '../common/Badge';

const ExerciseFilter = ({ 
  selectedCategory, 
  selectedDifficulty, 
  onCategoryChange, 
  onDifficultyChange 
}) => {
  const categories = ['All', 'Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core', 'Cardio'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="flex flex-wrap gap-4">
      {/* Category Filter */}
      <div className="flex-1 min-w-[200px]">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Category
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'primary' : 'default'}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div className="flex-1 min-w-[200px]">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Difficulty
        </label>
        <div className="flex flex-wrap gap-2">
          {difficulties.map(difficulty => (
            <Badge
              key={difficulty}
              variant={selectedDifficulty === difficulty ? 'primary' : 'default'}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onDifficultyChange(difficulty)}
            >
              {difficulty}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExerciseFilter;