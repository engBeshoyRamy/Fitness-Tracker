import React from 'react';
import { Play, Edit, Copy, Trash2 } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

const WorkoutCard = ({ workout, onStart, onEdit, onCopy, onDelete }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'danger';
      default: return 'default';
    }
  };

  return (
    <Card padding="default" hover>
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-1">
              {workout.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {workout.description}
            </p>
          </div>
          <Badge variant="primary" size="sm">{workout.category}</Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant={getDifficultyColor(workout.difficulty)} size="sm">
            {workout.difficulty}
          </Badge>
          <Badge variant="default" size="sm">
            {workout.exercises} exercises
          </Badge>
          <Badge variant="default" size="sm">
            {workout.duration} min
          </Badge>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <div className="flex items-center justify-between">
            <span>Last used:</span>
            <span className="font-medium">{workout.lastUsed}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Completed:</span>
            <span className="font-medium">{workout.timesCompleted}x</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
          <Button
            fullWidth
            variant="primary"
            size="sm"
            icon={Play}
            onClick={onStart}
          >
            Start
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onEdit}
          >
            <Edit size={16} />
          </Button>
          {onCopy && (
            <Button variant="ghost" size="sm" onClick={onCopy}>
              <Copy size={16} />
            </Button>
          )}
          {onDelete && (
            <Button variant="ghost" size="sm" onClick={onDelete}>
              <Trash2 size={16} className="text-red-500" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default WorkoutCard;