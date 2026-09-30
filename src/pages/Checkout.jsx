import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTools, FaPhoneAlt, FaArrowLeft, FaEnvelope, FaInfoCircle } from 'react-icons/fa';

export default function Checkout() {
  const navigate = useNavigate();

  return (
    <main>
      {/* Header Banner */}
      <section className="page-header" style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <span className="section-label">NOTICE</span>
          <h1>Checkout Feature</h1>
          <p>Important update regarding online checkout and ordering.</p>
        </div>
      </section>

      {/* Feature Unavailable Notice Container */}
      <section className="section-padding container">
        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '3.5rem 2.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--color-border)'
          }}
        >
          {/* Icon Badge */}
          <div
            style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              backgroundColor: '#fff8e1',
              color: 'var(--color-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
              fontSize: '2.5rem',
              border: '2px dashed var(--color-gold)'
            }}
          >
            <FaTools />
          </div>

          <span
            className="badge badge-gold"
            style={{ marginBottom: '1.25rem', padding: '0.45rem 1.2rem', fontSize: '0.82rem', letterSpacing: '1px' }}
          >
            FEATURE NOT AVAILABLE
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-primary-dark)',
              fontSize: '2rem',
              marginBottom: '1rem',
              fontWeight: 800
            }}
          >
            This Feature Is Currently Not Available
          </h2>

          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '520px', margin: '0 auto 2rem auto' }}>
            Direct online checkout is currently under development and will be available in the future. We apologize for any inconvenience.
          </p>

          {/* Quick Notice Box */}
          <div
            style={{
              backgroundColor: 'var(--color-bg-light)',
              borderRadius: '16px',
              padding: '1.5rem',
              textAlign: 'left',
              marginBottom: '2.5rem',
              border: '1px solid var(--color-border)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-primary)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.75rem' }}>
              <FaInfoCircle />
              <span>How to Place Orders Right Now:</span>
            </div>
            <p style={{ color: 'var(--color-text-dark)', fontSize: '0.92rem', margin: 0, lineHeight: 1.5 }}>
              For instant tea orders and bulk enquiries, please get in touch with our team directly via phone or WhatsApp:
            </p>
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.92rem', fontWeight: 600, color: 'var(--color-primary-dark)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaPhoneAlt size={13} style={{ color: 'var(--color-primary)' }} />
                <span>+91 96597 84836 / +91 79048 87077</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaEnvelope size={13} style={{ color: 'var(--color-primary)' }} />
                <span>ruthratea@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Navigation Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/cart" className="btn btn-primary" style={{ padding: '0.9rem 1.8rem' }}>
              <FaArrowLeft />
              <span>Back To Shopping Cart</span>
            </Link>
            <Link to="/contact" className="btn btn-outline" style={{ padding: '0.9rem 1.8rem' }}>
              <FaEnvelope />
              <span>Contact Us For Orders</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
