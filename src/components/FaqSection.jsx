import React, { useState } from 'react';

const faqs = [
  {
    q: "How much does pest control cost in Mumbai?",
    a: "Pest control costs in Mumbai depend on the type of pest, property size, and treatment method. We offer transparent pricing with no hidden charges. Contact us for a free, customized quote."
  },
  {
    q: "Is pest control safe for my family and pets?",
    a: "Yes, all our treatments use WHO-approved, government-certified chemicals that are safe for humans and pets when applied by our trained technicians. We follow strict safety protocols."
  },
  {
    q: "How long does a pest control treatment take?",
    a: "Treatment duration varies by service type and property size. Most standard residential treatments take 30–90 minutes. Our technician will inform you beforehand."
  },
  {
    q: "Do you provide a service guarantee?",
    a: "Yes, we provide a 3-month service guarantee on all treatments. If pests return within the guarantee period, we will re-treat at no extra cost."
  },
  {
    q: "Do I need to leave my home during treatment?",
    a: "For most treatments, you do not need to vacate. However, for certain treatments like fumigation or fogging, we may request you stay away for a few hours."
  },
  {
    q: "How often should I get pest control done?",
    a: "For most homes, quarterly treatments are recommended. High-risk properties or those with severe infestations may benefit from monthly service."
  },
  {
    q: "Are your technicians certified and trained?",
    a: "Absolutely. All our pest control technicians hold valid government-issued licenses and undergo regular training on the latest pest management techniques and safety protocols."
  },
  {
    q: "Do you provide pest control for commercial properties?",
    a: "Yes, we offer specialized commercial pest control programs for offices, restaurants, hotels, hospitals, warehouses, and all types of commercial establishments."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section section-pad" aria-label="Frequently Asked Questions">
      <div className="container">
        <div className="section-header text-center">
          <p className="section-tag">FAQs</p>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-desc">Get answers to common questions about pest control services in Mumbai.</p>
        </div>
        <div className="faq-wrapper">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="faq-item" itemScope itemType="https://schema.org/Question">
                <button 
                  className={`faq-question ${isOpen ? 'active' : ''}`} 
                  aria-expanded={isOpen} 
                  aria-controls={`faq-ans-${index}`} 
                  itemProp="name"
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.q}</span>
                  <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <div 
                  className="faq-answer" 
                  id={`faq-ans-${index}`} 
                  hidden={!isOpen} 
                  itemScope itemType="https://schema.org/Answer"
                  style={{ display: isOpen ? 'block' : 'none' }}
                >
                  <p itemProp="text">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
