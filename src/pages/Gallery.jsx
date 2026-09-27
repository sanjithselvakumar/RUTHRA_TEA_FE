import SectionTitle from '../components/SectionTitle';
import GallerySection from '../components/GallerySection';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCamera } from 'react-icons/fa';

export default function Gallery() {
  return (
    <main>
      {/* Page Header */}
      <section className="page-header-banner">
        <div className="container text-center">
          <div className="hero-badge" style={{ margin: '0 auto 1rem auto' }}>
            <FaCamera />
            <span>VISUAL GALLERY</span>
          </div>
          <h1 className="page-header-title">Ruthra Tea Gallery</h1>
          <p className="page-header-desc">
            Explore our tea packaging, estate origins, brand posters, and golden brewing moments.
          </p>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="section-padding container">
        <SectionTitle
          label="PHOTO COLLECTION"
          title="Moments & Packaging"
          subtitle="Click on any image to view in high resolution with complete details."
        />

        <GallerySection isPreview={false} />
      </section>

      {/* Gallery Bottom CTA Banner */}
      <section className="section-padding container" style={{ paddingTop: 0 }}>
        <div className="contact-cta-banner">
          <div className="contact-cta-content">
            <h3>Love What You See?</h3>
            <p>Taste the rich aroma and strong flavor of Ruthra Assam Tea for yourself or your business.</p>
          </div>
          <Link to="/products" className="btn btn-gold" style={{ whiteSpace: 'nowrap' }}>
            <span>Explore Products</span>
            <FaArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
