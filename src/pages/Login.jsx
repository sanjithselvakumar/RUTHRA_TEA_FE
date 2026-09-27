import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaLock, FaSignInAlt, FaLeaf, FaExclamationCircle, FaInfoCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || location.state?.from || '/profile';
  const noticeMessage = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);

    if (res.success) {
      navigate(from, { replace: true });
    } else {
      setError(res.message || 'Invalid email or password.');
    }
  };

  return (
    <main className="section-padding container" style={{ maxWidth: '480px', margin: '0 auto', minHeight: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="auth-card" style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '2.5rem 2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', border: '1px solid var(--color-border)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', backgroundColor: 'var(--color-bg-light)', borderRadius: '50%', color: 'var(--color-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>
            <FaLeaf />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Welcome Back</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Sign in to access your Ruthra Tea account, cart & orders</p>
        </div>

        {/* Notice Message if redirected from Add to Cart or Checkout */}
        {noticeMessage && !error && (
          <div style={{ backgroundColor: '#fff8e1', border: '1px solid #ffe082', color: '#825f00', padding: '0.9rem 1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 600 }}>
            <FaInfoCircle style={{ flexShrink: 0, color: 'var(--color-gold)' }} />
            <span>{noticeMessage}</span>
          </div>
        )}

        {error && (
          <div style={{ backgroundColor: '#fff5f5', border: '1px solid #feb2b2', color: '#c53030', padding: '0.9rem 1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem' }}>
            <FaExclamationCircle style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label className="form-label" htmlFor="email" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
              <FaUser size={12} style={{ color: 'var(--color-primary)' }} /> Email Address
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.75rem' }}>
            <label className="form-label" htmlFor="password" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
              <FaLock size={12} style={{ color: 'var(--color-primary)' }} /> Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={submitting}
            style={{ width: '100%', padding: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', borderRadius: '8px', cursor: 'pointer' }}
          >
            <FaSignInAlt />
            <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}>
            Create Account
          </Link>
        </div>
      </div>
    </main>
  );
}
