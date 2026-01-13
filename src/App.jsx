import React, { useEffect, useState } from "react";
import { AppProvider } from "./context/AppContext";
import { WorkoutProvider } from "./context/WorkoutContext";
import { ExerciseProvider } from "./context/ExerciseContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastContainer } from "./components/common/Toast";
import { initializeSampleData } from "./data/sampleData";
import exerciseLibrary from "./data/exerciseLibrary";
import { setData, getData } from "./services/storageService";
import { STORAGE_KEYS } from "./utils/constants";
import {
  Menu,
  X,
  Home,
  Dumbbell,
  Activity,
  TrendingUp,
  Target,
  BarChart3,
  History,
  User,
} from "lucide-react";

// Import Pages
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import DashboardHome from "./components/dashboard/DashboardHome";
import ExercisesPage from "./pages/ExercisesPage";
import WorkoutsPage from "./pages/WorkoutsPage";
import ActiveWorkoutPage from "./pages/ActiveWorkoutPage";
import ProgressPage from "./pages/ProgressPage";
import GoalsPage from "./pages/GoalsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import HistoryPage from "./pages/HistoryPage";
import ProfilePage from "./pages/ProfilePage";

// --- إضافة استيراد الـ Footer هنا ---
import Footer from "./components/layout/Footer";

function App() {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      const existingExercises = await getData(STORAGE_KEYS.EXERCISES);
      if (!existingExercises || existingExercises.length === 0) {
        await setData(STORAGE_KEYS.EXERCISES, exerciseLibrary);
      }
      await initializeSampleData();
      setLoading(false);
    } catch (error) {
      console.error("Error initializing app:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner w-16 h-16 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Loading Fitness Tracker...
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Preparing your workout data
          </p>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <AppProvider>
        <ExerciseProvider>
          <WorkoutProvider>
            <MainApp
              currentView={currentView}
              setCurrentView={setCurrentView}
              mobileMenuOpen={mobileMenuOpen}
              setMobileMenuOpen={setMobileMenuOpen}
            />
          </WorkoutProvider>
        </ExerciseProvider>
      </AppProvider>
    </ThemeProvider>
  );
}

function MainApp({
  currentView,
  setCurrentView,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const [activeWorkout, setActiveWorkout] = useState(null);

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const handleStartWorkout = (workout) => {
    console.log("Starting workout:", workout);
    setActiveWorkout(workout);
    setCurrentView("active");
  };

  const handleCompleteWorkout = () => {
    alert("🎉 تمرين رائع! أكملت التمرين بنجاح! 💪");
    setActiveWorkout(null);
    setCurrentView("workouts");
  };

  const handleCancelWorkout = () => {
    setActiveWorkout(null);
    setCurrentView("workouts");
  };

  // تحديد ما إذا كان هناك تمرين نشط لإخفاء الـ Footer
  const isActiveWorkout = currentView === "active";

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <ToastContainer />
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* الـ main سيأخذ المساحة المتبقية لضمان بقاء الـ Footer في الأسفل */}
      <main className="flex-1 container mx-auto px-4 py-10 mt-8">
        {currentView === "home" && <HomePage setCurrentView={setCurrentView} />}
        {currentView === "dashboard" && (
          <DashboardHome
            onNavigate={handleNavigate}
            onStartWorkout={handleStartWorkout}
          />
        )}
        {currentView === "exercises" && <ExercisesPage />}
        {currentView === "workouts" && (
          <WorkoutsPage
            onNavigate={handleNavigate}
            onStartWorkout={handleStartWorkout}
          />
        )}
        {currentView === "active" &&
          (activeWorkout ? (
            <ActiveWorkoutPage
              workout={activeWorkout}
              onComplete={handleCompleteWorkout}
              onCancel={handleCancelWorkout}
            />
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
              <div className="text-6xl mb-4">🏋️</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                No Active Workout
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start a workout from the Workouts page to begin training
              </p>
              <button
                onClick={() => setCurrentView("workouts")}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
              >
                Go to Workouts
              </button>
            </div>
          ))}
        {currentView === "progress" && <ProgressPage />}
        {currentView === "goals" && <GoalsPage />}
        {currentView === "analytics" && <AnalyticsPage />}
        {currentView === "history" && <HistoryPage />}
        {currentView === "profile" && <ProfilePage />}
      </main>

      {/* --- إضافة الـ Footer هنا --- */}
      <Footer isActiveWorkout={isActiveWorkout} />
    </div>
  );
}

// مكون الـ Navbar (بدون تغيير)
function Navbar({
  currentView,
  setCurrentView,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "exercises", label: "Exercises", icon: Dumbbell },
    { id: "workouts", label: "Workouts", icon: Activity },
    { id: "active", label: "Active", icon: Activity },
    { id: "progress", label: "Progress", icon: TrendingUp },
    { id: "goals", label: "Goals", icon: Target },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "history", label: "History", icon: History },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hidden sm:block">
              Fitness Tracker
            </h1>
          </div>
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    currentView === item.id
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                      currentView === item.id
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default App;
