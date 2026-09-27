import React from 'react';
import { FaLeaf } from 'react-icons/fa';

export default function SectionTitle({ label, title, subtitle, centered = true }) {
  return (
    <div className={`section-header ${centered ? 'text-center' : ''}`}>
      {label && <span className="section-label">{label}</span>}
      {title && <h2 className="section-title">{title}</h2>}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="title-leaf-divider">
        <FaLeaf />
      </div>
    </div>
  );
}
