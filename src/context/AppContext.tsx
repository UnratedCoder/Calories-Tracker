'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id?: string;
  name: string;
  email: string;
  avatar: string | null;
  targetCalories: number;
  targetWater: number;
  currentWeight: number;
}

interface DashboardData {
  streak: number;
  today: {
    caloriesConsumed: number;
    caloriesBurned: number;
    netCalories: number;
    goalProgress: number;
    waterIntake: number;
    macronutrients: {
      protein: number;
      carbs: number;
      fats: number;
    };
  };
  recentMeals: any[];
  recentActivities: any[];
  caloriesOverview: any[];
  weightProgress: any[];
}

interface AppContextType {
  user: User | null;
  isLoading: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  dashboardData: DashboardData | null;
  fetchDashboardData: () => Promise<void>;
  setUser: (user: User | null) => void;
  refreshSession: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

  // Load theme and session on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }

    refreshSession();
  }, []);

  // Fetch dashboard data when user changes
  useEffect(() => {
    if (user) {
      fetchDashboardData();
    } else {
      setDashboardData(null);
    }
  }, [user]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const refreshSession = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (e) {
      console.error('Failed to refresh session', e);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const res = await fetch('/api/dashboard');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setDashboardData({
            streak: data.streak,
            today: data.today,
            recentMeals: data.recentMeals,
            recentActivities: data.recentActivities,
            caloriesOverview: data.caloriesOverview,
            weightProgress: data.weightProgress,
          });
        }
      }
    } catch (e) {
      console.error('Failed to fetch dashboard data', e);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isLoading,
        theme,
        toggleTheme,
        dashboardData,
        fetchDashboardData,
        setUser,
        refreshSession,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
