import React from 'react';
import { Dumbbell, TrendingUp, Target, BarChart3, ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const HomePage = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-blue-500 to-green-500">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center text-white mb-16 animate-fadeIn">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Dumbbell size={48} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            FitTrack
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Your Personal Fitness Companion
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto text-white/80">
            Track workouts, monitor progress, crush goals. Everything you need to transform your fitness journey.
          </p>
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-white text-purple-600 hover:bg-gray-100 hover:shadow-2xl text-xl px-8 py-4"
            icon={ArrowRight}
          >
            Get Started
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <Card padding="lg" className="text-center backdrop-blur-md bg-white/10 border border-white/20 text-white animate-slideUp">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <Dumbbell size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">50+ Exercises</h3>
            <p className="text-white/80">
              Comprehensive exercise library with detailed instructions
            </p>
          </Card>

          <Card padding="lg" className="text-center backdrop-blur-md bg-white/10 border border-white/20 text-white animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Track Progress</h3>
            <p className="text-white/80">
              Monitor your fitness journey with detailed analytics
            </p>
          </Card>

          <Card padding="lg" className="text-center backdrop-blur-md bg-white/10 border border-white/20 text-white animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <Target size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Set Goals</h3>
            <p className="text-white/80">
              Define and achieve your fitness objectives
            </p>
          </Card>

          <Card padding="lg" className="text-center backdrop-blur-md bg-white/10 border border-white/20 text-white animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <BarChart3 size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Analytics</h3>
            <p className="text-white/80">
              Visualize your performance with charts and graphs
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HomePage;