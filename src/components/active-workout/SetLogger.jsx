import React, { useState } from 'react';
import { Check, Plus, Minus } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';

const SetLogger = ({ exercise, currentSet, onCompleteSet }) => {
  const [actualReps, setActualReps] = useState(exercise.reps);
  const [actualWeight, setActualWeight] = useState(exercise.weight);
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  const handleComplete = () => {
    onCompleteSet(notes);
    // Reset for next set
    setNotes('');
    setShowNotes(false);
  };

  const incrementReps = () => setActualReps(prev => prev + 1);
  const decrementReps = () => setActualReps(prev => Math.max(1, prev - 1));
  
  const incrementWeight = () => setActualWeight(prev => prev + 5);
  const decrementWeight = () => setActualWeight(prev => Math.max(0, prev - 5));

  return (
    <div className="space-y-4 pt-6 border-t border-gray-200 dark:border-gray-700">
      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
        Log Set {currentSet}
      </h3>

      {/* Reps and Weight Adjusters */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Reps */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Reps Completed
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={decrementReps}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              <Minus size={20} />
            </button>
            <input
              type="number"
              value={actualReps}
              onChange={(e) => setActualReps(parseInt(e.target.value) || 0)}
              className="flex-1 text-center text-2xl font-bold px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            />
            <button
              onClick={incrementReps}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* Weight */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Weight (lbs)
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={decrementWeight}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              <Minus size={20} />
            </button>
            <input
              type="number"
              value={actualWeight}
              onChange={(e) => setActualWeight(parseInt(e.target.value) || 0)}
              className="flex-1 text-center text-2xl font-bold px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            />
            <button
              onClick={incrementWeight}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Set Values */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActualReps(exercise.reps)}
          className="px-3 py-1 text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50"
        >
          Target: {exercise.reps} reps
        </button>
        <button
          onClick={() => setActualWeight(exercise.weight)}
          className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50"
        >
          Target: {exercise.weight} lbs
        </button>
      </div>

      {/* Notes Toggle */}
      <div>
        <button
          onClick={() => setShowNotes(!showNotes)}
          className="text-sm text-purple-500 hover:text-purple-600 font-medium"
        >
          {showNotes ? '- Hide Notes' : '+ Add Notes'}
        </button>
      </div>

      {/* Notes Input */}
      {showNotes && (
        <Input
          placeholder="How did this set feel? Any form notes?"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="animate-slideDown"
        />
      )}

      {/* Complete Set Button */}
      <Button
        fullWidth
        variant="primary"
        size="lg"
        icon={Check}
        onClick={handleComplete}
      >
        Complete Set
      </Button>

      {/* Set Info */}
      <div className="text-center text-sm text-gray-600 dark:text-gray-400">
        {actualReps !== exercise.reps && (
          <p>
            {actualReps > exercise.reps ? '🎉 Great job! ' : ''}
            {actualReps} reps {actualReps > exercise.reps ? '(+' : '('}
            {actualReps - exercise.reps} from target)
          </p>
        )}
      </div>
    </div>
  );
};

export default SetLogger;