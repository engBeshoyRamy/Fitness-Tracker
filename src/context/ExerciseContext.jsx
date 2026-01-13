import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useApp } from './AppContext';

const ExerciseContext = createContext();

export const useExercise = () => {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExercise must be used within ExerciseProvider');
  }
  return context;
};

export const ExerciseProvider = ({ children }) => {
  const { exercises, addExercise, updateExercise } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedEquipment, setSelectedEquipment] = useState('All');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(exercises.map(ex => ex.category));
    return ['All', ...Array.from(cats).sort()];
  }, [exercises]);

  // Get unique equipment types
  const equipmentTypes = useMemo(() => {
    const equipment = new Set(exercises.map(ex => ex.equipment));
    return ['All', ...Array.from(equipment).sort()];
  }, [exercises]);

  // Get difficulty levels
  const difficulties = useMemo(() => {
    return ['All', 'Beginner', 'Intermediate', 'Advanced'];
  }, []);

  // Filter exercises
  const filteredExercises = useMemo(() => {
    let filtered = [...exercises];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(ex => 
        ex.name.toLowerCase().includes(query) ||
        ex.category.toLowerCase().includes(query) ||
        ex.muscleGroup.toLowerCase().includes(query) ||
        ex.equipment.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(ex => ex.category === selectedCategory);
    }

    // Difficulty filter
    if (selectedDifficulty !== 'All') {
      filtered = filtered.filter(ex => ex.difficulty === selectedDifficulty);
    }

    // Equipment filter
    if (selectedEquipment !== 'All') {
      filtered = filtered.filter(ex => ex.equipment === selectedEquipment);
    }

    // Favorites filter
    if (showFavoritesOnly) {
      filtered = filtered.filter(ex => ex.isFavorite);
    }

    return filtered;
  }, [exercises, searchQuery, selectedCategory, selectedDifficulty, selectedEquipment, showFavoritesOnly]);

  // Get exercises by category
  const getExercisesByCategory = useCallback((category) => {
    return exercises.filter(ex => ex.category === category);
  }, [exercises]);

  // Get exercises by muscle group
  const getExercisesByMuscleGroup = useCallback((muscleGroup) => {
    return exercises.filter(ex => ex.muscleGroup === muscleGroup);
  }, [exercises]);

  // Get favorite exercises
  const getFavoriteExercises = useCallback(() => {
    return exercises.filter(ex => ex.isFavorite);
  }, [exercises]);

  // Get exercise by ID
  const getExerciseById = useCallback((id) => {
    return exercises.find(ex => ex.id === id);
  }, [exercises]);

  // Toggle favorite
  const toggleFavorite = useCallback(async (exerciseId) => {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    if (exercise) {
      await updateExercise(exerciseId, { isFavorite: !exercise.isFavorite });
    }
  }, [exercises, updateExercise]);

  // Add custom exercise
  const addCustomExercise = useCallback(async (exerciseData) => {
    const customExercise = {
      ...exerciseData,
      isCustom: true,
      isFavorite: false,
      imageUrl: exerciseData.imageUrl || '/images/exercises/default.gif'
    };
    return await addExercise(customExercise);
  }, [addExercise]);

  // Reset filters
  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setSelectedEquipment('All');
    setShowFavoritesOnly(false);
  }, []);

  // Get exercise statistics
  const getExerciseStats = useCallback(() => {
    return {
      total: exercises.length,
      favorites: exercises.filter(ex => ex.isFavorite).length,
      custom: exercises.filter(ex => ex.isCustom).length,
      byCategory: categories.slice(1).reduce((acc, cat) => {
        acc[cat] = exercises.filter(ex => ex.category === cat).length;
        return acc;
      }, {}),
      byDifficulty: {
        Beginner: exercises.filter(ex => ex.difficulty === 'Beginner').length,
        Intermediate: exercises.filter(ex => ex.difficulty === 'Intermediate').length,
        Advanced: exercises.filter(ex => ex.difficulty === 'Advanced').length
      }
    };
  }, [exercises, categories]);

  // Search exercises
  const searchExercises = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Select exercise for detail view
  const selectExercise = useCallback((exercise) => {
    setSelectedExercise(exercise);
  }, []);

  // Clear selected exercise
  const clearSelectedExercise = useCallback(() => {
    setSelectedExercise(null);
  }, []);

  const value = {
    // State
    exercises,
    filteredExercises,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    selectedEquipment,
    showFavoritesOnly,
    selectedExercise,
    categories,
    equipmentTypes,
    difficulties,

    // Actions
    setSearchQuery: searchExercises,
    setSelectedCategory,
    setSelectedDifficulty,
    setSelectedEquipment,
    setShowFavoritesOnly,
    toggleFavorite,
    addCustomExercise,
    resetFilters,
    selectExercise,
    clearSelectedExercise,

    // Getters
    getExercisesByCategory,
    getExercisesByMuscleGroup,
    getFavoriteExercises,
    getExerciseById,
    getExerciseStats
  };

  return <ExerciseContext.Provider value={value}>{children}</ExerciseContext.Provider>;
};

export default ExerciseContext;