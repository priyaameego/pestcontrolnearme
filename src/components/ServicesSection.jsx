import React from 'react';
import { Link } from '@tanstack/react-router';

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

export default function ServicesSection() {
  return (
    <section className="services-section section-pad bg-light" aria-label="Pest Control Services in Mumbai">
      <div className="container">
        <div className="section-header text-center">
          <p className="section-tag">What We Do</p>
          <h2 className="section-title">Complete Pest Control Services in Mumbai</h2>
          <p className="section-desc">We offer 19 specialized pest control services to protect your home and business from every type of pest infestation.</p>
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
                  <li>✅ Certified Technicians</li>
                  <li>✅ 3-Month Guarantee</li>
                  <li>✅ Same-Day Service</li>
                </ul>
              </div>
              <Link to={`/services/${service.id}`} className="service-card-link btn btn-outline"
                itemProp="url" aria-label={`${service.title} in Mumbai`}>
                Know More →
              </Link>
            </article>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/services" className="btn btn-primary btn-lg">View All 19 Services</Link>
        </div>
      </div>
    </section>
  );
}
