import React from 'react';

export default function ProcessSection() {
  return (
    <section className="process-section section-pad">
      <div className="container">
        <div className="section-header text-center">
          <p className="section-tag">Our Process</p>
          <h2 className="section-title">How Our Pest Control Works</h2>
          <p className="section-desc">A simple, transparent 4-step process to make your property pest-free.</p>
        </div>
        <div className="process-steps">
          <div className="process-step">
            <div className="step-number">1</div>
            <div className="step-icon">📞</div>
            <h3 className="step-title">Book Appointment</h3>
            <p className="step-desc">Call us or fill our online form. Get a free consultation and instant quote within 30 minutes.</p>
          </div>
          <div className="process-step">
            <div className="step-number">2</div>
            <div className="step-icon">🔍</div>
            <h3 className="step-title">Free Inspection</h3>
            <p className="step-desc">Our certified technician visits your property for a thorough pest inspection and risk assessment.</p>
          </div>
          <div className="process-step">
            <div className="step-number">3</div>
            <div className="step-icon">🔬</div>
            <h3 className="step-title">Professional Treatment</h3>
            <p className="step-desc">We apply targeted, eco-friendly treatments using advanced pest management techniques.</p>
          </div>
          <div className="process-step">
            <div className="step-number">4</div>
            <div className="step-icon">🛡️</div>
            <h3 className="step-title">3-Month Guarantee</h3>
            <p className="step-desc">Enjoy pest-free living backed by our 3-month service guarantee. We return if pests do!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
