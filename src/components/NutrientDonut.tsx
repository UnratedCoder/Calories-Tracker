'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface NutrientDonutProps {
  calories: number;
  protein: number; // grams
  carbs: number;   // grams
  fats: number;    // grams
}

export default function NutrientDonut({
  calories,
  protein,
  carbs,
  fats,
}: NutrientDonutProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Calculate energy contribution (approximate 4 kcal/g for carbs/protein, 9 kcal/g for fat)
  const proteinKcal = protein * 4;
  const carbsKcal = carbs * 4;
  const fatsKcal = fats * 9;
  const totalKcal = proteinKcal + carbsKcal + fatsKcal || 1; // prevent division by zero

  const carbsPercent = Math.round((carbsKcal / totalKcal) * 100);
  const proteinPercent = Math.round((proteinKcal / totalKcal) * 100);
  const fatsPercent = Math.round((fatsKcal / totalKcal) * 100);

  // SVG parameters
  const size = 180;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Segment definitions
  const segments = [
    {
      label: 'Carbs',
      percent: carbsPercent,
      grams: Math.round(carbs),
      color: 'var(--primary)',
      hoverColor: '#9C82FF',
    },
    {
      label: 'Protein',
      percent: proteinPercent,
      grams: Math.round(protein),
      color: 'var(--success)',
      hoverColor: '#4AE696',
    },
    {
      label: 'Fats',
      percent: fatsPercent,
      grams: Math.round(fats),
      color: 'var(--warning)',
      hoverColor: '#FFB256',
    },
  ];

  // Calculate cumulative offsets
  let accumulatedPercent = 0;

  return (
    <div className="donut-card glass-card">
      <div className="card-header">
        <h3>Macronutrients</h3>
      </div>

      <div className="card-body">
        {/* SVG Donut */}
        <div className="donut-chart-wrapper">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
              {/* Background circle */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke="var(--bg-input)"
                strokeWidth={strokeWidth}
              />
              {/* Segments */}
              {segments.map((seg, idx) => {
                const strokeLength = (seg.percent / 100) * circumference;
                const strokeOffset = circumference - (accumulatedPercent / 100) * circumference;
                accumulatedPercent += seg.percent;

                const isHovered = hoveredIdx === idx;

                return (
                  <circle
                    key={seg.label}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke={isHovered ? seg.hoverColor : seg.color}
                    strokeWidth={isHovered ? strokeWidth + 3 : strokeWidth}
                    strokeDasharray={`${strokeLength} ${circumference}`}
                    strokeDashoffset={strokeOffset}
                    strokeLinecap="round"
                    style={{
                      transition: 'stroke-width 0.2s ease, stroke 0.2s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  />
                );
              })}
            </g>

            {/* Inner Center Text */}
            <foreignObject
              x={strokeWidth + 5}
              y={strokeWidth + 5}
              width={size - (strokeWidth + 5) * 2}
              height={size - (strokeWidth + 5) * 2}
            >
              <div className="donut-center-text">
                <span className="calories-val">
                  {calories.toLocaleString()}
                </span>
                <span className="calories-lbl">kcal</span>
              </div>
            </foreignObject>
          </svg>
        </div>

        {/* Legend */}
        <div className="donut-legend">
          {segments.map((seg, idx) => (
            <div 
              key={seg.label} 
              className={`legend-item ${hoveredIdx === idx ? 'highlighted' : ''}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <span 
                className="dot" 
                style={{ backgroundColor: seg.color }}
              />
              <span className="label">{seg.label}:</span>
              <span className="value">{seg.percent}%</span>
              <span className="grams">({seg.grams}g)</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .donut-card {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .card-header h3 {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
        }

        .card-body {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 16px;
          flex-wrap: wrap;
        }

        .donut-chart-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .donut-center-text {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .calories-val {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1;
        }

        .calories-lbl {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
        }

        .donut-legend {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          font-size: 14px;
          font-weight: 500;
          padding: 4px 8px;
          border-radius: 8px;
          transition: background-color var(--transition-fast);
        }

        .legend-item.highlighted {
          background-color: var(--bg-input);
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-right: 8px;
        }

        .label {
          color: var(--text-secondary);
          margin-right: 6px;
        }

        .value {
          color: var(--text-main);
          font-weight: 600;
          margin-right: 4px;
        }

        .grams {
          color: var(--text-muted);
          font-size: 12px;
        }
      `}</style>
    </div>
  );
}
