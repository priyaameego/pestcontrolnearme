import React from 'react';
import { Link } from '@tanstack/react-router';

export default function AboutSection() {
  return (
    <section className="about-section section-pad" aria-label="About Us">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-col">
            <div className="about-image-wrap">
              <img src="/images/about.png" 
                alt="Professional pest control team in Mumbai"
                width="580" height="440" loading="lazy"
                onError={(e) => e.target.style.display='none'} />
              <div className="about-badge-float">
                <div className="float-badge">
                  <span className="badge-num">10+</span>
                  <span className="badge-label">Years of Trusted Service</span>
                </div>
              </div>
            </div>
            <div className="about-certifications">
              <span className="cert-tag">🏅 ISO Certified</span>
              <span className="cert-tag">✅ Govt. Approved</span>
              <span className="cert-tag">🔬 CIB Registered</span>
              <span className="cert-tag">⭐ 4.9 / 5 Rating</span>
            </div>
          </div>
          <div className="about-content-col">
            <p className="section-tag">About Us</p>
            <h2 className="section-title">India's Most Trusted Pest Control Since 2014</h2>
            <p className="about-text">
              PestControlNearMe is India's leading professional pest management company, headquartered in Mumbai with service operations across 55+ cities. 
              For over a decade, we have protected homes, offices, restaurants, hospitals, and industrial facilities from all types of pest infestations.
            </p>
            <p className="about-text">
              Our team of 200+ certified pest control technicians uses the latest eco-friendly products and advanced pest management techniques approved by the Central Insecticides Board (CIB) and government authorities.
            </p>
            <div className="about-features">
              <div className="feature-item">
                <span className="feature-icon">🏆</span>
                <div>
                  <strong>Award-Winning Service</strong>
                  <p>Recognized as Best Pest Control Service Provider in Maharashtra 2023.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔬</span>
                <div>
                  <strong>Scientific Approach</strong>
                  <p>IPM (Integrated Pest Management) methodology for long-lasting results.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🌿</span>
                <div>
                  <strong>Eco-Friendly Products</strong>
                  <p>WHO-approved, low-toxicity chemicals safe for children, pets and the environment.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🛡️</span>
                <div>
                  <strong>Service Guarantee</strong>
                  <p>We back every service with a 3-month guarantee – free re-treatment if needed.</p>
                </div>
              </div>
            </div>
            <Link to="/about" className="btn btn-primary">Learn More About Us →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
