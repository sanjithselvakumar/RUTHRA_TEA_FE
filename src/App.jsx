import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import WhyRuthra from './pages/WhyRuthra';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ flexGrow: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                
                <Route path="/about" element={<About />} />
                <Route path="/about-us" element={<Navigate to="/about" replace />} />
                
                <Route path="/products" element={<Products />} />
                <Route path="/product" element={<Navigate to="/products" replace />} />
                
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />

                <Route path="/gallery" element={<Gallery />} />
                <Route path="/photos" element={<Navigate to="/gallery" replace />} />
                
                <Route path="/why-ruthra" element={<WhyRuthra />} />
                <Route path="/why_ruthra" element={<Navigate to="/why-ruthra" replace />} />
                <Route path="/whyruthra" element={<Navigate to="/why-ruthra" replace />} />
                
                <Route path="/contact" element={<Contact />} />
                <Route path="/contact-us" element={<Navigate to="/contact" replace />} />

                {/* Auth & User Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signin" element={<Navigate to="/login" replace />} />
                
                <Route path="/register" element={<Register />} />
                <Route path="/signup" element={<Navigate to="/register" replace />} />
                
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/account" element={<Navigate to="/profile" replace />} />
                
                <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                <Route path="/my-orders" element={<Navigate to="/orders" replace />} />
                
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
