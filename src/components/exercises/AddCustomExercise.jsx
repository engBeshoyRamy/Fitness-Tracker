import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';

const AddCustomExercise = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Chest',
    difficulty: 'Beginner',
    equipment: '',
    muscleGroup: '',
    description: '',
    instructions: '',
  });

  const [errors, setErrors] = useState({});

  const categories = ['Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core', 'Cardio'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Exercise name is required';
    if (!formData.equipment.trim()) newErrors.equipment = 'Equipment is required';
    if (!formData.muscleGroup.trim()) newErrors.muscleGroup = 'Muscle group is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      if (onAdd) {
        onAdd(formData);
      }
      // Reset form
      setFormData({
        name: '',
        category: 'Chest',
        difficulty: 'Beginner',
        equipment: '',
        muscleGroup: '',
        description: '',
        instructions: '',
      });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Custom Exercise"
      size="lg"
      footer={
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Add Exercise
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="Exercise Name"
          placeholder="e.g., Barbell Bench Press"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          error={errors.name}
          required
        />

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Difficulty *
            </label>
            <select
              value={formData.difficulty}
              onChange={(e) => handleChange('difficulty', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              {difficulties.map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>
        </div>

        <Input
          label="Equipment"
          placeholder="e.g., Barbell, Dumbbells, Bodyweight"
          value={formData.equipment}
          onChange={(e) => handleChange('equipment', e.target.value)}
          error={errors.equipment}
          required
        />

        <Input
          label="Target Muscle Group"
          placeholder="e.g., Pectorals, Quadriceps, Latissimus Dorsi"
          value={formData.muscleGroup}
          onChange={(e) => handleChange('muscleGroup', e.target.value)}
          error={errors.muscleGroup}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Description *
          </label>
          <textarea
            rows={3}
            placeholder="Brief description of the exercise"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className={`w-full px-4 py-2 border ${
              errors.description 
                ? 'border-red-500' 
                : 'border-gray-300 dark:border-gray-600'
            } rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100`}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-500">{errors.description}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Instructions (Optional)
          </label>
          <textarea
            rows={4}
            placeholder="Step-by-step instructions for performing the exercise"
            value={formData.instructions}
            onChange={(e) => handleChange('instructions', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          />
        </div>
      </div>
    </Modal>
  );
};

export default AddCustomExercise;