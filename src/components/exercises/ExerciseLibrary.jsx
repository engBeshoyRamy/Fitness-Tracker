import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import ExerciseSearch from './ExerciseSearch';
import ExerciseFilter from './ExerciseFilter';
import ExerciseCard from './ExerciseCard';
import ExerciseDetail from './ExerciseDetail';
import AddCustomExercise from './AddCustomExercise';
import Button from '../common/Button';
import Card from '../common/Card';

const ExerciseLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [favorites, setFavorites] = useState(['1', '5', '12']);

  const exercises = [
    { id: '1', name: 'Bench Press', category: 'Chest', difficulty: 'Intermediate', equipment: 'Barbell', muscleGroup: 'Pectorals', description: 'A compound exercise targeting chest, shoulders, and triceps.' },
    { id: '2', name: 'Squats', category: 'Legs', difficulty: 'Intermediate', equipment: 'Barbell', muscleGroup: 'Quadriceps', description: 'A fundamental lower body exercise.' },
    { id: '3', name: 'Deadlifts', category: 'Back', difficulty: 'Advanced', equipment: 'Barbell', muscleGroup: 'Lower Back', description: 'A full-body compound movement.' },
    { id: '4', name: 'Pull-ups', category: 'Back', difficulty: 'Intermediate', equipment: 'Pull-up Bar', muscleGroup: 'Latissimus Dorsi', description: 'Upper body pulling exercise.' },
    { id: '5', name: 'Push-ups', category: 'Chest', difficulty: 'Beginner', equipment: 'Bodyweight', muscleGroup: 'Pectorals', description: 'Classic bodyweight exercise.' },
    { id: '6', name: 'Overhead Press', category: 'Shoulders', difficulty: 'Intermediate', equipment: 'Barbell', muscleGroup: 'Deltoids', description: 'Shoulder strengthening exercise.' },
    { id: '7', name: 'Bicep Curls', category: 'Arms', difficulty: 'Beginner', equipment: 'Dumbbells', muscleGroup: 'Biceps', description: 'Isolated arm exercise.' },
    { id: '8', name: 'Tricep Dips', category: 'Arms', difficulty: 'Intermediate', equipment: 'Parallel Bars', muscleGroup: 'Triceps', description: 'Bodyweight tricep exercise.' },
    { id: '9', name: 'Planks', category: 'Core', difficulty: 'Beginner', equipment: 'Bodyweight', muscleGroup: 'Abs', description: 'Core stability exercise.' },
    { id: '10', name: 'Russian Twists', category: 'Core', difficulty: 'Intermediate', equipment: 'Bodyweight', muscleGroup: 'Obliques', description: 'Rotational core exercise.' },
    { id: '11', name: 'Lunges', category: 'Legs', difficulty: 'Beginner', equipment: 'Bodyweight', muscleGroup: 'Quadriceps', description: 'Single leg exercise.' },
    { id: '12', name: 'Burpees', category: 'Cardio', difficulty: 'Intermediate', equipment: 'Bodyweight', muscleGroup: 'Full Body', description: 'High-intensity full body exercise.' },
  ];

  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.muscleGroup.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || exercise.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || exercise.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const toggleFavorite = (exerciseId) => {
    setFavorites(prev => 
      prev.includes(exerciseId) 
        ? prev.filter(id => id !== exerciseId)
        : [...prev, exerciseId]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Exercise Library</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Browse {exercises.length}+ exercises with detailed instructions
          </p>
        </div>
        <Button icon={Plus} onClick={() => setShowAddModal(true)}>
          Add Custom Exercise
        </Button>
      </div>

      {/* Search and Filters */}
      <Card padding="lg">
        <div className="space-y-4">
          <ExerciseSearch 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          
          <ExerciseFilter
            selectedCategory={selectedCategory}
            selectedDifficulty={selectedDifficulty}
            onCategoryChange={setSelectedCategory}
            onDifficultyChange={setSelectedDifficulty}
          />
        </div>
      </Card>

      {/* Exercise Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map(exercise => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            isFavorite={favorites.includes(exercise.id)}
            onToggleFavorite={() => toggleFavorite(exercise.id)}
            onClick={() => setSelectedExercise(exercise)}
          />
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <Card padding="lg">
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No exercises found matching your criteria
            </p>
            <Button 
              variant="ghost" 
              className="mt-4"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedDifficulty('All');
              }}
            >
              Clear Filters
            </Button>
          </div>
        </Card>
      )}

      {/* Exercise Detail Modal */}
      <ExerciseDetail
        exercise={selectedExercise}
        isOpen={!!selectedExercise}
        onClose={() => setSelectedExercise(null)}
        isFavorite={selectedExercise && favorites.includes(selectedExercise.id)}
        onToggleFavorite={() => selectedExercise && toggleFavorite(selectedExercise.id)}
      />

      {/* Add Custom Exercise Modal */}
      <AddCustomExercise
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  );
};

export default ExerciseLibrary;