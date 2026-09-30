import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit, FaShoppingBag, FaSignOutAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    email: user?.email || '',
    current_password: '',
    new_password: ''
  });

  const [message, setMessage] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    setSubmitting(true);
    const res = await updateProfile(formData);
    setSubmitting(false);

    if (res.success) {
      setMessage({ type: 'success', text: res.message || 'Profile updated successfully!' });
      setIsEditing(false);
      setFormData(prev => ({
        ...prev,
        current_password: '',
        new_password: ''
      }));
    } else {
      setMessage({ type: 'error', text: res.message || 'Failed to update profile.' });
    }
  };

  if (!user) return null;

  // Get user avatar initials
  const initials = user.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <main>
      {/* Header Banner */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">MY ACCOUNT</span>
          <h1>Customer Profile</h1>
          <p>Manage your account settings, personal details, and order history.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding container" style={{ maxWidth: '850px' }}>
        {message.text && (
          <div style={{
            backgroundColor: message.type === 'success' ? '#f0fff4' : '#fff5f5',
            border: `1px solid ${message.type === 'success' ? '#9ae6b4' : '#feb2b2'}`,
            color: message.type === 'success' ? '#276749' : '#c53030',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem'
          }}>
            {message.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
            <span>{message.text}</span>
          </div>
        )}

        <div className="profile-layout-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>
          {/* Left Column: Avatar & Summary Card */}
          <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', border: '1px solid var(--color-border)', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <div style={{
              width: '80px',
              height: '80px',
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-gold)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.2rem',
              fontWeight: 'bold',
              margin: '0 auto 1.25rem auto',
              border: '3px solid var(--color-gold)'
            }}>
              {initials}
            </div>

            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '0.25rem' }}>
              {user.name}
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              {user.email}
            </p>

            <span className="badge badge-green" style={{ display: 'inline-block', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {user.role} Account
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--color-border)' }}>
              <Link to="/orders" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.7rem', fontSize: '0.9rem' }}>
                <FaShoppingBag /> My Orders
              </Link>
              <button onClick={logout} className="btn" style={{ backgroundColor: '#fff5f5', color: '#c53030', border: '1px solid #feb2b2', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.7rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                <FaSignOutAlt /> Sign Out
              </button>
            </div>
          </div>

          {/* Right Column: Detailed Info / Edit Form */}
          <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', border: '1px solid var(--color-border)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-primary)', margin: 0 }}>
                Personal Information
              </h2>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn btn-secondary"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                >
                  <FaEdit /> Edit Profile
                </button>
              )}
            </div>

            {!isEditing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '600', letterSpacing: '0.5px' }}>Full Name</label>
                  <p style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--color-primary)', marginTop: '0.2rem' }}>{user.name}</p>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '600', letterSpacing: '0.5px' }}>Email Address</label>
                  <p style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--color-primary)', marginTop: '0.2rem' }}>{user.email}</p>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '600', letterSpacing: '0.5px' }}>Phone Number</label>
                  <p style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--color-primary)', marginTop: '0.2rem' }}>{user.phone || 'Not provided'}</p>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '600', letterSpacing: '0.5px' }}>Delivery Address</label>
                  <p style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--color-primary)', marginTop: '0.2rem' }}>{user.address || 'Not provided'}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave}>
                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" style={{ fontWeight: '600', fontSize: '0.9rem' }}>Address</label>
                  <textarea
                    name="address"
                    className="form-control"
                    rows={3}
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your address"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
                  ></textarea>
                </div>

                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--color-border)', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '1rem' }}>Change Password (Optional)</h3>
                  
                  <div className="form-group" style={{ marginBottom: '1rem' }}>
                    <label className="form-label" style={{ fontWeight: '600', fontSize: '0.85rem' }}>Current Password</label>
                    <input
                      type="password"
                      name="current_password"
                      className="form-control"
                      value={formData.current_password}
                      onChange={handleChange}
                      placeholder="Required to change password"
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" style={{ fontWeight: '600', fontSize: '0.85rem' }}>New Password</label>
                    <input
                      type="password"
                      name="new_password"
                      className="form-control"
                      value={formData.new_password}
                      onChange={handleChange}
                      placeholder="Enter new password (min 6 characters)"
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setIsEditing(false)}
                    style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                    style={{ padding: '0.6rem 1.4rem', fontSize: '0.9rem' }}
                  >
                    {submitting ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
