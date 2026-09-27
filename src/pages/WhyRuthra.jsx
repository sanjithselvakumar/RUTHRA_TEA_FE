import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaWind, FaMugHot, FaMedal, FaSmileBeam, FaArrowRight } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import FeatureCard from '../components/FeatureCard';
import teaCupImg from '../assets/tea_cup_steam.png';

export default function WhyRuthra() {
  const whyPillars = [
    {
      icon: FaLeaf,
      title: 'Fresh Tea Leaves',
      description: 'Carefully selected tea leaves harvested from Assam gardens to ensure a fresh, vibrant taste in every brew.'
    },
    {
      icon: FaWind,
      title: 'Rich Aroma',
      description: 'Enjoy the soothing, natural tea leaf aroma that fills the air when brewing your daily morning tea.'
    },
    {
      icon: FaMugHot,
      title: 'Strong Taste',
      description: 'Authentic Assam tea character that yields a rich golden liquor and satisfying strength with milk or plain.'
    },
    {
      icon: FaMedal,
      title: 'Premium Quality',
      description: 'Consistently blended and carefully packed to maintain purity, flavor integrity, and peak tea leaf character.'
    }
  ];

  return (
    <main>
      {/* Hero Banner */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">THE RUTHRA STANDARD</span>
          <h1>Good Tea. Simple Moments. Pure Joy.</h1>
          <p>
            Discover why Ruthra Assam Tea is the trusted choice for families, home tea lovers, and hospitality professionals across India.
          </p>
        </div>
      </section>

      {/* Feature Pillars Grid */}
      <section className="section-padding container">
        <SectionTitle 
          label="CORE BRAND PILLARS"
          title="Why Choose Ruthra?"
          subtitle="Every batch is created with dedication to natural tea goodness."
        />

        <div className="features-grid">
          {whyPillars.map((pillar, idx) => (
            <FeatureCard 
              key={idx}
              icon={pillar.icon}
              title={pillar.title}
              description={pillar.description}
            />
          ))}
        </div>
      </section>

      {/* Everyday Tea Experience Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="container">
          <div className="brand-intro-card" style={{ marginTop: 0 }}>
            <div className="brand-intro-grid">
              <div>
                <span className="section-label">EVERYDAY TEA EXPERIENCE</span>
                <h2 className="section-title" style={{ textAlign: 'left' }}>
                  A Garden-Fresh Feel In Every Sip
                </h2>
                <p className="brand-intro-desc">
                  Ruthra tea is formulated to provide an uplifting, comforting cup that brightens your morning and rejuvenates your afternoons.
                </p>
                <p className="brand-intro-desc">
                  Our carefully developed blends ensure that whether you prefer strong masala chai, milk tea, or black tea, Ruthra delivers uniform strength, natural color, and a memorable tea aroma.
                </p>

                <div style={{ marginTop: '2rem' }}>
                  <Link to="/products" className="btn btn-primary">
                    <span>Explore Our Blends</span>
                    <FaArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="brand-intro-img-container">
                <img src={teaCupImg} alt="Steaming Ruthra Tea" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
