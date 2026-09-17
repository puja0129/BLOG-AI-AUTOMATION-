'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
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
    }}>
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
                className={`tab ${isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(true)}
              >
                Sign In
              </button>
              <button
                className={`tab ${!isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(false)}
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
                <input
                  id="password"
                  className="input"
                  type="password"
                  placeholder={isLogin ? '••••••••' : 'Min. 8 characters'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  minLength={8}
                />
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

              <div style={{ margin: 'var(--space-3) 0', textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                ── or ──
              </div>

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
                ✦ Enter Demo Studio (No Login Needed)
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
