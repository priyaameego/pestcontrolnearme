import React from 'react';

export default function MapSection() {
  return (
    <section className="map-section section-pad bg-light" aria-label="Our Location on Map">
      <div className="container">
        <div className="section-header text-center">
          <p className="section-tag">Find Us</p>
          <h2 className="section-title">Pest Control Services Near You in Mumbai</h2>
          <p className="section-desc">We serve all areas of Mumbai and surrounding regions. Find our service area on the map below.</p>
        </div>
        <div className="map-wrapper">
          <div className="map-info-bar">
            <div className="map-info-item">
              <span className="map-info-icon">📍</span>
              <div>
                <strong>Service Area</strong>
                <p>Mumbai, Maharashtra</p>
              </div>
            </div>
            <div className="map-info-item">
              <span className="map-info-icon">⏰</span>
              <div>
                <strong>Working Hours</strong>
                <p>Monday – Sunday: 6:00 AM – 10:00 PM</p>
              </div>
            </div>
            <div className="map-info-item">
              <span className="map-info-icon">📞</span>
              <div>
                <strong>Phone Numbers</strong>
                <p><a href="tel:+919453394533">+91 94533 94533</a></p>
              </div>
            </div>
            <div className="map-info-item">
              <span className="map-info-icon">✉️</span>
              <div>
                <strong>Email Address</strong>
                <p><a href="mailto:jitendra.gupta700@gmail.com">jitendra.gupta700@gmail.com</a></p>
              </div>
            </div>
          </div>
          <div className="map-embed-container">
            <iframe 
              src="https://maps.google.com/maps?q=Mumbai,Maharashtra&amp;output=embed"
              width="100%" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Pest Control Services in Mumbai – Map"
              aria-label="Map showing pest control service area in Mumbai">
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
