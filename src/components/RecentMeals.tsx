'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Search, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface Meal {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  timestamp: string;
}

interface RecentMealsProps {
  meals: Meal[];
}

export default function RecentMeals({ meals = [] }: RecentMealsProps) {
  const { fetchDashboardData } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Breakfast');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fats, setFats] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const getEmoji = (cat: string) => {
    switch (cat) {
      case 'Breakfast': return '🍳';
      case 'Lunch': return '🥗';
      case 'Snack': return '🥛';
      case 'Dinner': return '🐟';
      default: return '🍽️';
    }
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '08:00 AM';
    }
  };

  const handleAddMeal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !calories) {
      setErrorMsg('Name and calories are required');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg('');
      const res = await fetch('/api/meals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          category,
          calories: parseInt(calories),
          protein: protein ? parseFloat(protein) : 0,
          carbs: carbs ? parseFloat(carbs) : 0,
          fats: fats ? parseFloat(fats) : 0,
        }),
      });

      if (res.ok) {
        // Reset form
        setName('');
        setCalories('');
        setProtein('');
        setCarbs('');
        setFats('');
        setIsOpen(false);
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

  const handleDeleteMeal = async (id: string) => {
    if (!confirm('Are you sure you want to delete this meal log?')) return;
    try {
      const res = await fetch(`/api/meals?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to delete meal', e);
    }
  };

  const filteredMeals = meals.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="meals-list-card glass-card">
      <div className="card-header">
        <div className="header-left">
          <h3>Recent Meals</h3>
          <div className="search-bar-inline">
            <Search size={14} />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <button onClick={() => setIsOpen(true)} className="add-btn-pushed">
          <Plus size={16} />
          <span>Add Meal</span>
        </button>
      </div>

      <div className="card-body">
        {filteredMeals.length === 0 ? (
          <div className="empty-state">
            <span>No meals logged yet.</span>
          </div>
        ) : (
          <div className="meals-list">
            {filteredMeals.map((meal) => (
              <div key={meal.id} className="meal-item-row">
                <div className="meal-avatar">{getEmoji(meal.category)}</div>
                <div className="meal-details">
                  <span className="meal-name">{meal.name}</span>
                  <span className="meal-meta">
                    {meal.category} • {formatTime(meal.timestamp)}
                  </span>
                </div>
                <div className="meal-calories">
                  <span className="cal-val">{meal.calories}</span>
                  <span className="cal-unit">kcal</span>
                </div>
                <button 
                  onClick={() => handleDeleteMeal(meal.id)} 
                  className="delete-item"
                  title="Delete log"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Meal Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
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
                <button onClick={() => setIsOpen(false)} className="close-btn">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddMeal} className="modal-form">
                {errorMsg && <div className="form-error">{errorMsg}</div>}
                
                <div className="form-group">
                  <label className="form-label">Meal Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Avocado Toast" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group half">
                    <label className="form-label">Category</label>
                    <select 
                      value={category} 
                      onChange={e => setCategory(e.target.value)}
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
                      placeholder="e.g. 350" 
                      value={calories}
                      onChange={e => setCalories(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="macros-inputs">
                  <h4>Macronutrients (Optional)</h4>
                  <div className="macros-row">
                    <div className="form-group third">
                      <label className="form-label">Protein (g)</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 15" 
                        value={protein}
                        onChange={e => setProtein(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group third">
                      <label className="form-label">Carbs (g)</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 45" 
                        value={carbs}
                        onChange={e => setCarbs(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group third">
                      <label className="form-label">Fats (g)</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 10" 
                        value={fats}
                        onChange={e => setFats(e.target.value)}
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="btn-primary modal-submit"
                >
                  {isSubmitting ? 'Logging...' : 'Add Meal Log'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .meals-list-card {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .card-header h3 {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
        }

        .search-bar-inline {
          display: flex;
          align-items: center;
          background-color: var(--bg-input);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 4px 8px;
          gap: 6px;
          width: 140px;
        }

        .search-bar-inline input {
          background: transparent;
          color: var(--text-main);
          font-size: 12px;
          width: 100%;
        }

        .add-btn-pushed {
          display: flex;
          align-items: center;
          gap: 6px;
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .add-btn-pushed:hover {
          background-color: var(--primary);
          color: white;
        }

        .meals-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 280px;
          overflow-y: auto;
          padding-right: 4px;
        }

        .meal-item-row {
          display: flex;
          align-items: center;
          background-color: var(--bg-input);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 10px 14px;
          gap: 12px;
          transition: border-color var(--transition-fast), transform var(--transition-fast);
          position: relative;
        }

        .meal-item-row:hover {
          border-color: var(--primary-glow);
          transform: translateX(2px);
        }

        .meal-avatar {
          font-size: 20px;
          width: 38px;
          height: 38px;
          background-color: var(--bg-card);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
        }

        .meal-details {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .meal-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
        }

        .meal-meta {
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .meal-calories {
          display: flex;
          align-items: baseline;
          gap: 2px;
          margin-right: 12px;
        }

        .cal-val {
          font-size: 16px;
          font-weight: 800;
          color: var(--primary);
        }

        .cal-unit {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .delete-item {
          opacity: 0;
          color: var(--text-muted);
          transition: opacity var(--transition-fast), color var(--transition-fast);
          cursor: pointer;
        }

        .meal-item-row:hover .delete-item {
          opacity: 1;
        }

        .delete-item:hover {
          color: var(--danger);
        }

        .empty-state {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 120px;
          color: var(--text-muted);
          font-size: 14px;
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
          width: 460px;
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

        .third {
          width: 33.33%;
        }

        .macros-inputs {
          border-top: 1px solid var(--border-color);
          padding-top: 16px;
          margin-top: 8px;
        }

        .macros-inputs h4 {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 12px;
        }

        .macros-row {
          display: flex;
          gap: 12px;
        }

        .modal-submit {
          margin-top: 12px;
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
