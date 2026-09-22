'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const current = (document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || 'light';
    setTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('blogai_theme', next);
  };

  const isLogin = activeTab === 'login';

  const [form, setForm] = useState({
    email: '', password: '', firstName: '', lastName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isLogin ? '/api/v1/auth/login' : '/api/v1/auth/register';
      const body = isLogin
        ? { email: form.email, password: form.password }
        : form;

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}${endpoint}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        },
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Authentication failed');

      // Store token
      document.cookie = `blogai_token=${data.data.accessToken}; path=/; max-age=900`;
      localStorage.setItem('blogai_refresh', data.data.refreshToken);
      localStorage.setItem('blogai_user', JSON.stringify(data.data.user));

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--surface-app)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-6)',
      position: 'relative',
    }}>
      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        style={{
          position: 'fixed',
          top: 'var(--space-4)',
          right: 'var(--space-4)',
          zIndex: 10,
          background: 'var(--surface-card)',
          border: '1px solid var(--color-border-soft)',
          borderRadius: 'var(--radius-full)',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: 'var(--shadow-sm)',
        }}
        aria-label="Toggle theme"
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      {/* Background decoration */}
      <div style={{
        position: 'fixed', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute', top: '-20%', right: '-10%', width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(164,181,154,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: '-10%', left: '-10%', width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(199,211,193,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
      </div>

      <div style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 56, height: 56, background: 'var(--color-sage-primary)',
            borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-4)',
            boxShadow: 'var(--shadow-md)',
          }}>
            <span style={{ fontSize: 24 }}>✦</span>
          </div>
          <h1 style={{
            fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)',
            color: 'var(--color-text-primary)', fontWeight: 700,
          }}>
            BlogAI Studio
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', marginTop: 6, marginBottom: 0 }}>
            AI-powered content intelligence
          </p>
        </div>

        {/* Card */}
        <div className="card" style={{ borderRadius: 'var(--radius-2xl)' }}>
          <div className="card-body" style={{ padding: 'var(--space-8)' }}>
            {/* Toggle */}
            <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
              <button
                type="button"
                className={`tab ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => setActiveTab('login')}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`tab ${activeTab === 'signup' ? 'active' : ''}`}
                onClick={() => setActiveTab('signup')}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="grid-2" style={{ marginBottom: 'var(--space-5)' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label" htmlFor="firstName">First Name</label>
                    <input
                      id="firstName"
                      className="input"
                      type="text"
                      placeholder="John"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      required={!isLogin}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label" htmlFor="lastName">Last Name</label>
                    <input
                      id="lastName"
                      className="input"
                      type="text"
                      placeholder="Doe"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      required={!isLogin}
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="label" htmlFor="email">Email</label>
                <input
                  id="email"
                  className="input"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="label" htmlFor="password">Password</label>
                <div className="input-password-wrap">
                  <input
                    id="password"
                    className="input"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isLogin ? '••••••••' : 'Min. 8 characters'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    className="input-password-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div style={{
                  padding: '10px 14px',
                  background: 'var(--color-error-bg)',
                  border: '1px solid rgba(160,88,74,0.2)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--color-error)',
                  fontSize: 'var(--text-sm)',
                  marginBottom: 'var(--space-4)',
                }}>
                  {error}
                </div>
              )}

              <button
                id="submit-auth"
                type="submit"
                className="btn btn-primary w-full btn-lg"
                disabled={loading}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {loading ? (
                  <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                  {isLogin ? 'Signing in...' : 'Creating account...'}</>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
              </button>

              <div className="auth-divider"><span>or</span></div>

              <button
                type="button"
                className="btn btn-secondary w-full"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  document.cookie = 'blogai_token=mock-demo-token; path=/; max-age=86400';
                  localStorage.setItem('blogai_user', JSON.stringify({
                    id: 'demo-user-1',
                    firstName: 'Elena',
                    lastName: 'Vance',
                    email: 'elena@acme.io',
                    role: 'SuperAdmin',
                  }));
                  router.push('/dashboard');
                }}
              >
                ✦ Enter Demo Mode
              </button>
            </form>
          </div>
        </div>

        <p style={{
          textAlign: 'center', fontSize: 'var(--text-xs)',
          color: 'var(--color-text-muted)', marginTop: 'var(--space-6)',
        }}>
          By signing in you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
