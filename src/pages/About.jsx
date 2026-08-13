import React, { useEffect } from 'react';
import AboutSection from '../components/AboutSection';
import TrustBar from '../components/TrustBar';
import ProcessSection from '../components/ProcessSection';
import ClientsSection from '../components/ClientsSection';
import CtaSection from '../components/CtaSection';

export default function About() {
  useEffect(() => {
    document.title = "About Us | PestControlNearMe";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <div className="page-header" style={{ padding: '60px 0', backgroundColor: '#f8f9fa', textAlign: 'center' }}>
        <div className="container">
          <h1 className="section-title">About PestControlNearMe</h1>
          <p className="section-desc">India's most trusted pest control company since 2014.</p>
        </div>
      </div>
      <AboutSection />
      <TrustBar />
      <ProcessSection />
      <ClientsSection />
      <CtaSection />
    </main>
  );
}
