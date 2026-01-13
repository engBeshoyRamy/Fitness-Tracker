// Calculation Service - Centralized calculation utilities

import * as workoutCalculations from '../utils/workoutCalculations';
import * as volumeCalculator from '../utils/volumeCalculator';
import * as calorieEstimator from '../utils/calorieEstimator';

/**
 * Calculate one-rep max
 * @param {number} weight - Weight lifted
 * @param {number} reps - Number of reps
 * @returns {number} Estimated 1RM
 */
export const calculateOneRepMax = (weight, reps) => {
  return workoutCalculations.calculateOneRepMax(weight, reps);
};

/**
 * Calculate training max
 * @param {number} oneRepMax - One rep max
 * @param {number} percentage - Percentage (default 90)
 * @returns {number} Training max
 */
export const calculateTrainingMax = (oneRepMax, percentage = 90) => {
  return workoutCalculations.calculateTrainingMax(oneRepMax, percentage);
};

/**
 * Calculate plate loading
 * @param {number} targetWeight - Target weight
 * @param {number} barWeight - Bar weight (default 20kg)
 * @returns {Object} Plate configuration
 */
export const calculatePlateLoading = (targetWeight, barWeight = 20) => {
  return workoutCalculations.calculatePlateLoading(targetWeight, barWeight);
};

/**
 * Calculate BMI
 * @param {number} weight - Weight in kg
 * @param {number} height - Height in cm
 * @returns {Object} BMI and category
 */
export const calculateBMI = (weight, height) => {
  return workoutCalculations.calculateBMI(weight, height);
};

/**
 * Calculate calorie needs
 * @param {Object} params - {weight, height, age, gender, activityLevel}
 * @returns {Object} BMR and TDEE
 */
export const calculateCalorieNeeds = (params) => {
  return workoutCalculations.calculateCalorieNeeds(params);
};

/**
 * Calculate body fat percentage
 * @param {Object} params - {gender, waist, neck, height, hip}
 * @returns {number} Body fat percentage
 */
export const calculateBodyFat = (params) => {
  return workoutCalculations.calculateBodyFat(params);
};

/**
 * Calculate Wilks score
 * @param {number} bodyWeight - Body weight in kg
 * @param {number} totalLifted - Total weight lifted
 * @param {string} gender - 'male' or 'female'
 * @returns {number} Wilks score
 */
export const calculateWilks = (bodyWeight, totalLifted, gender) => {
  return workoutCalculations.calculateWilks(bodyWeight, totalLifted, gender);
};

/**
 * Calculate workout volume
 * @param {Array} exercises - Array of exercises with sets
 * @returns {number} Total volume in kg
 */
export const calculateWorkoutVolume = (exercises) => {
  return volumeCalculator.calculateWorkoutVolume(exercises);
};

/**
 * Calculate exercise volume
 * @param {Array} sets - Array of set objects
 * @returns {number} Exercise volume
 */
export const calculateExerciseVolume = (sets) => {
  return volumeCalculator.calculateExerciseVolume(sets);
};

/**
 * Calculate volume by muscle group
 * @param {Array} workoutLogs - Workout logs
 * @param {Array} exercises - Exercise library
 * @returns {Object} Volume per muscle group
 */
export const calculateVolumeByMuscleGroup = (workoutLogs, exercises) => {
  return volumeCalculator.calculateVolumeByMuscleGroup(workoutLogs, exercises);
};

/**
 * Calculate average volume
 * @param {Array} workoutLogs - Workout logs
 * @returns {number} Average volume
 */
export const calculateAverageVolume = (workoutLogs) => {
  return volumeCalculator.calculateAverageVolume(workoutLogs);
};

/**
 * Calculate volume progression
 * @param {Array} workoutLogs - Sorted workout logs
 * @returns {Object} Volume progression data
 */
export const calculateVolumeProgression = (workoutLogs) => {
  return volumeCalculator.calculateVolumeProgression(workoutLogs);
};

/**
 * Estimate calories burned
 * @param {number} duration - Duration in minutes
 * @param {string} workoutType - Type of workout
 * @param {number} bodyWeight - Body weight in kg
 * @returns {number} Estimated calories
 */
export const estimateCaloriesBurned = (duration, workoutType = 'strength', bodyWeight = 75) => {
  return calorieEstimator.estimateCaloriesBurned(duration, workoutType, bodyWeight);
};

/**
 * Estimate exercise calories
 * @param {string} exerciseName - Exercise name
 * @param {number} duration - Duration in minutes
 * @param {number} bodyWeight - Body weight
 * @returns {number} Estimated calories
 */
export const estimateExerciseCalories = (exerciseName, duration, bodyWeight = 75) => {
  return calorieEstimator.estimateExerciseCalories(exerciseName, duration, bodyWeight);
};

