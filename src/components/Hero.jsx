import React from 'react';

export default function Hero() {
  return (
    <section className="hero-section" aria-label="Hero">
      <div className="hero-bg">
        <img src="/images/hero-bg.jpg" alt="Pest Control Services in Mumbai" 
          width="1920" height="700" loading="eager" fetchpriority="high"
          onError={(e) => e.target.style.display='none'} />
        <div className="hero-overlay"></div>
      </div>
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-tagline">⭐ India's Most Trusted Pest Control Company</p>
          <h1 className="hero-title">Mumbai&#39;s #1 Pest Control Service</h1>
          <p className="hero-subtitle">Professional, Safe &amp; Guaranteed Pest Elimination for Your Home &amp; Business</p>
          
          <div className="hero-badges">
            <span className="badge">✅ 100% Safe & Odourless</span>
            <span className="badge">✅ Same-Day Service</span>
            <span className="badge">✅ 3-Month Guarantee</span>
            <span className="badge">✅ Government Certified</span>
          </div>

          <div className="hero-cta-group">
            <a href="tel:+919453394533" className="btn btn-primary btn-lg">
              📞 Call Now: +91 94533 94533
            </a>
            <a href="#contact-form" className="btn btn-outline-white btn-lg">
              📋 Get Free Quote
            </a>
            <a href="https://wa.me/919453394533" rel="nofollow noreferrer" 
              className="btn btn-whatsapp btn-lg" target="_blank">
              💬 WhatsApp Us
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <strong>10+</strong>
              <span>Years Experience</span>
            </div>
            <div className="stat">
              <strong>50,000+</strong>
              <span>Happy Customers</span>
            </div>
            <div className="stat">
              <strong>16</strong>
              <span>Pest Services</span>
            </div>
            <div className="stat">
              <strong>55+</strong>
              <span>Cities Served</span>
            </div>
          </div>
        </div>

        <div className="hero-form-box" id="contact-form">
          <h2 className="form-box-title">Get Free Inspection</h2>
          <p className="form-box-sub">Response within 30 minutes!</p>
          
          <form className="contact-form contact-form--compact" action="/contact" method="POST" noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name-hero">Full Name *</label>
                <input type="text" id="name-hero" name="name" 
                  placeholder="Your Full Name" required autoComplete="name"
                  aria-required="true" />
              </div>
              <div className="form-group">
                <label htmlFor="phone-hero">Phone Number *</label>
                <input type="tel" id="phone-hero" name="phone" 
                  placeholder="+91 94533 94533" required autoComplete="tel"
                  pattern="[0-9]{10}" aria-required="true" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email-hero">Email Address</label>
                <input type="email" id="email-hero" name="email" 
                  placeholder="you@example.com" autoComplete="email" />
              </div>
              <div className="form-group">
                <label htmlFor="service-hero">Select Service *</label>
                <select id="service-hero" name="service" required aria-required="true">
                  <option value="">Choose a Service</option>
                  <option value="cockroach-control">🪳 Cockroach Control</option>
                  <option value="termite-control">🐛 Termite Control</option>
                  <option value="mosquito-control">🦟 Mosquito Control</option>
                  <option value="rodent-control">🐀 Rodent Control</option>
                  <option value="bed-bug-control">🛏️ Bed Bug Control</option>
                  <option value="ant-control">🐜 Ant Control</option>
                  <option value="fly-control">🪰 Fly Control</option>
                  <option value="lizard-control">🦎 Lizard Control</option>
                  <option value="spider-control">🕷️ Spider Control</option>
                  <option value="wasp-bee-control">🐝 Wasp &amp; Bee Control</option>
                  <option value="wood-borer-control">🪵 Wood Borer Control</option>
                  <option value="bird-control">🐦 Bird Control</option>
                  <option value="snake-control">🐍 Snake Control</option>
                  <option value="silverfish-control">🐟 Silverfish Control</option>
                  <option value="stored-product-pest-control">🌾 Stored Product Pest Control</option>
                  <option value="dog-tick-control">🐕 Dog Tick Control</option>
                  <option value="eco-friendly-pest-control">🌿 Eco-Friendly Pest Control</option>
                  <option value="herbal-pest-control">🌱 Herbal Pest Control</option>
                  <option value="general-pest-control">🏠 General Pest Control</option>
                  <option value="general">General Pest Inspection</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="city-hero">Your City *</label>
              <input type="text" id="city-hero" name="city" 
                placeholder="Enter your city" required aria-required="true" />
            </div>
            
            <button type="submit" className="btn btn-primary btn-submit full-width">
              🚀 Get Free Inspection Now
            </button>
            <p className="form-disclaimer">
              🔒 Your information is safe. We never share your data.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
