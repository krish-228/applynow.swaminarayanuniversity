import React from 'react';
import { accreditationLogos } from '../data/universityData';

export default function AccreditationSection() {
  return (
    <section className="accreditation-section" aria-label="Accreditations and Recognition">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Trusted & Recognized</span>
          <h2 className="section-title">Accreditation & Recognition</h2>
        </div>

        <div className="accreditation-grid">
          {accreditationLogos.map((logo) => (
            <div key={logo.id} className="accreditation-logo-wrap">
              <img
                src={logo.src}
                alt={logo.alt}
                className="accreditation-img"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
