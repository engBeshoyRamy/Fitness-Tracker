import React, { useState, useEffect } from 'react';
import { Trophy, Clock, Dumbbell, Flame, Star, TrendingUp, Check } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Confetti from '../common/Confetti';

const WorkoutSummary = ({ 
  workoutName, 
  duration, 
  exercises, 
  completedSets, 
  setNotes,
  totalVolume, 
  onFinish 
}) => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const totalSets = Object.keys(completedSets).length;
  const estimatedCalories = Math.round(duration * 5 + (totalVolume / 100));

  const achievements = [];
  if (totalSets >= 20) achievements.push('💪 High Volume Warrior');
  if (duration >= 3600) achievements.push('⏰ Endurance Beast');
  if (totalVolume >= 10000) achievements.push('🏋️ Heavy Lifter');

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Confetti Animation */}
      {showConfetti && (
        <Confetti 
          duration={3000} 
          onComplete={() => setShowConfetti(false)} 
        />
      )}

      {/* Celebration Header */}
      <Card padding="lg" className="text-center bg-gradient-to-r from-purple-500 via-blue-500 to-green-500 text-white">
        <Trophy size={64} className="mx-auto mb-4 animate-bounce" />
        <h1 className="text-4xl font-bold mb-2">
          Workout Complete! 🎉
        </h1>
        <p className="text-xl opacity-90">
          Amazing work on {workoutName}!
        </p>
      </Card>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card padding="default" className="text-center">
          <Clock size={32} className="mx-auto mb-2 text-blue-500" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {formatTime(duration)}
          </p>
        </Card>

        <Card padding="default" className="text-center">
          <Check size={32} className="mx-auto mb-2 text-green-500" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Sets Completed</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {totalSets}
          </p>
        </Card>

        <Card padding="default" className="text-center">
          <Dumbbell size={32} className="mx-auto mb-2 text-purple-500" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Volume</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {totalVolume.toLocaleString()} lbs
          </p>
        </Card>

        <Card padding="default" className="text-center">
          <Flame size={32} className="mx-auto mb-2 text-orange-500" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Est. Calories</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {estimatedCalories}
          </p>
        </Card>
      </div>

      {/* Achievements */}
      {achievements.length > 0 && (
        <Card padding="lg">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <TrendingUp className="text-yellow-500" />
            Achievements Unlocked!
          </h2>
          <div className="flex flex-wrap gap-2">
            {achievements.map((achievement, index) => (
              <Badge key={index} variant="warning" size="lg">
                {achievement}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Exercise Breakdown */}
      <Card padding="lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Exercise Breakdown
        </h2>
        <div className="space-y-3">
          {exercises.map((exercise, index) => {
            const exerciseSets = Object.keys(completedSets).filter(
              key => key.startsWith(`${exercise.id}-`)
            ).length;

            return (
              <div
                key={exercise.id}
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {exercise.name}
                  </h3>
                  <Badge variant="success">
                    {exerciseSets}/{exercise.sets} sets
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {exercise.reps} reps @ {exercise.weight} lbs
                </p>
                {/* Show notes if any */}
                {Object.keys(setNotes).filter(key => key.startsWith(`${exercise.id}-`)).map(key => (
                  setNotes[key] && (
                    <p key={key} className="text-sm text-gray-500 dark:text-gray-500 mt-2 italic">
                      💭 {setNotes[key]}
                    </p>
                  )
                ))}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Rating */}
      <Card padding="lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Rate Your Workout
        </h2>
        <div className="space-y-4">
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={40}
                  className={star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}
                />
              </button>
            ))}
          </div>

          <textarea
            placeholder="How did the workout feel? Any notes for next time?"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          />
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          fullWidth
          variant="primary"
          size="lg"
          onClick={onFinish}
        >
          Finish & Save
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={onFinish}
        >
          Skip & Close
        </Button>
      </div>

      {/* Motivational Message */}
      <Card padding="default" className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
        <p className="text-center text-gray-700 dark:text-gray-300">
          💪 <strong>Great job!</strong> You're one step closer to your fitness goals. Keep up the amazing work!
        </p>
      </Card>
    </div>
  );
};

export default WorkoutSummary;