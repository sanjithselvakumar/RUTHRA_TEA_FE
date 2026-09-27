import React from 'react';

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="feature-card">
      {Icon && (
        <div className="feature-icon-wrapper">
          <Icon />
        </div>
      )}
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </div>
  );
}
