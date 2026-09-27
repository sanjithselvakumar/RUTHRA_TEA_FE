import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaArrowRight } from 'react-icons/fa';
import { products } from '../data/products';

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  const SLIDE_INTERVAL = 3500;

  // Auto rotate active product continuously every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
  };

  const currentProduct = products[activeIndex];

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        {/* Left: Hero Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <FaLeaf />
            <span>RUTHRA ASSAM TEA COLLECTION</span>
          </div>

          <h1 className="hero-heading">
            Garden Fresh Feel
            <span>In Every Sip</span>
          </h1>

          <p className="hero-text">
            Experience the rich aroma, strong taste and natural goodness of carefully selected Assam tea. Sourced directly from lush tea gardens for your everyday morning cup.
          </p>

          <div className="hero-product-spotlight-tag">
            <span className="spotlight-label">FEATURED BLEND:</span>
            <span className="spotlight-name">{currentProduct.name} ({currentProduct.packaging})</span>
          </div>

          <div className="hero-buttons">
            <Link to={`/products/${currentProduct.id}`} className="btn btn-gold">
              <span>View {currentProduct.packaging}</span>
              <FaArrowRight size={14} />
            </Link>
            <Link to="/products" className="btn btn-secondary">
              <span>Explore All 4 Blends</span>
            </Link>
          </div>
        </div>

        {/* Right: Fanned Playing Card Deck Product Showcase */}
        <div className="hero-multi-product-wrapper">
          <div className="hero-image-bg-glow"></div>

          {/* Fanned Deck Stage */}
          <div className="hero-fanned-stage">
            {products.map((prod, index) => {
              const offset = index - activeIndex;
              const isActive = index === activeIndex;

              return (
                <div
                  key={prod.id}
                  className={`hero-fanned-card ${isActive ? 'active-card' : ''} fan-offset-${offset}`}
                  onClick={() => handleSelect(index)}
                >
                  <div className="hero-card-badge-tag">{prod.badge}</div>
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="hero-card-pouch-img"
                  />
                  <div className="hero-card-title-overlay">{prod.packaging}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

