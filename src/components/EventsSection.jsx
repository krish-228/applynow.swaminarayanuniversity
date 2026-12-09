import React, { useState, useRef, useEffect, useCallback } from 'react';
import { campusEvents } from '../data/eventsData';

export default function EventsSection({ onApply }) {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const dialogRef = useRef(null);
  const frameRef = useRef(null);
  const scrollBodyRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const previewHero = campusEvents[0];
  const previewStrip = campusEvents.slice(1, 4);
  const remainingCount = campusEvents.length - 4;
  const activePhoto = selectedIndex !== null ? campusEvents[selectedIndex] ?? null : null;

  const openAlbum = useCallback((initialIndex = null) => {
    setSelectedIndex(initialIndex);
    setIsAlbumOpen(true);
  }, []);

  const closeAlbum = useCallback(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    } else {
      setIsAlbumOpen(false);
      setSelectedIndex(null);
    }
  }, []);

  const showPrevPhoto = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return prev;
      return (prev - 1 + campusEvents.length) % campusEvents.length;
    });
  }, []);

  const showNextPhoto = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return prev;
      return (prev + 1) % campusEvents.length;
    });
  }, []);

  // Sync native <dialog> top-layer modal with React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isAlbumOpen && !dialog.open) {
      dialog.showModal();
      if (scrollBodyRef.current) {
        scrollBodyRef.current.scrollTop = 0;
      }
    } else if (!isAlbumOpen && dialog.open) {
      dialog.close();
    }
  }, [isAlbumOpen]);

  // Arrow-key browsing when inspecting a single enlarged photo inside the album
  useEffect(() => {
    if (!isAlbumOpen || selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrevPhoto();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNextPhoto();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAlbumOpen, selectedIndex, showPrevPhoto, showNextPhoto]);

  const isPointerOutsideFrame = (e) => {
    const frame = frameRef.current;
    if (!frame) return false;
    const rect = frame.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const handleDialogPointerDown = (e) => {
    pressedOutsideRef.current = isPointerOutsideFrame(e);
  };

  const handleDialogPointerUp = (e) => {
    if (pressedOutsideRef.current && isPointerOutsideFrame(e)) {
      closeAlbum();
    }
    pressedOutsideRef.current = false;
  };

  const handleApplyFromAlbum = () => {
    closeAlbum();
    if (onApply) onApply();
  };

  return (
    <section
      className="events-section"
      id="events"
      aria-label="Events of Swaminarayan University"
    >
      <div className="container">
        <div className="events-showcase-grid">
          {/* Left Column: Editorial Story & Album CTA */}
          <div className="events-editorial-col">
            <span className="eyebrow">Campus Chronicles &amp; Student Life</span>
            <h2 className="section-title">Events of SU</h2>
            <p className="events-lead">
              Step beyond classrooms into a campus full of energy, culture, and camaraderie. From 10,000-student Navratri nights at Thanganat and proud convocation processions to cricket league trophies and evening youth seminars — see the real moments that shape life at Swaminarayan University.
            </p>

            <div className="events-cta-wrap">
              <button
                type="button"
                className="events-open-album-btn"
                onClick={() => openAlbum(null)}
              >
                <i className="fas fa-images" aria-hidden="true"></i>
                <span>Open Events Photo Album</span>
                <span className="events-btn-count">{campusEvents.length} Photos</span>
                <i className="fas fa-arrow-right events-btn-arrow" aria-hidden="true"></i>
              </button>
              <span className="events-click-hint">
                Click the album preview to view all {campusEvents.length} moments together
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Archival Album Cover Card */}
          <div className="events-album-col">
            <button
              type="button"
              className="events-album-cover"
              onClick={() => openAlbum(null)}
              aria-label={`Open Swaminarayan University Events Photo Album with all ${campusEvents.length} photos`}
            >
              <div className="album-cover-lead">
                <img
                  src={previewHero.image}
                  alt={previewHero.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: previewHero.objectPosition }}
                />
                <span className="album-cover-badge" aria-hidden="true">
                  <i className="fas fa-camera-retro"></i>
                  <span>SU Campus Album</span>
                </span>
              </div>

              <div className="album-cover-strip">
                {previewStrip.map((item, idx) => {
                  const isLastPreview = idx === previewStrip.length - 1;
                  return (
                    <div key={item.id} className="album-strip-thumb">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: item.objectPosition }}
                      />
                      {isLastPreview && remainingCount > 0 && (
                        <div className="album-strip-more" aria-hidden="true">
                          <strong>+{remainingCount}</strong>
                          <span>More Photos</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="album-cover-footer">
                <div className="album-cover-caption">
                  <strong>Swaminarayan University · Event Archive</strong>
                  <span>Cultural fests, convocation, sports &amp; seminars</span>
                </div>
                <span className="album-cover-open-cue" aria-hidden="true">
                  <span>View All {campusEvents.length}</span>
                  <i className="fas fa-arrow-right"></i>
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Unified Full Photo Album Modal (All Photos Together, No Filters) */}
      <dialog
        ref={dialogRef}
        className="event-album-dialog"
        aria-labelledby="eventAlbumTitle"
        onClose={() => {
          setIsAlbumOpen(false);
          setSelectedIndex(null);
        }}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
      >
        {isAlbumOpen && (
          <div className="event-album-frame" ref={frameRef}>
            {/* Sticky Album Top Header */}
            <div className="event-album-header">
              <div className="event-album-header-left">
                {activePhoto ? (
                  <button
                    type="button"
                    className="album-back-btn"
                    onClick={() => setSelectedIndex(null)}
                  >
                    <i className="fas fa-th-large" aria-hidden="true"></i>
                    <span>All {campusEvents.length} Photos</span>
                  </button>
                ) : (
                  <span className="album-header-eyebrow">Campus Photo Archive</span>
                )}
                <h1 className="event-album-title" id="eventAlbumTitle">
                  {activePhoto ? activePhoto.title : 'Events of Swaminarayan University'}
                </h1>
              </div>

              <div className="event-album-header-right">
                <span className="album-count-pill">
                  {activePhoto
                    ? `${String(selectedIndex + 1).padStart(2, '0')} / ${campusEvents.length}`
                    : `${campusEvents.length} Photos`}
                </span>
                <button
                  type="button"
                  className="album-close-btn"
                  onClick={closeAlbum}
                  aria-label="Close events photo album"
                  autoFocus
                >
                  <i className="fas fa-xmark" aria-hidden="true"></i>
                </button>
              </div>
            </div>

            {/* Album Content: All Photos Together OR Enlarged Single Photo */}
            {activePhoto ? (
              <div className="album-spotlight-view">
                <div className="album-spotlight-stage">
                  <img
                    src={activePhoto.image}
                    alt={activePhoto.alt}
                    className="album-spotlight-img"
                  />
                </div>

                <div className="album-spotlight-bar">
                  <div className="album-spotlight-info">
                    <span className="album-photo-kicker">
                      {activePhoto.tag} · {activePhoto.occasion}
                    </span>
                    <p>{activePhoto.story}</p>
                  </div>

                  <div className="album-spotlight-controls">
                    <button
                      type="button"
                      className="album-nav-btn"
                      onClick={showPrevPhoto}
                      aria-label="Previous photo"
                    >
                      <i className="fas fa-arrow-left" aria-hidden="true"></i> Prev
                    </button>
                    <button
                      type="button"
                      className="album-nav-btn"
                      onClick={showNextPhoto}
                      aria-label="Next photo"
                    >
                      Next <i className="fas fa-arrow-right" aria-hidden="true"></i>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="album-scroll-body" ref={scrollBodyRef}>
                <div className="album-all-grid">
                  {campusEvents.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`album-photo-card ${idx === 0 ? 'is-wide' : ''}`}
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`Enlarge photo ${idx + 1}: ${item.title}`}
                    >
                      <div className="album-photo-media">
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: item.objectPosition }}
                        />
                        <span className="album-photo-zoom" aria-hidden="true">
                          <i className="fas fa-expand-alt"></i>
                        </span>
                      </div>

                      <div className="album-photo-caption">
                        <span className="album-photo-kicker">
                          {item.tag} · {item.occasion}
                        </span>
                        <h2>{item.title}</h2>
                        <p>{item.story}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Subtle Album Footer */}
            <div className="event-album-footer">
              <span className="album-footer-note">
                <i className="fas fa-location-dot" aria-hidden="true"></i>
                Swaminarayan University · Kalol, Gujarat
              </span>
              <button
                type="button"
                className="album-apply-btn"
                onClick={handleApplyFromAlbum}
              >
                Apply for Admissions 2026 <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
