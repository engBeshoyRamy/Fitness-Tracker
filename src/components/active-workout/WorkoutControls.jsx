import React from 'react';
import { Play, Pause, X, ChevronLeft, ChevronRight, SkipForward } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const WorkoutControls = ({ 
  onPause, 
  isPaused, 
  onCancel, 
  onPrevious, 
  onNext,
  canGoPrevious = true,
  canGoNext = true 
}) => {
  return (
    <Card padding="default">
      <div className="flex items-center justify-between gap-3">
        {/* Previous Exercise */}
        <Button
          variant="outline"
          size="md"
          icon={ChevronLeft}
          onClick={onPrevious}
          disabled={!canGoPrevious}
        >
          <span className="hidden sm:inline">Previous</span>
        </Button>

        {/* Center Controls */}
        <div className="flex items-center gap-2">
          {/* Pause/Resume */}
          <Button
            variant={isPaused ? 'success' : 'secondary'}
            size="md"
            icon={isPaused ? Play : Pause}
            onClick={onPause}
          >
            {isPaused ? 'Resume' : 'Pause'}
          </Button>

          {/* End Workout */}
          <Button
            variant="danger"
            size="md"
            icon={X}
            onClick={onCancel}
          >
            End
          </Button>
        </div>

        {/* Next Exercise */}
        <Button
          variant="outline"
          size="md"
          onClick={onNext}
          disabled={!canGoNext}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={20} />
        </Button>
      </div>

      {/* Additional Controls (Desktop) */}
      <div className="hidden md:flex items-center justify-center gap-4 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={onNext}
          disabled={!canGoNext}
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-500 dark:hover:text-purple-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <SkipForward size={16} />
          Skip Exercise
        </button>
      </div>

      {/* Pause Message */}
      {isPaused && (
        <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg animate-slideDown">
          <p className="text-sm text-yellow-800 dark:text-yellow-200 text-center">
            ⏸️ Workout paused. Timer is stopped.
          </p>
        </div>
      )}
    </Card>
  );
};

export default WorkoutControls;