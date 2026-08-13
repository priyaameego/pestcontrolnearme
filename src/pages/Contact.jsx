import React, { useEffect } from 'react';
import MapSection from '../components/MapSection';
import CtaSection from '../components/CtaSection';

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us | PestControlNearMe";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Contact Hero */}
      <section style={{ background: 'linear-gradient(90deg, #0369a1 0%, #0ea5e9 100%)', padding: '60px 0' }}>
        <div className="container text-center" style={{ position: 'relative', zIndex: 10 }}>
          <p style={{ color: '#fff', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
            <span style={{ marginRight: '8px' }}>📞</span> CONTACT US – FREE INSPECTION
          </p>
          <h1 style={{ fontSize: '3rem', fontFamily: '"Lora", serif', fontWeight: '700', marginBottom: '1.5rem', color: '#fff', lineHeight: '1.2' }}>
            Contact Us - Free Pest<br/>Inspection
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#f0f9ff', marginBottom: '2rem' }}>
            Get a Free Quote Within 30 Minutes – Same Day Service Available
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="tel:+919453394533" className="btn" style={{ backgroundColor: '#0ea5e9', color: '#fff', padding: '12px 24px', fontSize: '16px', fontWeight: '600', borderRadius: '6px', textDecoration: 'none', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
              📞 +91 94533 94533
            </a>
            <a href="https://wa.me/919453394533" target="_blank" rel="noopener noreferrer" className="btn" style={{ backgroundColor: '#22c55e', color: '#fff', padding: '12px 24px', fontSize: '16px', fontWeight: '600', borderRadius: '6px', textDecoration: 'none', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="contact-page section-pad bg-light">
        <div className="container">
          <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="contact-info" style={{ padding: '2rem', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
              <h3>Contact Information</h3>
              <p style={{ marginTop: '1rem' }}><strong>Phone:</strong> <a href="tel:+919453394533">+91 94533 94533</a></p>
              <p><strong>Email:</strong> <a href="mailto:jitendra.gupta700@gmail.com">jitendra.gupta700@gmail.com</a></p>
              <p><strong>Hours:</strong> Mon - Sun: 6:00 AM – 10:00 PM</p>
              <p><strong>Address:</strong> Mumbai, Maharashtra, India</p>
            </div>
            <div className="contact-form-box" style={{ padding: '2rem', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
              <h3>Send us a Message</h3>
              <form action="/contact" method="POST" style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input type="text" name="name" placeholder="Your Name" required className="form-control" style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
                <input type="tel" name="phone" placeholder="Your Phone Number" required className="form-control" style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
                <input type="email" name="email" placeholder="Your Email" className="form-control" style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
                <textarea name="message" placeholder="How can we help?" rows="4" className="form-control" style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }}></textarea>
                <button type="submit" className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <MapSection />
      <CtaSection />
    </main>
  );
}
