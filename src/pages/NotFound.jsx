import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaLeaf } from 'react-icons/fa';

export default function NotFound() {
  return (
    <main className="section-padding container text-center" style={{ minHeight: '65vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontSize: '4rem', color: 'var(--color-gold)', marginBottom: '1rem' }}>
        <FaLeaf />
      </div>
      <h1 className="section-title" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ maxWidth: '480px', margin: '0 auto 2rem auto', color: 'var(--color-text-muted)' }}>
        The page you are looking for doesn't exist or has been moved. Enjoy a fresh cup of tea while returning to our homepage.
      </p>
      <Link to="/" className="btn btn-primary">
        <FaHome />
        <span>Back To Homepage</span>
      </Link>
    </main>
  );
}
