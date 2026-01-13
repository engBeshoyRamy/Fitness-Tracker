// Application Constants

export const CATEGORIES = [
  'Chest',
  'Back',
  'Legs',
  'Shoulders',
  'Arms',
  'Core',
  'Cardio'
];

export const DIFFICULTY_LEVELS = [
  'Beginner',
  'Intermediate',
  'Advanced'
];

export const EQUIPMENT_TYPES = [
  'Barbell',
  'Dumbbells',
  'Cable Machine',
  'Machine',
  'Bodyweight',
  'Resistance Bands',
  'Kettlebell',
  'Medicine Ball',
  'Pull-up Bar',
  'TRX',
  'Jump Rope',
  'Plyo Box',
  'T-Bar',
  'None'
];

export const MUSCLE_GROUPS = [
  'Pectorals',
  'Latissimus Dorsi',
  'Trapezius',
  'Rhomboids',
  'Deltoids',
  'Biceps',
  'Triceps',
  'Forearms',
  'Abdominals',
  'Obliques',
  'Lower Back',
  'Quadriceps',
  'Hamstrings',
  'Glutes',
  'Calves',
  'Hip Flexors',
  'Full Body'
];

export const GOAL_TYPES = {
  WEIGHT_LOSS: 'weight_loss',
  MUSCLE_GAIN: 'muscle_gain',
  STRENGTH: 'strength',
  CONSISTENCY: 'consistency',
  ENDURANCE: 'endurance'
};

export const WORKOUT_CATEGORIES = [
  'Push',
  'Pull',
  'Legs',
  'Upper Body',
  'Lower Body',
  'Full Body',
  'Core',
  'Cardio',
  'HIIT',
  'Strength',
  'Conditioning'
];

export const REST_TIME_PRESETS = [
  { label: '30 seconds', value: 30 },
  { label: '45 seconds', value: 45 },
  { label: '1 minute', value: 60 },
  { label: '90 seconds', value: 90 },
  { label: '2 minutes', value: 120 },
  { label: '3 minutes', value: 180 }
];

export const MEASUREMENT_UNITS = {
  WEIGHT: {
    KG: 'kg',
    LBS: 'lbs'
  },
  LENGTH: {
    CM: 'cm',
    INCHES: 'inches'
  }
};

export const CALORIES_PER_MINUTE = {
  strength: 7,
  cardio: 10,
  hiit: 12,
  yoga: 3,
  stretching: 2
};

export const TIME_OF_DAY = {
  EARLY_MORNING: 'early_morning', // 5-7 AM
  MORNING: 'morning',             // 7-12 PM
  AFTERNOON: 'afternoon',         // 12-5 PM
  EVENING: 'evening',             // 5-8 PM
  NIGHT: 'night'                  // 8 PM+
};

export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

export const ACHIEVEMENT_CATEGORIES = [
  'Milestones',
  'Streaks',
  'Performance',
  'Volume',
  'Special',
  'Goals',
  'Social'
];

export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning'
};

export const PHOTO_TYPES = {
  BEFORE: 'before',
  PROGRESS: 'progress',
  AFTER: 'after'
};

export const DEFAULT_REST_TIMES = {
  STRENGTH: 120,    // 2 minutes
  HYPERTROPHY: 60,  // 1 minute
  ENDURANCE: 45,    // 45 seconds
  CARDIO: 30        // 30 seconds
};

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export const SUPPORTED_IMAGE_FORMATS = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif'
];

export const THEME_COLORS = {
  PURPLE: 'purple',
  BLUE: 'blue',
  GREEN: 'green',
  ORANGE: 'orange'
};

export const GRADIENT_COLORS = {
  PRIMARY: 'from-purple-600 to-blue-600',
  SUCCESS: 'from-green-500 to-emerald-500',
  WARNING: 'from-orange-500 to-red-500',
  INFO: 'from-blue-500 to-cyan-500'
};

export const STORAGE_KEYS = {
  EXERCISES: 'exercises',
  WORKOUT_PLANS: 'workout-plans',
  WORKOUT_LOGS: 'workout-logs',
  MEASUREMENTS: 'measurements',
  GOALS: 'goals',
  ACHIEVEMENTS: 'achievements',
  USER_PROFILE: 'user-profile',
  THEME_PREFERENCES: 'theme-preferences'
};

export const VALIDATION_RULES = {
  MIN_REPS: 1,
  MAX_REPS: 100,
  MIN_SETS: 1,
  MAX_SETS: 10,
  MIN_WEIGHT: 0,
  MAX_WEIGHT: 500,
  MIN_REST_TIME: 0,
  MAX_REST_TIME: 600,
  MIN_WORKOUT_DURATION: 5,
  MAX_WORKOUT_DURATION: 300
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  WORKOUT_HISTORY_PAGE_SIZE: 20,
  EXERCISE_LIBRARY_PAGE_SIZE: 12
};

export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
};

export const CONFETTI_CONFIG = {
  PARTICLE_COUNT: 100,
  SPREAD: 70,
  ORIGIN: { y: 0.6 }
};

export default {
  CATEGORIES,
  DIFFICULTY_LEVELS,
  EQUIPMENT_TYPES,
  MUSCLE_GROUPS,
  GOAL_TYPES,
  WORKOUT_CATEGORIES,
  REST_TIME_PRESETS,
  MEASUREMENT_UNITS,
  CALORIES_PER_MINUTE,
  TIME_OF_DAY,
  DAYS_OF_WEEK,
  MONTHS,
  ACHIEVEMENT_CATEGORIES,
  TOAST_TYPES,
  PHOTO_TYPES,
  DEFAULT_REST_TIMES,
  MAX_FILE_SIZE,
  SUPPORTED_IMAGE_FORMATS,
  THEME_COLORS,
  GRADIENT_COLORS,
  STORAGE_KEYS,
  VALIDATION_RULES,
  PAGINATION,
  ANIMATION_DURATIONS,
  CONFETTI_CONFIG
};