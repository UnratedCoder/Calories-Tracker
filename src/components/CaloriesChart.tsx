'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DayData {
  day: string;
  consumed: number;
  burned: number;
  goal: number;
}

interface CaloriesChartProps {
  data: DayData[];
}

export default function CaloriesChart({ data = [] }: CaloriesChartProps) {
  const [activeTooltip, setActiveTooltip] = useState<{
    day: string;
    consumed: number;
    burned: number;
    x: number;
    y: number;
  } | null>(null);

  // Set default values if empty
  const chartData = data.length > 0 ? data : [
    { day: 'Mon', consumed: 1200, burned: 400, goal: 2000 },
    { day: 'Tue', consumed: 1400, burned: 300, goal: 2000 },
    { day: 'Wed', consumed: 1600, burned: 500, goal: 2000 },
    { day: 'Thu', consumed: 1800, burned: 600, goal: 2000 },
    { day: 'Fri', consumed: 1420, burned: 550, goal: 2000 },
    { day: 'Sat', consumed: 1500, burned: 450, goal: 2000 },
    { day: 'Sun', consumed: 900,  burned: 200, goal: 2000 },
  ];

  // Chart dimensions
  const width = 600;
  const height = 240;
  
  const padding = { top: 20, right: 20, bottom: 40, left: 45 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Find max value to scale Y axis
  const maxVal = Math.max(
    ...chartData.map(d => Math.max(d.consumed, d.burned, d.goal)),
    2000 // default minimum peak
  ) * 1.1; // 10% safety padding at top

  // Scale functions
  const getY = (val: number) => {
    return padding.top + chartHeight - (val / maxVal) * chartHeight;
  };

  const getX = (index: number) => {
    const step = chartWidth / chartData.length;
    return padding.left + index * step + step / 2;
  };

  const stepX = chartWidth / chartData.length;
  const barWidth = 10;
  const barGap = 3;

  // Grid lines
  const gridLinesCount = 4;
  const gridLines = Array.from({ length: gridLinesCount + 1 }).map((_, idx) => {
    const val = (maxVal / gridLinesCount) * idx;
    return Math.round(val);
  });

  // Build path for goal line
  const goalPoints = chartData.map((d, idx) => `${getX(idx)},${getY(d.goal)}`).join(' ');

  return (
    <div className="calories-chart-card glass-card">
      <div className="card-header">
        <div className="header-title-block">
          <h3>Calories Overview</h3>
          <span className="subtitle">This Week</span>
        </div>
        <div className="legend-pills">
          <div className="legend-pill">
            <span className="pill-dot consumed" />
            <span>Consumed</span>
          </div>
          <div className="legend-pill">
            <span className="pill-dot burned" />
            <span>Burned</span>
          </div>
          <div className="legend-pill">
            <span className="pill-line goal" />
            <span>Goal</span>
          </div>
        </div>
      </div>

      <div className="card-body">
        <div className="svg-wrapper" style={{ position: 'relative' }}>
          <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
            {/* Grid Lines */}
            {gridLines.map((val, idx) => {
              const yPos = getY(val);
              return (
                <g key={val} className="grid-group">
                  <line
                    x1={padding.left}
                    y1={yPos}
                    x2={width - padding.right}
                    y2={yPos}
                    stroke="var(--border-color)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <text
                    x={padding.left - 8}
                    y={yPos + 4}
                    fill="var(--text-muted)"
                    fontSize="11"
                    fontWeight="500"
                    textAnchor="end"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Double Bars */}
            {chartData.map((d, idx) => {
              const xPos = getX(idx);
              const yConsumed = getY(d.consumed);
              const yBurned = getY(d.burned);
              
              const hConsumed = Math.max(0, padding.top + chartHeight - yConsumed);
              const hBurned = Math.max(0, padding.top + chartHeight - yBurned);

              const isHovered = activeTooltip?.day === d.day;

              return (
                <g key={d.day}>
                  {/* Consumed Bar */}
                  <rect
                    x={xPos - barWidth - barGap / 2}
                    y={yConsumed}
                    width={barWidth}
                    height={hConsumed}
                    fill="var(--primary)"
                    rx="4"
                    style={{ transition: 'opacity 0.2s ease, fill 0.2s ease', cursor: 'pointer' }}
                    opacity={activeTooltip ? (isHovered ? 1 : 0.6) : 1}
                    onMouseEnter={(e) => setActiveTooltip({
                      day: d.day,
                      consumed: d.consumed,
                      burned: d.burned,
                      x: xPos,
                      y: Math.min(yConsumed, yBurned) - 10
                    })}
                    onMouseLeave={() => setActiveTooltip(null)}
                  />

                  {/* Burned Bar */}
                  <rect
                    x={xPos + barGap / 2}
                    y={yBurned}
                    width={barWidth}
                    height={hBurned}
                    fill="var(--warning)"
                    rx="4"
                    style={{ transition: 'opacity 0.2s ease, fill 0.2s ease', cursor: 'pointer' }}
                    opacity={activeTooltip ? (isHovered ? 1 : 0.6) : 1}
                    onMouseEnter={(e) => setActiveTooltip({
                      day: d.day,
                      consumed: d.consumed,
                      burned: d.burned,
                      x: xPos,
                      y: Math.min(yConsumed, yBurned) - 10
                    })}
                    onMouseLeave={() => setActiveTooltip(null)}
                  />

                  {/* X Axis Labels */}
                  <text
                    x={xPos}
                    y={height - padding.bottom + 20}
                    fill="var(--text-muted)"
                    fontSize="12"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    {d.day}
                  </text>
                </g>
              );
            })}

            {/* Goal Line */}
            <polyline
              fill="none"
              stroke="#7B61FF"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              points={goalPoints}
              opacity="0.8"
            />

            {/* Goal Line Dots */}
            {chartData.map((d, idx) => (
              <circle
                key={`dot-${idx}`}
                cx={getX(idx)}
                cy={getY(d.goal)}
                r="3"
                fill="var(--bg-card)"
                stroke="#7B61FF"
                strokeWidth="2"
              />
            ))}
          </svg>

          {/* HTML Floating Tooltip */}
          {activeTooltip && (
            <div 
              className="chart-tooltip"
              style={{
                position: 'absolute',
                left: `${(activeTooltip.x / width) * 100}%`,
                top: `${(activeTooltip.y / height) * 100}%`,
                transform: 'translate(-50%, -100%)',
                zIndex: 10,
              }}
            >
              <span className="tooltip-day">{activeTooltip.day}</span>
              <div className="tooltip-row">
                <span className="lbl">In:</span>
                <span className="val">{activeTooltip.consumed} kcal</span>
              </div>
              <div className="tooltip-row">
                <span className="lbl">Out:</span>
                <span className="val warning">{activeTooltip.burned} kcal</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .calories-chart-card {
          flex: 2;
          min-width: 320px;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .header-title-block h3 {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
        }

        .header-title-block .subtitle {
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .legend-pills {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .legend-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .pill-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .pill-dot.consumed {
          background-color: var(--primary);
        }

        .pill-dot.burned {
          background-color: var(--warning);
        }

        .pill-line.goal {
          width: 14px;
          height: 0;
          border-top: 2px dotted var(--primary);
        }

        .svg-wrapper {
          width: 100%;
          height: 100%;
        }

        /* Tooltip style */
        .chart-tooltip {
          background: #1A202C;
          color: white;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 11px;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
          pointer-events: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 90px;
        }

        .tooltip-day {
          font-weight: 700;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding-bottom: 4px;
          margin-bottom: 4px;
          color: var(--text-secondary);
        }

        .tooltip-row {
          display: flex;
          justify-content: space-between;
          gap: 8px;
        }

        .tooltip-row .lbl {
          color: rgba(255, 255, 255, 0.6);
        }

        .tooltip-row .val {
          font-weight: 700;
          color: var(--success);
        }

        .tooltip-row .val.warning {
          color: var(--warning);
        }
      `}</style>
    </div>
  );
}
