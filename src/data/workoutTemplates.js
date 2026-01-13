// Pre-built workout templates
export const workoutTemplates = [
  {
    id: 'template-1',
    name: 'Push Day',
    description: 'Focus on chest, shoulders, and triceps',
    category: 'Push',
    difficulty: 'Intermediate',
    duration: 60,
    exercises: [
      { exerciseId: 'ex-1', exerciseName: 'Barbell Bench Press', sets: 4, reps: 8, weight: 0, restTime: 120 },
      { exerciseId: 'ex-5', exerciseName: 'Incline Bench Press', sets: 3, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-3', exerciseName: 'Dumbbell Flyes', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-17', exerciseName: 'Overhead Press', sets: 4, reps: 8, weight: 0, restTime: 90 },
      { exerciseId: 'ex-18', exerciseName: 'Lateral Raises', sets: 3, reps: 15, weight: 0, restTime: 60 },
      { exerciseId: 'ex-25', exerciseName: 'Skull Crushers', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-43', exerciseName: 'Cable Tricep Pushdowns', sets: 3, reps: 15, weight: 0, restTime: 45 }
    ]
  },
  {
    id: 'template-2',
    name: 'Pull Day',
    description: 'Focus on back and biceps',
    category: 'Pull',
    difficulty: 'Intermediate',
    duration: 60,
    exercises: [
      { exerciseId: 'ex-7', exerciseName: 'Deadlifts', sets: 4, reps: 6, weight: 0, restTime: 180 },
      { exerciseId: 'ex-6', exerciseName: 'Pull-ups', sets: 4, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-8', exerciseName: 'Bent-over Barbell Rows', sets: 4, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-9', exerciseName: 'Lat Pulldowns', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-20', exerciseName: 'Face Pulls', sets: 3, reps: 15, weight: 0, restTime: 60 },
      { exerciseId: 'ex-22', exerciseName: 'Barbell Bicep Curls', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-24', exerciseName: 'Hammer Curls', sets: 3, reps: 12, weight: 0, restTime: 45 }
    ]
  },
  {
    id: 'template-3',
    name: 'Leg Day',
    description: 'Complete lower body workout',
    category: 'Legs',
    difficulty: 'Advanced',
    duration: 70,
    exercises: [
      { exerciseId: 'ex-11', exerciseName: 'Barbell Squats', sets: 5, reps: 8, weight: 0, restTime: 180 },
      { exerciseId: 'ex-14', exerciseName: 'Romanian Deadlifts', sets: 4, reps: 10, weight: 0, restTime: 120 },
      { exerciseId: 'ex-13', exerciseName: 'Leg Press', sets: 4, reps: 12, weight: 0, restTime: 90 },
      { exerciseId: 'ex-15', exerciseName: 'Leg Curls', sets: 3, reps: 15, weight: 0, restTime: 60 },
      { exerciseId: 'ex-12', exerciseName: 'Lunges', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-16', exerciseName: 'Calf Raises', sets: 4, reps: 20, weight: 0, restTime: 45 }
    ]
  },
  {
    id: 'template-4',
    name: 'Full Body Strength',
    description: 'Complete full body workout for strength',
    category: 'Full Body',
    difficulty: 'Intermediate',
    duration: 75,
    exercises: [
      { exerciseId: 'ex-11', exerciseName: 'Barbell Squats', sets: 4, reps: 8, weight: 0, restTime: 120 },
      { exerciseId: 'ex-1', exerciseName: 'Barbell Bench Press', sets: 4, reps: 8, weight: 0, restTime: 120 },
      { exerciseId: 'ex-7', exerciseName: 'Deadlifts', sets: 3, reps: 6, weight: 0, restTime: 180 },
      { exerciseId: 'ex-17', exerciseName: 'Overhead Press', sets: 3, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-8', exerciseName: 'Bent-over Barbell Rows', sets: 3, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-28', exerciseName: 'Planks', sets: 3, reps: 60, weight: 0, restTime: 60 }
    ]
  },
  {
    id: 'template-5',
    name: 'Upper Body Focus',
    description: 'Comprehensive upper body workout',
    category: 'Upper Body',
    difficulty: 'Intermediate',
    duration: 60,
    exercises: [
      { exerciseId: 'ex-1', exerciseName: 'Barbell Bench Press', sets: 4, reps: 8, weight: 0, restTime: 120 },
      { exerciseId: 'ex-6', exerciseName: 'Pull-ups', sets: 3, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-17', exerciseName: 'Overhead Press', sets: 3, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-10', exerciseName: 'T-Bar Rows', sets: 3, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-22', exerciseName: 'Barbell Bicep Curls', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-25', exerciseName: 'Skull Crushers', sets: 3, reps: 12, weight: 0, restTime: 60 }
    ]
  },
  {
    id: 'template-6',
    name: 'Beginner Full Body',
    description: 'Perfect for beginners starting their fitness journey',
    category: 'Full Body',
    difficulty: 'Beginner',
    duration: 45,
    exercises: [
      { exerciseId: 'ex-41', exerciseName: 'Goblet Squats', sets: 3, reps: 12, weight: 0, restTime: 90 },
      { exerciseId: 'ex-2', exerciseName: 'Push-ups', sets: 3, reps: 10, weight: 0, restTime: 60 },
      { exerciseId: 'ex-9', exerciseName: 'Lat Pulldowns', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-18', exerciseName: 'Lateral Raises', sets: 3, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-28', exerciseName: 'Planks', sets: 3, reps: 30, weight: 0, restTime: 45 },
      { exerciseId: 'ex-29', exerciseName: 'Crunches', sets: 3, reps: 15, weight: 0, restTime: 45 }
    ]
  },
  {
    id: 'template-7',
    name: 'HIIT Cardio Blast',
    description: 'High intensity interval training for fat loss',
    category: 'Cardio',
    difficulty: 'Advanced',
    duration: 30,
    exercises: [
      { exerciseId: 'ex-38', exerciseName: 'Jumping Jacks', sets: 3, reps: 30, weight: 0, restTime: 30 },
      { exerciseId: 'ex-36', exerciseName: 'Burpees', sets: 3, reps: 15, weight: 0, restTime: 45 },
      { exerciseId: 'ex-37', exerciseName: 'High Knees', sets: 3, reps: 40, weight: 0, restTime: 30 },
      { exerciseId: 'ex-32', exerciseName: 'Mountain Climbers', sets: 3, reps: 30, weight: 0, restTime: 30 },
      { exerciseId: 'ex-35', exerciseName: 'Jump Rope', sets: 3, reps: 60, weight: 0, restTime: 45 },
      { exerciseId: 'ex-47', exerciseName: 'Box Jumps', sets: 3, reps: 12, weight: 0, restTime: 60 }
    ]
  },
  {
    id: 'template-8',
    name: 'Core Crusher',
    description: 'Intense core and abs workout',
    category: 'Core',
    difficulty: 'Intermediate',
    duration: 30,
    exercises: [
      { exerciseId: 'ex-28', exerciseName: 'Planks', sets: 4, reps: 45, weight: 0, restTime: 45 },
      { exerciseId: 'ex-46', exerciseName: 'Side Plank', sets: 3, reps: 30, weight: 0, restTime: 30 },
      { exerciseId: 'ex-33', exerciseName: 'Bicycle Crunches', sets: 4, reps: 20, weight: 0, restTime: 30 },
      { exerciseId: 'ex-30', exerciseName: 'Russian Twists', sets: 4, reps: 30, weight: 0, restTime: 30 },
      { exerciseId: 'ex-31', exerciseName: 'Leg Raises', sets: 3, reps: 15, weight: 0, restTime: 45 },
      { exerciseId: 'ex-32', exerciseName: 'Mountain Climbers', sets: 3, reps: 30, weight: 0, restTime: 30 }
    ]
  },
  {
    id: 'template-9',
    name: 'Arms & Shoulders Pump',
    description: 'Build bigger arms and shoulders',
    category: 'Upper Body',
    difficulty: 'Intermediate',
    duration: 50,
    exercises: [
      { exerciseId: 'ex-17', exerciseName: 'Overhead Press', sets: 4, reps: 10, weight: 0, restTime: 90 },
      { exerciseId: 'ex-22', exerciseName: 'Barbell Bicep Curls', sets: 4, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-23', exerciseName: 'Tricep Dips', sets: 4, reps: 12, weight: 0, restTime: 60 },
      { exerciseId: 'ex-18', exerciseName: 'Lateral Raises', sets: 3, reps: 15, weight: 0, restTime: 45 },
      { exerciseId: 'ex-24', exerciseName: 'Hammer Curls', sets: 3, reps: 12, weight: 0, restTime: 45 },
      { exerciseId: 'ex-43', exerciseName: 'Cable Tricep Pushdowns', sets: 3, reps: 15, weight: 0, restTime: 45 },
      { exerciseId: 'ex-20', exerciseName: 'Face Pulls', sets: 3, reps: 15, weight: 0, restTime: 45 }
    ]
  },
  {
    id: 'template-10',
    name: 'Quick Morning Routine',
    description: '20-minute energizing morning workout',
    category: 'Full Body',
    difficulty: 'Beginner',
    duration: 20,
    exercises: [
      { exerciseId: 'ex-38', exerciseName: 'Jumping Jacks', sets: 2, reps: 30, weight: 0, restTime: 30 },
      { exerciseId: 'ex-2', exerciseName: 'Push-ups', sets: 3, reps: 10, weight: 0, restTime: 45 },
      { exerciseId: 'ex-11', exerciseName: 'Bodyweight Squats', sets: 3, reps: 15, weight: 0, restTime: 45 },
      { exerciseId: 'ex-28', exerciseName: 'Planks', sets: 2, reps: 30, weight: 0, restTime: 30 },
      { exerciseId: 'ex-12', exerciseName: 'Lunges', sets: 2, reps: 10, weight: 0, restTime: 45 }
    ]
  }
];

export default workoutTemplates;