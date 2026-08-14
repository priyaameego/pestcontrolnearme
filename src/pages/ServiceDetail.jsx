import React, { useEffect } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import ProcessSection from '../components/ProcessSection';
import CtaSection from '../components/CtaSection';
import FaqSection from '../components/FaqSection';
import ReviewsSection from '../components/ReviewsSection';

export default function ServiceDetail() {
  const { id } = useParams({ strict: false });

  // Basic title formatting from slug
  const title = id ? id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Service Detail';

  useEffect(() => {
    document.title = `${title} in Mumbai | PestControlNearMe`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <main>
      {/* Service Hero */}
      <section style={{ background: 'linear-gradient(90deg, #0369a1 0%, #0ea5e9 100%)', padding: '60px 0' }}>
        <div className="container text-center" style={{ position: 'relative', zIndex: 10 }}>
          <p style={{ color: '#fff', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
            <span style={{ marginRight: '8px', color: '#fbbf24' }}>★</span> Professional Pest Management
          </p>
          <h1 style={{ fontSize: '3rem', fontFamily: '"Lora", serif', fontWeight: '700', marginBottom: '1.5rem', color: '#fff', lineHeight: '1.2' }}>
            {title}
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#f0f9ff', marginBottom: '2rem' }}>
            Safe, Effective and Guaranteed {title} Services in Mumbai.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="tel:+919453394533" className="btn" style={{ backgroundColor: '#0ea5e9', color: '#fff', padding: '12px 24px', fontSize: '16px', fontWeight: '600', borderRadius: '6px', textDecoration: 'none', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
              📞 Call Now: +91 94533 94533
            </a>
            <Link to="/contact" className="btn" style={{ backgroundColor: 'transparent', color: '#fff', padding: '12px 24px', fontSize: '16px', fontWeight: '600', borderRadius: '6px', textDecoration: 'none', border: '1px solid #fff', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              📋 Get Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Content Area */}
      <section className="section-pad">
        <div className="container">
          <div className="content-grid">
            <div className="content-main">
              <h2>Expert {title} Solutions</h2>
              <p>At PestControlNearMe, we offer specialized {title.toLowerCase()} tailored to your specific needs. Our trained technicians use advanced methods and eco-friendly products to ensure complete eradication of pests while keeping your family and pets safe.</p>
              
              <h3>Why Choose Our {title}?</h3>
              <ul>
                <li><strong>Thorough Inspection:</strong> We identify the root cause of the infestation.</li>
                <li><strong>Customized Treatment:</strong> Targeted approach for maximum effectiveness.</li>
                <li><strong>Safe Chemicals:</strong> WHO and CIB approved products only.</li>
                <li><strong>Long-lasting Results:</strong> We focus on prevention, not just elimination.</li>
              </ul>
              
              <h3>Service Guarantee</h3>
              <p>We stand behind our work with a comprehensive 3-month guarantee. If the pests return, so do we—at no additional cost to you.</p>
            </div>
            
            <div className="content-sidebar">
              <div className="quick-contact-box">
                <h3>Book {title}</h3>
                <a href="tel:+919453394533" className="btn btn-primary full-width mb-2">📞 +91 94533 94533</a>
                <Link to="/contact" className="btn btn-secondary full-width">📋 Request Inspection</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessSection />
      <CtaSection />
      <FaqSection />
      <ReviewsSection />
    </main>
  );
}
