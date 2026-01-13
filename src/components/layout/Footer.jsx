import React, { useMemo } from 'react';
import { Trophy, Flame, Zap, Github, Linkedin, Mail, MapPin, Phone, Dumbbell, Target, TrendingUp, Award } from 'lucide-react';
import { useWorkoutLog } from '../../hooks/useWorkoutLog';

const Footer = ({ isActiveWorkout }) => {
  // Sample data
  const workoutLogs = [
    { totalVolume: 8840, caloriesBurned: 910, date: '2026-01-13' },
    { totalVolume: 12600, caloriesBurned: 1200, date: '2026-01-09' },
  ];
  
  const stats = useMemo(() => {
    const totalVolume = workoutLogs?.reduce((acc, log) => acc + (log.totalVolume || 0), 0) || 0;
    const totalCalories = workoutLogs?.reduce((acc, log) => acc + (log.caloriesBurned || 0), 0) || 0;
    const totalWorkouts = workoutLogs?.length || 0;
    return { volume: totalVolume, calories: totalCalories, total: totalWorkouts };
  }, [workoutLogs]);

  if (isActiveWorkout) return null;

  return (
    <footer className="w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Section */}
          <div className="space-y-3 px-2 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <Zap size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-black text-xl text-white tracking-tight">
                  FITNESS<span className="text-purple-500">TRACKER</span>
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your professional fitness tracking solution. Track workouts, monitor progress, and achieve your fitness goals.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a 
                href="https://github.com/engBeshoyRamy/engBeshoyRamy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all hover:scale-110"
              >
                <Github size={18} className="text-gray-300" />
              </a>
              <a 
                href="www.linkedin.com/in/beshoy-ramy-851911338" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all hover:scale-110"
              >
                <Linkedin size={18} className="text-gray-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="px-2 pt-4">
            <h4 className="text-white font-bold text-base mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/exercises" className="text-gray-400 hover:text-purple-500 transition-colors flex items-center gap-2 text-sm">
                  <Dumbbell size={15} />
                  <span>Exercises</span>
                </a>
              </li>
              <li>
                <a href="/progress" className="text-gray-400 hover:text-purple-500 transition-colors flex items-center gap-2 text-sm">
                  <TrendingUp size={15} />
                  <span>Progress</span>
                </a>
              </li>
              <li>
                <a href="/goals" className="text-gray-400 hover:text-purple-500 transition-colors flex items-center gap-2 text-sm">
                  <Target size={15} />
                  <span>Goals</span>
                </a>
              </li>
              <li>
                <a href="/analytics" className="text-gray-400 hover:text-purple-500 transition-colors flex items-center gap-2 text-sm">
                  <Award size={15} />
                  <span>Analytics</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Your Stats */}
          <div className="px-2 pt-4">
            <h4 className="text-white font-bold text-base mb-4">Your Stats</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 bg-gray-800/50 rounded-lg">
                <Trophy size={18} className="text-amber-500" />
                <div>
                  <p className="text-white font-bold text-sm">{(stats.volume / 1000).toFixed(1)}k</p>
                  <p className="text-xs text-gray-400">Total Volume</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 bg-gray-800/50 rounded-lg">
                <Flame size={18} className="text-orange-500" />
                <div>
                  <p className="text-white font-bold text-sm">{stats.calories}</p>
                  <p className="text-xs text-gray-400">Calories Burned</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 bg-gray-800/50 rounded-lg">
                <Zap size={18} className="text-purple-500" />
                <div>
                  <p className="text-white font-bold text-sm">{stats.total}</p>
                  <p className="text-xs text-gray-400">Total Workouts</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="px-2 pt-4">
            <h4 className="text-white font-bold text-base mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-gray-400">
                <Mail size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">eng.beshoyramy@gmail.com</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <Phone size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">01223420857</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">Cairo,Egypt</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 mt-2 px-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-400">
              © 2026 Eng.Beshoy Ramy - FitnessTracker. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs">
              <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;