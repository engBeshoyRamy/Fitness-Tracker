import React, { useState } from 'react';
import { User, Mail, Calendar, Ruler, Scale, Settings, Bell, Lock, Download, Trash2, Moon, Sun } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Badge from '../components/common/Badge';
import { useTheme } from '../context/ThemeContext';

const ProfilePage = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    dateOfBirth: '1990-05-15',
    gender: 'Male',
    height: 180,
    weight: 176,
    fitnessLevel: 'Intermediate',
  });

  const [preferences, setPreferences] = useState({
    weightUnit: 'lbs',
    heightUnit: 'cm',
    notifications: true,
    emailUpdates: false,
    workoutReminders: true,
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'privacy', label: 'Privacy', icon: Lock },
  ];

  const handleSaveProfile = () => {
    // Save profile logic here
    alert('Profile saved successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Profile Settings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your account and preferences
          </p>
        </div>
      </div>

      {/* Profile Header Card */}
      <Card padding="lg" gradient>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-4xl font-bold">
            {profile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              {profile.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-3">{profile.email}</p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <Badge variant="primary">{profile.fitnessLevel}</Badge>
              <Badge variant="default">{profile.gender}</Badge>
              <Badge variant="success">Active Member</Badge>
            </div>
          </div>
          <Button variant="outline">Change Photo</Button>
        </div>
      </Card>

      {/* Tabs */}
      <Card padding="none">
        <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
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
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    icon={User}
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    icon={Mail}
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                  <Input
                    label="Date of Birth"
                    type="date"
                    icon={Calendar}
                    value={profile.dateOfBirth}
                    onChange={(e) => setProfile({ ...profile, dateOfBirth: e.target.value })}
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Gender
                    </label>
                    <select
                      value={profile.gender}
                      onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Body Metrics
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Height (cm)"
                    type="number"
                    icon={Ruler}
                    value={profile.height}
                    onChange={(e) => setProfile({ ...profile, height: e.target.value })}
                  />
                  <Input
                    label="Weight (lbs)"
                    type="number"
                    icon={Scale}
                    value={profile.weight}
                    onChange={(e) => setProfile({ ...profile, weight: e.target.value })}
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Fitness Level
                    </label>
                    <select
                      value={profile.fitnessLevel}
                      onChange={(e) => setProfile({ ...profile, fitnessLevel: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                      <option>Expert</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={handleSaveProfile}>Save Changes</Button>
                <Button variant="secondary">Cancel</Button>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Appearance
                </h3>
                <Card padding="default">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Theme</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Choose your preferred theme
                      </p>
                    </div>
                    <button
                      onClick={toggleTheme}
                      className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
                    </button>
                  </div>
                </Card>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Units & Measurements
                </h3>
                <div className="space-y-3">
                  <Card padding="default">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Weight Unit</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Display weight in lbs or kg
                        </p>
                      </div>
                      <select
                        value={preferences.weightUnit}
                        onChange={(e) => setPreferences({ ...preferences, weightUnit: e.target.value })}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                      >
                        <option value="lbs">lbs</option>
                        <option value="kg">kg</option>
                      </select>
                    </div>
                  </Card>

                  <Card padding="default">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Height Unit</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Display height in cm or inches
                        </p>
                      </div>
                      <select
                        value={preferences.heightUnit}
                        onChange={(e) => setPreferences({ ...preferences, heightUnit: e.target.value })}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                      >
                        <option value="cm">cm</option>
                        <option value="inches">inches</option>
                      </select>
                    </div>
                  </Card>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Notifications
                </h3>
                <div className="space-y-3">
                  <Card padding="default">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Bell size={20} className="text-purple-500" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            Push Notifications
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Receive workout reminders
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.notifications}
                        onChange={(e) => setPreferences({ ...preferences, notifications: e.target.checked })}
                        className="w-12 h-6 rounded-full"
                      />
                    </div>
                  </Card>

                  <Card padding="default">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail size={20} className="text-blue-500" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            Email Updates
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Receive weekly progress reports
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={preferences.emailUpdates}
                        onChange={(e) => setPreferences({ ...preferences, emailUpdates: e.target.checked })}
                        className="w-12 h-6 rounded-full"
                      />
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Data & Privacy
                </h3>
                <div className="space-y-3">
                  <Card padding="default" hover>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Download size={20} className="text-green-500" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            Download Your Data
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Export all your workout data
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Download</Button>
                    </div>
                  </Card>

                  <Card padding="default" hover>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Lock size={20} className="text-blue-500" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            Change Password
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Update your account password
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Change</Button>
                    </div>
                  </Card>

                  <Card padding="default" hover className="border-2 border-red-200 dark:border-red-900">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Trash2 size={20} className="text-red-500" />
                        <div>
                          <p className="font-medium text-red-600 dark:text-red-400">
                            Delete Account
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Permanently delete your account and data
                          </p>
                        </div>
                      </div>
                      <Button variant="danger" size="sm">Delete</Button>
                    </div>
                  </Card>
                </div>
              </div>

              <Card padding="default" className="bg-blue-50 dark:bg-blue-900/20">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Privacy Notice:</strong> Your data is encrypted and securely stored. 
                  We never share your personal information with third parties without your consent.
                </p>
              </Card>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;