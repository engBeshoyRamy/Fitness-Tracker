import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [accentColor, setAccentColor] = useState('purple');

  // Load theme preferences on mount
  useEffect(() => {
    loadThemePreferences();
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const loadThemePreferences = async () => {
    try {
      const themeData = await window.storage.get('theme-preferences');
      if (themeData?.value) {
        const preferences = JSON.parse(themeData.value);
        setDarkMode(preferences.darkMode || false);
        setAccentColor(preferences.accentColor || 'purple');
      }
    } catch (error) {
      console.log('No theme preferences found, using defaults');
    }
  };

  const saveThemePreferences = async (preferences) => {
    try {
      await window.storage.set('theme-preferences', JSON.stringify(preferences));
      return true;
    } catch (error) {
      console.error('Error saving theme preferences:', error);
      return false;
    }
  };

  const toggleDarkMode = useCallback(async () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    await saveThemePreferences({ darkMode: newDarkMode, accentColor });
  }, [darkMode, accentColor]);

  const changeAccentColor = useCallback(async (color) => {
    setAccentColor(color);
    await saveThemePreferences({ darkMode, accentColor: color });
  }, [darkMode]);

  const getThemeColors = useCallback(() => {
    const colors = {
      purple: {
        primary: 'from-purple-500 to-blue-500',
        bg: 'bg-purple-500',
        text: 'text-purple-500',
        border: 'border-purple-500',
        hover: 'hover:bg-purple-600'
      },
      blue: {
        primary: 'from-blue-500 to-cyan-500',
        bg: 'bg-blue-500',
        text: 'text-blue-500',
        border: 'border-blue-500',
        hover: 'hover:bg-blue-600'
      },
      green: {
        primary: 'from-green-500 to-emerald-500',
        bg: 'bg-green-500',
        text: 'text-green-500',
        border: 'border-green-500',
        hover: 'hover:bg-green-600'
      },
      orange: {
        primary: 'from-orange-500 to-red-500',
        bg: 'bg-orange-500',
        text: 'text-orange-500',
        border: 'border-orange-500',
        hover: 'hover:bg-orange-600'
      }
    };
    return colors[accentColor] || colors.purple;
  }, [accentColor]);

  const value = {
    darkMode,
    accentColor,
    toggleDarkMode,
    changeAccentColor,
    getThemeColors
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeContext;