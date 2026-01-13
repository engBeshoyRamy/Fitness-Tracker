/**
 * Volume Calculator Utility
 * Specialized calculations for training volume
 */

// Calculate volume for a single set
export const calculateSetVolume = (weight, reps) => {
  return weight * reps;
};

// Calculate total volume for multiple sets
export const calculateTotalVolume = (sets) => {
  return sets.reduce((total, set) => {
    if (set.completed && set.weight && set.reps) {
      return total + (set.weight * set.reps);
    }
    return total;
  }, 0);
};

// Calculate volume load (tonnage)
export const calculateVolumeLoad = (exercises) => {
  return exercises.reduce((total, exercise) => {
    return total + calculateTotalVolume(exercise.sets || []);
  }, 0);
};

// Calculate relative volume (volume per body weight)
export const calculateRelativeVolume = (volume, bodyWeight) => {
  if (!bodyWeight || bodyWeight === 0) return 0;
  return (volume / bodyWeight).toFixed(2);
};

// Calculate weekly volume
export const calculateWeeklyVolume = (workoutLogs) => {
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  
  return workoutLogs
    .filter(log => new Date(log.date) >= oneWeekAgo)
    .reduce((total, log) => {
      return total + calculateVolumeLoad(log.exercises || []);
    }, 0);
};

// Calculate monthly volume
export const calculateMonthlyVolume = (workoutLogs) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  return workoutLogs
    .filter(log => {
      const logDate = new Date(log.date);
      return logDate.getMonth() === currentMonth && 
             logDate.getFullYear() === currentYear;
    })
    .reduce((total, log) => {
      return total + calculateVolumeLoad(log.exercises || []);
    }, 0);
};

// Calculate volume by muscle group
export const calculateVolumeByMuscleGroup = (workoutLogs) => {
  const volumeByGroup = {};
  
  workoutLogs.forEach(log => {
    log.exercises?.forEach(exercise => {
      const group = exercise.muscleGroup || 'Other';
      const volume = calculateTotalVolume(exercise.sets || []);
      volumeByGroup[group] = (volumeByGroup[group] || 0) + volume;
    });
  });
  
  return volumeByGroup;
};

// Calculate volume by exercise
export const calculateVolumeByExercise = (workoutLogs) => {
  const volumeByExercise = {};
  
  workoutLogs.forEach(log => {
    log.exercises?.forEach(exercise => {
      const name = exercise.exerciseName || exercise.name;
      const volume = calculateTotalVolume(exercise.sets || []);
      volumeByExercise[name] = (volumeByExercise[name] || 0) + volume;
    });
  });
  
  return volumeByExercise;
};

// Calculate average volume per workout
export const calculateAverageVolumePerWorkout = (workoutLogs) => {
  if (workoutLogs.length === 0) return 0;
  
  const totalVolume = workoutLogs.reduce((sum, log) => {
    return sum + calculateVolumeLoad(log.exercises || []);
  }, 0);
  
  return Math.round(totalVolume / workoutLogs.length);
};

// Calculate volume progression over time
export const calculateVolumeProgression = (workoutLogs, periods = 4) => {
  const sortedLogs = [...workoutLogs].sort((a, b) => 
    new Date(a.date) - new Date(b.date)
  );
  
  const logsPerPeriod = Math.ceil(sortedLogs.length / periods);
  const progression = [];
  
  for (let i = 0; i < periods; i++) {
    const start = i * logsPerPeriod;
    const end = start + logsPerPeriod;
    const periodLogs = sortedLogs.slice(start, end);
    
    const volume = periodLogs.reduce((sum, log) => {
      return sum + calculateVolumeLoad(log.exercises || []);
    }, 0);
    
    progression.push({
      period: i + 1,
      volume: Math.round(volume),
      workouts: periodLogs.length
    });
  }
  
  return progression;
};

// Calculate volume increase percentage
export const calculateVolumeIncrease = (currentVolume, previousVolume) => {
  if (previousVolume === 0) return 0;
  return (((currentVolume - previousVolume) / previousVolume) * 100).toFixed(1);
};

// Calculate recommended volume based on experience level
export const calculateRecommendedVolume = (muscleGroup, experienceLevel) => {
  const recommendations = {
    beginner: { min: 10, max: 15 },
    intermediate: { min: 15, max: 20 },
    advanced: { min: 20, max: 25 }
  };
  
  const level = recommendations[experienceLevel] || recommendations.intermediate;
  return {
    min: level.min,
    max: level.max,
    optimal: Math.round((level.min + level.max) / 2)
  };
};

// Calculate volume fatigue ratio
export const calculateVolumeFatigueRatio = (volume, duration) => {
  // Volume per minute
  if (duration === 0) return 0;
  return (volume / duration).toFixed(2);
};

// Calculate sets x reps (traditional volume metric)
export const calculateSetsRepsVolume = (sets) => {
  return sets.reduce((total, set) => {
    if (set.completed && set.reps) {
      return total + set.reps;
    }
    return total;
  }, 0);
};

// Calculate hard sets (sets close to failure)
export const calculateHardSets = (sets, repsInReserve = 3) => {
  return sets.filter(set => 
    set.completed && (set.rir !== undefined && set.rir <= repsInReserve)
  ).length;
};

// Calculate effective reps (last 5 reps of each set)
export const calculateEffectiveReps = (sets) => {
  return sets.reduce((total, set) => {
    if (set.completed && set.reps) {
      return total + Math.min(5, set.reps);
    }
    return total;
  }, 0);
};

// Format volume for display
export const formatVolume = (volume) => {
  if (volume >= 1000) {
    return `${(volume / 1000).toFixed(1)}K`;
  }
  return volume.toString();
};

// Format volume with units
export const formatVolumeWithUnits = (volume, unit = 'kg') => {
  return `${formatVolume(volume)} ${unit}`;
};

export default {
  calculateSetVolume,
  calculateTotalVolume,
  calculateVolumeLoad,
  calculateRelativeVolume,
  calculateWeeklyVolume,
  calculateMonthlyVolume,
  calculateVolumeByMuscleGroup,
  calculateVolumeByExercise,
  calculateAverageVolumePerWorkout,
  calculateVolumeProgression,
  calculateVolumeIncrease,
  calculateRecommendedVolume,
  calculateVolumeFatigueRatio,
  calculateSetsRepsVolume,
  calculateHardSets,
  calculateEffectiveReps,
  formatVolume,
  formatVolumeWithUnits
};