import React from 'react';
import { Clock, Dumbbell, TrendingUp, Flame, Star, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const WorkoutLogCard = ({ log, onClick }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={14}
        className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}
      />
    ));
  };

  return (
    <Card padding="lg" hover onClick={onClick}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {log.workoutName}
            </h3>
            <div className="flex gap-1">{renderStars(log.rating)}</div>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {new Date(log.date).toLocaleDateString('en-US', { 
              weekday: 'long',
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary" icon={Clock} size="sm">
              {log.duration} min
            </Badge>
            <Badge variant="default" icon={Dumbbell} size="sm">
              {log.exercises} exercises
            </Badge>
            <Badge variant="success" icon={TrendingUp} size="sm">
              {log.totalVolume.toLocaleString()} lbs
            </Badge>
            <Badge variant="warning" icon={Flame} size="sm">
              {log.caloriesBurned} cal
            </Badge>
          </div>

          {log.notes && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 line-clamp-2">
              💭 {log.notes}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default WorkoutLogCard;