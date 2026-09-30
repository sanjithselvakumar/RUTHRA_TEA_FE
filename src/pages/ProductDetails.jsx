import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaLeaf, FaWeightHanging, FaArrowLeft, FaEnvelope, FaShoppingCart, FaBolt, FaPlus, FaMinus } from 'react-icons/fa';
import { getProductById, fetchProductByIdFromApi } from '../data/products';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(() => getProductById(id));
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let isMounted = true;
    if (id) {
      setLoading(true);
      fetchProductByIdFromApi(id)
        .then(data => {
          if (isMounted && data) {
            setProduct(data);
          }
          if (isMounted) setLoading(false);
        })
        .catch(() => {
          if (isMounted) setLoading(false);
        });
    }
    return () => { isMounted = false; };
  }, [id]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: `/products/${id}`,
          message: 'Please sign in to add products to your cart.'
        }
      });
      return;
    }
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: `/products/${id}`,
          message: 'Please sign in to purchase products.'
        }
      });
      return;
    }
    if (product) {
      addToCart(product, quantity);
      navigate('/checkout');
    }
  };

  if (loading && !product) {
    return (
      <main className="section-padding container text-center" style={{ minHeight: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading product details...</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="section-padding container text-center" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2 className="section-title">Product Not Found</h2>
        <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
          The tea blend you are looking for does not exist or has been moved.
        </p>
        <Link to="/products" className="btn btn-primary">
          <FaArrowLeft />
          <span>Back To Products</span>
        </Link>
      </main>
    );
  }

  const { name, category, badge, shortDescription, fullDescription, image, netWeight, highlights, features, price } = product;
  const displayPrice = price ? parseFloat(price) : 450;

  return (
    <main>
      {/* Breadcrumb Header */}
      <section style={{ backgroundColor: 'var(--color-bg-light)', padding: '1.5rem 0', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
          <Link to="/products" style={{ color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <FaArrowLeft size={12} />
            Products
          </Link>
          <span>/</span>
          <span>{name}</span>
        </div>
      </section>

      {/* Main Product Info Section */}
      <section className="section-padding container">
        <div className="product-detail-grid">
          {/* Left: Product Image Box */}
          <div className="product-detail-img-box">
            <img src={image} alt={name} className="product-detail-img" />
          </div>

          {/* Right: Product Info */}
          <div className="product-detail-info">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span className="badge badge-green">{category}</span>
                {badge && <span className="badge badge-gold">{badge}</span>}
                <span className="product-detail-weight">
                  <FaWeightHanging />
                  Net Weight: {netWeight}
                </span>
              </div>

              <h1 className="product-detail-title" style={{ marginBottom: '0.5rem' }}>{name}</h1>

              {/* Price Banner */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', margin: '1rem 0 1.25rem 0' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary-dark)' }}>
                  ₹{displayPrice.toFixed(2)}
                </span>
                <span style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                  (Inclusive of all taxes)
                </span>
              </div>
            </div>

            <p className="product-detail-desc">{fullDescription}</p>

            {/* Quantity Selector & Add to Cart */}
            <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-bg-light)', borderRadius: '14px', border: '1px solid var(--color-border)', marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-dark)', marginBottom: '0.6rem' }}>
                Select Quantity (Packs)
              </label>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1px solid var(--color-border)',
                    borderRadius: '50px',
                    overflow: 'hidden',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    style={{
                      border: 'none',
                      backgroundColor: 'transparent',
                      padding: '0.6rem 1rem',
                      cursor: 'pointer',
                      color: 'var(--color-text-dark)',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    aria-label="Decrease quantity"
                  >
                    <FaMinus size={12} />
                  </button>
                  <span style={{ padding: '0 0.8rem', fontWeight: 800, fontSize: '1.1rem', minWidth: '32px', textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    style={{
                      border: 'none',
                      backgroundColor: 'transparent',
                      padding: '0.6rem 1rem',
                      cursor: 'pointer',
                      color: 'var(--color-text-dark)',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    aria-label="Increase quantity"
                  >
                    <FaPlus size={12} />
                  </button>
                </div>

                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                  Total: ₹{(displayPrice * quantity).toFixed(2)}
                </div>
              </div>

              <div className="product-buy-buttons-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.25rem' }}>
                <button
                  onClick={handleAddToCart}
                  className="btn btn-primary"
                  style={{ padding: '0.9rem', fontSize: '0.95rem' }}
                >
                  <FaShoppingCart />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="btn btn-gold"
                  style={{ padding: '0.9rem', fontSize: '0.95rem' }}
                >
                  <FaBolt />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>

            {/* Highlights Grid */}
            {highlights && highlights.length > 0 && (
              <div>
                <h3 className="detail-section-subtitle">Product Highlights</h3>
                <ul className="highlights-checklist">
                  {highlights.map((item, idx) => (
                    <li key={idx} className="highlight-check-item">
                      <FaCheckCircle className="highlight-check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Key Features */}
            {features && features.length > 0 && (
              <div>
                <h3 className="detail-section-subtitle">Key Features</h3>
                <ul className="features-list">
                  {features.map((feat, idx) => (
                    <li key={idx} className="feature-bullet-item">
                      <FaLeaf className="feature-bullet-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Bulk / Trade Enquiry Option */}
            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
              <button 
                onClick={() => navigate('/contact', { state: { productName: name } })} 
                className="btn btn-outline btn-full"
                style={{ padding: '0.85rem 1.5rem', fontSize: '0.92rem' }}
              >
                <FaEnvelope />
                <span>Need Bulk Order / Trade Enquiry?</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
