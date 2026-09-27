import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaWind, FaMugHot, FaMedal, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import teaCupImg from '../assets/tea_cup_steam.png';

export default function About() {
  return (
    <main>
      {/* Header Banner */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">GARDEN FRESH FEEL IN EVERY SIP</span>
          <h1>About Ruthra</h1>
          <p>
            Ruthra is an Assam tea brand focused on bringing a garden-fresh tea experience to everyday tea lovers.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding container">
        <div className="brand-intro-grid">
          <div className="brand-intro-img-container">
            <img src={teaCupImg} alt="Ruthra Assam Tea Cup" />
          </div>

          <div>
            <span className="section-label">OUR STORY</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Crafted For Pure Tea Joy
            </h2>
            <p className="brand-intro-desc">
              Ruthra was born out of a passion for authentic Assam tea. We focus on bringing the refreshing character of hand-picked tea leaves directly to your everyday cup.
            </p>
            <p className="brand-intro-desc">
              Whether enjoyed during quiet morning rituals or shared among family and guests, Ruthra delivers a rich aroma, strong taste, and pure satisfaction in every single sip.
            </p>

            <div className="highlights-checklist" style={{ marginTop: '1.5rem' }}>
              <div className="highlight-check-item">
                <FaCheckCircle className="highlight-check-icon" />
                <span>Authentic Assam Tea</span>
              </div>
              <div className="highlight-check-item">
                <FaCheckCircle className="highlight-check-icon" />
                <span>Rich & Inviting Aroma</span>
              </div>
              <div className="highlight-check-item">
                <FaCheckCircle className="highlight-check-icon" />
                <span>Strong & Bold Character</span>
              </div>
              <div className="highlight-check-item">
                <FaCheckCircle className="highlight-check-icon" />
                <span>Everyday Value & Joy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="container">
          <SectionTitle 
            label="QUALITY & CARE"
            title="Our Commitment"
            subtitle="Delivering consistent tea excellence with every package."
          />

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaLeaf />
              </div>
              <h3 className="feature-title">Fresh Tea Leaves</h3>
              <p className="feature-desc">
                We select tea leaves that preserve natural garden freshness, providing a clean and invigorating cup every time.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaWind />
              </div>
              <h3 className="feature-title">Rich Aroma</h3>
              <p className="feature-desc">
                Our tea blending process preserves the deep, inviting tea aroma that welcomes you the moment you begin brewing.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaMugHot />
              </div>
              <h3 className="feature-title">Strong Taste</h3>
              <p className="feature-desc">
                Assam tea is celebrated for its bold, full-bodied strength. Ruthra ensures every cup carries that authentic character.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaMedal />
              </div>
              <h3 className="feature-title">Premium Experience</h3>
              <p className="feature-desc">
                From packaging to taste, we strive to make every tea moment feel special, comforting, and elevated.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Tea Section */}
      <section className="section-padding container">
        <div className="brand-intro-card" style={{ marginTop: 0 }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            <span className="section-label">OUR TEA RANGE</span>
            <h2 className="section-title">Designed For Every Cup & Purpose</h2>
            <p className="brand-intro-desc">
              Whether you are looking for a comforting blend for home, a high-yield blend for hotel and commercial brewing, or a refined premium Assam tea, Ruthra has a package crafted to match your exact needs.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/products" className="btn btn-primary">
                <span>Explore Our Tea Collection</span>
                <FaArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
