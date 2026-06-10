'use client';

import React from 'react';
import { Search, Bell, Sun, Moon } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Header() {
  const { user, theme, toggleTheme } = useApp();

  return (
    <header className="header-container animate-fade-in">
      {/* Search Input Bar */}
      <div className="search-wrapper">
        <Search size={18} className="search-icon" />
        <input 
          type="text" 
          placeholder="Search for meals, activities..." 
          className="search-input"
        />
        <div className="search-shortcut">⌘ K</div>
      </div>

      {/* Right Tools Panel */}
      <div className="right-tools">
        {/* Sliding Theme Toggle Switch */}
        <div className="theme-toggle-switch" onClick={toggleTheme}>
          <Sun size={15} className={`toggle-icon sun ${theme === 'light' ? 'active' : ''}`} />
          <Moon size={15} className={`toggle-icon moon ${theme === 'dark' ? 'active' : ''}`} />
          <div className={`slider-blob ${theme}`} />
        </div>

        {/* Notifications Icon */}
        <div className="icon-badge-btn" data-tooltip="Notifications">
          <Bell size={20} className="bell-icon" />
          <span className="badge">3</span>
        </div>

        {/* User Card */}
        <div className="user-profile-card">
          <div className="avatar-wrapper">
            <img 
              src={user?.avatar ? `/avatars/${user.avatar}.png` : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80'} 
              alt={user?.name || 'User Profile'} 
              className="user-avatar"
              onError={(e) => {
                // Fallback if avatar image fails
                e.currentTarget.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80';
              }}
            />
          </div>
          <span className="user-name">{user?.name || 'Alex Smith'}</span>
        </div>
      </div>

      <style jsx>{`
        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          margin-bottom: 8px;
        }

        /* Search wrapper */
        .search-wrapper {
          display: flex;
          align-items: center;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 8px 16px;
          width: 320px;
          box-shadow: var(--shadow-sm);
          position: relative;
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
        }

        .search-wrapper:focus-within {
          border-color: var(--primary);
          box-shadow: var(--shadow-focus);
        }

        .search-icon {
          color: var(--text-muted);
          margin-right: 10px;
        }

        .search-input {
          background: transparent;
          color: var(--text-main);
          font-size: 14px;
          width: 100%;
          border: none;
        }

        .search-input::placeholder {
          color: var(--text-muted);
        }

        .search-shortcut {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          background: var(--bg-input);
          border: 1px solid var(--border-color);
          border-radius: 4px;
          padding: 2px 6px;
          user-select: none;
        }

        /* Right panel */
        .right-tools {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        /* Theme Toggle Switch */
        .theme-toggle-switch {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          background: var(--bg-input);
          border: 1px solid var(--border-color);
          width: 64px;
          height: 32px;
          border-radius: 20px;
          padding: 0 6px;
          cursor: pointer;
          user-select: none;
        }

        .toggle-icon {
          z-index: 2;
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }

        .toggle-icon.active {
          color: var(--text-main);
        }

        .toggle-icon.sun.active {
          color: #FF9F2D;
        }

        .toggle-icon.moon.active {
          color: #7B61FF;
        }

        .slider-blob {
          position: absolute;
          width: 24px;
          height: 24px;
          background-color: var(--bg-card);
          border-radius: 50%;
          top: 3px;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
          transition: transform var(--transition-normal);
          z-index: 1;
        }

        .slider-blob.light {
          transform: translateX(0);
        }

        .slider-blob.dark {
          transform: translateX(26px);
        }

        /* Badge Icon Button */
        .icon-badge-btn {
          position: relative;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: background-color var(--transition-fast), border-color var(--transition-fast);
        }

        .icon-badge-btn:hover {
          background-color: var(--bg-active-link);
          border-color: var(--primary);
          color: var(--primary);
        }

        .badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background-color: var(--danger);
          color: white;
          font-size: 10px;
          font-weight: 700;
          min-width: 16px;
          height: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-app);
        }

        /* User Profile Card */
        .user-profile-card {
          display: flex;
          align-items: center;
          gap: 10px;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 4px 14px 4px 4px;
          border-radius: 30px;
          box-shadow: var(--shadow-sm);
        }

        .avatar-wrapper {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          overflow: hidden;
        }

        .user-avatar {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .user-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-main);
        }
      `}</style>
    </header>
  );
}
