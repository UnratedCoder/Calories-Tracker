'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplet, Plus } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface WaterTrackerProps {
  intake: number; // liters
  target: number; // liters
}

export default function WaterTracker({ intake, target }: WaterTrackerProps) {
  const { fetchDashboardData } = useApp();
  const [isLogging, setIsLogging] = useState(false);
  const [lastLogged, setLastLogged] = useState<number | null>(null);

  const percent = Math.min(Math.round((intake / target) * 100), 100);

  // Droplets display (we show 5 droplets total)
  // Each droplet represents 20% of the target
  const dropletCount = 5;
  const activeDroplets = Math.round((intake / target) * dropletCount);

  const handleAddWater = async (amount: number) => {
    try {
      setIsLogging(true);
      const res = await fetch('/api/water', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
      });
      if (res.ok) {
        setLastLogged(amount);
        setTimeout(() => setLastLogged(null), 2000); // clear confirmation message
        await fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to log water', e);
    } finally {
      setIsLogging(false);
    }
  };

  return (
    <div className="water-card glass-card">
      <div className="card-header">
        <h3>Water Intake</h3>
        <span className="goal-label">Daily Goal</span>
      </div>

      <div className="card-body">
        <div className="metrics-row">
          <div className="val-block">
            <span className="current-val">{intake.toFixed(1)}</span>
            <span className="divider">/</span>
            <span className="target-val">{target} L</span>
          </div>
          <span className="status-label">
            {percent >= 100 ? 'Goal reached! 🎉' : 'Good job! Keep it up! 💧'}
          </span>
        </div>

        {/* Droplets list */}
        <div className="droplets-row">
          {Array.from({ length: dropletCount }).map((_, idx) => {
            const isFilled = idx < activeDroplets;
            return (
              <motion.div
                key={idx}
                animate={isFilled ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`droplet-wrapper ${isFilled ? 'filled' : 'outline'}`}
              >
                <Droplet 
                  size={26} 
                  fill={isFilled ? 'var(--info)' : 'transparent'} 
                  color={isFilled ? 'var(--info)' : 'var(--text-muted)'}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="progress-container">
          <div className="progress-track">
            <motion.div 
              className="progress-bar"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>
          <span className="percent-label">{percent}%</span>
        </div>

        {/* Quick Log Buttons */}
        <div className="quick-add-row">
          <button 
            disabled={isLogging}
            onClick={() => handleAddWater(0.25)}
            className="add-water-btn"
          >
            <Plus size={14} />
            <span>250ml</span>
          </button>
          <button 
            disabled={isLogging}
            onClick={() => handleAddWater(0.5)}
            className="add-water-btn"
          >
            <Plus size={14} />
            <span>500ml</span>
          </button>
          <button 
            disabled={isLogging}
            onClick={() => handleAddWater(1.0)}
            className="add-water-btn"
          >
            <Plus size={14} />
            <span>1 L</span>
          </button>
        </div>

        {/* Logging Notification */}
        <AnimatePresence>
          {lastLogged && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="logged-feedback"
            >
              Logged +{lastLogged >= 1 ? `${lastLogged}L` : `${lastLogged * 1000}ml`} successfully!
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .water-card {
          flex: 1;
          min-width: 250px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .card-header h3 {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
        }

        .goal-label {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .metrics-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }

        .val-block {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .current-val {
          font-size: 28px;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1;
        }

        .divider {
          font-size: 16px;
          color: var(--text-muted);
        }

        .target-val {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-muted);
        }

        .status-label {
          font-size: 12px;
          font-weight: 700;
          color: var(--info);
        }

        .droplets-row {
          display: flex;
          gap: 12px;
          justify-content: flex-start;
          align-items: center;
          padding: 4px 0;
        }

        .droplet-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease;
        }

        .droplet-wrapper:hover {
          transform: scale(1.1);
        }

        .droplet-wrapper.outline {
          opacity: 0.5;
        }

        /* Progress Bar */
        .progress-container {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .progress-track {
          flex: 1;
          height: 6px;
          background-color: var(--bg-input);
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          background: var(--info);
          border-radius: 3px;
        }

        .percent-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-secondary);
          width: 28px;
          text-align: right;
        }

        /* Quick actions */
        .quick-add-row {
          display: flex;
          gap: 8px;
        }

        .add-water-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background-color: var(--bg-input);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          border-radius: 8px;
          padding: 8px;
          font-size: 12px;
          font-weight: 600;
          transition: background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);
        }

        .add-water-btn:hover {
          background-color: var(--info-light);
          border-color: var(--info);
          color: var(--info);
        }

        .logged-feedback {
          font-size: 11px;
          color: var(--info);
          font-weight: 600;
          text-align: center;
          margin-top: -8px;
        }
      `}</style>
    </div>
  );
}
