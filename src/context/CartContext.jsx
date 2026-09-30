import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  const getCartKey = (u) => {
    if (!u) return null;
    const identifier = u.id || u._id || u.email;
    return identifier ? `ruthra_cart_${identifier}` : null;
  };

  const cartKey = getCartKey(user);

  const [cart, setCart] = useState(() => {
    if (!isAuthenticated || !cartKey) return [];
    try {
      const savedCart = localStorage.getItem(cartKey) || localStorage.getItem('ruthra_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.warn('Failed to parse cart from localStorage', e);
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState(null);

  // Sync with user session changes
  useEffect(() => {
    if (!isAuthenticated || !cartKey) {
      setCart([]);
      return;
    }
    try {
      const savedCart = localStorage.getItem(cartKey) || localStorage.getItem('ruthra_cart');
      setCart(savedCart ? JSON.parse(savedCart) : []);
    } catch (e) {
      console.warn('Failed to load user cart', e);
      setCart([]);
    }
  }, [isAuthenticated, cartKey]);

  // Sync with localStorage on cart changes
  useEffect(() => {
    if (isAuthenticated && cartKey) {
      try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
      } catch (e) {
        console.warn('Failed to save cart to localStorage', e);
      }
    }
  }, [cart, isAuthenticated, cartKey]);

  // Show Toast
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Add Item to Cart
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      
      const priceVal = parseFloat(product.price) || 450;
      const rawIdVal = product.rawId || product.id;

      if (existingIndex > -1) {
        const updatedCart = [...prevCart];
        const newQty = updatedCart[existingIndex].quantity + quantity;
        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity: newQty,
          price: priceVal
        };
        showToast(`Updated "${product.name}" quantity to ${newQty} in your cart!`);
        return updatedCart;
      } else {
        const newItem = {
          id: product.id,
          rawId: rawIdVal,
          name: product.name,
          category: product.category,
          packaging: product.packaging || 'Pack',
          badge: product.badge || '',
          netWeight: product.netWeight || '1 Kg',
          price: priceVal,
          image: product.image,
          quantity: Math.max(1, quantity)
        };
        showToast(`Added "${product.name}" to your cart!`);
        return [...prevCart, newItem];
      }
    });
  };

  // Remove Item from Cart
  const removeFromCart = (id) => {
    setCart((prevCart) => {
      const itemToRemove = prevCart.find((item) => item.id === id);
      if (itemToRemove) {
        showToast(`Removed "${itemToRemove.name}" from your cart.`);
      }
      return prevCart.filter((item) => item.id !== id);
    });
  };

  // Update Quantity
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  // Computed Values
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  
  // Free delivery for orders >= ₹1000, else flat ₹50
  const shippingFee = subtotal >= 1000 || subtotal === 0 ? 0 : 50;
  const totalAmount = subtotal + shippingFee;

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    subtotal,
    shippingFee,
    totalAmount,
    toastMessage
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      {/* Dynamic Toast Notification Banner */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: 'var(--color-primary-dark)',
            color: '#ffffff',
            padding: '0.85rem 1.4rem',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            border: '1px solid var(--color-gold)',
            animation: 'fadeInUp 0.3s ease'
          }}
        >
          <span style={{ color: 'var(--color-gold)', fontSize: '1.2rem' }}>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
