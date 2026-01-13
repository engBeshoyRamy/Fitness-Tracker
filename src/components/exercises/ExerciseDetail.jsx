import React from 'react';
import { Heart, Plus } from 'lucide-react';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import Button from '../common/Button';

const ExerciseDetail = ({ exercise, isOpen, onClose, isFavorite, onToggleFavorite }) => {
  if (!exercise) return null;

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'danger';
      default: return 'default';
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={exercise.name}
      size="lg"
    >
      <div className="space-y-6">
        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="primary">{exercise.category}</Badge>
          <Badge variant={getDifficultyColor(exercise.difficulty)}>
            {exercise.difficulty}
          </Badge>
          <Badge variant="default">{exercise.equipment}</Badge>
        </div>

        {/* Exercise Image Placeholder */}
        <div className="w-full h-64 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
              Exercise Demonstration
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
              Video/GIF would be displayed here
            </p>
          </div>
        </div>

        {/* Target Muscle Group */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Target Muscle Group
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {exercise.muscleGroup}
          </p>
        </div>

        {/* Description */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Description
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {exercise.description}
          </p>
        </div>

        {/* Instructions */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Instructions
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
            <li>Set up the equipment properly and ensure proper form</li>
            <li>Perform the movement with controlled tempo</li>
            <li>Focus on the target muscle group throughout</li>
            <li>Complete the full range of motion</li>
            <li>Breathe properly - exhale on exertion, inhale on release</li>
            <li>Rest adequately between sets</li>
          </ol>
        </div>

        {/* Tips */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
            💡 Pro Tips
          </h3>
          <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
            <li>• Start with lighter weights to master the form</li>
            <li>• Increase weight gradually as you progress</li>
            <li>• Listen to your body and avoid pushing through pain</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button fullWidth variant="primary" icon={Plus}>
            Add to Workout
          </Button>
          <Button 
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
          >
            <Heart 
              size={20} 
              fill={isFavorite ? 'currentColor' : 'none'}
              className={isFavorite ? 'text-red-500' : ''}
            />
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ExerciseDetail;