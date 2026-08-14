import React, { useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import CtaSection from '../components/CtaSection';
import FaqSection from '../components/FaqSection';
import ProcessSection from '../components/ProcessSection';
import ReviewsSection from '../components/ReviewsSection';

const services = [
  { id: 'cockroach-control', title: 'Cockroach Control', icon: '🪳', image: '/images/Cockroach.png', desc: 'Professional cockroach extermination using advanced gel baiting and spray treatments.' },
  { id: 'termite-control', title: 'Termite Control', icon: '🐛', image: '/images/Termite.png', desc: 'Expert termite treatment with anti-termite spray, soil treatment & bait systems.' },
  { id: 'mosquito-control', title: 'Mosquito Control', icon: '🦟', image: '/images/Mosquito.png', desc: 'Effective mosquito fogging, larviciding & residual spray for complete mosquito elimination.' },
  { id: 'rodent-control', title: 'Rodent Control', icon: '🐀', image: '/images/Rodent.png', desc: 'Complete rodent management with trapping, baiting & exclusion techniques.' },
  { id: 'bed-bug-control', title: 'Bed Bug Control', icon: '🛏️', image: '/images/Bed-Bug.png', desc: 'Heat treatment & chemical spray to eliminate bed bugs from mattresses & furniture.' },
  { id: 'ant-control', title: 'Ant Control', icon: '🐜', image: '/images/Ant.png', desc: 'Targeted ant control with gel baiting and colony elimination treatment.' },
  { id: 'fly-control', title: 'Fly Control', icon: '🪰', image: '/images/Fly.png', desc: 'UV fly traps, residual spray & baiting for complete fly control solutions.' },
  { id: 'lizard-control', title: 'Lizard Control', icon: '🦎', image: '/images/Lizard.png', desc: 'Humane lizard repellent treatments to keep your home lizard-free.' },
  { id: 'spider-control', title: 'Spider Control', icon: '🕷️', image: '/images/Spider.png', desc: 'Professional spider extermination with residual spray and web removal.' },
  { id: 'wasp-bee-control', title: 'Wasp & Bee Control', icon: '🐝', image: '/images/Wasp-Bee.png', desc: 'Safe removal of wasp nests and bee hives with protective equipment.' },
  { id: 'wood-borer-control', title: 'Wood Borer Control', icon: '🪵', image: '/images/Wood-Borer.png', desc: 'Specialized wood borer treatment to protect your furniture and wooden structures.' },
  { id: 'bird-control', title: 'Bird Control', icon: '🐦', image: '/images/Bird.png', desc: 'Humane bird deterrents including anti-bird nets, spikes & repellent gel.' },
  { id: 'snake-control', title: 'Snake Control', icon: '🐍', image: '/images/Snake.png', desc: 'Professional snake removal and exclusion services for safe premises.' },
  { id: 'silverfish-control', title: 'Silverfish Control', icon: '🐟', image: '/images/Silverfish.png', desc: 'Effective silverfish treatment to protect books, paper and fabric from damage.' },
  { id: 'stored-product-pest-control', title: 'Stored Product Pest Control', icon: '🌾', image: '/images/Stored-Product.png', desc: 'Protect grains, pulses & stored food from weevils, moths & beetles.' },
  { id: 'dog-tick-control', title: 'Dog Tick Control', icon: '🐕', image: '/images/Dog-ticks.png', desc: 'Professional dog tick treatment for pets and homes to eliminate ticks and prevent infestation.' },
  { id: 'eco-friendly-pest-control', title: 'Eco-Friendly Pest Control', icon: '🌿', image: '/images/ecofriendly-pest-control.png', desc: '100% eco-friendly, non-toxic pest treatments safe for children, pets and the environment.' },
  { id: 'herbal-pest-control', title: 'Herbal Pest Control', icon: '🌱', image: '/images/herbal-pest-control.png', desc: 'Natural herbal pest control treatments using plant-based formulations for safe, chemical-free pest elimination.' },
  { id: 'general-pest-control', title: 'General Pest Control', icon: '🏠', image: '/images/General-Pest-Control.png', desc: 'Comprehensive pest management covering all common household & commercial pests.' }
];

export default function Services() {
  useEffect(() => {
    document.title = "All Pest Control Services in Mumbai | Complete Pest Management";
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
              🛠️ 19 SPECIALIZED PEST CONTROL SERVICES
            </p>
            <h1 className="hero-title" style={{ fontSize: '3rem', fontFamily: '"Lora", serif', fontWeight: '700', marginBottom: '1.5rem', color: '#fff', lineHeight: '1.2' }}>
              Comprehensive Pest Management Solutions for Every Need
            </h1>
            <p className="hero-subtitle" style={{ fontSize: '1.1rem', color: '#f0f9ff', marginBottom: '2rem' }}>
              Complete pest management solutions – cockroach, termite, mosquito, rodent, bed bug & more. Professional & affordable.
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
            <h2 className="form-box-title" style={{ fontSize: '24px', marginBottom: '10px', color: '#111827', fontWeight: '700' }}>Book a Service</h2>
            <p className="form-box-sub" style={{ fontSize: '14px', color: '#4b5563', marginBottom: '20px' }}>Quick response guaranteed!</p>
            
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

      {/* Services Grid Section */}
      <section className="services-section section-pad bg-light">
        <div className="container">
          <div className="section-header text-center">
            <p className="section-tag">All Services</p>
            <h2 className="section-title">Our 19 Professional Pest Control Services</h2>
            <p className="section-desc">From common household pests to rare infestations – we have the expertise, tools, and solutions for every pest problem in India.</p>
          </div>
          
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.id} className="service-card" itemScope itemType="https://schema.org/Service">
                <div className="service-card-img-wrap">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="service-card-img" 
                    loading="lazy"
                    onError={(e) => { e.target.style.display='none'; e.target.nextElementSibling.style.display='flex'; }}
                  />
                  <div className="service-card-icon-fallback" style={{ display: 'none' }}>{service.icon}</div>
                </div>
                <div className="service-card-body">
                  <h3 className="service-card-title" itemProp="name">{service.title}</h3>
                  <p className="service-card-desc" itemProp="description">{service.desc}</p>
                  <ul className="service-card-features">
                    <li>✅ Safe & Eco-Friendly Products</li>
                    <li>✅ Certified Technicians</li>
                    <li>✅ 3-Month Service Guarantee</li>
                    <li>✅ Same-Day Availability</li>
                  </ul>
                </div>
                <Link to={`/services/${service.id}`} className="service-card-link btn btn-outline"
                  itemProp="url" aria-label={`Know More About ${service.title}`}>
                  Know More & Book →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <CtaSection />
      <FaqSection />
      <ReviewsSection />
    </main>
  );
}
