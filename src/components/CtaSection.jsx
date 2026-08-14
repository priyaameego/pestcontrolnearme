import React from 'react';
import { Link } from '@tanstack/react-router';

export default function CtaSection() {
  return (
    <section className="cta-section cta-section--primary" aria-label="Call to Action">
      <div className="container cta-inner">
        <div className="cta-text">
          <h2 className="cta-title">Get Pest-Free Today in Mumbai!</h2>
          <p className="cta-desc">Call India's most trusted pest control company. Free inspection, instant quote, same-day service available.</p>
          <div className="cta-guarantees">
            <span>🛡️ 3-Month Guarantee</span>
            <span>⚡ Same-Day Service</span>
            <span>💰 Best Price Promise</span>
            <span>🔬 Certified Technicians</span>
          </div>
        </div>
        <div className="cta-actions">
          <a href="tel:+919453394533" className="btn btn-white btn-lg">📞 Call Now: +91 94533 94533</a>
          <Link to="/contact" className="btn btn-outline-white btn-lg">📋 Get Free Quote</Link>
          <a href="https://wa.me/919453394533" rel="nofollow noreferrer" className="btn btn-whatsapp btn-lg" target="_blank">💬 WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
