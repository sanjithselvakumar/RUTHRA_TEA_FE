import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowRight, FaShoppingCart, FaCheck } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductCard({ product }) {
  const { id, name, category, badge, shortDescription, image, price, netWeight } = product;
  const { cart, addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const cartItem = cart.find(item => item.id === id);
  const qtyInCart = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: '/products',
          message: 'Please sign in to add products to your cart.'
        }
      });
      return;
    }
    addToCart(product);
  };

  const getBadgeClass = (badgeText) => {
    if (badgeText === 'HOTEL SPECIAL') return 'badge-red';
    if (badgeText === 'PREMIUM') return 'badge-gold';
    return 'badge-green';
  };

  const displayPrice = price ? parseFloat(price) : 450;
  const weightText = netWeight || '1 Kg';

  return (
    <article className="product-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="product-card-image-box">
        {badge && (
          <span className={`badge ${getBadgeClass(badge)} product-card-badge`}>
            {badge}
          </span>
        )}
        <img src={image} alt={name} className="product-card-img" />
      </div>
      
      <div className="product-card-body" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
          <span className="product-card-category">{category}</span>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>{weightText}</span>
        </div>

        <h3 className="product-card-title">{name}</h3>
        <p className="product-card-desc" style={{ flexGrow: 1 }}>{shortDescription}</p>
        
        {/* Price Tag */}
        <div style={{ margin: '0.85rem 0', display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
          <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary-dark)' }}>
            ₹{displayPrice.toFixed(2)}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            / pack
          </span>
        </div>

        {/* Buttons Grid */}
        <div className="product-card-footer" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
          <button
            onClick={handleAddToCart}
            className="btn btn-primary"
            style={{ padding: '0.65rem 0.5rem', fontSize: '0.85rem', width: '100%' }}
            title="Add to Shopping Cart"
          >
            {qtyInCart > 0 ? (
              <>
                <FaCheck size={12} />
                <span>In Cart ({qtyInCart})</span>
              </>
            ) : (
              <>
                <FaShoppingCart size={13} />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <Link
            to={`/products/${id}`}
            className="btn btn-secondary"
            style={{ padding: '0.65rem 0.5rem', fontSize: '0.85rem', width: '100%' }}
          >
            <span>Details</span>
            <FaArrowRight size={11} />
          </Link>
        </div>
      </div>
    </article>
  );
}
