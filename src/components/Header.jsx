import React, { useState } from 'react';
import { Link } from '@tanstack/react-router';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="site-header" id="site-header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <a href="tel:+919453394533">📞 +91 94533 94533</a>
            <a href="mailto:jitendra.gupta700@gmail.com">✉️ jitendra.gupta700@gmail.com</a>
          </div>
          <div className="top-bar-right">
            <span>⏰ Mon–Sun: 6:00 AM – 10:00 PM</span>
            <Link to="/contact" className="top-cta-btn">Free Inspection</Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="main-nav" role="navigation" aria-label="Main Navigation">
        <div className="container nav-inner">
          {/* Logo */}
          <Link to="/" className="logo" aria-label="PestControlNearMe Home">
            <img 
              src="/images/logo.png" 
              alt="PestControlNearMe Logo" 
              width="180" 
              height="60" 
              loading="eager"
              onError={(e) => { e.target.style.display='none'; e.target.nextElementSibling.style.display='flex'; }}
            />
            <span className="logo-fallback" style={{ display: 'none' }}>
              <span className="logo-icon">🛡️</span>
              <span className="logo-text">PestControl<span>NearMe</span></span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="nav-links" role="menubar">
            <li role="none">
              <Link to="/" activeProps={{ className: 'active' }} role="menuitem">Home</Link>
            </li>
            <li role="none" className="has-dropdown">
              <Link to="/services" activeProps={{ className: 'active' }} role="menuitem">
                Services <span className="dropdown-arrow">▾</span>
              </Link>
              <ul className="dropdown" role="menu">
                <li role="none"><Link to="/services/cockroach-control" role="menuitem">🪳 Cockroach Control</Link></li>
                <li role="none"><Link to="/services/termite-control" role="menuitem">🐛 Termite Control</Link></li>
                <li role="none"><Link to="/services/mosquito-control" role="menuitem">🦟 Mosquito Control</Link></li>
                <li role="none"><Link to="/services/rodent-control" role="menuitem">🐀 Rodent Control</Link></li>
                <li role="none"><Link to="/services/bed-bug-control" role="menuitem">🛏️ Bed Bug Control</Link></li>
                <li role="none"><Link to="/services/ant-control" role="menuitem">🐜 Ant Control</Link></li>
                <li role="none"><Link to="/services/fly-control" role="menuitem">🪰 Fly Control</Link></li>
                <li role="none"><Link to="/services/lizard-control" role="menuitem">🦎 Lizard Control</Link></li>
                <li className="dropdown-divider" role="none"></li>
                <li role="none"><Link to="/services" className="view-all" role="menuitem">View All 19 Services →</Link></li>
              </ul>
            </li>
            <li role="none" className="has-dropdown">
              <Link to="/locations" activeProps={{ className: 'active' }} role="menuitem">
                Locations <span className="dropdown-arrow">▾</span>
              </Link>
              <ul className="dropdown dropdown-locations" role="menu">
                <li role="none"><Link to="/pest-control-in/mumbai" role="menuitem">📍 Mumbai</Link></li>
                <li role="none"><Link to="/pest-control-in/delhi" role="menuitem">📍 Delhi</Link></li>
                <li role="none"><Link to="/pest-control-in/bangalore" role="menuitem">📍 Bangalore</Link></li>
                <li role="none"><Link to="/pest-control-in/hyderabad" role="menuitem">📍 Hyderabad</Link></li>
                <li role="none"><Link to="/pest-control-in/chennai" role="menuitem">📍 Chennai</Link></li>
                <li role="none"><Link to="/pest-control-in/kolkata" role="menuitem">📍 Kolkata</Link></li>
                <li role="none"><Link to="/pest-control-in/pune" role="menuitem">📍 Pune</Link></li>
                <li role="none"><Link to="/pest-control-in/ahmedabad" role="menuitem">📍 Ahmedabad</Link></li>
                <li role="none"><Link to="/pest-control-in/jaipur" role="menuitem">📍 Jaipur</Link></li>
                <li role="none"><Link to="/pest-control-in/lucknow" role="menuitem">📍 Lucknow</Link></li>
                <li role="none"><Link to="/pest-control-in/kanpur" role="menuitem">📍 Kanpur</Link></li>
                <li role="none"><Link to="/pest-control-in/nagpur" role="menuitem">📍 Nagpur</Link></li>
                <li className="dropdown-divider" role="none"></li>
                <li role="none"><Link to="/locations" className="view-all" role="menuitem">View All 55+ Locations →</Link></li>
              </ul>
            </li>
            <li role="none"><Link to="/about" activeProps={{ className: 'active' }} role="menuitem">About</Link></li>
            <li role="none"><Link to="/contact" activeProps={{ className: 'active' }} role="menuitem">Contact</Link></li>
          </ul>

          {/* CTA Button */}
          <div className="nav-cta">
            <a href="tel:+919453394533" className="btn btn-primary nav-call-btn">📞 Call Now</a>
            <Link to="/contact" className="btn btn-secondary">Get Free Quote</Link>
          </div>

          {/* Mobile Hamburger */}
          <button 
            className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`} 
            id="hamburger" 
            aria-label="Toggle Menu" 
            aria-expanded={isMobileMenuOpen} 
            aria-controls="mobile-nav"
            onClick={toggleMobileMenu}
          >
            <span></span><span></span><span></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`} id="mobile-nav" aria-hidden={!isMobileMenuOpen}>
          <ul>
            <li><Link to="/" onClick={toggleMobileMenu}>🏠 Home</Link></li>
            <li><Link to="/services" onClick={toggleMobileMenu}>🛠️ All Services</Link></li>
            
            <li className="mobile-sub"><Link to="/services/cockroach-control" onClick={toggleMobileMenu}>🪳 Cockroach Control</Link></li>
            <li className="mobile-sub"><Link to="/services/termite-control" onClick={toggleMobileMenu}>🐛 Termite Control</Link></li>
            <li className="mobile-sub"><Link to="/services/mosquito-control" onClick={toggleMobileMenu}>🦟 Mosquito Control</Link></li>
            <li className="mobile-sub"><Link to="/services/rodent-control" onClick={toggleMobileMenu}>🐀 Rodent Control</Link></li>
            <li className="mobile-sub"><Link to="/services/bed-bug-control" onClick={toggleMobileMenu}>🛏️ Bed Bug Control</Link></li>
            <li className="mobile-sub"><Link to="/services/ant-control" onClick={toggleMobileMenu}>🐜 Ant Control</Link></li>
            <li className="mobile-sub"><Link to="/services/fly-control" onClick={toggleMobileMenu}>🪰 Fly Control</Link></li>
            <li className="mobile-sub"><Link to="/services/lizard-control" onClick={toggleMobileMenu}>🦎 Lizard Control</Link></li>
            <li className="mobile-sub"><Link to="/services/spider-control" onClick={toggleMobileMenu}>🕷️ Spider Control</Link></li>
            <li className="mobile-sub"><Link to="/services/wasp-bee-control" onClick={toggleMobileMenu}>🐝 Wasp &amp; Bee Control</Link></li>
            <li className="mobile-sub"><Link to="/services/wood-borer-control" onClick={toggleMobileMenu}>🪵 Wood Borer Control</Link></li>
            <li className="mobile-sub"><Link to="/services/bird-control" onClick={toggleMobileMenu}>🐦 Bird Control</Link></li>
            <li className="mobile-sub"><Link to="/services/snake-control" onClick={toggleMobileMenu}>🐍 Snake Control</Link></li>
            <li className="mobile-sub"><Link to="/services/silverfish-control" onClick={toggleMobileMenu}>🐟 Silverfish Control</Link></li>
            <li className="mobile-sub"><Link to="/services/stored-product-pest-control" onClick={toggleMobileMenu}>🌾 Stored Product Pest Control</Link></li>
            <li className="mobile-sub"><Link to="/services/dog-tick-control" onClick={toggleMobileMenu}>🐕 Dog Tick Control</Link></li>
            <li className="mobile-sub"><Link to="/services/eco-friendly-pest-control" onClick={toggleMobileMenu}>🌿 Eco-Friendly Pest Control</Link></li>
            <li className="mobile-sub"><Link to="/services/herbal-pest-control" onClick={toggleMobileMenu}>🌱 Herbal Pest Control</Link></li>
            <li className="mobile-sub"><Link to="/services/general-pest-control" onClick={toggleMobileMenu}>🏠 General Pest Control</Link></li>
            
            <li><Link to="/locations" onClick={toggleMobileMenu}>📍 All Locations</Link></li>
            <li><Link to="/about" onClick={toggleMobileMenu}>ℹ️ About Us</Link></li>
            <li><Link to="/contact" onClick={toggleMobileMenu}>📞 Contact Us</Link></li>
            <li className="mobile-cta"><a href="tel:+919453394533" className="btn btn-primary full-width">📞 Call Now</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
