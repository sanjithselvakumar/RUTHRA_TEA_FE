import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaWind, FaMugHot, FaMedal, FaArrowRight } from 'react-icons/fa';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import FeatureCard from '../components/FeatureCard';
import { fetchProductsFromApi } from '../data/products';
import teaCupImg from '../assets/tea_cup_steam.png';

import GallerySection from '../components/GallerySection';

export default function Home() {
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    let isMounted = true;
    fetchProductsFromApi().then(data => {
      if (isMounted && data) setProductList(data);
    });
    return () => { isMounted = false; };
  }, []);
  const whyChooseFeatures = [
    {
      icon: FaLeaf,
      title: 'Fresh Tea Leaves',
      description: 'Carefully selected tea leaves for a fresh tea experience.'
    },
    {
      icon: FaWind,
      title: 'Rich Aroma',
      description: 'Enjoy the inviting aroma of a satisfying cup of tea.'
    },
    {
      icon: FaMugHot,
      title: 'Strong Taste',
      description: 'A bold and enjoyable Assam tea character.'
    },
    {
      icon: FaMedal,
      title: 'Premium Quality',
      description: 'Focused on delivering a consistent tea experience.'
    }
  ];

  const journeySteps = [
    {
      number: '01',
      title: 'Tea Gardens',
      desc: 'Sourced directly from lush, sun-drenched Assam tea plantations.'
    },
    {
      number: '02',
      title: 'Carefully Selected Leaves',
      desc: 'Hand-picked young leaves gathered at peak natural freshness.'
    },
    {
      number: '03',
      title: 'Quality Tea Blending',
      desc: 'Expertly blended to achieve optimal body, color, and rich flavor.'
    },
    {
      number: '04',
      title: 'Packed With Care',
      desc: 'Sealed tight to lock in aroma and freshness for every kitchen.'
    },
    {
      number: '05',
      title: 'Your Perfect Cup',
      desc: 'Delivering pure joy, rich aroma, and strong taste in every sip.'
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Brand Introduction Section */}
      <section className="section-padding container">
        <div className="brand-intro-card">
          <div className="brand-intro-grid">
            <div className="brand-intro-img-container">
              <img src={teaCupImg} alt="Steaming cup of Ruthra Assam Tea" />
            </div>

            <div className="brand-intro-content">
              <span className="section-label">THE RUTHRA PROMISE</span>
              <h2 className="brand-intro-heading">
                Every Morning, Every Sip, Pure Joy
              </h2>
              <p className="brand-intro-desc">
                Ruthra brings the refreshing character of Assam tea to your everyday cup. Our focus is on quality, rich aroma and a satisfying tea experience.
              </p>

              <div className="brand-highlights-grid">
                <div className="highlight-item">
                  <FaLeaf className="highlight-icon" />
                  <span className="highlight-title">Fresh Tea Leaves</span>
                </div>
                <div className="highlight-item">
                  <FaWind className="highlight-icon" />
                  <span className="highlight-title">Rich Aroma</span>
                </div>
                <div className="highlight-item">
                  <FaMugHot className="highlight-icon" />
                  <span className="highlight-title">Strong Taste</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Showcase Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="container">
          <SectionTitle 
            label="EXQUISITE COLLECTION"
            title="Our Tea Collection"
            subtitle="Quality Assam tea crafted for every kind of tea lover."
          />

          <div className="products-grid">
            {productList.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/products" className="btn btn-primary">
              <span>View All Products</span>
              <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Ruthra Section */}
      <section className="section-padding container">
        <SectionTitle 
          label="THE RUTHRA DIFFERENCE"
          title="Why Choose Ruthra?"
          subtitle="Focused on delivering a consistent, satisfying Assam tea experience every day."
        />

        <div className="features-grid">
          {whyChooseFeatures.map((feat, idx) => (
            <FeatureCard 
              key={idx}
              icon={feat.icon}
              title={feat.title}
              description={feat.description}
            />
          ))}
        </div>
      </section>

      {/* Tea Journey Section */}
      <section className="section-padding journey-section">
        <div className="container">
          <SectionTitle 
            label="OUR HERITAGE"
            title="From Our Gardens To Your Cup"
            subtitle="Discover how Ruthra preserves nature's goodness at every stage."
          />

          <div className="journey-steps">
            {journeySteps.map((step) => (
              <div key={step.number} className="journey-card">
                <div className="journey-number">{step.number}</div>
                <h3 className="journey-title">{step.title}</h3>
                <p className="journey-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="section-padding container">
        <SectionTitle 
          label="VISUAL SHOWCASE"
          title="Ruthra Photo Gallery"
          subtitle="Take a glimpse at our premium packaging, tea estate harvests, and brand moments."
        />

        <GallerySection isPreview={true} limit={6} />

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/gallery" className="btn btn-secondary">
            <span>Explore Full Gallery</span>
            <FaArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Contact CTA Banner */}
      <section className="section-padding container">
        <div className="contact-cta-banner">
          <div className="contact-cta-content">
            <h3>Experience Garden Fresh Ruthra Tea</h3>
            <p>Connect with Ruthra Enterprises for trade enquiries or product information.</p>
          </div>
          <Link to="/contact" className="btn btn-gold" style={{ whiteSpace: 'nowrap' }}>
            <span>Contact Us Today</span>
            <FaArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
