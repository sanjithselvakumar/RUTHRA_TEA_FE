import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import { submitEnquiry } from '../api/api';

export default function Contact() {
  const location = useLocation();
  const prefilledProduct = location.state?.productName || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: prefilledProduct,
    message: prefilledProduct ? `Hello, I would like to enquire about ${prefilledProduct}.` : ''
  });

  const [showModal, setShowModal] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setFormData(prev => ({
        ...prev,
        product: prefilledProduct,
        message: `Hello, I would like to enquire about ${prefilledProduct}.`
      }));
    }
  }, [prefilledProduct]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Phone Number.');
      return;
    }

    setSubmitting(true);

    // 1. Submit enquiry to PHP + MySQL Backend
    try {
      await submitEnquiry(formData);
    } catch (err) {
      console.warn('Enquiry database save fallback:', err);
    }

    setSubmitting(false);

    // 2. Prepare WhatsApp link
    const lines = [
      '*RUTHRA ASSAM TEA - NEW ENQUIRY*',
      '----------------------------------------',
      `*Name:* ${formData.name}`,
      `*Phone:* ${formData.phone}`
    ];

    if (formData.email) {
      lines.push(`*Email:* ${formData.email}`);
    }

    if (formData.product) {
      lines.push(`*Product:* ${formData.product}`);
    }

    lines.push('');
    lines.push('*Message:*');
    lines.push(formData.message || 'I am interested in Ruthra Assam Tea.');
    lines.push('----------------------------------------');
    lines.push('_Sent via Ruthra Assam Tea Website_');

    const messageText = lines.join('\n');
    const url = `https://wa.me/919659784836?text=${encodeURIComponent(messageText)}`;
    setWhatsappLink(url);

    // Automatically open WhatsApp in new window/tab
    window.open(url, '_blank');

    // Show modal feedback
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      product: '',
      message: ''
    });
  };

  return (
    <main>
      {/* Header Banner */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>
            Have questions about Ruthra Assam Tea or trade enquiries? Reach out to Ruthra Enterprises today.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-padding container">
        <div className="contact-grid">
          {/* Contact Details Cards */}
          <div>
            <SectionTitle 
              label="REACH OUT DIRECTLY"
              title="Ruthra Enterprises"
              subtitle="We are happy to assist with product information, retail options, and bulk trade orders."
              centered={false}
            />

            <div className="contact-card">
              <div className="contact-card-icon">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="contact-card-title">Registered Office Address</h3>
                <p className="contact-card-text">
                  <strong>RUTHRA ENTERPRISES</strong><br />
                  1/31, Uthukuli Road, Chengapalli,<br />
                  Uthukuli Block, Tirupur - 638812,<br />
                  Tamil Nadu, India
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <FaPhoneAlt />
              </div>
              <div>
                <h3 className="contact-card-title">Customer Care & Support</h3>
                <p className="contact-card-text">
                  <strong>+91 96597 84836</strong> (WhatsApp Enquiry)<br />
                  +91 79048 87077
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="contact-card-title">Email Us</h3>
                <p className="contact-card-text">
                  ruthratea@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp Enquiry Form */}
          <div className="contact-form-box">
            <h3 className="contact-form-title">Send Us An Enquiry</h3>
            <p className="contact-form-subtitle">Fill in your details below to send an enquiry directly to our WhatsApp (+91 96597 84836).</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Your Name *</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number *</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  className="form-control"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {prefilledProduct && (
                <div className="form-group">
                  <label className="form-label">Enquiring For Product</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={formData.product}
                    readOnly
                    style={{ backgroundColor: 'var(--color-bg-light)', fontWeight: 600 }}
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="message">Your Message / Enquiry</label>
                <textarea 
                  id="message"
                  name="message"
                  className="form-control"
                  placeholder="Tell us about your requirement..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-gold btn-full" 
                disabled={submitting}
                style={{ padding: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}
              >
                <FaWhatsapp size={20} />
                <span>{submitting ? 'Submitting Enquiry...' : 'Send Enquiry via WhatsApp'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <FaCheckCircle className="modal-icon" />
            <h3 className="modal-title">Opening WhatsApp...</h3>
            <p className="modal-desc">
              Thank you, <strong>{formData.name}</strong>! Your enquiry details have been saved to our system. Click the button below to complete sending via WhatsApp to <strong>+91 96597 84836</strong>.
            </p>

            {whatsappLink && (
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-gold btn-full"
                style={{ marginBottom: '0.75rem', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <FaWhatsapp size={18} />
                <span>Open WhatsApp Now</span>
              </a>
            )}

            <button className="btn btn-secondary btn-full" onClick={closeModal}>
              <span>Close</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
