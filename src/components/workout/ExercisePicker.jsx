import React, { useState } from 'react';
import { Search, Check } from 'lucide-react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Badge from '../common/Badge';
import Button from '../common/Button';

const ExercisePicker = ({ isOpen, onClose, onSelectExercise }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const exercises = [
    { id: '1', name: 'Bench Press', category: 'Chest', muscleGroup: 'Pectorals' },
    { id: '2', name: 'Squats', category: 'Legs', muscleGroup: 'Quadriceps' },
    { id: '3', name: 'Deadlifts', category: 'Back', muscleGroup: 'Lower Back' },
    { id: '4', name: 'Pull-ups', category: 'Back', muscleGroup: 'Lats' },
    { id: '5', name: 'Push-ups', category: 'Chest', muscleGroup: 'Pectorals' },
    { id: '6', name: 'Overhead Press', category: 'Shoulders', muscleGroup: 'Deltoids' },
    { id: '7', name: 'Bicep Curls', category: 'Arms', muscleGroup: 'Biceps' },
    { id: '8', name: 'Tricep Dips', category: 'Arms', muscleGroup: 'Triceps' },
    { id: '9', name: 'Planks', category: 'Core', muscleGroup: 'Abs' },
    { id: '10', name: 'Lunges', category: 'Legs', muscleGroup: 'Quadriceps' },
  ];

  const categories = ['All', 'Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core'];

  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || exercise.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSelect = (exercise) => {
    onSelectExercise(exercise);
    setSearchTerm('');
    setSelectedCategory('All');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Exercise"
      size="lg"
    >
      <div className="space-y-4">
        {/* Search */}
        <Input
          icon={Search}
          placeholder="Search exercises..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'primary' : 'default'}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Exercise List */}
        <div className="max-h-96 overflow-y-auto space-y-2">
          {filteredExercises.map(exercise => (
            <div
              key={exercise.id}
              onClick={() => handleSelect(exercise)}
              className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-500 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                    {exercise.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {exercise.muscleGroup} • {exercise.category}
                  </p>
                </div>
                <Check size={20} className="text-purple-500" />
              </div>
            </div>
          ))}
        </div>

        {filteredExercises.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">
              No exercises found
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ExercisePicker;