import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Locations from './pages/Locations';
import LocationDetail from './pages/LocationDetail';
import About from './pages/About';
import Contact from './pages/Contact';

// Layout components
import Header from './components/Header';
import Footer from './components/Footer';
import Breadcrumbs from './components/Breadcrumbs';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Breadcrumbs />
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/pest-control-in/:city" element={<LocationDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
