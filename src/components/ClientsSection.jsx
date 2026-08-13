import React from 'react';

const clients = [
  "StarBazaar", "HUL", "HDFC Bank", "Tata Group", "Marriott", "ITC Hotels",
  "Godrej", "Reliance", "BigBazaar", "ICICI Bank", "Lodha Group", "Hiranandani"
];

export default function ClientsSection() {
  return (
    <section className="clients-section section-pad" aria-label="Our Clients">
      <div className="container">
        <div className="section-header text-center">
          <p className="section-tag">Trusted By</p>
          <h2 className="section-title">50,000+ Satisfied Customers & Partners</h2>
          <p className="section-desc">From residential homes to Fortune 500 companies – they all trust PestControlNearMe.</p>
        </div>
        
        {/* Client Type Tags */}
        <div className="client-types">
          <div className="client-type-card">
            <span className="client-type-icon">🏠</span>
            <h3>Residential</h3>
            <p>Apartments, Villas, Bungalows</p>
          </div>
          <div className="client-type-card">
            <span className="client-type-icon">🏢</span>
            <h3>Commercial</h3>
            <p>Offices, IT Parks, Malls</p>
          </div>
          <div className="client-type-card">
            <span className="client-type-icon">🍽️</span>
            <h3>Hospitality</h3>
            <p>Hotels, Restaurants, Cafes</p>
          </div>
          <div className="client-type-card">
            <span className="client-type-icon">🏥</span>
            <h3>Healthcare</h3>
            <p>Hospitals, Clinics, Pharma</p>
          </div>
          <div className="client-type-card">
            <span className="client-type-icon">🏭</span>
            <h3>Industrial</h3>
            <p>Factories, Warehouses, Plants</p>
          </div>
          <div className="client-type-card">
            <span className="client-type-icon">🏫</span>
            <h3>Institutions</h3>
            <p>Schools, Colleges, Govt. Buildings</p>
          </div>
        </div>

        {/* Client Logos */}
        <div className="clients-logos-marquee">
          <div className="clients-logos-track">
            {clients.map((client, index) => (
              <div className="client-logo-item" key={index}>
                <span className="client-logo-placeholder">{client}</span>
              </div>
            ))}
            {/* Duplicate for seamless scroll */}
            {clients.map((client, index) => (
              <div className="client-logo-item" aria-hidden="true" key={`dup-${index}`}>
                <span className="client-logo-placeholder">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
