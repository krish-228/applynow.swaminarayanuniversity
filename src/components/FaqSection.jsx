import React, { useState } from 'react';
import { faqList } from '../data/universityData';

export default function FaqSection() {
  const [openItems, setOpenItems] = useState({ 1: true }); // First FAQ open by default like original

  const toggleFaq = (id) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="faq-section" id="faq" aria-label="Frequently Asked Questions">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Good to Know</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqList.map((faq) => {
            const isOpen = !!openItems[faq.id];
            return (
              <div key={faq.id} className="faq-item">
                <button
                  type="button"
                  className={`faq-question ${isOpen ? 'open' : ''}`}
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <span>{faq.question}</span>
                  <i className="fas fa-chevron-down" aria-hidden="true"></i>
                </button>
                <div
                  id={`faq-answer-${faq.id}`}
                  className={`faq-answer ${isOpen ? 'open' : ''}`}
                  role="region"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
