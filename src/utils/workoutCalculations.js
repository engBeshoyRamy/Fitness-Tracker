/**
 * Workout Calculations Utility
 * Handles all workout-related calculations
 */

// Calculate total volume for a set (weight × reps)
export const calculateSetVolume = (weight, reps) => {
  return weight * reps;
};

// Calculate total volume for an exercise (sum of all sets)
export const calculateExerciseVolume = (sets) => {
  return sets.reduce((total, set) => {
    if (set.completed) {
      return total + calculateSetVolume(set.weight, set.reps);
    }
    return total;
  }, 0);
};

// Calculate total volume for entire workout
export const calculateWorkoutVolume = (exercises) => {
  return exercises.reduce((total, exercise) => {
    return total + calculateExerciseVolume(exercise.sets);
  }, 0);
};

// Calculate one-rep max using Epley formula
export const calculateOneRepMax = (weight, reps) => {
  if (reps === 1) return weight;
  return Math.round(weight * (1 + reps / 30));
};

// Calculate estimated calories burned
export const estimateCaloriesBurned = (duration, intensity = 'moderate') => {
  const caloriesPerMinute = {
    light: 3.5,
    moderate: 6,
    intense: 8.5,
    extreme: 11
  };
  
  return Math.round(duration * (caloriesPerMinute[intensity] || 6));
};

// Calculate workout duration in minutes
export const calculateWorkoutDuration = (startTime, endTime) => {
  const start = new Date(startTime);
  const end = new Date(endTime);
  return Math.round((end - start) / (1000 * 60));
};

// Calculate rest time between sets
export const calculateRestTime = (lastSetTime, currentTime) => {
  const last = new Date(lastSetTime);
  const current = new Date(currentTime);
  return Math.round((current - last) / 1000); // seconds
};

// Calculate average weight for an exercise
export const calculateAverageWeight = (sets) => {
  const completedSets = sets.filter(set => set.completed);
  if (completedSets.length === 0) return 0;
  
  const totalWeight = completedSets.reduce((sum, set) => sum + set.weight, 0);
  return Math.round(totalWeight / completedSets.length);
};

// Calculate average reps for an exercise
export const calculateAverageReps = (sets) => {
  const completedSets = sets.filter(set => set.completed);
  if (completedSets.length === 0) return 0;
  
  const totalReps = completedSets.reduce((sum, set) => sum + set.reps, 0);
  return Math.round(totalReps / completedSets.length);
};

// Calculate personal record
export const isPersonalRecord = (currentWeight, currentReps, previousPR) => {
  if (!previousPR) return true;
  
  const currentMax = calculateOneRepMax(currentWeight, currentReps);
  const previousMax = calculateOneRepMax(previousPR.weight, previousPR.reps);
  
  return currentMax > previousMax;
};

// Calculate workout completion percentage
export const calculateCompletionPercentage = (exercises) => {
  const totalSets = exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const completedSets = exercises.reduce((sum, ex) => {
    return sum + ex.sets.filter(set => set.completed).length;
  }, 0);
  
  return totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;
};

// Calculate muscle group distribution
export const calculateMuscleGroupDistribution = (workoutLogs) => {
  const muscleGroups = {};
  
  workoutLogs.forEach(log => {
    log.exercises.forEach(exercise => {
      const group = exercise.muscleGroup || 'Other';
      muscleGroups[group] = (muscleGroups[group] || 0) + 1;
    });
  });
  
  return muscleGroups;
};

// Calculate workout streak
export const calculateWorkoutStreak = (workoutLogs) => {
  if (workoutLogs.length === 0) return 0;
  
  const sortedLogs = [...workoutLogs].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );
  
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  
  for (const log of sortedLogs) {
    const logDate = new Date(log.date);
    logDate.setHours(0, 0, 0, 0);
    
    const dayDiff = Math.floor((currentDate - logDate) / (1000 * 60 * 60 * 24));
    
    if (dayDiff === streak || dayDiff === streak + 1) {
      streak = dayDiff + 1;
    } else {
      break;
    }
  }
  
  return streak;
};

// Calculate weekly workout frequency
export const calculateWeeklyFrequency = (workoutLogs, weeks = 4) => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - (weeks * 7));
  
  const recentWorkouts = workoutLogs.filter(log => 
    new Date(log.date) >= cutoffDate
  );
  
  return Math.round(recentWorkouts.length / weeks);
};

// Calculate total workouts this month
export const calculateMonthlyWorkouts = (workoutLogs) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  return workoutLogs.filter(log => {
    const logDate = new Date(log.date);
    return logDate.getMonth() === currentMonth && 
           logDate.getFullYear() === currentYear;
  }).length;
};

// Calculate progress percentage towards goal
export const calculateGoalProgress = (current, target) => {
  if (target === 0) return 0;
  return Math.min(Math.round((current / target) * 100), 100);
};

// Calculate BMI (Body Mass Index)
export const calculateBMI = (weight, height) => {
  // weight in kg, height in cm
  const heightInMeters = height / 100;
  return (weight / (heightInMeters * heightInMeters)).toFixed(1);
};

// Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor
export const calculateBMR = (weight, height, age, gender) => {
  // weight in kg, height in cm
  if (gender === 'male') {
    return Math.round(10 * weight + 6.25 * height - 5 * age + 5);
  } else {
    return Math.round(10 * weight + 6.25 * height - 5 * age - 161);
  }
};

// Calculate TDEE (Total Daily Energy Expenditure)
export const calculateTDEE = (bmr, activityLevel) => {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9
  };
  
  return Math.round(bmr * (multipliers[activityLevel] || 1.55));
};

// Calculate body fat percentage (US Navy method)
export const calculateBodyFat = (gender, waist, neck, height, hip = 0) => {
  if (gender === 'male') {
    return Math.max(
      0,
      86.010 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76
    ).toFixed(1);
  } else {
    return Math.max(
      0,
      163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(height) - 78.387
    ).toFixed(1);
  }
};

// Calculate lean body mass
export const calculateLeanBodyMass = (weight, bodyFatPercentage) => {
  return Math.round(weight * (1 - bodyFatPercentage / 100));
};

// Calculate plate loading for barbell
export const calculatePlateLoading = (targetWeight, barWeight = 20) => {
  const weightPerSide = (targetWeight - barWeight) / 2;
  const plates = [20, 15, 10, 5, 2.5, 1.25];
  const loading = [];
  let remaining = weightPerSide;
  
  for (const plate of plates) {
    while (remaining >= plate) {
      loading.push(plate);
      remaining -= plate;
    }
  }
  
  return loading;
};

export default {
  calculateSetVolume,
  calculateExerciseVolume,
  calculateWorkoutVolume,
  calculateOneRepMax,
  estimateCaloriesBurned,
  calculateWorkoutDuration,
  calculateRestTime,
  calculateAverageWeight,
  calculateAverageReps,
  isPersonalRecord,
  calculateCompletionPercentage,
  calculateMuscleGroupDistribution,
  calculateWorkoutStreak,
  calculateWeeklyFrequency,
  calculateMonthlyWorkouts,
  calculateGoalProgress,
  calculateBMI,
  calculateBMR,
  calculateTDEE,
  calculateBodyFat,
  calculateLeanBodyMass,
  calculatePlateLoading
};