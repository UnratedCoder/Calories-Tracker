'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Droplets, Scale, FileText, X, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function QuickActions() {
  const { fetchDashboardData, user } = useApp();
  const [activeModal, setActiveModal] = useState<'meal' | 'activity' | 'weight' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form states
  const [mealName, setMealName] = useState('');
  const [mealCategory, setMealCategory] = useState('Breakfast');
  const [mealCalories, setMealCalories] = useState('');
  const [mealProtein, setMealProtein] = useState('');
  const [mealCarbs, setMealCarbs] = useState('');
  const [mealFats, setMealFats] = useState('');

  const [actName, setActName] = useState('');
  const [actDuration, setActDuration] = useState('');
  const [actBurned, setActBurned] = useState('');

  const [weightVal, setWeightVal] = useState('');

  const handleAddMeal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName || !mealCalories) return;

    try {
      setIsSubmitting(true);
      setErrorMsg('');
      const res = await fetch('/api/meals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: mealName,
          category: mealCategory,
          calories: parseInt(mealCalories),
          protein: mealProtein ? parseFloat(mealProtein) : 0,
          carbs: mealCarbs ? parseFloat(mealCarbs) : 0,
          fats: mealFats ? parseFloat(mealFats) : 0,
        }),
      });

      if (res.ok) {
        setMealName('');
        setMealCalories('');
        setMealProtein('');
        setMealCarbs('');
        setMealFats('');
        setActiveModal(null);
        await fetchDashboardData();
      } else {
        const err = await res.json();
        setErrorMsg(err.error || 'Failed to save meal');
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actName || !actDuration || !actBurned) return;

    try {
      setIsSubmitting(true);
      setErrorMsg('');
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: actName,
          duration: parseInt(actDuration),
          caloriesBurned: parseInt(actBurned),
        }),
      });

      if (res.ok) {
        setActName('');
        setActDuration('');
        setActBurned('');
        setActiveModal(null);
        await fetchDashboardData();
      } else {
        const err = await res.json();
        setErrorMsg(err.error || 'Failed to save activity');
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!weightVal) return;

    try {
      setIsSubmitting(true);
      setErrorMsg('');
      const res = await fetch('/api/weight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weight: parseFloat(weightVal) }),
      });

      if (res.ok) {
        setWeightVal('');
        setActiveModal(null);
        await fetchDashboardData();
      } else {
        const err = await res.json();
        setErrorMsg(err.error || 'Failed to save weight');
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogWaterQuick = async () => {
    try {
      const res = await fetch('/api/water', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 0.5 }), // add 500ml
      });
      if (res.ok) {
        await fetchDashboardData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="quick-actions-card glass-card">
      <div className="card-header">
        <h3>Quick Actions</h3>
      </div>

      <div className="card-body">
        <button onClick={() => setActiveModal('meal')} className="action-row-btn purple">
          <Plus size={16} />
          <span>Add Meal</span>
        </button>

        <button onClick={() => setActiveModal('activity')} className="action-row-btn orange">
          <Plus size={16} />
          <span>Add Activity</span>
        </button>

        <button onClick={handleLogWaterQuick} className="action-row-btn blue">
          <Droplets size={16} />
          <span>Log Water (500ml)</span>
        </button>

        <button onClick={() => setActiveModal('weight')} className="action-row-btn green">
          <Scale size={16} />
          <span>Log Weight</span>
        </button>
      </div>

      {/* Shared Modals Rendering */}
      <AnimatePresence>
        {activeModal === 'meal' && (
          <div className="modal-overlay">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="modal-content glass-card"
            >
              <div className="modal-header">
                <div className="title-row">
                  <Sparkles size={18} color="var(--primary)" />
                  <h3>Log a New Meal</h3>
                </div>
                <button onClick={() => setActiveModal(null)} className="close-btn">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddMeal} className="modal-form">
                {errorMsg && <div className="form-error">{errorMsg}</div>}
                
                <div className="form-group">
                  <label className="form-label">Meal Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Protein shake" 
                    value={mealName}
                    onChange={e => setMealName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group half">
                    <label className="form-label">Category</label>
                    <select 
                      value={mealCategory} 
                      onChange={e => setMealCategory(e.target.value)}
                      className="form-input"
                    >
                      <option>Breakfast</option>
                      <option>Lunch</option>
                      <option>Snack</option>
                      <option>Dinner</option>
                    </select>
                  </div>
                  <div className="form-group half">
                    <label className="form-label">Calories (kcal)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 250" 
                      value={mealCalories}
                      onChange={e => setMealCalories(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-primary modal-submit">
                  {isSubmitting ? 'Logging...' : 'Add Meal Log'}
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {activeModal === 'activity' && (
          <div className="modal-overlay">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="modal-content glass-card"
            >
              <div className="modal-header">
                <div className="title-row">
                  <Sparkles size={18} color="var(--warning)" />
                  <h3>Log a New Activity</h3>
                </div>
                <button onClick={() => setActiveModal(null)} className="close-btn">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddActivity} className="modal-form">
                {errorMsg && <div className="form-error">{errorMsg}</div>}
                
                <div className="form-group">
                  <label className="form-label">Activity Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Swimming, Boxing" 
                    value={actName}
                    onChange={e => setActName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group half">
                    <label className="form-label">Duration (minutes)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 45" 
                      value={actDuration}
                      onChange={e => setActDuration(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group half">
                    <label className="form-label">Calories Burned (kcal)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 380" 
                      value={actBurned}
                      onChange={e => setActBurned(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-primary modal-submit warning">
                  {isSubmitting ? 'Logging...' : 'Add Activity Log'}
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {activeModal === 'weight' && (
          <div className="modal-overlay">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="modal-content glass-card"
            >
              <div className="modal-header">
                <div className="title-row">
                  <Sparkles size={18} color="var(--success)" />
                  <h3>Log Current Weight</h3>
                </div>
                <button onClick={() => setActiveModal(null)} className="close-btn">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddWeight} className="modal-form">
                {errorMsg && <div className="form-error">{errorMsg}</div>}
                
                <div className="form-group">
                  <label className="form-label">Current Weight (kg)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    placeholder={`e.g. ${user?.currentWeight || 72.5}`} 
                    value={weightVal}
                    onChange={e => setWeightVal(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-primary modal-submit green">
                  {isSubmitting ? 'Saving...' : 'Save Weight'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .quick-actions-card {
          flex: 1;
          min-width: 200px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card-header h3 {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
        }

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .action-row-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          font-size: 13px;
          font-weight: 700;
          transition: background-color var(--transition-fast), color var(--transition-fast), transform var(--transition-fast);
        }

        .action-row-btn:hover {
          transform: translateX(2px);
        }

        /* Color theme button rows */
        .action-row-btn.purple {
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .action-row-btn.purple:hover {
          background-color: var(--primary);
          color: white;
        }

        .action-row-btn.orange {
          background-color: var(--warning-light);
          color: var(--warning);
        }
        .action-row-btn.orange:hover {
          background-color: var(--warning);
          color: white;
        }

        .action-row-btn.blue {
          background-color: var(--info-light);
          color: var(--info);
        }
        .action-row-btn.blue:hover {
          background-color: var(--info);
          color: white;
        }

        .action-row-btn.green {
          background-color: var(--success-light);
          color: var(--success);
        }
        .action-row-btn.green:hover {
          background-color: var(--success);
          color: white;
        }

        /* Modal styling */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(9, 10, 15, 0.6);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          width: 400px;
          background-color: var(--bg-card);
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          box-shadow: var(--shadow-lg);
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .title-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .title-row h3 {
          font-size: 18px;
          font-weight: 800;
          color: var(--text-main);
        }

        .close-btn {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }

        .close-btn:hover {
          color: var(--text-main);
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-row {
          display: flex;
          gap: 16px;
        }

        .half {
          width: 50%;
        }

        .btn-primary.warning {
          background: linear-gradient(135deg, #FF9F2D 0%, #FFB256 100%);
          box-shadow: 0 4px 15px rgba(255, 159, 45, 0.3);
        }

        .btn-primary.warning:hover {
          box-shadow: 0 6px 20px rgba(255, 159, 45, 0.4);
        }

        .btn-primary.green {
          background: linear-gradient(135deg, #2BD97B 0%, #4AE696 100%);
          box-shadow: 0 4px 15px rgba(43, 217, 123, 0.3);
        }

        .btn-primary.green:hover {
          box-shadow: 0 6px 20px rgba(43, 217, 123, 0.4);
        }

        .form-error {
          background-color: var(--danger-light);
          color: var(--danger);
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
