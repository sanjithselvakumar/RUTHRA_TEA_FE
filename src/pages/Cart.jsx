import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrashAlt, FaPlus, FaMinus, FaShoppingBag, FaArrowRight, FaArrowLeft, FaShieldAlt, FaTruck } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, subtotal, shippingFee, totalAmount } = useCart();
  const navigate = useNavigate();

  return (
    <main>
      {/* Header Banner */}
      <section className="page-header" style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <span className="section-label">YOUR SELECTION</span>
          <h1>Shopping Cart</h1>
          <p>Review your selected Ruthra Assam Tea products before proceeding to checkout.</p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="section-padding container">
        {cart.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              backgroundColor: 'var(--color-surface)',
              borderRadius: '20px',
              border: '1px solid var(--color-border)',
              maxWidth: '650px',
              margin: '0 auto',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-secondary-light)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem auto',
                fontSize: '2rem'
              }}
            >
              <FaShoppingBag />
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
              Your Cart is Currently Empty
            </h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '450px', margin: '0 auto 2rem auto' }}>
              Looks like you haven't added any authentic Ruthra Assam Tea blends to your cart yet.
            </p>
            <Link to="/products" className="btn btn-primary" style={{ padding: '0.9rem 2rem' }}>
              <span>Explore Our Tea Collection</span>
              <FaArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="cart-layout-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem', alignItems: 'start' }}>
            {/* Cart Items List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary-dark)', margin: 0, fontWeight: 700 }}>
                  Cart Items ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                </h3>
                <button
                  onClick={clearCart}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#c53030',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <FaTrashAlt size={12} />
                  Clear Cart
                </button>
              </div>

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="card cart-item-card"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '100px 1fr auto',
                    gap: '1.25rem',
                    padding: '1.25rem',
                    alignItems: 'center'
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-bg-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      padding: '0.5rem',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                    />
                  </div>

                  {/* Info */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span className="badge badge-green" style={{ fontSize: '0.65rem', padding: '0.2rem 0.5rem' }}>
                        {item.packaging}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                        {item.netWeight}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '1.1rem', margin: '0 0 0.35rem 0', color: 'var(--color-text-dark)', fontWeight: 700 }}>
                      <Link to={`/products/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {item.name}
                      </Link>
                    </h4>
                    <p style={{ margin: 0, fontWeight: 700, color: 'var(--color-primary)', fontSize: '1rem' }}>
                      ₹{item.price.toFixed(2)} <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 400 }}>per pack</span>
                    </p>
                  </div>

                  {/* Controls & Subtotal */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {/* Quantity Selector */}
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1px solid var(--color-border)',
                          borderRadius: '50px',
                          overflow: 'hidden',
                          backgroundColor: 'var(--color-bg-light)'
                        }}
                      >
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          style={{
                            border: 'none',
                            backgroundColor: 'transparent',
                            padding: '0.4rem 0.75rem',
                            cursor: 'pointer',
                            color: 'var(--color-text-dark)',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                          aria-label="Decrease quantity"
                        >
                          <FaMinus size={10} />
                        </button>
                        <span style={{ padding: '0 0.6rem', fontWeight: 700, fontSize: '0.9rem', minWidth: '24px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{
                            border: 'none',
                            backgroundColor: 'transparent',
                            padding: '0.4rem 0.75rem',
                            cursor: 'pointer',
                            color: 'var(--color-text-dark)',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                          aria-label="Increase quantity"
                        >
                          <FaPlus size={10} />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          backgroundColor: '#fff5f5',
                          border: '1px solid #fed7d7',
                          color: '#e53e3e',
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        title="Remove item"
                      >
                        <FaTrashAlt size={12} />
                      </button>
                    </div>

                    <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-primary-dark)' }}>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}

              <div style={{ paddingTop: '1rem' }}>
                <Link to="/products" className="btn btn-outline" style={{ gap: '0.5rem', fontSize: '0.88rem' }}>
                  <FaArrowLeft size={12} />
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div
              className="card"
              style={{
                padding: '1.75rem',
                position: 'sticky',
                top: '100px',
                backgroundColor: '#ffffff',
                border: '1px solid var(--color-border)'
              }}
            >
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '1.25rem', fontWeight: 700, paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>
                Order Summary
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-dark)' }}>
                  <span>Subtotal</span>
                  <span style={{ fontWeight: 700 }}>₹{subtotal.toFixed(2)}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-dark)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <FaTruck style={{ color: 'var(--color-primary)' }} size={13} />
                    Delivery Fee
                  </span>
                  <span style={{ fontWeight: 700, color: shippingFee === 0 ? 'var(--color-primary)' : 'inherit' }}>
                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee.toFixed(2)}`}
                  </span>
                </div>

                {subtotal < 1000 && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--color-gold)', backgroundColor: 'var(--color-gold-light)', padding: '0.5rem 0.75rem', borderRadius: '8px', margin: 0, fontWeight: 600 }}>
                    💡 Add ₹{(1000 - subtotal).toFixed(2)} more for FREE Delivery!
                  </p>
                )}

                <div style={{ borderTop: '1px dashed var(--color-border)', paddingTop: '0.85rem', marginTop: '0.35rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text-dark)' }}>Total</span>
                  <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary-dark)' }}>
                    ₹{totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => navigate('/checkout')}
                className="btn btn-gold btn-full"
                style={{ padding: '1rem', fontSize: '1rem', marginBottom: '1.25rem' }}
              >
                <span>Proceed to Checkout</span>
                <FaArrowRight size={14} />
              </button>

              {/* Trust Badges */}
              <div style={{ backgroundColor: 'var(--color-bg-light)', padding: '0.85rem', borderRadius: '10px', fontSize: '0.78rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <FaShieldAlt style={{ color: 'var(--color-primary)', fontSize: '1.2rem', flexShrink: 0 }} />
                <span>100% Fresh Direct Garden Quality & Safe Checkout Guarantee.</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
