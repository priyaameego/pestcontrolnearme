import React, { useState, useEffect } from 'react';
import { Link } from '@tanstack/react-router';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="site-footer" role="contentinfo">
        <div className="footer-top">
          <div className="container footer-top-inner">
            {/* Brand */}
            <div className="footer-col footer-brand">
              <Link to="/" className="footer-logo" aria-label="PestControlNearMe Home">
                <img 
                  src="/images/logo.png" 
                  alt="PestControlNearMe Logo" 
                  width="160" 
                  height="54" 
                  loading="lazy"
                  onError={(e) => { e.target.style.display='none'; e.target.nextElementSibling.style.display='flex'; }}
                />
                <span className="logo-fallback footer-logo-text" style={{ display: 'none' }}>
                  🛡️ PestControl<span>NearMe</span>
                </span>
              </Link>
              <p className="footer-brand-desc">India's most trusted pest control company. Serving 55+ cities with professional, eco-friendly pest management since 2014.</p>
              <div className="footer-contact-details">
                <a href="tel:+919453394533" className="footer-contact-link">📞 +91 94533 94533</a>
                <a href="tel:+919453394533" className="footer-contact-link">📞 +91 94533 94533</a>
                <a href="mailto:jitendra.gupta700@gmail.com" className="footer-contact-link">✉️ jitendra.gupta700@gmail.com</a>
                <p className="footer-hours">⏰ Mon–Sun: 6:00 AM – 10:00 PM</p>
              </div>
              <div className="footer-social">
                <a href="#" aria-label="Facebook" rel="noopener noreferrer">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" aria-label="Instagram" rel="noopener noreferrer">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" aria-label="YouTube" rel="noopener noreferrer">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="https://wa.me/919453394533" aria-label="WhatsApp" rel="noopener noreferrer" target="_blank">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>

            {/* Services Links */}
            <div className="footer-col">
              <h3 className="footer-col-title">Our Services</h3>
              <ul className="footer-links">
                <li><Link to="/services/cockroach-control">🪳 Cockroach Control</Link></li>
                <li><Link to="/services/termite-control">🐛 Termite Control</Link></li>
                <li><Link to="/services/mosquito-control">🦟 Mosquito Control</Link></li>
                <li><Link to="/services/rodent-control">🐀 Rodent Control</Link></li>
                <li><Link to="/services/bed-bug-control">🛏️ Bed Bug Control</Link></li>
                <li><Link to="/services/ant-control">🐜 Ant Control</Link></li>
                <li><Link to="/services/fly-control">🪰 Fly Control</Link></li>
                <li><Link to="/services/lizard-control">🦎 Lizard Control</Link></li>
                <li><Link to="/services/spider-control">🕷️ Spider Control</Link></li>
                <li><Link to="/services/wasp-bee-control">🐝 Wasp &amp; Bee Control</Link></li>
                <li><Link to="/services/wood-borer-control">🪵 Wood Borer Control</Link></li>
                <li><Link to="/services/bird-control">🐦 Bird Control</Link></li>
                <li><Link to="/services/snake-control">🐍 Snake Control</Link></li>
                <li><Link to="/services/silverfish-control">🐟 Silverfish Control</Link></li>
                <li><Link to="/services/stored-product-pest-control">🌾 Stored Product Pest Control</Link></li>
                <li><Link to="/services/dog-tick-control">🐕 Dog Tick Control</Link></li>
                <li><Link to="/services/eco-friendly-pest-control">🌿 Eco-Friendly Pest Control</Link></li>
                <li><Link to="/services/herbal-pest-control">🌱 Herbal Pest Control</Link></li>
                <li><Link to="/services/general-pest-control">🏠 General Pest Control</Link></li>
              </ul>
            </div>

            {/* Location Links */}
            <div className="footer-col">
              <h3 className="footer-col-title">Top Locations</h3>
              <ul className="footer-links">
                <li><Link to="/pest-control-in/mumbai">📍 Pest Control in Mumbai</Link></li>
                <li><Link to="/pest-control-in/delhi">📍 Pest Control in Delhi</Link></li>
                <li><Link to="/pest-control-in/bangalore">📍 Pest Control in Bangalore</Link></li>
                <li><Link to="/pest-control-in/hyderabad">📍 Pest Control in Hyderabad</Link></li>
                <li><Link to="/pest-control-in/chennai">📍 Pest Control in Chennai</Link></li>
                <li><Link to="/pest-control-in/kolkata">📍 Pest Control in Kolkata</Link></li>
                <li><Link to="/pest-control-in/pune">📍 Pest Control in Pune</Link></li>
                <li><Link to="/pest-control-in/ahmedabad">📍 Pest Control in Ahmedabad</Link></li>
                <li><Link to="/pest-control-in/jaipur">📍 Pest Control in Jaipur</Link></li>
                <li><Link to="/pest-control-in/lucknow">📍 Pest Control in Lucknow</Link></li>
                <li><Link to="/pest-control-in/kanpur">📍 Pest Control in Kanpur</Link></li>
                <li><Link to="/pest-control-in/nagpur">📍 Pest Control in Nagpur</Link></li>
                <li><Link to="/pest-control-in/indore">📍 Pest Control in Indore</Link></li>
                <li><Link to="/pest-control-in/thane">📍 Pest Control in Thane</Link></li>
                <li><Link to="/pest-control-in/bhopal">📍 Pest Control in Bhopal</Link></li>
                <li><Link to="/locations">→ View All Locations</Link></li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="footer-col">
              <h3 className="footer-col-title">Company</h3>
              <ul className="footer-links">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">All Services</Link></li>
                <li><Link to="/locations">All Locations</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
                <li><a href="/sitemap.xml">XML Sitemap</a></li>
              </ul>
              <div className="footer-certifications mt-3">
                <h4>Certifications</h4>
                <div className="cert-badges">
                  <span className="cert-b">🏅 ISO 9001:2015</span>
                  <span className="cert-b">✅ CIB Registered</span>
                  <span className="cert-b">🔬 HACCP Certified</span>
                  <span className="cert-b">🌿 Eco-Friendly</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p className="footer-copy">
              © 2026 PestControlNearMe. All rights reserved. 
              Professional pest control services across India.
            </p>
            <p className="footer-seo-credit">
              <a href="https://mydigitalcrown.in/search-engine-optimisation.html" target="_blank" rel="noopener noreferrer" title="SEO Services in Mumbai">SEO Services by MyDigitalCrown</a>
            </p>
            <p className="footer-disclaimer">
              Licensed pest control operators | All chemicals are WHO & CIB approved
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919453394533?text=Hi%2C%20I%20need%20pest%20control%20services" 
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg width="32" height="32" fill="white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
        <span>Chat on WhatsApp</span>
      </a>

      {/* Back to Top */}
      <button 
        className="back-to-top" 
        id="back-to-top" 
        aria-label="Back to top" 
        onClick={scrollToTop}
        style={{ display: showScrollTop ? 'flex' : 'none' }}
      >
        ↑
      </button>
    </>
  );
}
