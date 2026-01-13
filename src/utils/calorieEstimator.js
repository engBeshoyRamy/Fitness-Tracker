// Calorie Estimation Utilities

import { CALORIES_PER_MINUTE } from './constants';

/**
 * Estimate calories burned during workout
 * @param {number} duration - Duration in minutes
 * @param {string} workoutType - Type of workout
 * @param {number} bodyWeight - Body weight in kg
 * @returns {number} Estimated calories burned
 */
export const estimateCaloriesBurned = (duration, workoutType = 'strength', bodyWeight = 75) => {
  const baseCalories = CALORIES_PER_MINUTE[workoutType] || CALORIES_PER_MINUTE.strength;
  const weightFactor = bodyWeight / 75; // Normalize to 75kg
  return Math.round(duration * baseCalories * weightFactor);
};

/**
 * Estimate calories for specific exercise
 * @param {string} exerciseName - Name of the exercise
 * @param {number} duration - Duration in minutes
 * @param {number} bodyWeight - Body weight in kg
 * @returns {number} Estimated calories
 */
export const estimateExerciseCalories = (exerciseName, duration, bodyWeight = 75) => {
  const exerciseCalories = {
    // Cardio exercises (high calorie burn)
    'Running': 12,
    'Jump Rope': 13,
    'Burpees': 14,
    'High Knees': 11,
    'Jumping Jacks': 10,
    'Box Jumps': 12,
    
    // Strength exercises (moderate calorie burn)
    'Bench Press': 6,
    'Squats': 8,
    'Deadlifts': 9,
    'Pull-ups': 7,
    'Push-ups': 7,
    'Overhead Press': 6,
    
    // Core exercises
    'Planks': 5,
    'Crunches': 4,
    'Mountain Climbers': 10
  };
  
  const caloriesPerMinute = exerciseCalories[exerciseName] || 7;
  const weightFactor = bodyWeight / 75;
  return Math.round(duration * caloriesPerMinute * weightFactor);
};

/**
 * Calculate MET (Metabolic Equivalent of Task) for exercise
 * @param {string} exerciseType - Type of exercise
 * @param {string} intensity - 'light', 'moderate', 'vigorous'
 * @returns {number} MET value
 */
export const getExerciseMET = (exerciseType, intensity = 'moderate') => {
  const metValues = {
    strength: { light: 3.5, moderate: 5, vigorous: 6 },
    cardio: { light: 4, moderate: 7, vigorous: 11 },
    hiit: { light: 6, moderate: 10, vigorous: 14 },
    yoga: { light: 2, moderate: 3, vigorous: 4 },
    cycling: { light: 4, moderate: 8, vigorous: 12 },
    swimming: { light: 5, moderate: 8, vigorous: 11 }
  };
  
  return metValues[exerciseType]?.[intensity] || 5;
};

/**
 * Calculate calories using MET formula
 * @param {number} met - MET value
 * @param {number} bodyWeight - Weight in kg
 * @param {number} duration - Duration in minutes
 * @returns {number} Calories burned
 */
export const calculateCaloriesFromMET = (met, bodyWeight, duration) => {
  // Calories = MET * weight (kg) * time (hours)
  return Math.round(met * bodyWeight * (duration / 60));
};

/**
 * Estimate daily calorie expenditure
 * @param {Object} params - {bmr, activityLevel, workoutMinutes, workoutIntensity}
 * @returns {Object} Calorie breakdown
 */
export const estimateDailyExpenditure = ({ bmr, activityLevel = 1.2, workoutMinutes = 0, workoutIntensity = 'moderate' }) => {
  const baseTDEE = bmr * activityLevel;
  const workoutCalories = workoutMinutes * (workoutIntensity === 'light' ? 5 : workoutIntensity === 'moderate' ? 7 : 10);
  const totalExpenditure = baseTDEE + workoutCalories;
  
  return {
    bmr,
    baseTDEE: Math.round(baseTDEE),
    workoutCalories: Math.round(workoutCalories),
    totalExpenditure: Math.round(totalExpenditure)
  };
};

/**
 * Calculate calorie deficit/surplus for goals
 * @param {number} tdee - Total daily energy expenditure
 * @param {string} goal - 'loss', 'maintenance', 'gain'
 * @param {string} rate - 'slow', 'moderate', 'aggressive'
 * @returns {Object} Calorie targets
 */
export const calculateCalorieTarget = (tdee, goal, rate = 'moderate') => {
  const adjustments = {
    loss: { slow: -250, moderate: -500, aggressive: -750 },
    maintenance: { slow: 0, moderate: 0, aggressive: 0 },
    gain: { slow: 250, moderate: 500, aggressive: 750 }
  };
  
  const adjustment = adjustments[goal]?.[rate] || 0;
  const targetCalories = tdee + adjustment;
  
  return {
    tdee,
    adjustment,
    targetCalories: Math.round(targetCalories),
    weeklyWeightChange: Math.abs(adjustment * 7 / 7700) // 7700 cal ≈ 1kg
  };
};

/**
 * Estimate calories by heart rate
 * @param {number} avgHeartRate - Average heart rate during exercise
 * @param {number} maxHeartRate - Maximum heart rate
 * @param {number} duration - Duration in minutes
 * @param {number} bodyWeight - Weight in kg
 * @param {number} age - Age in years
 * @param {string} gender - 'male' or 'female'
 * @returns {number} Estimated calories
 */
export const estimateCaloriesByHeartRate = (avgHeartRate, maxHeartRate, duration, bodyWeight, age, gender) => {
  // Using the Keytel formula
  let calories;
  
  if (gender === 'male') {
    calories = ((age * 0.2017) - (bodyWeight * 0.09036) + (avgHeartRate * 0.6309) - 55.0969) * duration / 4.184;
  } else {
    calories = ((age * 0.074) - (bodyWeight * 0.05741) + (avgHeartRate * 0.4472) - 20.4022) * duration / 4.184;
  }
  
  return Math.round(Math.max(0, calories));
};

export default {
  estimateCaloriesBurned,
  estimateExerciseCalories,
  getExerciseMET,
  calculateCaloriesFromMET,
  estimateDailyExpenditure,
  calculateCalorieTarget,
  estimateCaloriesByHeartRate
};