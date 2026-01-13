import React from 'react';
import Card from '../common/Card';
import Input from '../common/Input';

const WorkoutForm = ({ workoutData, onChange, errors }) => {
  const categories = ['Push', 'Pull', 'Legs', 'Full Body', 'Upper Body', 'Lower Body', 'Strength', 'Conditioning', 'HIIT'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  return (
    <Card padding="lg">
      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Workout Information
      </h3>
      
      <div className="space-y-4">
        <Input
          label="Workout Name"
          placeholder="e.g., Push Day, Full Body Strength"
          value={workoutData.name}
          onChange={(e) => onChange('name', e.target.value)}
          error={errors.name}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Description
          </label>
          <textarea
            rows={3}
            placeholder="Brief description of the workout"
            value={workoutData.description}
            onChange={(e) => onChange('description', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category *
            </label>
            <select
              value={workoutData.category}
              onChange={(e) => onChange('category', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Difficulty *
            </label>
            <select
              value={workoutData.difficulty}
              onChange={(e) => onChange('difficulty', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              {difficulties.map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default WorkoutForm;