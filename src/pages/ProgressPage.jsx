import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Scale, Ruler, Camera, TrendingUp, Plus } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProgressPage = () => {
  const { measurements, addMeasurement } = useApp();
  const [showMeasurementModal, setShowMeasurementModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState('weight');
  const [formData, setFormData] = useState({
    weight: '',
    bodyFat: '',
    chest: '',
    waist: '',
    hips: '',
    arms: '',
    thighs: ''
  });

  // Get latest measurement or use defaults
  const latestMeasurement = measurements.length > 0 ? measurements[0] : {
    weight: 176,
    bodyFat: 18.5,
    chest: 42,
    waist: 32,
    hips: 38,
    arms: 15.5,
    thighs: 24
  };

  // Prepare weight data for chart
  const weightData = measurements.length > 0 
    ? measurements
        .slice(0, 10)
        .reverse()
        .map(m => ({
          date: m.date,
          weight: m.weight
        }))
    : [
        { date: '2025-11-01', weight: 185 },
        { date: '2025-11-15', weight: 183 },
        { date: '2025-12-01', weight: 181 },
        { date: '2025-12-15', weight: 180 },
        { date: '2026-01-01', weight: 178 },
        { date: '2026-01-10', weight: 176 },
      ];

  const personalRecords = [
    { exercise: 'Bench Press', weight: 225, date: '2026-01-08', improvement: '+10 lbs' },
    { exercise: 'Squat', weight: 315, date: '2026-01-05', improvement: '+15 lbs' },
    { exercise: 'Deadlift', weight: 405, date: '2026-01-03', improvement: '+20 lbs' },
    { exercise: 'Overhead Press', weight: 155, date: '2025-12-28', improvement: '+5 lbs' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveMeasurement = async () => {
    // Validate at least weight is entered
    if (!formData.weight) {
      alert('Please enter at least your weight');
      return;
    }

    const newMeasurement = {
      date: new Date().toISOString().split('T')[0],
      weight: parseFloat(formData.weight) || 0,
      bodyFat: parseFloat(formData.bodyFat) || null,
      chest: parseFloat(formData.chest) || null,
      waist: parseFloat(formData.waist) || null,
      hips: parseFloat(formData.hips) || null,
      arms: parseFloat(formData.arms) || null,
      thighs: parseFloat(formData.thighs) || null,
      photos: [],
      notes: ''
    };

    const success = await addMeasurement(newMeasurement);
    
    if (success) {
      setShowMeasurementModal(false);
      setFormData({
        weight: '',
        bodyFat: '',
        chest: '',
        waist: '',
        hips: '',
        arms: '',
        thighs: ''
      });
    }
  };

  const tabs = [
    { id: 'weight', label: 'Weight', icon: Scale },
    { id: 'measurements', label: 'Measurements', icon: Ruler },
    { id: 'photos', label: 'Photos', icon: Camera },
    { id: 'records', label: 'Personal Records', icon: TrendingUp },
  ];

  // Calculate starting weight and change
  const startingWeight = weightData.length > 0 ? weightData[0].weight : 185;
  const currentWeight = latestMeasurement.weight;
  const weightChange = currentWeight - startingWeight;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Progress Tracker</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Monitor your fitness transformation
          </p>
        </div>
        <Button icon={Plus} onClick={() => setShowMeasurementModal(true)}>
          Add Measurement
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="default">
          <div className="text-center">
            <Scale size={32} className="mx-auto mb-2 text-purple-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Current Weight</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {latestMeasurement.weight} lbs
            </p>
            <Badge variant={weightChange < 0 ? "success" : "warning"} size="sm" className="mt-2">
              {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} lbs
            </Badge>
          </div>
        </Card>

        <Card padding="default">
          <div className="text-center">
            <TrendingUp size={32} className="mx-auto mb-2 text-blue-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Body Fat %</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {latestMeasurement.bodyFat || '--'}%
            </p>
            <Badge variant="success" size="sm" className="mt-2">Good</Badge>
          </div>
        </Card>

        <Card padding="default">
          <div className="text-center">
            <Ruler size={32} className="mx-auto mb-2 text-green-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Waist</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {latestMeasurement.waist || '--'}"
            </p>
            <Badge variant="success" size="sm" className="mt-2">Target</Badge>
          </div>
        </Card>

        <Card padding="default">
          <div className="text-center">
            <TrendingUp size={32} className="mx-auto mb-2 text-orange-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Chest</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {latestMeasurement.chest || '--'}"
            </p>
            <Badge variant="success" size="sm" className="mt-2">Growing</Badge>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Card padding="none">
        <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  selectedTab === tab.id
                    ? 'text-purple-500 border-b-2 border-purple-500'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {/* Weight Tab */}
          {selectedTab === 'weight' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Weight Progress
                </h3>
                {weightData.length > 0 ? (
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={weightData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="date" 
                          tick={{ fontSize: 12 }}
                          tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        />
                        <YAxis 
                          tick={{ fontSize: 12 }}
                        />
                        <Tooltip />
                        <Line 
                          type="monotone" 
                          dataKey="weight" 
                          stroke="#8B5CF6" 
                          strokeWidth={3}
                          dot={{ fill: '#8B5CF6', r: 5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-80 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500">No weight data yet. Add your first measurement!</p>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <Card padding="default" gradient>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Starting Weight</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{startingWeight} lbs</p>
                </Card>
                <Card padding="default" gradient>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Current Weight</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{currentWeight} lbs</p>
                </Card>
                <Card padding="default" gradient>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Change</p>
                  <p className={`text-2xl font-bold ${weightChange < 0 ? 'text-green-500' : 'text-orange-500'}`}>
                    {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} lbs
                  </p>
                </Card>
              </div>
            </div>
          )}

          {/* Measurements Tab */}
          {selectedTab === 'measurements' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                Body Measurements
              </h3>
              {measurements.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(latestMeasurement).filter(([key]) => 
                    !['id', 'date', 'photos', 'notes'].includes(key) && latestMeasurement[key]
                  ).map(([key, value]) => (
                    <Card key={key} padding="default">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {value} {key === 'weight' ? 'lbs' : key === 'bodyFat' ? '%' : '"'}
                          </p>
                        </div>
                        <Ruler size={24} className="text-purple-500" />
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Ruler size={48} className="mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500">No measurements yet. Add your first measurement!</p>
                </div>
              )}
            </div>
          )}

          {/* Photos Tab */}
          {selectedTab === 'photos' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                Progress Photos
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <Card padding="default" className="text-center">
                  <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3">
                    <Camera size={48} className="text-gray-400" />
                  </div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">Before</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Coming soon</p>
                </Card>
                <Card padding="default" className="text-center">
                  <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3">
                    <Camera size={48} className="text-gray-400" />
                  </div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">Progress</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Coming soon</p>
                </Card>
                <Card padding="default" className="text-center">
                  <Button fullWidth icon={Plus}>Upload Photo</Button>
                </Card>
              </div>
            </div>
          )}

          {/* Personal Records Tab */}
          {selectedTab === 'records' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                Personal Records
              </h3>
              <div className="space-y-3">
                {personalRecords.map((pr, index) => (
                  <Card key={index} padding="default" hover>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 dark:text-gray-100">
                          {pr.exercise}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{pr.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-purple-500">{pr.weight} lbs</p>
                        <Badge variant="success" size="sm">{pr.improvement}</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Add Measurement Modal */}
      <Modal
        isOpen={showMeasurementModal}
        onClose={() => setShowMeasurementModal(false)}
        title="Add Measurement"
        size="md"
      >
        <div className="space-y-4">
          <Input 
            label="Weight (lbs)" 
            type="number" 
            name="weight"
            value={formData.weight}
            onChange={handleInputChange}
            placeholder="176" 
          />
          <Input 
            label="Body Fat (%)" 
            type="number" 
            name="bodyFat"
            value={formData.bodyFat}
            onChange={handleInputChange}
            placeholder="18.5" 
            step="0.1" 
          />
          <Input 
            label="Chest (inches)" 
            type="number" 
            name="chest"
            value={formData.chest}
            onChange={handleInputChange}
            placeholder="42" 
            step="0.5" 
          />
          <Input 
            label="Waist (inches)" 
            type="number" 
            name="waist"
            value={formData.waist}
            onChange={handleInputChange}
            placeholder="32" 
            step="0.5" 
          />
          <Input 
            label="Hips (inches)" 
            type="number" 
            name="hips"
            value={formData.hips}
            onChange={handleInputChange}
            placeholder="38" 
            step="0.5" 
          />
          <Input 
            label="Arms (inches)" 
            type="number" 
            name="arms"
            value={formData.arms}
            onChange={handleInputChange}
            placeholder="15.5" 
            step="0.5" 
          />
          <Input 
            label="Thighs (inches)" 
            type="number" 
            name="thighs"
            value={formData.thighs}
            onChange={handleInputChange}
            placeholder="24" 
            step="0.5" 
          />
          <div className="flex gap-3 pt-4">
            <Button fullWidth variant="secondary" onClick={() => setShowMeasurementModal(false)}>
              Cancel
            </Button>
            <Button fullWidth onClick={handleSaveMeasurement}>
              Save Measurement
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProgressPage;