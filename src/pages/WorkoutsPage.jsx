import React, { useState } from "react";
import { Plus, Play, Edit, Trash2, Copy } from "lucide-react";

const WorkoutsPage = ({ onNavigate = () => {}, onStartWorkout = () => {} }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [workouts, setWorkouts] = useState([
    {
      id: 1,
      name: "Push Day",
      description: "Chest, shoulders, and triceps focused workout",
      category: "Push",
      exercises: 8,
      duration: 60,
      difficulty: "Intermediate",
      lastUsed: "2026-01-10",
      timesCompleted: 12,
    },
    {
      id: 2,
      name: "Pull Day",
      description: "Back and biceps focused workout",
      category: "Pull",
      exercises: 9,
      duration: 55,
      difficulty: "Intermediate",
      lastUsed: "2026-01-08",
      timesCompleted: 11,
    },
    {
      id: 3,
      name: "Leg Day",
      description: "Complete lower body workout",
      category: "Legs",
      exercises: 10,
      duration: 70,
      difficulty: "Advanced",
      lastUsed: "2026-01-09",
      timesCompleted: 10,
    },
    {
      id: 4,
      name: "Upper Body Strength",
      description: "Heavy compound movements for upper body",
      category: "Strength",
      exercises: 6,
      duration: 50,
      difficulty: "Advanced",
      lastUsed: "2026-01-07",
      timesCompleted: 8,
    },
    {
      id: 5,
      name: "Core & Cardio",
      description: "Ab training with cardio intervals",
      category: "Conditioning",
      exercises: 7,
      duration: 30,
      difficulty: "Beginner",
      lastUsed: "2026-01-06",
      timesCompleted: 15,
    },
    {
      id: 6,
      name: "Full Body HIIT",
      description: "High intensity full body circuit",
      category: "HIIT",
      exercises: 12,
      duration: 35,
      difficulty: "Intermediate",
      lastUsed: "2026-01-05",
      timesCompleted: 7,
    },
  ]);

  const [newWorkout, setNewWorkout] = useState({
    name: "",
    description: "",
    category: "Push",
    difficulty: "Beginner",
  });

  const templates = [
    {
      id: "t1",
      name: "Push/Pull/Legs Split",
      description: "3-day split focusing on movement patterns",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: "t2",
      name: "Upper/Lower Split",
      description: "4-day split alternating upper and lower body",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: "t3",
      name: "Full Body 3x/Week",
      description: "Total body workout three times per week",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: "t4",
      name: "Bro Split",
      description: "Traditional bodybuilding split by muscle group",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const handleCreateWorkout = () => {
    if (!newWorkout.name.trim()) {
      alert("Please enter a workout name");
      return;
    }

    const workout = {
      id: workouts.length + 1,
      name: newWorkout.name,
      description: newWorkout.description,
      category: newWorkout.category,
      difficulty: newWorkout.difficulty,
      exercises: 0,
      duration: 0,
      lastUsed: new Date().toISOString().split("T")[0],
      timesCompleted: 0,
    };

    setWorkouts([...workouts, workout]);
    setShowCreateModal(false);
    setNewWorkout({
      name: "",
      description: "",
      category: "Push",
      difficulty: "Beginner",
    });
  };

  const handleDeleteWorkout = (id) => {
    if (confirm("Are you sure you want to delete this workout?")) {
      setWorkouts(workouts.filter((w) => w.id !== id));
    }
  };

  const handleDuplicateWorkout = (workout) => {
    const newWorkout = {
      ...workout,
      id: workouts.length + 1,
      name: `${workout.name} (Copy)`,
      timesCompleted: 0,
    };
    setWorkouts([...workouts, newWorkout]);
  };

  const handleStartWorkout = (workout) => {
    onStartWorkout(workout);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              My Workouts
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {workouts.length} custom workout plans
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Plus size={20} />
            Create Workout
          </button>
        </div>

        {/* Quick Start Templates */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Quick Start Templates
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {templates.map((template) => (
              <div
                key={template.id}
                onClick={() => setShowCreateModal(true)}
                className="group relative overflow-hidden rounded-xl cursor-pointer transition-all hover:scale-105 hover:shadow-xl"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-90`}
                ></div>
                <div className="relative p-6 text-white">
                  <h3 className="font-bold text-lg mb-2 group-hover:scale-105 transition-transform">
                    {template.name}
                  </h3>
                  <p className="text-sm text-white/90">
                    {template.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workouts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((workout) => (
            <div
              key={workout.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-1">
                      {workout.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {workout.description}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs font-semibold rounded-full">
                    {workout.category}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(
                      workout.difficulty
                    )}`}
                  >
                    {workout.difficulty}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-semibold rounded-full">
                    {workout.exercises} exercises
                  </span>
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-semibold rounded-full">
                    {workout.duration} min
                  </span>
                </div>

                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <span>Last used:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {workout.lastUsed}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Completed:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {workout.timesCompleted}x
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => handleStartWorkout(workout)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
                  >
                    <Play size={16} />
                    Start
                  </button>
                  <button
                    onClick={() => setSelectedWorkout(workout)}
                    className="p-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Edit
                      size={16}
                      className="text-gray-700 dark:text-gray-300"
                    />
                  </button>
                  <button
                    onClick={() => handleDuplicateWorkout(workout)}
                    className="p-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Copy
                      size={16}
                      className="text-gray-700 dark:text-gray-300"
                    />
                  </button>
                  <button
                    onClick={() => handleDeleteWorkout(workout.id)}
                    className="p-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <Trash2 size={16} className="text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create Workout Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Create New Workout
                </h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Plus
                    size={24}
                    className="rotate-45 text-gray-600 dark:text-gray-400"
                  />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Workout Name *
                  </label>
                  <input
                    type="text"
                    value={newWorkout.name}
                    onChange={(e) =>
                      setNewWorkout({ ...newWorkout, name: e.target.value })
                    }
                    placeholder="e.g., Push Day, Full Body Strength"
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={newWorkout.description}
                    onChange={(e) =>
                      setNewWorkout({
                        ...newWorkout,
                        description: e.target.value,
                      })
                    }
                    rows={3}
                    placeholder="Brief description of the workout"
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={newWorkout.category}
                      onChange={(e) =>
                        setNewWorkout({
                          ...newWorkout,
                          category: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                    >
                      <option>Push</option>
                      <option>Pull</option>
                      <option>Legs</option>
                      <option>Full Body</option>
                      <option>Upper Body</option>
                      <option>Lower Body</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Difficulty
                    </label>
                    <select
                      value={newWorkout.difficulty}
                      onChange={(e) =>
                        setNewWorkout({
                          ...newWorkout,
                          difficulty: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Add Exercises
                  </label>
                  <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-purple-500 dark:hover:border-purple-500 text-gray-700 dark:text-gray-300 font-medium transition-colors">
                    <Plus size={20} />
                    Browse Exercise Library
                  </button>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateWorkout}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
                >
                  Create Workout
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Workout Modal */}
        {selectedWorkout && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Edit {selectedWorkout.name}
                </h2>
                <button
                  onClick={() => setSelectedWorkout(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Plus
                    size={24}
                    className="rotate-45 text-gray-600 dark:text-gray-400"
                  />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  Edit workout details and exercises here
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Category
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {selectedWorkout.category}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Difficulty
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {selectedWorkout.difficulty}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Exercises
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {selectedWorkout.exercises}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Duration
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {selectedWorkout.duration} min
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setSelectedWorkout(null)}
                  className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutsPage;
