import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import WorkoutCard from './WorkoutCard';
import WorkoutTemplates from './WorkoutTemplates';
import Card from '../common/Card';
import Button from '../common/Button';
import Input from '../common/Input';

const WorkoutList = ({ onStartWorkout, onEditWorkout, onCreateNew }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const workouts = [
    {
      id: 1,
      name: 'Push Day',
      description: 'Chest, shoulders, and triceps focused workout',
      category: 'Push',
      exercises: 8,
      duration: 60,
      difficulty: 'Intermediate',
      lastUsed: '2026-01-10',
      timesCompleted: 12,
    },
    {
      id: 2,
      name: 'Pull Day',
      description: 'Back and biceps focused workout',
      category: 'Pull',
      exercises: 9,
      duration: 55,
      difficulty: 'Intermediate',
      lastUsed: '2026-01-08',
      timesCompleted: 11,
    },
    {
      id: 3,
      name: 'Leg Day',
      description: 'Complete lower body workout',
      category: 'Legs',
      exercises: 10,
      duration: 70,
      difficulty: 'Advanced',
      lastUsed: '2026-01-09',
      timesCompleted: 10,
    },
    {
      id: 4,
      name: 'Upper Body Strength',
      description: 'Heavy compound movements for upper body',
      category: 'Strength',
      exercises: 6,
      duration: 50,
      difficulty: 'Advanced',
      lastUsed: '2026-01-07',
      timesCompleted: 8,
    },
    {
      id: 5,
      name: 'Core & Cardio',
      description: 'Ab training with cardio intervals',
      category: 'Conditioning',
      exercises: 7,
      duration: 30,
      difficulty: 'Beginner',
      lastUsed: '2026-01-06',
      timesCompleted: 15,
    },
  ];

  const categories = ['All', 'Push', 'Pull', 'Legs', 'Full Body', 'Upper Body', 'Lower Body', 'Strength', 'Conditioning'];

  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workout.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || workout.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">My Workouts</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {workouts.length} custom workout plans
          </p>
        </div>
        <Button icon={Plus} onClick={onCreateNew}>
          Create Workout
        </Button>
      </div>

      {/* Search and Filter */}
      <Card padding="default">
        <div className="space-y-4">
          <Input
            icon={Search}
            placeholder="Search workouts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterCategory === category
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Workout Templates */}
      <WorkoutTemplates onSelectTemplate={onCreateNew} />

      {/* Workouts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWorkouts.map(workout => (
          <WorkoutCard
            key={workout.id}
            workout={workout}
            onStart={() => onStartWorkout(workout.id)}
            onEdit={() => onEditWorkout(workout)}
          />
        ))}
      </div>

      {filteredWorkouts.length === 0 && (
        <Card padding="lg">
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              No workouts found
            </p>
            <Button onClick={onCreateNew}>
              Create Your First Workout
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default WorkoutList;