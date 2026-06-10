'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend: string;
  trendType: 'up' | 'down' | 'neutral';
  color: 'green' | 'orange' | 'purple' | 'blue';
  icon: React.ReactNode;
  showProgress?: boolean;
  progressValue?: number;
}

export default function MetricCard({
  title,
  value,
  unit = '',
  trend,
  trendType,
  color,
  icon,
  showProgress = false,
  progressValue = 0,
}: MetricCardProps) {
  const getTrendIcon = () => {
    if (trendType === 'up') return <ArrowUpRight size={16} />;
    if (trendType === 'down') return <ArrowDownRight size={16} />;
    return <TrendingUp size={16} />;
  };

  return (
    <motion.div 
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="metric-card glass-card"
    >
      <div className="card-header">
        <div className={`icon-container ${color}`}>
          {icon}
        </div>
        <span className="card-title">{title}</span>
      </div>

      <div className="card-body">
        <div className="value-wrapper">
          <span className="value-number">{value}</span>
          {unit && <span className="value-unit">{unit}</span>}
        </div>

        {showProgress && (
          <div className="progress-wrapper">
            <div className="progress-track">
              <motion.div 
                className={`progress-bar ${color}`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progressValue, 100)}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="card-footer">
        <span className={`trend-badge ${trendType} ${color}`}>
          {getTrendIcon()}
          <span>{trend}</span>
        </span>
      </div>

      <style jsx>{`
        .metric-card {
          flex: 1;
          min-width: 200px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .icon-container {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Color profiles */
        .icon-container.green {
          background-color: var(--success-light);
          color: var(--success);
        }

        .icon-container.orange {
          background-color: var(--warning-light);
          color: var(--warning);
        }

        .icon-container.purple {
          background-color: var(--primary-light);
          color: var(--primary);
        }

        .icon-container.blue {
          background-color: var(--info-light);
          color: var(--info);
        }

        .card-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .value-wrapper {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .value-number {
          font-size: 32px;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.1;
        }

        .value-unit {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-muted);
        }

        /* Progress Bar */
        .progress-wrapper {
          width: 100%;
          margin-top: 4px;
        }

        .progress-track {
          width: 100%;
          height: 6px;
          background-color: var(--bg-input);
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          border-radius: 3px;
        }

        .progress-bar.green {
          background: var(--success);
        }

        .progress-bar.orange {
          background: var(--warning);
        }

        .progress-bar.purple {
          background: var(--primary);
        }

        .progress-bar.blue {
          background: var(--primary-gradient);
        }

        /* Footer trend badge */
        .card-footer {
          margin-top: auto;
          display: flex;
        }

        .trend-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          font-weight: 600;
        }

        .trend-badge.up {
          color: var(--success);
        }

        .trend-badge.down {
          color: var(--primary);
        }

        .trend-badge.neutral {
          color: var(--success);
        }

        /* Adjust colors slightly if wanted */
      `}</style>
    </motion.div>
  );
}
