'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import LoginPage from './login/page';
import DashboardPage from './dashboard/page';
import { Flame } from 'lucide-react';

export default function Home() {
  const { user, isLoading } = useApp();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner">
          <Flame size={40} className="spinner-icon" />
        </div>
        <style jsx>{`
          .loading-screen {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            width: 100vw;
            background-color: var(--bg-app);
          }
          .spinner {
            animation: spin 2s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
          .spinner-icon {
            color: var(--primary);
          }
        `}</style>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return <DashboardPage />;
}
