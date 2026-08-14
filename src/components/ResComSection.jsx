import React from 'react';
import { Link } from '@tanstack/react-router';

export default function ResComSection() {
  return (
    <section className="res-com-section" aria-label="Residential and Commercial Pest Control">
      <div className="res-com-bg-pattern"></div>
      <div className="container">
        <div className="section-header text-center">
          <p className="section-tag">Our Expertise</p>
          <h2 className="section-title">Residential & Commercial Pest Control in Mumbai</h2>
          <p className="section-desc">Tailored pest management solutions for every need – from cozy family homes to large commercial establishments.</p>
        </div>

        <div className="res-com-grid">
          {/* Residential Card */}
          <div className="res-com-card res-com-card--home">
            <div className="res-com-img-wrap">
              <img src="/images/residential-pest-control.png" alt="Residential Pest Control in Mumbai" width="600" height="420" loading="lazy" onError={(e) => e.target.style.display='none'} />
              <div className="res-com-img-overlay">
                <span className="res-com-badge">🏠 For Your Home</span>
              </div>
            </div>
            <div className="res-com-body">
              <div className="res-com-header-row">
                <div className="res-com-icon-wrap res-com-icon-wrap--home">🏠</div>
                <div>
                  <h3 className="res-com-title">Residential Pest Control</h3>
                  <p className="res-com-subtitle">Safe &amp; Effective for Every Home</p>
                </div>
              </div>
              <p className="res-com-desc">Protect your home and family with our targeted, eco-friendly pest treatments. Covering apartments, villas, bungalows &amp; societies in Mumbai.</p>
              <div className="res-com-features">
                <div className="res-com-feature">
                  <span className="rcf-icon">🧒</span><span>Safe for children &amp; pets</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">🌿</span><span>Odourless eco-friendly treatments</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">📋</span><span>Annual Maintenance Contracts (AMC)</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">⚡</span><span>Same-day service available</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">🛡️</span><span>3-month service guarantee</span>
                </div>
              </div>
              <div className="res-com-footer">
                <Link to="/contact" className="btn btn-primary btn-lg">Get Free Home Inspection →</Link>
                <div className="res-com-stat"><strong>50,000+</strong><span>Homes Protected</span></div>
              </div>
            </div>
          </div>

          {/* Commercial Card */}
          <div className="res-com-card res-com-card--biz">
            <div className="res-com-img-wrap">
              <img src="/images/commercial-pest-control.png" alt="Commercial Pest Control in Mumbai" width="600" height="420" loading="lazy" onError={(e) => e.target.style.display='none'} />
              <div className="res-com-img-overlay">
                <span className="res-com-badge res-com-badge--biz">🏢 For Your Business</span>
              </div>
            </div>
            <div className="res-com-body">
              <div className="res-com-header-row">
                <div className="res-com-icon-wrap res-com-icon-wrap--biz">🏢</div>
                <div>
                  <h3 className="res-com-title">Commercial Pest Control</h3>
                  <p className="res-com-subtitle">Industry-Grade Business Solutions</p>
                </div>
              </div>
              <p className="res-com-desc">Keep your business pest-free &amp; compliant. We serve offices, restaurants, hotels, hospitals, warehouses &amp; factories in Mumbai.</p>
              <div className="res-com-features">
                <div className="res-com-feature">
                  <span className="rcf-icon">✅</span><span>FSSAI &amp; regulatory compliant</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">🌙</span><span>After-hours scheduled service</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">📊</span><span>Detailed digital service reports</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">👨‍💼</span><span>Dedicated account manager</span>
                </div>
                <div className="res-com-feature">
                  <span className="rcf-icon">🏆</span><span>Trusted by 500+ businesses</span>
                </div>
              </div>
              <div className="res-com-footer">
                <Link to="/contact" className="btn btn-secondary btn-lg">Get Business Quote →</Link>
                <div className="res-com-stat"><strong>500+</strong><span>Businesses Served</span></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
