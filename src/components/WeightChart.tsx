'use client';

import React, { useState } from 'react';
import { Scale } from 'lucide-react';

interface WeightPoint {
  weight: number;
  date: string;
}

interface WeightChartProps {
  data: WeightPoint[];
  currentWeight: number;
}

export default function WeightChart({ data = [], currentWeight }: WeightChartProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Fallback data if empty
  const chartData = data.length > 0 ? data : [
    { weight: 74.0, date: 'Apr 19' },
    { weight: 73.8, date: 'Apr 26' },
    { weight: 73.5, date: 'May 3' },
    { weight: 73.0, date: 'May 10' },
    { weight: 72.5, date: 'May 17' },
  ];

  // We want to show a subset of points (e.g. up to 10 points) for readability
  const displayData = chartData.slice(-8);

  const width = 300;
  const height = 150;
  const padding = { top: 15, right: 15, bottom: 30, left: 35 };
  
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Find min and max weight for scaling (adds a buffer of 0.5 kg to top and bottom)
  const weights = displayData.map(d => d.weight);
  const minWeight = Math.min(...weights, currentWeight) - 0.5;
  const maxWeight = Math.max(...weights, currentWeight) + 0.5;
  const weightDiff = maxWeight - minWeight || 1;

  const getX = (idx: number) => {
    const step = chartWidth / (displayData.length - 1 || 1);
    return padding.left + idx * step;
  };

  const getY = (val: number) => {
    return padding.top + chartHeight - ((val - minWeight) / weightDiff) * chartHeight;
  };

  // Build the line path
  const points = displayData.map((d, idx) => `${getX(idx)},${getY(d.weight)}`);
  const linePath = points.join(' L ');
  const pathD = points.length > 0 ? `M ${linePath}` : '';

  // Area path for gradient background below the line
  const areaD = points.length > 0 
    ? `${pathD} L ${getX(displayData.length - 1)},${padding.top + chartHeight} L ${getX(0)},${padding.top + chartHeight} Z`
    : '';

  return (
    <div className="weight-card glass-card">
      <div className="card-header">
        <div className="header-title">
          <h3>Weight Progress</h3>
          <span className="weight-diff">-1.5 kg from last month</span>
        </div>
        <div className="weight-badge">{currentWeight} kg</div>
      </div>

      <div className="card-body">
        <div className="chart-wrapper">
          <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
            {/* Gradients */}
            <defs>
              <linearGradient id="weightAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines */}
            {[minWeight + weightDiff * 0.25, minWeight + weightDiff * 0.75].map((val, idx) => {
              const yPos = getY(val);
              return (
                <line
                  key={idx}
                  x1={padding.left}
                  y1={yPos}
                  x2={width - padding.right}
                  y2={yPos}
                  stroke="var(--border-color)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              );
            })}

            {/* Area under line */}
            {areaD && (
              <path
                d={areaD}
                fill="url(#weightAreaGrad)"
              />
            )}

            {/* Weight Line */}
            {pathD && (
              <path
                d={pathD}
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Interactive Nodes */}
            {displayData.map((d, idx) => {
              const cx = getX(idx);
              const cy = getY(d.weight);
              const isActive = activeIdx === idx;

              return (
                <g key={idx}>
                  {/* Invisible hover trigger */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="12"
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onMouseLeave={() => setActiveIdx(null)}
                  />
                  {/* Visible outer circle on hover */}
                  {isActive && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="6"
                      fill="var(--primary-light)"
                      stroke="var(--primary)"
                      strokeWidth="1.5"
                    />
                  )}
                  {/* Main data point circle */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="3.5"
                    fill="var(--primary)"
                    stroke="var(--bg-card)"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}

            {/* X-axis labels (first, middle, last) */}
            {displayData.length > 0 && (
              <g className="x-axis">
                <text
                  x={getX(0)}
                  y={height - padding.bottom + 18}
                  fill="var(--text-muted)"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="start"
                >
                  {displayData[0].date}
                </text>
                {displayData.length > 2 && (
                  <text
                    x={getX(Math.floor(displayData.length / 2))}
                    y={height - padding.bottom + 18}
                    fill="var(--text-muted)"
                    fontSize="10"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    {displayData[Math.floor(displayData.length / 2)].date}
                  </text>
                )}
                <text
                  x={getX(displayData.length - 1)}
                  y={height - padding.bottom + 18}
                  fill="var(--text-muted)"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="end"
                >
                  {displayData[displayData.length - 1].date}
                </text>
              </g>
            )}
          </svg>

          {/* HTML Floating Tooltip */}
          {activeIdx !== null && (
            <div 
              className="chart-tooltip"
              style={{
                position: 'absolute',
                left: `${(getX(activeIdx) / width) * 100}%`,
                top: `${(getY(displayData[activeIdx].weight) / height) * 100}%`,
                transform: 'translate(-50%, -125%)',
                zIndex: 10,
              }}
            >
              <span className="tooltip-weight">{displayData[activeIdx].weight} kg</span>
              <span className="tooltip-date">{displayData[activeIdx].date}</span>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .weight-card {
          flex: 1;
          min-width: 250px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-title h3 {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
        }

        .weight-diff {
          font-size: 11px;
          color: var(--success);
          font-weight: 600;
          display: block;
        }

        .weight-badge {
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
        }

        .chart-wrapper {
          position: relative;
          width: 100%;
        }

        /* Tooltip style */
        .chart-tooltip {
          background: #1A202C;
          color: white;
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 10px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 60px;
        }

        .tooltip-weight {
          font-weight: 700;
        }

        .tooltip-date {
          font-size: 8px;
          color: rgba(255, 255, 255, 0.6);
        }
      `}</style>
    </div>
  );
}
