'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Utensils, 
  Activity, 
  TrendingUp, 
  Target, 
  Droplet, 
  Scale, 
  FileText, 
  Settings, 
  LogOut,
  Flame,
  Crown
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { user, setUser } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'meals', label: 'Meals', icon: Utensils },
    { id: 'activities', label: 'Activities', icon: Activity },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'water', label: 'Water Tracker', icon: Droplet },
    { id: 'weight', label: 'Weight Tracker', icon: Scale },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        setUser(null);
        window.location.reload();
      }
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  return (
    <aside className="sidebar-container">
      {/* Logo block */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Flame size={24} color="#FFF" />
        </div>
        <div className="logo-text">
          <h3>Calories</h3>
          <span>Tracker</span>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button 
                  onClick={() => setActiveTab(item.id)}
                  className={`nav-button ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="active-nav-bg"
                      className="active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="icon-wrapper">
                    <Icon size={20} />
                  </span>
                  <span className="label-wrapper">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Upgrade Banner Card */}
      <div className="upgrade-card glass-card">
        <div className="upgrade-icon">
          <Crown size={20} color="#FF9F2D" />
        </div>
        <h4>Go Premium</h4>
        <p>Unlock advanced insights and achieve your goals faster.</p>
        <button className="upgrade-btn">
          Upgrade Now
          <span className="arrow">→</span>
        </button>
      </div>

      {/* Logout button */}
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-button">
          <LogOut size={18} />
          <span>Log Out</span>
        </button>
      </div>

      <style jsx>{`
        .sidebar-container {
          width: 260px;
          background-color: var(--bg-sidebar);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          padding: 24px 16px;
          height: 100vh;
          position: sticky;
          top: 0;
          z-index: 10;
          transition: background-color var(--transition-normal);
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
          padding: 0 8px;
        }

        .logo-icon {
          width: 42px;
          height: 42px;
          border-radius: var(--radius-md);
          background: var(--primary-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(123, 97, 255, 0.3);
        }

        .logo-text h3 {
          font-size: 18px;
          font-weight: 700;
          line-height: 1;
          color: var(--text-main);
        }

        .logo-text span {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-muted);
        }

        .sidebar-nav {
          flex: 1;
          margin-bottom: 24px;
        }

        .sidebar-nav ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .nav-button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          position: relative;
          transition: color var(--transition-fast);
          font-weight: 500;
          text-align: left;
        }

        .nav-button:hover {
          color: var(--text-main);
        }

        .nav-button.active {
          color: var(--text-active-link);
          font-weight: 600;
        }

        .active-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--bg-active-link);
          border-radius: var(--radius-md);
          z-index: 0;
        }

        .icon-wrapper, .label-wrapper {
          position: relative;
          z-index: 1;
        }

        .icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .upgrade-card {
          margin-top: auto;
          margin-bottom: 24px;
          background: linear-gradient(180deg, var(--bg-card) 0%, rgba(123, 97, 255, 0.03) 100%);
          border: 1px solid var(--border-color);
          text-align: center;
          padding: 20px 16px;
          border-radius: var(--radius-md);
        }

        .upgrade-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 159, 45, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
        }

        .upgrade-card h4 {
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 6px;
          color: var(--text-main);
        }

        .upgrade-card p {
          font-size: 12px;
          color: var(--text-muted);
          line-height: 1.4;
          margin-bottom: 14px;
        }

        .upgrade-btn {
          width: 100%;
          background: var(--primary-gradient);
          color: white;
          border-radius: 10px;
          padding: 8px 12px;
          font-size: 13px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .upgrade-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 10px rgba(123, 97, 255, 0.2);
        }

        .upgrade-btn .arrow {
          transition: transform var(--transition-fast);
        }

        .upgrade-btn:hover .arrow {
          transform: translateX(3px);
        }

        .sidebar-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 16px;
        }

        .logout-button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          color: var(--text-secondary);
          font-weight: 500;
          border-radius: var(--radius-md);
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .logout-button:hover {
          background-color: var(--danger-light);
          color: var(--danger);
        }
      `}</style>
    </aside>
  );
}
