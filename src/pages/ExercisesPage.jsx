import React, { useState } from 'react';
import { useExercise } from '../context/ExerciseContext';
import { Search, Filter, Heart, Plus, X } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import AddCustomExercise from '../components/exercises/AddCustomExercise';

const ExercisesPage = () => {
  const {
    filteredExercises,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    categories,
    difficulties,
    setSearchQuery,
    setSelectedCategory,
    setSelectedDifficulty,
    toggleFavorite,
    addCustomExercise,
    resetFilters
  } = useExercise();

  const [selectedExercise, setSelectedExercise] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'danger';
      default: return 'default';
    }
  };

  const handleAddExercise = async (exerciseData) => {
    await addCustomExercise(exerciseData);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Exercise Library</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Browse {filteredExercises.length}+ exercises with detailed instructions
          </p>
        </div>
        <Button icon={Plus} onClick={() => setShowAddModal(true)}>
          Add Custom Exercise
        </Button>
      </div>

      {/* Search and Filters */}
      <Card padding="lg">
        <div className="space-y-4">
          <Input
            icon={Search}
            placeholder="Search exercises or muscle groups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className="focus:outline-none"
                  >
                    <Badge
                      variant={selectedCategory === category ? 'primary' : 'default'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      {category}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Difficulty
              </label>
              <div className="flex flex-wrap gap-2">
                {difficulties.map(difficulty => (
                  <button
                    key={difficulty}
                    onClick={() => setSelectedDifficulty(difficulty)}
                    className="focus:outline-none"
                  >
                    <Badge
                      variant={selectedDifficulty === difficulty ? 'primary' : 'default'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      {difficulty}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Exercise Grid */}
      {filteredExercises.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredExercises.map(exercise => (
            <Card 
              key={exercise.id} 
              hover 
              onClick={() => setSelectedExercise(exercise)}
              padding="default"
              className="cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-1">
                    {exercise.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {exercise.muscleGroup}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(exercise.id);
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    exercise.isFavorite
                      ? 'text-red-500'
                      : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart 
                    size={20} 
                    fill={exercise.isFavorite ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="primary" size="sm">{exercise.category}</Badge>
                <Badge variant={getDifficultyColor(exercise.difficulty)} size="sm">
                  {exercise.difficulty}
                </Badge>
                <Badge variant="default" size="sm">{exercise.equipment}</Badge>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                {exercise.description}
              </p>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="lg">
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No exercises found matching your criteria
            </p>
            <Button 
              variant="ghost" 
              className="mt-4"
              onClick={resetFilters}
            >
              Clear Filters
            </Button>
          </div>
        </Card>
      )}

      {/* Add Custom Exercise Modal */}
      <AddCustomExercise
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddExercise}
      />

      {/* Exercise Detail Modal */}
      <Modal
        isOpen={!!selectedExercise}
        onClose={() => setSelectedExercise(null)}
        title={selectedExercise?.name || ''}
        size="lg"
      >
        {selectedExercise && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">{selectedExercise.category}</Badge>
              <Badge variant={getDifficultyColor(selectedExercise.difficulty)}>
                {selectedExercise.difficulty}
              </Badge>
              <Badge variant="default">{selectedExercise.equipment}</Badge>
              {selectedExercise.isCustom && (
                <Badge variant="success">Custom</Badge>
              )}
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Target Muscle Group
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedExercise.muscleGroup}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedExercise.description}
              </p>
            </div>

            {selectedExercise.instructions && (
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Instructions
                </h3>
                <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">
                  {selectedExercise.instructions}
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <Button fullWidth variant="primary">Add to Workout</Button>
              <Button 
                variant="outline"
                onClick={() => {
                  toggleFavorite(selectedExercise.id);
                }}
              >
                <Heart 
                  size={20} 
                  fill={selectedExercise.isFavorite ? 'currentColor' : 'none'}
                  className={selectedExercise.isFavorite ? 'text-red-500' : ''}
                />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ExercisesPage;