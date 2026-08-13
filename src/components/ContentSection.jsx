import React from 'react';

export default function ContentSection() {
  return (
    <section className="content-section section-pad bg-light" aria-label="Why Choose Us">
      <div className="container">
        <div className="content-grid">
          <div className="content-main">
            <h2 className="section-title">Professional Pest Control Services in Mumbai</h2>
            <p>PestControlNearMe is the #1 rated pest control company in Mumbai, offering comprehensive pest management solutions for residential, commercial, and industrial properties. With over a decade of experience, our certified technicians eliminate all types of pests using the most advanced and eco-friendly methods.</p>
            
            <h3>Why Pest Control is Essential in Mumbai?</h3>
            <p>The climate in Mumbai creates ideal breeding conditions for numerous pests including cockroaches, mosquitoes, rodents, and termites. Regular professional pest control is not just a matter of comfort – it is essential for the health and safety of your family, and the protection of your property investment.</p>
            
            <h3>Our Approach to Pest Control</h3>
            <p>We follow an Integrated Pest Management (IPM) approach that combines:</p>
            <ul>
              <li><strong>Inspection:</strong> Thorough assessment of infestation extent and pest species</li>
              <li><strong>Identification:</strong> Accurate pest identification for targeted treatment</li>
              <li><strong>Treatment:</strong> Science-backed, environmentally responsible treatments</li>
              <li><strong>Prevention:</strong> Exclusion and proofing measures to prevent re-infestation</li>
              <li><strong>Monitoring:</strong> Follow-up visits to ensure complete control</li>
            </ul>

            <h3>Our Service Guarantee</h3>
            <p>Every service we provide comes with a 3-month service guarantee. If pests return within the guarantee period, we will re-treat your property at absolutely no extra cost. Your satisfaction and peace of mind is our top priority.</p>
          </div>
          <div className="content-sidebar">
            <div className="why-choose-box">
              <h3>Why Choose PestControlNearMe?</h3>
              <ul className="why-list">
                <li><span>🏅</span> 10+ Years Industry Experience</li>
                <li><span>👨‍🔬</span> 200+ Certified Technicians</li>
                <li><span>🌿</span> Eco-Friendly Products</li>
                <li><span>📋</span> Government Approved & Licensed</li>
                <li><span>⚡</span> Same-Day Service Available</li>
                <li><span>🛡️</span> 3-Month Service Guarantee</li>
                <li><span>💰</span> Competitive & Transparent Pricing</li>
                <li><span>📞</span> 24/7 Customer Support</li>
                <li><span>⭐</span> 4.9 / 5 Average Rating</li>
                <li><span>🔄</span> 50,000+ Happy Customers</li>
              </ul>
            </div>
            <div className="quick-contact-box">
              <h3>Quick Contact</h3>
              <a href="tel:+919453394533" className="btn btn-primary full-width mb-2">📞 +91 94533 94533</a>
              <a href="tel:+919453394533" className="btn btn-outline full-width mb-2">📞 +91 94533 94533</a>
              <a href="/contact" className="btn btn-secondary full-width">📋 Get Free Quote</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
