import { useState, useEffect } from 'react';
import { FaSearchPlus, FaTimes, FaChevronLeft, FaChevronRight, FaLeaf, FaTag } from 'react-icons/fa';
import { galleryItems as staticItems, galleryCategories, fetchGalleryFromApi } from '../data/galleryData';

export default function GallerySection({ isPreview = false, limit = 6 }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [items, setItems] = useState(staticItems);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetchGalleryFromApi(activeCategory)
      .then(data => {
        if (isMounted && data) setItems(data);
      })
      .catch(() => {});
    return () => { isMounted = false; };
  }, [activeCategory]);

  const displayItems = isPreview ? items.slice(0, limit) : items;

  const openLightbox = (index) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prevIndex) => (prevIndex + 1) % displayItems.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prevIndex) => (prevIndex - 1 + displayItems.length) % displayItems.length);
    }
  };

  const selectedItem = selectedImageIndex !== null ? displayItems[selectedImageIndex] : null;

  return (
    <div className="gallery-section-wrapper">
      {/* Filter Tabs */}
      {!isPreview && (
        <div className="gallery-filter-bar">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'All' ? 'Show All' : cat}
            </button>
          ))}
        </div>
      )}

      {/* Gallery Grid */}
      <div className="gallery-grid">
        {displayItems.map((item, idx) => (
          <div 
            key={item.id} 
            className="gallery-card"
            onClick={() => openLightbox(idx)}
          >
            <div className="gallery-img-container">
              <img src={item.image} alt={item.title} className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-badge">{item.badge}</span>
                <div className="gallery-overlay-icon">
                  <FaSearchPlus />
                </div>
                <div className="gallery-overlay-text">
                  <span className="gallery-card-cat">
                    <FaTag size={10} /> {item.categoryLabel}
                  </span>
                  <h3 className="gallery-card-title">{item.title}</h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="gallery-lightbox-overlay" onClick={closeLightbox}>
          <div className="gallery-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close-btn" onClick={closeLightbox} aria-label="Close modal">
              <FaTimes />
            </button>

            <button className="lightbox-nav-btn nav-left" onClick={prevImage} aria-label="Previous image">
              <FaChevronLeft />
            </button>

            <button className="lightbox-nav-btn nav-right" onClick={nextImage} aria-label="Next image">
              <FaChevronRight />
            </button>

            <div className="lightbox-content-grid">
              <div className="lightbox-img-box">
                <img src={selectedItem.image} alt={selectedItem.title} className="lightbox-img" />
              </div>

              <div className="lightbox-info-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="badge badge-gold">{selectedItem.badge}</span>
                  <span className="badge badge-green">{selectedItem.categoryLabel}</span>
                </div>

                <h2 className="lightbox-title">{selectedItem.title}</h2>
                <p className="lightbox-desc">{selectedItem.description}</p>

                <div className="lightbox-footer-note">
                  <FaLeaf style={{ color: 'var(--color-gold)' }} />
                  <span>Ruthra Assam Tea — Garden Fresh Quality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
