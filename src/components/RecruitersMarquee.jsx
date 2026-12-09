import React from 'react';
import { recruiterLogos } from '../data/universityData';

export default function RecruitersMarquee() {
  // Duplicate array once for seamless CSS loop
  const duplicatedLogos = [...recruiterLogos, ...recruiterLogos];

  return (
    <section className="brand-strip" aria-label="Campus Recruiters and Placement Partners">
      <div className="container">
        <div className="brand-strip-head">
          <span className="eyebrow">Our Placement Record</span>
          <h2>Where our graduates work</h2>
          <p>Top companies trust us to deliver top talent.</p>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {duplicatedLogos.map((recruiter, index) => (
            <div
              key={`${recruiter.id}-${index}`}
              className="marquee-logo"
              aria-hidden={index >= recruiterLogos.length}
            >
              <img
                src={recruiter.src}
                alt={index < recruiterLogos.length ? recruiter.name : ''}
                loading="lazy"
                width="160"
                height="58"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
