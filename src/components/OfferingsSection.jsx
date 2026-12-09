import React from 'react';
import { holisticOfferings } from '../data/universityData';

export default function OfferingsSection() {
  return (
    <section className="offerings-section" id="offerings" aria-label="Campus Life and Offerings">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Beyond the Classroom</span>
          <h2 className="section-title">Holistic Offerings</h2>
          <p className="section-sub">
            Everything a residential university experience should carry — support, safety, and spaces built for focus.
          </p>
        </div>

        <div className="offerings-list">
          {holisticOfferings.map((item) => (
            <div key={item.id} className="offering-row">
              <div className="offering-media">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  style={
                    item.objectPosition
                      ? {
                          objectPosition: item.objectPosition,
                          transformOrigin: item.transformOrigin || item.objectPosition
                        }
                      : undefined
                  }
                />
              </div>
              <div className="offering-content">
                <div className="offering-icon">
                  <i className={item.icon} aria-hidden="true"></i>
                </div>
                <h3>{item.title}</h3>
                <p className="lead">{item.lead}</p>
                <ul className="offering-highlights">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check" aria-hidden="true"></i>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
