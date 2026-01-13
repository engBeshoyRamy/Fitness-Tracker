import React from 'react';
import { Heart } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const ExerciseCard = ({ exercise, isFavorite, onToggleFavorite, onClick }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'danger';
      default: return 'default';
    }
  };

  return (
    <Card hover onClick={onClick} padding="default">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-1">
            {exercise.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {exercise.muscleGroup}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className={`p-2 rounded-lg transition-colors ${
            isFavorite
              ? 'text-red-500'
              : 'text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart 
            size={20} 
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <Badge variant="primary" size="sm">{exercise.category}</Badge>
        <Badge variant={getDifficultyColor(exercise.difficulty)} size="sm">
          {exercise.difficulty}
        </Badge>
        <Badge variant="default" size="sm">{exercise.equipment}</Badge>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
        {exercise.description}
      </p>
    </Card>
  );
};

export default ExerciseCard;