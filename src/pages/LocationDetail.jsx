import React, { useEffect } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import ServicesSection from '../components/ServicesSection';
import MapSection from '../components/MapSection';
import CtaSection from '../components/CtaSection';
import ProcessSection from '../components/ProcessSection';
import ReviewsSection from '../components/ReviewsSection';

export default function LocationDetail() {
  const { city } = useParams({ strict: false });

  // Basic title formatting from slug
  const cityName = city ? city.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Your City';

  useEffect(() => {
    document.title = `Pest Control Services in ${cityName} | PestControlNearMe`;
    window.scrollTo(0, 0);
  }, [cityName]);

  return (
    <main>
      {/* Location Hero */}
      <section style={{ background: 'linear-gradient(90deg, #0369a1 0%, #0ea5e9 100%)', padding: '60px 0' }}>
        <div className="container text-center" style={{ position: 'relative', zIndex: 10 }}>
          <p style={{ color: '#fff', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
            <span style={{ marginRight: '8px', color: '#fbbf24' }}>★</span> #1 RATED PEST CONTROL COMPANY
          </p>
          <h1 style={{ fontSize: '3rem', fontFamily: '"Lora", serif', fontWeight: '700', marginBottom: '1.5rem', color: '#fff', lineHeight: '1.2' }}>
            Pest Control Services in {cityName}
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#f0f9ff', marginBottom: '2rem' }}>
            Professional, Safe & Guaranteed Pest Elimination for Homes & Businesses in {cityName}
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
              <h2>Expert Pest Control in {cityName}</h2>
              <p>Looking for reliable pest control in {cityName}? PestControlNearMe offers comprehensive pest management solutions tailored for the specific pest challenges faced by residents and businesses in {cityName}.</p>
              
              <h3>Why {cityName} Trusts Us</h3>
              <ul>
                <li><strong>Local Expertise:</strong> Our technicians know the specific pest problems in {cityName}.</li>
                <li><strong>Fast Response:</strong> We offer same-day service across all major areas in {cityName}.</li>
                <li><strong>Safe Treatments:</strong> We use eco-friendly and WHO-approved chemicals.</li>
                <li><strong>Guaranteed Results:</strong> Every service comes with a 3-month guarantee.</li>
              </ul>
            </div>
            
            <div className="content-sidebar">
              <div className="quick-contact-box">
                <h3>Book in {cityName}</h3>
                <a href="tel:+919453394533" className="btn btn-primary full-width mb-2">📞 +91 94533 94533</a>
                <Link to="/contact" className="btn btn-secondary full-width">📋 Request Inspection</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />
      <ProcessSection />
      <ReviewsSection />
      <MapSection />
      <CtaSection />
    </main>
  );
}
