// Sample data for demo purposes
import { getData, setData } from '../services/storageService';

export const sampleWorkoutLogs = [
  {
    id: 'log-1',
    workoutPlanId: 'template-1',
    workoutName: 'Push Day',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 3600000).toISOString(),
    duration: 60,
    exercises: [
      {
        exerciseId: 'ex-1',
        exerciseName: 'Barbell Bench Press',
        sets: [
          { reps: 8, weight: 80, completed: true, notes: 'Felt strong' },
          { reps: 8, weight: 80, completed: true, notes: '' },
          { reps: 7, weight: 80, completed: true, notes: 'Last rep was tough' }
        ]
      },
      {
        exerciseId: 'ex-17',
        exerciseName: 'Overhead Press',
        sets: [
          { reps: 10, weight: 50, completed: true, notes: '' },
          { reps: 9, weight: 50, completed: true, notes: '' },
          { reps: 8, weight: 50, completed: true, notes: '' }
        ]
      }
    ],
    totalVolume: 3320,
    caloriesBurned: 420,
    notes: 'Great workout! Felt energized.',
    rating: 5
  },
  {
    id: 'log-2',
    workoutPlanId: 'template-3',
    workoutName: 'Leg Day',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    startTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 4200000).toISOString(),
    duration: 70,
    exercises: [
      {
        exerciseId: 'ex-11',
        exerciseName: 'Barbell Squats',
        sets: [
          { reps: 8, weight: 100, completed: true, notes: '' },
          { reps: 8, weight: 100, completed: true, notes: '' },
          { reps: 8, weight: 100, completed: true, notes: '' },
          { reps: 7, weight: 100, completed: true, notes: '' }
        ]
      },
      {
        exerciseId: 'ex-14',
        exerciseName: 'Romanian Deadlifts',
        sets: [
          { reps: 10, weight: 80, completed: true, notes: '' },
          { reps: 10, weight: 80, completed: true, notes: '' },
          { reps: 9, weight: 80, completed: true, notes: '' }
        ]
      }
    ],
    totalVolume: 5520,
    caloriesBurned: 490,
    notes: 'Legs are sore but great session!',
    rating: 4
  }
];

export const sampleMeasurements = [
  {
    id: 'measure-1',
    date: new Date().toISOString().split('T')[0],
    weight: 75.5,
    bodyFat: 15.2,
    chest: 102,
    waist: 82,
    hips: 95,
    arms: 36,
    legs: 58,
    photos: [],
    notes: 'Feeling great!'
  },
  {
    id: 'measure-2',
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    weight: 76.0,
    bodyFat: 15.8,
    chest: 101,
    waist: 83,
    hips: 95,
    arms: 35.5,
    legs: 57.5,
    photos: [],
    notes: ''
  },
  {
    id: 'measure-3',
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    weight: 76.5,
    bodyFat: 16.0,
    chest: 100.5,
    waist: 84,
    hips: 95.5,
    arms: 35,
    legs: 57,
    photos: [],
    notes: 'Starting point'
  }
];

export const sampleGoals = [
  {
    id: 'goal-1',
    title: 'Lose 5kg',
    type: 'weight_loss',
    target: 70,
    current: 75.5,
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    isCompleted: false
  },
  {
    id: 'goal-2',
    title: 'Workout 4 times per week',
    type: 'consistency',
    target: 4,
    current: 2,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    isCompleted: false
  },
  {
    id: 'goal-3',
    title: 'Bench Press 100kg',
    type: 'strength',
    target: 100,
    current: 80,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    isCompleted: false
  }
];

export const sampleAchievements = [
  {
    id: 'first-workout',
    title: 'First Steps',
    description: 'Complete your first workout',
    icon: '🎯',
    unlockedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    isUnlocked: true
  },
  {
    id: 'five-workouts',
    title: 'Getting Started',
    description: 'Complete 5 workouts',
    icon: '💪',
    unlockedAt: null,
    isUnlocked: false
  }
];

export const sampleUserProfile = {
  name: 'Fitness Enthusiast',
  age: 28,
  gender: 'male',
  height: 180,
  darkMode: false,
  notifications: true,
  measurementUnit: 'kg',
  fitnessGoal: 'muscle_gain',
  experienceLevel: 'intermediate',
  workoutDays: ['Monday', 'Wednesday', 'Friday'],
  preferredWorkoutTime: 'morning'
};

// Helper function to initialize sample data
export const initializeSampleData = async () => {
  try {
    // Check if data already exists
    let hasExistingData = false;
    
    try {
      const existingLogs = await getData('workout-logs');
      if (existingLogs) {
        hasExistingData = true;
      }
    } catch (error) {
      // No existing data
    }

    // Only initialize if no existing data
    if (!hasExistingData) {
      // Save sample workout logs
      await setData('workout-logs', sampleWorkoutLogs);
      
      // Save sample measurements
      await setData('measurements', sampleMeasurements);
      
      // Save sample goals
      await setData('goals', sampleGoals);
      
      // Save sample achievements
      await setData('achievements', sampleAchievements);
      
      // Save sample user profile
      await setData('user-profile', sampleUserProfile);
      
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Error initializing sample data:', error);
    return false;
  }
};

export default {
  sampleWorkoutLogs,
  sampleMeasurements,
  sampleGoals,
  sampleAchievements,
  sampleUserProfile,
  initializeSampleData
};