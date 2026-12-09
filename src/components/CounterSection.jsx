import React, { useState, useEffect, useRef } from 'react';
import { statistics } from '../data/universityData';

export default function CounterSection() {
  const [counts, setCounts] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? statistics.map((stat) => stat.target)
      : statistics.map(() => 0)
  );
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    let timerId = null;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      animatedRef.current = true;
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;

            const duration = 1400; // ms
            const steps = 40;
            const stepInterval = duration / steps;
            let currentStep = 0;

            timerId = setInterval(() => {
              currentStep += 1;
              const progress = currentStep / steps;
              // Smooth ease-out quad curve
              const eased = 1 - (1 - progress) * (1 - progress);

              setCounts(
                statistics.map((stat) => {
                  const val = Math.round(stat.target * eased);
                  return val > stat.target ? stat.target : val;
                })
              );

              if (currentStep >= steps) {
                clearInterval(timerId);
                timerId = null;
                setCounts(statistics.map((stat) => stat.target));
              }
            }, stepInterval);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      if (timerId !== null) clearInterval(timerId);
    };
  }, []);

  return (
    <section className="counter-section" ref={sectionRef} aria-label="University Key Statistics">
      <div className="container">
        <div className="counter-head">
          <span className="counter-eyebrow">
            <span className="counter-eyebrow-line" aria-hidden="true"></span>
            Swaminarayan University at a Glance
            <span className="counter-eyebrow-line" aria-hidden="true"></span>
          </span>
        </div>

        <div className="counter-grid">
          {statistics.map((stat, idx) => (
            <div key={stat.id} className="counter-item">
              <div className="counter-icon-badge" aria-hidden="true">
                <i className={stat.icon}></i>
              </div>
              <h2>
                <span className="counter-value">{counts[idx]}</span>
                {stat.suffix && <span className="counter-suffix">{stat.suffix}</span>}
              </h2>
              <span className="counter-rule" aria-hidden="true"></span>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
