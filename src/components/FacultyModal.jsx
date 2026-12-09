import React, { useEffect } from 'react';
import FacultyCrest from './FacultyCrest';

export default function FacultyModal({ faculty, onClose, onApply }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (faculty) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [faculty, onClose]);

  if (!faculty) return null;

  return (
    <div
      className="fx-overlay open"
      id="fxOverlay"
      onClick={(e) => {
        if (e.target.id === 'fxOverlay') onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fxTitle"
    >
      <div className="fx-modal-v2">
        {/* Left Side: Faculty Media & Visual Identity */}
        <div className="fx-modal-media">
          <img
            className="fx-modal-img"
            id="fxImg"
            src={faculty.modalImg || faculty.img}
            alt={`${faculty.title} banner`}
            loading="lazy"
          />
          <div className="fx-media-gradient-overlay" />

          <div className="fx-media-content">
            <FacultyCrest icon={faculty.crestIcon} title={faculty.title} />
            <div className="fx-media-labels">
              <span className="fx-media-prefix">SWAMINARAYAN UNIVERSITY</span>
              <h4 className="fx-media-heading">{faculty.fullName}</h4>
              <span className="fx-media-tag">{faculty.tag}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Detailed Program Information */}
        <div className="fx-modal-body">
          {/* Close Button */}
          <button
            type="button"
            className="fx-modal-close"
            id="fxClose"
            onClick={onClose}
            aria-label="Close modal"
          >
            <i className="fas fa-xmark" aria-hidden="true"></i>
          </button>

          {/* Modal Header */}
          <div className="fx-header-meta">
            <span className="eyebrow fx-eyebrow">
              {faculty.category.toUpperCase()} STREAM
            </span>
            <div className="fx-badges-row">
              {faculty.badge && (
                <span className="fx-badge-chip">
                  {faculty.badge}
                </span>
              )}
              <span className="fx-badge-open">
                <span className="live-dot"></span> Admissions 2026 Open
              </span>
            </div>
          </div>

          <h3 className="fx-title" id="fxTitle">
            {faculty.title}
          </h3>

          {/* Pharmacy Sub-Affiliation Callout */}
          {faculty.subAffiliation && (
            <div className="fx-ssipr-banner">
              <i className="fas fa-building-columns" aria-hidden="true"></i>
              <div>
                <strong>Includes {faculty.subAffiliation}</strong>
                <p>PCI-accredited research facilities and active pharmaceutical industry formulations.</p>
              </div>
            </div>
          )}

          {/* Faculty Overview */}
          <p className="fx-desc" id="fxDesc">
            {faculty.desc}
          </p>

          {/* Degree Programs & Specializations Breakdown */}
          <div className="fx-programs-section">
            <h4 className="fx-section-subtitle">
              <i className="fas fa-graduation-cap" aria-hidden="true"></i> Offered Degrees & Specializations
            </h4>

            <div className="fx-degrees-list">
              {faculty.degrees && faculty.degrees.map((deg, dIdx) => (
                <div key={dIdx} className="fx-degree-card">
                  <div className="fx-degree-head">
                    <span className="fx-degree-level">{deg.level}</span>
                    <span className="fx-degree-duration">
                      <i className="far fa-clock" aria-hidden="true"></i> {deg.duration}
                    </span>
                  </div>

                  <div className="fx-streams-list">
                    {deg.streams.map((stream, sIdx) => (
                      <span key={sIdx} className="fx-stream-tag">
                        <i className="fas fa-circle-check" aria-hidden="true"></i> {stream}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          {faculty.highlights && (
            <div className="fx-highlights-box">
              <h5 className="fx-highlights-title">
                <i className="fas fa-star" aria-hidden="true"></i> Faculty Highlights
              </h5>
              <ul className="fx-highlights-list">
                {faculty.highlights.map((h, idx) => (
                  <li key={idx}>
                    <i className="fas fa-check" aria-hidden="true"></i>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Footer */}
          <div className="fx-modal-footer">
            <button
              type="button"
              className="fx-apply-btn"
              id="fxApply"
              onClick={() => onApply(faculty)}
            >
              Apply for {faculty.title} <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </button>

            <button
              type="button"
              className="fx-close-btn"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
