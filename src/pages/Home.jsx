import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import AboutSection from '../components/AboutSection';
import ResComSection from '../components/ResComSection';
import ServicesSection from '../components/ServicesSection';
import CtaSection from '../components/CtaSection';
import LocationsSection from '../components/LocationsSection';
import ProcessSection from '../components/ProcessSection';
import ContentSection from '../components/ContentSection';
import FaqSection from '../components/FaqSection';
import MapSection from '../components/MapSection';
import ClientsSection from '../components/ClientsSection';
import ReviewsSection from '../components/ReviewsSection';

export default function Home() {
  useEffect(() => {
    document.title = "PestControlNearMe | Mumbai's #1 Pest Control Service";
  }, []);

  return (
    <main>
      <Hero />
      <TrustBar />
      <AboutSection />
      <ResComSection />
      <ServicesSection />
      <CtaSection />
      <LocationsSection />
      <CtaSection />
      <ProcessSection />
      <ContentSection />
      <FaqSection />
      <MapSection />
      <CtaSection />
      <ClientsSection />
      <ReviewsSection />
      <CtaSection />
    </main>
  );
}
