import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaUser, FaCaretDown, FaShoppingBag, FaShoppingCart, FaSignOutAlt, FaUserPlus, FaSignInAlt, FaUserCircle } from 'react-icons/fa';
import logoImg from '../assets/ruthra_logo.png';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const closeDropdown = () => {
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    closeDropdown();
    closeMobileMenu();
    logout();
    navigate('/');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const firstName = user?.name ? user.name.split(' ')[0] : 'Account';

  return (
    <>
      <header className="navbar-sticky">
        <div className="container navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo-link" onClick={() => { closeMobileMenu(); closeDropdown(); }}>
            <img src={logoImg} alt="Ruthra Assam Tea Logo" className="navbar-logo-img" />
            <div>
              <span className="navbar-logo-text">RUTHRA</span>
              <span className="navbar-logo-subtext">ASSAM TEA</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav>
            <ul className="nav-links-desktop">
              <li>
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/why-ruthra" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Why Ruthra
                </NavLink>
              </li>
              <li>
                <NavLink to="/gallery" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Gallery
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Top-Right User Menu & Cart Button (Desktop) */}
          <div className="navbar-cta-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            {/* Cart Button (Visible only when logged in) */}
            {isAuthenticated && (
              <Link
                to="/cart"
                className="btn btn-outline"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 1.1rem',
                  fontSize: '0.9rem',
                  borderRadius: '50px',
                  borderColor: 'var(--color-primary)',
                  color: 'var(--color-primary)',
                  backgroundColor: 'transparent'
                }}
                title="View Shopping Cart"
              >
                <FaShoppingCart size={15} />
                <span style={{ fontWeight: 600 }}>Cart</span>
                {cartCount > 0 && (
                  <span
                    style={{
                      backgroundColor: 'var(--color-gold)',
                      color: '#1A1800',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      borderRadius: '50px',
                      padding: '0.15rem 0.55rem',
                      minWidth: '20px',
                      textAlign: 'center',
                      lineHeight: '1.2'
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* Account Menu */}
            <div style={{ position: 'relative' }} ref={dropdownRef}>
              <button
                onClick={toggleDropdown}
                className="btn btn-outline nav-user-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 1.2rem',
                  fontSize: '0.9rem',
                  borderRadius: '50px',
                  borderColor: 'var(--color-primary)',
                  color: 'var(--color-primary)',
                  backgroundColor: dropdownOpen ? 'var(--color-bg-light)' : 'transparent',
                  cursor: 'pointer'
                }}
                aria-expanded={dropdownOpen}
                aria-label="User Account Menu"
              >
                <FaUser size={14} />
                <span style={{ fontWeight: 600 }}>{isAuthenticated ? firstName : 'Account'}</span>
                <FaCaretDown size={12} style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div
                  className="user-dropdown-menu"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    width: '230px',
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                    border: '1px solid var(--color-border)',
                    overflow: 'hidden',
                    zIndex: 1000,
                    animation: 'fadeIn 0.2s ease'
                  }}
                >
                  {isAuthenticated ? (
                    <>
                      <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-light)', borderBottom: '1px solid var(--color-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: 'var(--color-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem' }}>
                            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <div style={{ overflow: 'hidden' }}>
                            <p style={{ fontWeight: '700', color: 'var(--color-primary)', margin: 0, fontSize: '0.9rem', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                              {user.name}
                            </p>
                            <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '0.78rem', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div style={{ padding: '0.5rem 0' }}>
                        <Link
                          to="/profile"
                          onClick={closeDropdown}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.7rem 1.25rem', color: 'var(--color-text-dark)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
                          className="dropdown-item-hover"
                        >
                          <FaUserCircle style={{ color: 'var(--color-primary)' }} />
                          <span>My Profile</span>
                        </Link>

                        <Link
                          to="/orders"
                          onClick={closeDropdown}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.7rem 1.25rem', color: 'var(--color-text-dark)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
                          className="dropdown-item-hover"
                        >
                          <FaShoppingBag style={{ color: 'var(--color-primary)' }} />
                          <span>My Orders</span>
                        </Link>

                        <div style={{ borderTop: '1px solid var(--color-border)', margin: '0.5rem 0' }} />

                        <button
                          onClick={handleLogout}
                          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.7rem 1.25rem', color: '#c53030', backgroundColor: 'transparent', border: 'none', textAlign: 'left', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}
                          className="dropdown-item-hover"
                        >
                          <FaSignOutAlt />
                          <span>Logout</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ padding: '0.85rem 1.25rem', backgroundColor: 'var(--color-bg-light)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaUser style={{ color: 'var(--color-primary)' }} />
                        <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--color-primary)' }}>Account</span>
                      </div>

                      <div style={{ padding: '0.5rem 0' }}>
                        <Link
                          to="/login"
                          onClick={closeDropdown}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1.25rem', color: 'var(--color-text-dark)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
                          className="dropdown-item-hover"
                        >
                          <FaSignInAlt style={{ color: 'var(--color-primary)' }} />
                          <span>Login</span>
                        </Link>

                        <Link
                          to="/register"
                          onClick={closeDropdown}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1.25rem', color: 'var(--color-primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}
                          className="dropdown-item-hover"
                        >
                          <FaUserPlus />
                          <span>Create Account</span>
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Right Controls: Cart Icon & Hamburger */}
          <div style={{ display: 'none' }} className="mobile-right-controls">
            {isAuthenticated && (
              <Link
                to="/cart"
                onClick={closeMobileMenu}
                style={{
                  position: 'relative',
                  color: 'var(--color-primary)',
                  fontSize: '1.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.4rem'
                }}
              >
                <FaShoppingCart />
                {cartCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '0px',
                      right: '-4px',
                      backgroundColor: 'var(--color-gold)',
                      color: '#1A1800',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      borderRadius: '50px',
                      padding: '0.1rem 0.4rem',
                      lineHeight: 1
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            <button
              className="mobile-menu-toggle"
              onClick={toggleMobileMenu}
              aria-label="Toggle Navigation Menu"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      <div
        className={`mobile-drawer-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={closeMobileMenu}
      />

      {/* Mobile Drawer */}
      <aside className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-header">
          <Link to="/" className="navbar-logo-link" onClick={closeMobileMenu}>
            <img src={logoImg} alt="Ruthra Assam Tea" className="navbar-logo-img" />
          </Link>
          <button className="mobile-drawer-close" onClick={closeMobileMenu} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        {/* Mobile User Profile Header Banner */}
        <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-light)', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid var(--color-border)' }}>
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: 'var(--color-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.1rem' }}>
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div>
                <p style={{ fontWeight: '700', color: 'var(--color-primary)', margin: 0, fontSize: '0.95rem' }}>{user.name}</p>
                <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '0.8rem' }}>{user.email}</p>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <FaUser /> Account
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to="/login" className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={closeMobileMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={closeMobileMenu}>
                  Register
                </Link>
              </div>
            </div>
          )}
        </div>

        <ul className="mobile-nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
              Products
            </NavLink>
          </li>
          {isAuthenticated && (
            <li>
              <NavLink to="/cart" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <span>Shopping Cart</span>
                  {cartCount > 0 && (
                    <span className="badge badge-gold" style={{ fontSize: '0.75rem' }}>
                      {cartCount} {cartCount === 1 ? 'item' : 'items'}
                    </span>
                  )}
                </span>
              </NavLink>
            </li>
          )}
          {isAuthenticated && (
            <>
              <li>
                <NavLink to="/profile" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                  My Profile
                </NavLink>
              </li>
              <li>
                <NavLink to="/orders" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                  My Orders
                </NavLink>
              </li>
            </>
          )}
          <li>
            <NavLink to="/about" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/why-ruthra" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
              Why Ruthra
            </NavLink>
          </li>
          <li>
            <NavLink to="/gallery" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
              Gallery
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
              Contact Us
            </NavLink>
          </li>
        </ul>

        {isAuthenticated && (
          <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
            <button onClick={handleLogout} className="btn btn-full" style={{ backgroundColor: '#fff5f5', color: '#c53030', border: '1px solid #feb2b2', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