/**
 * Calculate calories from MET
 * @param {number} met - MET value
 * @param {number} bodyWeight - Weight in kg
 * @param {number} duration - Duration in minutes
 * @returns {number} Calories burned
 */
export const calculateCaloriesFromMET = (met, bodyWeight, duration) => {
  return calorieEstimator.calculateCaloriesFromMET(met, bodyWeight, duration);
};

/**
 * Calculate calorie target for goals
 * @param {number} tdee - Total daily energy expenditure
 * @param {string} goal - 'loss', 'maintenance', 'gain'
 * @param {string} rate - 'slow', 'moderate', 'aggressive'
 * @returns {Object} Calorie targets
 */
export const calculateCalorieTarget = (tdee, goal, rate = 'moderate') => {
  return calorieEstimator.calculateCalorieTarget(tdee, goal, rate);
};

/**
 * Suggest weight progression
 * @param {number} currentWeight - Current weight
 * @param {number} currentReps - Current reps completed
 * @param {number} targetReps - Target reps
 * @returns {Object} Progression suggestion
 */
export const suggestProgression = (currentWeight, currentReps, targetReps) => {
  return workoutCalculations.suggestProgression(currentWeight, currentReps, targetReps);
};

/**
 * Calculate workout intensity
 * @param {number} weight - Weight used
 * @param {number} oneRepMax - One rep max
 * @returns {Object} Intensity data
 */
export const calculateIntensity = (weight, oneRepMax) => {
  const percentage = (weight / oneRepMax) * 100;
  
  let zone = '';
  if (percentage < 60) zone = 'Light';
  else if (percentage < 75) zone = 'Moderate';
  else if (percentage < 85) zone = 'Heavy';
  else zone = 'Very Heavy';
  
  return {
    percentage: percentage.toFixed(1),
    zone
  };
};

/**
 * Calculate workout difficulty score
 * @param {Object} workout - Workout object
 * @returns {number} Difficulty score (1-10)
 */
export const calculateWorkoutDifficulty = (workout) => {
  const { exercises, duration, totalVolume } = workout;
  
  let score = 5; // Base score
  
  // Factor in number of exercises
  if (exercises.length > 8) score += 1;
  if (exercises.length > 12) score += 1;
  
  // Factor in duration
  if (duration > 60) score += 1;
  if (duration > 90) score += 1;
  
  // Factor in volume
  if (totalVolume > 5000) score += 1;
  if (totalVolume > 10000) score += 1;
  
  return Math.min(10, Math.max(1, score));
};

/**
 * Calculate rest time recommendation
 * @param {string} goal - 'strength', 'hypertrophy', 'endurance'
 * @param {number} intensity - Intensity percentage
 * @returns {number} Recommended rest time in seconds
 */
export const calculateRestTime = (goal, intensity) => {
  if (goal === 'strength') {
    if (intensity > 85) return 180; // 3 minutes
    return 120; // 2 minutes
  }
  
  if (goal === 'hypertrophy') {
    return 60; // 1 minute
  }
  
  // Endurance
  return 30; // 30 seconds
};

/**
 * Calculate ideal rep range
 * @param {string} goal - 'strength', 'hypertrophy', 'endurance'
 * @returns {Object} Rep range
 */
export const calculateIdealRepRange = (goal) => {
  const ranges = {
    strength: { min: 1, max: 6, optimal: 5 },
    hypertrophy: { min: 6, max: 12, optimal: 10 },
    endurance: { min: 12, max: 20, optimal: 15 }
  };
  
  return ranges[goal] || ranges.hypertrophy;
};

/**
 * Calculate workout frequency recommendation
 * @param {string} experienceLevel - 'beginner', 'intermediate', 'advanced'
 * @param {string} goal - Fitness goal
 * @returns {Object} Frequency recommendation
 */
export const calculateWorkoutFrequency = (experienceLevel, goal) => {
  const frequencies = {
    beginner: { min: 2, max: 3, optimal: 3 },
    intermediate: { min: 3, max: 5, optimal: 4 },
    advanced: { min: 4, max: 6, optimal: 5 }
  };
  
  return frequencies[experienceLevel] || frequencies.intermediate;
};

export default {
  calculateOneRepMax,
  calculateTrainingMax,
  calculatePlateLoading,
  calculateBMI,
  calculateCalorieNeeds,
  calculateBodyFat,
  calculateWilks,
  calculateWorkoutVolume,
  calculateExerciseVolume,
  calculateVolumeByMuscleGroup,
  calculateAverageVolume,
  calculateVolumeProgression,
  estimateCaloriesBurned,
  estimateExerciseCalories,
  calculateCaloriesFromMET,
  calculateCalorieTarget,
  suggestProgression,
  calculateIntensity,
  calculateWorkoutDifficulty,
  calculateRestTime,
  calculateIdealRepRange,
  calculateWorkoutFrequency
};