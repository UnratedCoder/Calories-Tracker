'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Mail, Lock, User, ArrowRight, Apple } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function LoginPage() {
  const { user, refreshSession, isLoading } = useApp();
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (!isLoading && user) {
      router.push('/');
    }
  }, [user, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      setErrorMsg('Please fill in all required fields');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg('');

      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const body = isLogin ? { email, password } : { name, email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        await refreshSession();
        router.push('/');
      } else {
        setErrorMsg(data.error || 'Authentication failed');
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'An error occurred during submission');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading || user) {
    return (
      <div className="loading-screen">
        <div className="spinner">
          <Flame size={40} className="spinner-icon" />
        </div>
      </div>
    );
  }

  return (
    <main className="login-page-container">
      {/* Left Column (Illustration Panel) */}
      <div className="illustration-panel">
        <div className="brand-logo">
          <div className="logo-icon">
            <Flame size={22} color="#FFF" />
          </div>
          <div className="logo-text">
            <h3>Calories</h3>
            <span>Tracker</span>
          </div>
        </div>

        <div className="image-wrapper">
          <img 
            src="/illustration.png" 
            alt="Calories Tracker illustration" 
            className="illustration-img"
          />
        </div>
      </div>

      {/* Right Column (Form Panel) */}
      <div className="form-panel">
        <div className="form-card animate-fade-in">
          <div className="form-header">
            <h2>{isLogin ? 'Welcome Back! 👋' : 'Create Account 🚀'}</h2>
            <p>
              {isLogin 
                ? 'Log in to continue tracking your calories and achieve your goals.' 
                : 'Join us today to start tracking your food, water, and fitness logs.'
              }
            </p>
          </div>

          {errorMsg && <div className="form-error">{errorMsg}</div>}

          {/* Social Logins */}
          <div className="social-logins">
            <button type="button" className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
              </svg>
              <span>Continue with Google</span>
            </button>
            <button type="button" className="social-btn">
              <Apple size={18} />
              <span>Continue with Apple</span>
            </button>
          </div>

          <div className="separator">
            <span className="line" />
            <span className="text">or</span>
            <span className="line" />
          </div>

          {/* Local Auth Form */}
          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <div className="form-group">
                <label className="form-label">Name</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="form-input-auth"
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="form-input-auth"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  placeholder="Enter your password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="form-input-auth"
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="form-options">
                <label className="remember-me">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <button type="button" className="forgot-pwd">Forgot password?</button>
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="btn-primary auth-submit">
              {isSubmitting 
                ? 'Processing...' 
                : isLogin ? 'Log In' : 'Sign Up'
              }
            </button>

            <div className="auth-toggle">
              <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
              <button 
                type="button" 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMsg('');
                }}
                className="toggle-link"
              >
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </div>
          </form>
        </div>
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
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .spinner-icon {
          color: var(--primary);
        }

        .login-page-container {
          display: flex;
          min-height: 100vh;
          width: 100vw;
          background-color: var(--bg-app);
        }

        /* Left column */
        .illustration-panel {
          width: 45%;
          background: linear-gradient(135deg, rgba(123, 97, 255, 0.05) 0%, rgba(156, 130, 255, 0.15) 100%);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          padding: 40px;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background: var(--primary-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(123, 97, 255, 0.25);
        }

        .logo-text h3 {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1;
        }

        .logo-text span {
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .image-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 40px;
        }

        .illustration-img {
          max-width: 85%;
          max-height: 480px;
          object-fit: contain;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }

        /* Right column */
        .form-panel {
          width: 55%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          background-color: var(--bg-sidebar);
        }

        .form-card {
          width: 100%;
          max-width: 440px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .form-header h2 {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .form-header p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .form-error {
          background-color: var(--danger-light);
          color: var(--danger);
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
        }

        /* Social logins */
        .social-logins {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 12px;
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 600;
          transition: background-color var(--transition-fast), border-color var(--transition-fast);
        }

        .social-btn:hover {
          background-color: var(--bg-input);
          border-color: var(--primary-glow);
          color: var(--text-main);
        }

        .separator {
          display: flex;
          align-items: center;
          gap: 14px;
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 500;
        }

        .separator .line {
          flex: 1;
          height: 1px;
          background-color: var(--border-color);
        }

        /* Form styling */
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .input-wrapper {
          display: flex;
          align-items: center;
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
        }

        .form-input-auth {
          width: 100%;
          padding: 14px 16px 14px 44px;
          background: var(--bg-input);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--text-main);
          font-size: 14px;
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
        }

        .form-input-auth:focus {
          border-color: var(--primary);
          box-shadow: var(--shadow-focus);
        }

        .form-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 500;
        }

        .remember-me {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .forgot-pwd {
          color: var(--primary);
          font-weight: 600;
        }

        .auth-submit {
          width: 100%;
          margin-top: 8px;
        }

        .auth-toggle {
          display: flex;
          justify-content: center;
          gap: 6px;
          font-size: 13px;
          margin-top: 10px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .toggle-link {
          color: var(--primary);
          font-weight: 700;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .illustration-panel {
            display: none;
          }
          .form-panel {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
}
