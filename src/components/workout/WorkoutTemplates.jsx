import React from 'react';
import { Zap, Target, Flame, Dumbbell } from 'lucide-react';
import Card from '../common/Card';

const WorkoutTemplates = ({ onSelectTemplate }) => {
  const templates = [
    {
      id: 'ppl',
      name: 'Push/Pull/Legs Split',
      description: '3-day split focusing on movement patterns',
      icon: Dumbbell,
      color: 'from-purple-500 to-blue-500',
      difficulty: 'Intermediate',
    },
    {
      id: 'upper-lower',
      name: 'Upper/Lower Split',
      description: '4-day split alternating upper and lower body',
      icon: Target,
      color: 'from-blue-500 to-green-500',
      difficulty: 'Intermediate',
    },
    {
      id: 'full-body',
      name: 'Full Body 3x/Week',
      description: 'Total body workout three times per week',
      icon: Flame,
      color: 'from-green-500 to-yellow-500',
      difficulty: 'Beginner',
    },
    {
      id: 'bro-split',
      name: 'Bro Split',
      description: 'Traditional bodybuilding split by muscle group',
      icon: Zap,
      color: 'from-yellow-500 to-red-500',
      difficulty: 'Advanced',
    },
  ];

  return (
    <Card padding="lg">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Quick Start Templates
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {templates.map(template => {
          const Icon = template.icon;
          return (
            <div
              key={template.id}
              onClick={() => onSelectTemplate(template)}
              className="p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-500 cursor-pointer transition-all hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${template.color} flex items-center justify-center mb-3`}>
                <Icon size={24} className="text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {template.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {template.description}
              </p>
              <span className="inline-block px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">
                {template.difficulty}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default WorkoutTemplates;