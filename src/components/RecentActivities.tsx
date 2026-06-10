'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Search, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface Activity {
  id: string;
  name: string;
  duration: number; // minutes
  caloriesBurned: number;
  timestamp: string;
}

interface RecentActivitiesProps {
  activities: Activity[];
}

export default function RecentActivities({ activities = [] }: RecentActivitiesProps) {
  const { fetchDashboardData } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form state
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [caloriesBurned, setCaloriesBurned] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const getEmoji = (actName: string) => {
    const lower = actName.toLowerCase();
    if (lower.includes('run')) return '🏃';
    if (lower.includes('cycl') || lower.includes('bik')) return '🚴';
    if (lower.includes('yog')) return '🧘';
    if (lower.includes('walk')) return '🚶';
    if (lower.includes('gym') || lower.includes('lift') || lower.includes('strength')) return '🏋️';
    if (lower.includes('swim')) return '🏊';
    return '🏅';
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '06:30 AM';
    }
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !duration || !caloriesBurned) {
      setErrorMsg('All fields are required');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg('');
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          duration: parseInt(duration),
          caloriesBurned: parseInt(caloriesBurned),
        }),
      });

      if (res.ok) {
        setName('');
        setDuration('');
        setCaloriesBurned('');
        setIsOpen(false);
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

  const handleDeleteActivity = async (id: string) => {
    if (!confirm('Are you sure you want to delete this activity log?')) return;
    try {
      const res = await fetch(`/api/activities?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to delete activity', e);
    }
  };

  const filteredActivities = activities.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="activities-list-card glass-card">
      <div className="card-header">
        <div className="header-left">
          <h3>Recent Activities</h3>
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
          <span>Add Activity</span>
        </button>
      </div>

      <div className="card-body">
        {filteredActivities.length === 0 ? (
          <div className="empty-state">
            <span>No activities logged yet.</span>
          </div>
        ) : (
          <div className="activities-list">
            {filteredActivities.map((act) => (
              <div key={act.id} className="act-item-row">
                <div className="act-avatar">{getEmoji(act.name)}</div>
                <div className="act-details">
                  <span className="act-name">{act.name}</span>
                  <span className="act-meta">
                    {act.duration} min • {formatTime(act.timestamp)}
                  </span>
                </div>
                <div className="act-calories">
                  <span className="cal-val">{act.caloriesBurned}</span>
                  <span className="cal-unit">kcal</span>
                </div>
                <button 
                  onClick={() => handleDeleteActivity(act.id)} 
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

      {/* Add Activity Modal */}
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
                  <Sparkles size={18} color="var(--warning)" />
                  <h3>Log a New Activity</h3>
                </div>
                <button onClick={() => setIsOpen(false)} className="close-btn">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddActivity} className="modal-form">
                {errorMsg && <div className="form-error">{errorMsg}</div>}
                
                <div className="form-group">
                  <label className="form-label">Activity Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Morning Jog, Cycling Class" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group half">
                    <label className="form-label">Duration (minutes)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 30" 
                      value={duration}
                      onChange={e => setDuration(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group half">
                    <label className="form-label">Calories Burned (kcal)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 280" 
                      value={caloriesBurned}
                      onChange={e => setCaloriesBurned(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="btn-primary modal-submit warning"
                >
                  {isSubmitting ? 'Logging...' : 'Add Activity Log'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .activities-list-card {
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
          background-color: var(--warning-light);
          color: var(--warning);
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .add-btn-pushed:hover {
          background-color: var(--warning);
          color: white;
        }

        .activities-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 280px;
          overflow-y: auto;
          padding-right: 4px;
        }

        .act-item-row {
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

        .act-item-row:hover {
          border-color: var(--warning-light);
          transform: translateX(2px);
        }

        .act-avatar {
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

        .act-details {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .act-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
        }

        .act-meta {
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .act-calories {
          display: flex;
          align-items: baseline;
          gap: 2px;
          margin-right: 12px;
        }

        .cal-val {
          font-size: 16px;
          font-weight: 800;
          color: var(--warning);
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

        .act-item-row:hover .delete-item {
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

        .btn-primary.warning {
          background: linear-gradient(135deg, #FF9F2D 0%, #FFB256 100%);
          box-shadow: 0 4px 15px rgba(255, 159, 45, 0.3);
        }

        .btn-primary.warning:hover {
          box-shadow: 0 6px 20px rgba(255, 159, 45, 0.4);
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
