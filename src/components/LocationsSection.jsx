import React from 'react';
import { Link } from '@tanstack/react-router';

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

export default function LocationsSection() {
  return (
    <section className="location-section" aria-label="Our Service Locations">
      <div className="location-section-inner">
        <div className="container">
          <div className="section-header text-center">
            <p className="section-tag section-tag--light">Where We Serve</p>
            <h2 className="section-title" style={{ color: '#fff' }}>Pest Control Across India</h2>
            <p className="section-desc" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Professional pest control in <strong style={{ color: '#fff' }}>55+ cities</strong> across India. Find expert pest management near you.
            </p>
          </div>
          <div className="location-featured">
            {locations.map((loc, idx) => (
              <Link to={`/pest-control-in/${loc.slug}`} key={idx} className="location-featured-card">
                <span className="lfc-pin">📍</span>
                <span className="lfc-name">{loc.name}</span>
                <span className="lfc-state">{loc.state}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/locations" className="btn btn-outline-white btn-lg">View All 55+ Locations →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
