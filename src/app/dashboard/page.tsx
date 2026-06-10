'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, 
  Activity, 
  Utensils, 
  TrendingUp, 
  Droplet, 
  Scale, 
  Calendar,
  Sparkles,
  Settings,
  Heart
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import MetricCard from '@/components/MetricCard';
import CaloriesChart from '@/components/CaloriesChart';
import NutrientDonut from '@/components/NutrientDonut';
import WaterTracker from '@/components/WaterTracker';
import RecentMeals from '@/components/RecentMeals';
import RecentActivities from '@/components/RecentActivities';
import WeightChart from '@/components/WeightChart';
import QuickActions from '@/components/QuickActions';

export default function DashboardPage() {
  const { user, dashboardData, fetchDashboardData } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  // Live ticking clock
  useEffect(() => {
    setCurrentTime(new Date());
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString(undefined, { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(undefined, { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit', 
      hour12: true 
    });
  };

  // Settings tab form states
  const [targetCalories, setTargetCalories] = useState(user?.targetCalories || 2000);
  const [targetWater, setTargetWater] = useState(user?.targetWater || 3.0);
  const [isUpdatingSettings, setIsUpdatingSettings] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setTargetCalories(user.targetCalories);
      setTargetWater(user.targetWater);
    }
  }, [user]);

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsUpdatingSettings(true);
      // We can update the settings via /api/weight since it updates user fields,
      // or we can make a settings endpoint. Let's make it hit an endpoint or mock update.
      // Wait, we can implement updating target values by doing a POST to a profile/settings route.
      // Let's create an endpoint or just mock/update here.
      // Wait, let's create a quick API router /api/user/settings or handle it.
      // Actually, we can POST to /api/weight or make /api/user/settings. Let's write an endpoint for user settings if needed, or we can write a quick endpoint soon. For now let's write the fetch:
      const res = await fetch('/api/user/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetCalories, targetWater }),
      });
      if (res.ok) {
        setSettingsSuccess(true);
        setTimeout(() => setSettingsSuccess(false), 3000);
        await fetchDashboardData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsUpdatingSettings(false);
    }
  };

  if (!dashboardData) {
    return (
      <div className="dashboard-loading">
        <div className="spinner">
          <Flame size={48} className="spinner-icon" />
        </div>
        <span>Loading your healthy dashboard...</span>
        <style jsx>{`
          .dashboard-loading {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            width: 100vw;
            gap: 16px;
            color: var(--text-secondary);
            font-weight: 500;
          }
          .spinner {
            animation: spin 1.5s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
          .spinner-icon {
            color: var(--primary);
          }
        `}</style>
      </div>
    );
  }

  const { today, streak, recentMeals, recentActivities, caloriesOverview, weightProgress } = dashboardData;

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good morning';
    if (hours < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="app-container">
      {/* Left Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Panel Content */}
      <div className="main-content">
        {/* Header Search & User tools */}
        <Header />

        {/* Tab Switched Views */}
        {activeTab === 'dashboard' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="dashboard-tab-content"
          >
            {/* Greet & Calendar / Streak row */}
            <div className="greet-row">
              <div className="greet-text">
                <h2>{getGreeting()}, {user?.name.split(' ')[0]}! ☀️</h2>
                <p>You're one step closer to your goal. Keep going!</p>
              </div>

              <div className="greet-widgets">
                {/* Clock Card */}
                {currentTime && (
                  <div className="widget-card glass-card clock">
                    <Calendar size={18} className="clock-icon" />
                    <div className="clock-text">
                      <span className="date-str">{formatDate(currentTime)}</span>
                      <span className="time-str">{formatTime(currentTime)}</span>
                    </div>
                  </div>
                )}

                {/* Streak Card */}
                <div className="widget-card glass-card streak">
                  <Flame size={20} className="streak-icon" />
                  <div className="streak-text">
                    <span className="streak-title">Daily Streak</span>
                    <span className="streak-val">{streak} days</span>
                  </div>
                  {/* Miniature Streak SVG Wave line */}
                  <div className="mini-chart">
                    <svg width="60" height="24">
                      <path 
                        d="M0,18 Q15,4 30,14 T60,6" 
                        fill="none" 
                        stroke="var(--warning)" 
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics cards row */}
            <div className="metrics-grid">
              <MetricCard
                title="Calories Consumed"
                value={today.caloriesConsumed}
                unit="kcal"
                trend="+12% from yesterday"
                trendType="up"
                color="green"
                icon={<Utensils size={20} />}
              />
              <MetricCard
                title="Calories Burned"
                value={today.caloriesBurned}
                unit="kcal"
                trend="+8% from yesterday"
                trendType="up"
                color="orange"
                icon={<Activity size={20} />}
              />
              <MetricCard
                title="Net Calories"
                value={today.netCalories}
                unit="kcal"
                trend="-5% from yesterday"
                trendType="down"
                color="purple"
                icon={<Flame size={20} />}
              />
              <MetricCard
                title="Goal Progress"
                value={`${today.goalProgress}%`}
                trend="On track"
                trendType="neutral"
                color="blue"
                icon={<TrendingUp size={20} />}
                showProgress={true}
                progressValue={today.goalProgress}
              />
            </div>

            {/* Middle Section (Charts) */}
            <div className="charts-grid-middle">
              <CaloriesChart data={caloriesOverview} />
              <NutrientDonut 
                calories={today.caloriesConsumed}
                protein={today.macronutrients.protein}
                carbs={today.macronutrients.carbs}
                fats={today.macronutrients.fats}
              />
              <WaterTracker intake={today.waterIntake} target={user?.targetWater || 3.0} />
            </div>

            {/* Bottom Row Lists & Details */}
            <div className="bottom-grid">
              <RecentMeals meals={recentMeals} />
              <RecentActivities activities={recentActivities} />
              <WeightChart data={weightProgress} currentWeight={user?.currentWeight || 72.5} />
              <QuickActions />
            </div>
          </motion.div>
        )}

        {activeTab === 'meals' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Meals Log Manager</h2>
            <p className="tab-desc">Log and view your complete nutrition history.</p>
            <div className="inner-view-cols">
              <RecentMeals meals={recentMeals} />
              <div className="stats-box glass-card">
                <h3>Macro Goals Checklist</h3>
                <div className="macro-goal-progress">
                  <div className="bar-row">
                    <span>Protein Target (120g)</span>
                    <div className="mini-track"><div className="mini-bar green" style={{ width: `${Math.min((today.macronutrients.protein / 120) * 100, 100)}%` }} /></div>
                    <span>{today.macronutrients.protein}g</span>
                  </div>
                  <div className="bar-row">
                    <span>Carbs Target (220g)</span>
                    <div className="mini-track"><div className="mini-bar" style={{ width: `${Math.min((today.macronutrients.carbs / 220) * 100, 100)}%` }} /></div>
                    <span>{today.macronutrients.carbs}g</span>
                  </div>
                  <div className="bar-row">
                    <span>Fats Target (65g)</span>
                    <div className="mini-track"><div className="mini-bar orange" style={{ width: `${Math.min((today.macronutrients.fats / 65) * 100, 100)}%` }} /></div>
                    <span>{today.macronutrients.fats}g</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'activities' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Exercise Logs</h2>
            <p className="tab-desc">Keep track of your calories burned and daily workouts.</p>
            <div className="inner-view-cols">
              <RecentActivities activities={recentActivities} />
              <div className="stats-box glass-card">
                <h3>Caloric Burn Insights</h3>
                <div className="burn-summary">
                  <div className="insight-badge orange">
                    <Activity size={24} />
                    <div>
                      <strong>{today.caloriesBurned} kcal</strong>
                      <span>Burned today</span>
                    </div>
                  </div>
                  <p>Regular cardiovascular and strength exercises increase metabolic rate, facilitating easier weight management and cardiac health.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'progress' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Health Progress Metrics</h2>
            <p className="tab-desc">View your historical charts for weight tracking and calories.</p>
            <div className="progress-flex">
              <CaloriesChart data={caloriesOverview} />
              <WeightChart data={weightProgress} currentWeight={user?.currentWeight || 72.5} />
            </div>
          </motion.div>
        )}

        {activeTab === 'goals' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Set Daily Target Goals</h2>
            <p className="tab-desc">Edit your target calories, water intakes, and weights.</p>
            <div className="stats-box glass-card settings-box">
              <form onSubmit={handleUpdateSettings} className="modal-form">
                {settingsSuccess && <div className="success-banner">Targets updated successfully!</div>}
                
                <div className="form-group">
                  <label className="form-label">Daily Calorie Target (kcal)</label>
                  <input 
                    type="number" 
                    value={targetCalories}
                    onChange={e => setTargetCalories(parseInt(e.target.value))}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Daily Water Target (Liters)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={targetWater}
                    onChange={e => setTargetWater(parseFloat(e.target.value))}
                    className="form-input"
                    required
                  />
                </div>

                <button type="submit" disabled={isUpdatingSettings} className="btn-primary">
                  {isUpdatingSettings ? 'Saving...' : 'Update Targets'}
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {activeTab === 'water' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Water Tracker</h2>
            <p className="tab-desc">Log your glasses of water and meet your daily hydration index.</p>
            <div className="inner-view-cols">
              <WaterTracker intake={today.waterIntake} target={user?.targetWater || 3.0} />
            </div>
          </motion.div>
        )}

        {activeTab === 'weight' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Weight Tracker</h2>
            <p className="tab-desc">Record changes to weight and achieve your ultimate fitness size.</p>
            <div className="inner-view-cols">
              <WeightChart data={weightProgress} currentWeight={user?.currentWeight || 72.5} />
              <QuickActions />
            </div>
          </motion.div>
        )}

        {activeTab === 'reports' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Detailed Reports</h2>
            <p className="tab-desc">A summary of your logs and nutrition trends.</p>
            <div className="reports-flex glass-card">
              <h3>Alex Smith's Fitness Profile</h3>
              <div className="profile-details-grid">
                <div className="profile-item"><strong>Target Calories:</strong> <span>{user?.targetCalories} kcal</span></div>
                <div className="profile-item"><strong>Consumed Today:</strong> <span>{today.caloriesConsumed} kcal</span></div>
                <div className="profile-item"><strong>Burned Today:</strong> <span>{today.caloriesBurned} kcal</span></div>
                <div className="profile-item"><strong>Net Intake:</strong> <span>{today.netCalories} kcal</span></div>
                <div className="profile-item"><strong>Water Goal:</strong> <span>{user?.targetWater} L</span></div>
                <div className="profile-item"><strong>Water Logged:</strong> <span>{today.waterIntake.toFixed(1)} L</span></div>
                <div className="profile-item"><strong>Current Weight:</strong> <span>{user?.currentWeight} kg</span></div>
                <div className="profile-item"><strong>Streak Count:</strong> <span>{streak} days</span></div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-focused-view">
            <h2>Account Settings</h2>
            <p className="tab-desc">Update goals, target calories, and adjust interface choices.</p>
            <div className="stats-box glass-card settings-box">
              <form onSubmit={handleUpdateSettings} className="modal-form">
                {settingsSuccess && <div className="success-banner">Settings updated successfully!</div>}
                <div className="form-group">
                  <label className="form-label">Calorie Budget (kcal)</label>
                  <input 
                    type="number" 
                    value={targetCalories}
                    onChange={e => setTargetCalories(parseInt(e.target.value))}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Water Intake Goal (L)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={targetWater}
                    onChange={e => setTargetWater(parseFloat(e.target.value))}
                    className="form-input"
                  />
                </div>
                <button type="submit" disabled={isUpdatingSettings} className="btn-primary">
                  {isUpdatingSettings ? 'Saving...' : 'Save Config'}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </div>

      <style jsx>{`
        .dashboard-tab-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* Greet section */
        .greet-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .greet-text h2 {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.2;
        }

        .greet-text p {
          font-size: 14px;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .greet-widgets {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .widget-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          border-radius: var(--radius-md);
        }

        .widget-card.clock {
          background-color: var(--bg-card);
        }

        .clock-icon {
          color: var(--primary);
        }

        .clock-text {
          display: flex;
          flex-direction: column;
        }

        .date-str {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          line-height: 1;
        }

        .time-str {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
        }

        .widget-card.streak {
          background-color: var(--bg-card);
        }

        .streak-icon {
          color: var(--warning);
        }

        .streak-text {
          display: flex;
          flex-direction: column;
        }

        .streak-title {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          line-height: 1;
        }

        .streak-val {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
        }

        .mini-chart {
          display: flex;
          align-items: center;
          margin-left: 8px;
        }

        /* Grid metrics */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }

        /* Charts grid */
        .charts-grid-middle {
          display: grid;
          grid-template-columns: 2fr 1.1fr 1.1fr;
          gap: 20px;
        }

        /* Bottom grids */
        .bottom-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }

        /* Focused views */
        .tab-focused-view {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 1000px;
          margin-top: 10px;
        }

        .tab-focused-view h2 {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main);
        }

        .tab-desc {
          font-size: 14px;
          color: var(--text-muted);
          margin-top: -8px;
        }

        .inner-view-cols {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
          margin-top: 10px;
        }

        .stats-box {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .stats-box h3 {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
        }

        .macro-goal-progress {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .bar-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .mini-track {
          height: 6px;
          background-color: var(--bg-input);
          border-radius: 3px;
          overflow: hidden;
        }

        .mini-bar {
          height: 100%;
          background-color: var(--primary);
          border-radius: 3px;
        }

        .mini-bar.green {
          background-color: var(--success);
        }

        .mini-bar.orange {
          background-color: var(--warning);
        }

        .insight-badge {
          display: flex;
          align-items: center;
          gap: 14px;
          background-color: var(--warning-light);
          padding: 16px;
          border-radius: var(--radius-md);
          color: var(--warning);
          margin-bottom: 12px;
        }

        .insight-badge div {
          display: flex;
          flex-direction: column;
        }

        .insight-badge strong {
          font-size: 18px;
          font-weight: 800;
        }

        .insight-badge span {
          font-size: 12px;
          font-weight: 500;
        }

        .progress-flex {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .reports-flex {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 32px;
        }

        .reports-flex h3 {
          font-size: 18px;
          font-weight: 800;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 12px;
        }

        .profile-details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .profile-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 14px;
        }

        .profile-item strong {
          color: var(--text-muted);
          font-weight: 600;
        }

        .profile-item span {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
        }

        .settings-box {
          max-width: 500px;
        }

        .success-banner {
          background-color: var(--success-light);
          color: var(--success);
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        /* Responsive charts layout */
        @media (max-width: 1200px) {
          .charts-grid-middle {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
