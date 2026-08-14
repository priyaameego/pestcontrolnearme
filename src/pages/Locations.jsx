import React, { useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import CtaSection from '../components/CtaSection';
import FaqSection from '../components/FaqSection';

const locations = [
  { name: 'Mumbai', state: 'Maharashtra', slug: 'mumbai' },
  { name: 'Delhi', state: 'Delhi NCR', slug: 'delhi' },
  { name: 'Bangalore', state: 'Karnataka', slug: 'bangalore' },
  { name: 'Hyderabad', state: 'Telangana', slug: 'hyderabad' },
  { name: 'Chennai', state: 'Tamil Nadu', slug: 'chennai' },
  { name: 'Kolkata', state: 'West Bengal', slug: 'kolkata' },
  { name: 'Pune', state: 'Maharashtra', slug: 'pune' },
  { name: 'Ahmedabad', state: 'Gujarat', slug: 'ahmedabad' },
  { name: 'Jaipur', state: 'Rajasthan', slug: 'jaipur' },
  { name: 'Lucknow', state: 'Uttar Pradesh', slug: 'lucknow' },
  { name: 'Kanpur', state: 'Uttar Pradesh', slug: 'kanpur' },
  { name: 'Nagpur', state: 'Maharashtra', slug: 'nagpur' },
  { name: 'Indore', state: 'Madhya Pradesh', slug: 'indore' },
  { name: 'Thane', state: 'Maharashtra', slug: 'thane' },
  { name: 'Bhopal', state: 'Madhya Pradesh', slug: 'bhopal' },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', slug: 'visakhapatnam' },
  { name: 'Patna', state: 'Bihar', slug: 'patna' },
  { name: 'Vadodara', state: 'Gujarat', slug: 'vadodara' },
  { name: 'Ghaziabad', state: 'Uttar Pradesh', slug: 'ghaziabad' },
  { name: 'Ludhiana', state: 'Punjab', slug: 'ludhiana' },
  { name: 'Agra', state: 'Uttar Pradesh', slug: 'agra' },
  { name: 'Nashik', state: 'Maharashtra', slug: 'nashik' },
  { name: 'Faridabad', state: 'Haryana', slug: 'faridabad' },
  { name: 'Meerut', state: 'Uttar Pradesh', slug: 'meerut' },
  { name: 'Rajkot', state: 'Gujarat', slug: 'rajkot' },
  { name: 'Varanasi', state: 'Uttar Pradesh', slug: 'varanasi' },
  { name: 'Aurangabad', state: 'Maharashtra', slug: 'aurangabad' },
  { name: 'Amritsar', state: 'Punjab', slug: 'amritsar' },
  { name: 'Navi Mumbai', state: 'Maharashtra', slug: 'navi-mumbai' },
  { name: 'Prayagraj', state: 'Uttar Pradesh', slug: 'prayagraj' },
  { name: 'Ranchi', state: 'Jharkhand', slug: 'ranchi' },
  { name: 'Howrah', state: 'West Bengal', slug: 'howrah' },
  { name: 'Coimbatore', state: 'Tamil Nadu', slug: 'coimbatore' },
  { name: 'Jabalpur', state: 'Madhya Pradesh', slug: 'jabalpur' },
  { name: 'Gwalior', state: 'Madhya Pradesh', slug: 'gwalior' },
  { name: 'Vijayawada', state: 'Andhra Pradesh', slug: 'vijayawada' },
  { name: 'Jodhpur', state: 'Rajasthan', slug: 'jodhpur' },
  { name: 'Madurai', state: 'Tamil Nadu', slug: 'madurai' },
  { name: 'Raipur', state: 'Chhattisgarh', slug: 'raipur' },
  { name: 'Kota', state: 'Rajasthan', slug: 'kota' },
  { name: 'Chandigarh', state: 'Punjab & Haryana', slug: 'chandigarh' },
  { name: 'Guwahati', state: 'Assam', slug: 'guwahati' },
  { name: 'Solapur', state: 'Maharashtra', slug: 'solapur' },
  { name: 'Hubli-Dharwad', state: 'Karnataka', slug: 'hubli' },
  { name: 'Tiruchirappalli', state: 'Tamil Nadu', slug: 'tiruchirappalli' },
  { name: 'Bareilly', state: 'Uttar Pradesh', slug: 'bareilly' },
  { name: 'Mysore', state: 'Karnataka', slug: 'mysore' },
  { name: 'Thiruvananthapuram', state: 'Kerala', slug: 'thiruvananthapuram' },
  { name: 'Tiruppur', state: 'Tamil Nadu', slug: 'tiruppur' },
  { name: 'Gurgaon', state: 'Haryana', slug: 'gurgaon' },
  { name: 'Noida', state: 'Uttar Pradesh', slug: 'noida' },
  { name: 'Bhubaneswar', state: 'Odisha', slug: 'bhubaneswar' },
  { name: 'Kochi', state: 'Kerala', slug: 'kochi' },
  { name: 'Salem', state: 'Tamil Nadu', slug: 'salem' },
  { name: 'Surat', state: 'Gujarat', slug: 'surat' },
  { name: 'Mira-Bhayandar', state: 'Maharashtra', slug: 'mira-road' }
];

export default function Locations() {
  useEffect(() => {
    document.title = "Pest Control Services Across India | 55+ Cities | PestControlNearMe";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section" style={{ minHeight: 'auto', padding: '60px 0', display: 'flex', alignItems: 'center' }}>
        <div className="hero-bg" style={{ backgroundColor: '#075985' }}>
          <div className="hero-overlay"></div>
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div className="hero-text text-left">
            <p className="hero-tagline" style={{ color: '#fff', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
              📍 SERVING 55+ CITIES ACROSS INDIA
            </p>
            <h1 className="hero-title" style={{ fontSize: '3rem', fontFamily: '"Lora", serif', fontWeight: '700', marginBottom: '1.5rem', color: '#fff', lineHeight: '1.2' }}>
              Our Service Locations Across India
            </h1>
            <p className="hero-subtitle" style={{ fontSize: '1.1rem', color: '#f0f9ff', marginBottom: '2rem' }}>
              Professional Pest Control in 55+ Cities Across India
            </p>
            
            <div className="hero-cta-group" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="tel:+919453394533" className="btn btn-primary" style={{ backgroundColor: '#0ea5e9', color: '#fff', padding: '12px 24px', fontSize: '16px', fontWeight: '600', borderRadius: '6px', textDecoration: 'none', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                📞 Call Now
              </a>
              <Link to="/contact" className="btn btn-outline" style={{ backgroundColor: 'transparent', color: '#fff', padding: '12px 24px', fontSize: '16px', fontWeight: '600', borderRadius: '6px', textDecoration: 'none', border: '1px solid #fff', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                📋 Get Free Quote
              </Link>
            </div>
          </div>
          
          <div className="hero-form-box" id="contact-form" style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}>
            <h2 className="form-box-title" style={{ fontSize: '24px', marginBottom: '10px', color: '#111827', fontWeight: '700' }}>Find Pest Control Near You</h2>
            <p className="form-box-sub" style={{ fontSize: '14px', color: '#4b5563', marginBottom: '20px' }}>We serve 55+ cities across India!</p>
            
            <form className="contact-form contact-form--compact" action="/contact" method="POST" noValidate>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div className="form-group">
                  <label htmlFor="name-hero" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Full Name *</label>
                  <input type="text" id="name-hero" name="name" placeholder="Your Full Name" required autoComplete="name" style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                </div>
                <div className="form-group">
                  <label htmlFor="phone-hero" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Phone Number *</label>
                  <input type="tel" id="phone-hero" name="phone" placeholder="+91 94533 94533" required autoComplete="tel" pattern="[0-9]{10}" style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                </div>
              </div>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div className="form-group">
                  <label htmlFor="email-hero" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Email Address</label>
                  <input type="email" id="email-hero" name="email" placeholder="you@example.com" autoComplete="email" style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                </div>
                <div className="form-group">
                  <label htmlFor="service-hero" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Select Service *</label>
                  <select id="service-hero" name="service" required style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', backgroundColor: '#fff' }}>
                    <option value="">Choose a Service</option>
                    <option value="cockroach-control">🪳 Cockroach Control</option>
                    <option value="termite-control">🐛 Termite Control</option>
                    <option value="mosquito-control">🦟 Mosquito Control</option>
                    <option value="rodent-control">🐀 Rodent Control</option>
                    <option value="general">General Pest Inspection</option>
                  </select>
                </div>
              </div>
              <div className="form-group" style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                <div style={{ flex: 1 }}>
                  <label htmlFor="city-hero" style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Your City *</label>
                  <input type="text" id="city-hero" name="city" placeholder="Enter your city" required style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button type="submit" className="btn btn-primary" style={{ backgroundColor: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '6px', width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>↑</button>
                </div>
              </div>
              
              <button type="button" onClick={() => window.open('https://wa.me/919453394533', '_blank')} className="btn btn-whatsapp" style={{ width: '100%', backgroundColor: '#22c55e', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontSize: '15px', fontWeight: '600', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                💬 Chat on WhatsApp
              </button>
              <p className="form-disclaimer" style={{ fontSize: '11px', color: '#6b7280', textAlign: 'center', marginTop: '12px', margin: 0 }}>
                🔒 Your information is safe. We never share your data.
              </p>
            </form>
          </div>
        </div>
      </section>
      
      {/* Locations Grid Section */}
      <section className="section-pad bg-light" style={{ padding: '80px 0', backgroundColor: '#f9fafb' }}>
        <div className="container text-center">
          <p className="section-tag" style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '20px', fontSize: '12px', fontWeight: '700', letterSpacing: '1px', marginBottom: '15px' }}>55+ CITIES</p>
          <h2 className="section-title" style={{ fontSize: '2.5rem', fontFamily: '"Lora", serif', color: '#111827', marginBottom: '15px', fontWeight: '700' }}>Pest Control Services Across India</h2>
          <p className="section-desc" style={{ fontSize: '1.1rem', color: '#4b5563', maxWidth: '600px', margin: '0 auto 40px auto' }}>Find professional pest management near you. Click your city to see local services, pricing, and booking options.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
             {locations.map((loc, idx) => (
                <Link to={`/pest-control-in/${loc.slug}`} key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '15px', backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', textDecoration: 'none', color: 'inherit', textAlign: 'left', transition: 'all 0.2s ease', cursor: 'pointer' }} onMouseOver={(e) => { e.currentTarget.style.borderColor = '#0ea5e9'; e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)'; }} onMouseOut={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div style={{ fontSize: '18px', color: '#ef4444' }}>📍</div>
                  <div>
                    <h3 style={{ fontSize: '14px', margin: 0, fontWeight: '600', color: '#111827' }}>Pest Control in {loc.name}</h3>
                    <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#6b7280' }}>{loc.state}</p>
                  </div>
                </Link>
             ))}
          </div>
        </div>
      </section>

      <CtaSection />
      
      {/* Pan-India Content Section */}
      <section className="section-pad" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="content-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '3rem' }}>
            <div className="content-main">
              <h2 style={{ fontSize: '2rem', fontFamily: '"Lora", serif', color: '#111827', marginBottom: '20px', fontWeight: '700' }}>Pan-India Professional Pest Control Services</h2>
              <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: '1.7', marginBottom: '20px' }}>PestControlNearMe is India's leading multi-city pest management company. We provide consistent, high-quality pest control services in all major cities and towns across India, from Mumbai to Chennai, Delhi to Bangalore, and everywhere in between.</p>
              
              <h3 style={{ fontSize: '1.5rem', fontFamily: '"Lora", serif', color: '#111827', margin: '30px 0 15px 0', fontWeight: '700' }}>Our Coverage Across India</h3>
              <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: '1.7', marginBottom: '20px' }}>We operate in 55+ cities spanning all major states of India. Our distributed network of certified technicians ensures fast response times and local expertise in every city we serve.</p>
              
              <h3 style={{ fontSize: '1.5rem', fontFamily: '"Lora", serif', color: '#111827', margin: '30px 0 15px 0', fontWeight: '700' }}>Consistent Quality Across All Cities</h3>
              <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: '1.7', marginBottom: '15px' }}>Regardless of which city you are in, you can expect the same standard of service from PestControlNearMe:</p>
              <ul style={{ paddingLeft: '20px', color: '#4b5563', fontSize: '16px', lineHeight: '1.8' }}>
                <li style={{ marginBottom: '8px' }}>Certified and uniformed pest control technicians</li>
                <li style={{ marginBottom: '8px' }}>Government-approved, eco-friendly products</li>
                <li style={{ marginBottom: '8px' }}>Standardized procedures and quality checks</li>
                <li style={{ marginBottom: '8px' }}>3-month service guarantee across all locations</li>
                <li style={{ marginBottom: '8px' }}>Transparent pricing with no hidden charges</li>
              </ul>
            </div>
            
            <div className="content-sidebar">
              <div className="quick-contact-box" style={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '25px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '20px', color: '#111827', textAlign: 'center' }}>Find Pest Control in Your City</h3>
                <form action="/contact" method="POST" noValidate>
                  <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Full Name *</label>
                    <input type="text" name="name" placeholder="Your Full Name" required style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                  </div>
                  <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Phone Number *</label>
                    <input type="tel" name="phone" placeholder="+91 94533 94533" required style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                  </div>
                  <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '5px' }}>Your City *</label>
                    <input type="text" name="city" placeholder="Enter your city" required style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontSize: '15px', fontWeight: '600', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '10px' }}>
                    🚀 Get Free Inspection Now
                  </button>
                  <p style={{ fontSize: '11px', color: '#6b7280', textAlign: 'center', margin: 0 }}>
                    🔒 Your information is safe. We never share your data.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </main>
  );
}
