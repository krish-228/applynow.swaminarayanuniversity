import React, { useState, useMemo } from 'react';
import { faculties, facultyCategories } from '../data/universityData';
import FacultyCrest from './FacultyCrest';

export default function FacultySection({ onSelectFaculty, onApply }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allFaculties = useMemo(() => Object.values(faculties), []);

  // Compute counts per category for the filter tabs
  const categoryCounts = useMemo(() => {
    const counts = { all: allFaculties.length };
    allFaculties.forEach((f) => {
      counts[f.category] = (counts[f.category] || 0) + 1;
    });
    return counts;
  }, [allFaculties]);

  // Filter faculties based on active category & search query
  const filteredFaculties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allFaculties.filter((faculty) => {
      // Category filter
      if (activeCategory !== 'all' && faculty.category !== activeCategory) {
        return false;
      }

      // Search filter across title, tag, pills, and degree streams
      if (!q) return true;

      const titleMatch = faculty.title.toLowerCase().includes(q) || faculty.fullName.toLowerCase().includes(q);
      const tagMatch = faculty.tag.toLowerCase().includes(q);
      const descMatch = faculty.shortDesc.toLowerCase().includes(q);
      const badgeMatch = faculty.badge && faculty.badge.toLowerCase().includes(q);
      const pillMatch = faculty.pills.some((p) => p.toLowerCase().includes(q));
      const degreeMatch = faculty.degrees.some((d) => {
        const levelMatch = d.level.toLowerCase().includes(q);
        const streamMatch = d.streams.some((s) => s.toLowerCase().includes(q));
        return levelMatch || streamMatch;
      });

      return titleMatch || tagMatch || descMatch || badgeMatch || pillMatch || degreeMatch;
    });
  }, [allFaculties, activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <section className="faculty-section" id="faculties" aria-label="Faculties and Academic Disciplines">
      <div className="container">
        {/* Section Heading */}
        <div className="section-head center">
          <span className="eyebrow">Academic Excellence & Diverse Disciplines</span>
          <h2 className="section-title">Choose Your Faculty</h2>
          <p className="section-sub">
            Explore 18 prestigious faculties offering industry-integrated undergraduate, postgraduate,
            doctoral, and professional certification programs — Admissions 2027 Open.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="faculty-controls-wrap">
          {/* Live Search Bar */}
          <div className="faculty-search-bar">
            <i className="fas fa-search search-icon" aria-hidden="true"></i>
            <input
              type="text"
              className="faculty-search-input"
              placeholder="Search faculty, degree (e.g. B.Tech, MBBS, BAMS, MBA, Law) or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search faculties by name, degree, or specialization"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="faculty-tabs-nav" role="tablist" aria-label="Filter faculties by category">
            {facultyCategories.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`faculty-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <i className={cat.icon} aria-hidden="true"></i>
                  <span>{cat.label}</span>
                  <span className="tab-count-badge">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Result Count and Active Filter Indicator */}
          <div className="faculty-results-meta">
            <span className="results-count">
              Showing <strong>{filteredFaculties.length}</strong> of {allFaculties.length} Faculties
            </span>
            {(activeCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                className="reset-filter-btn"
                onClick={handleResetFilters}
              >
                <i className="fas fa-rotate-left" aria-hidden="true"></i> Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Faculties Grid */}
        {filteredFaculties.length > 0 ? (
          <div className="faculty-grid-v2" id="facultyGrid">
            {filteredFaculties.map((faculty) => (
              <article
                key={faculty.id}
                className="faculty-card-v2"
                tabIndex={0}
                role="button"
                onClick={() => onSelectFaculty(faculty)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectFaculty(faculty);
                  }
                }}
                aria-label={`${faculty.fullName} card. Click to view programs and curriculum.`}
              >
                {/* Media & Crest Header */}
                <div className="card-media-banner">
                  <img
                    src={faculty.img}
                    alt={faculty.fullName}
                    loading="lazy"
                    className="card-banner-img"
                  />
                  <div className="media-overlay-gradient" />

                  {/* Top Bar on Card Banner */}
                  <div className="card-media-top">
                    {/* Official University Faculty Crest */}
                    <FacultyCrest icon={faculty.crestIcon} title={faculty.title} />

                    {/* Accreditations / Collaboration Badge */}
                    <div className="card-badges-stack">
                      {faculty.badge && (
                        <span className="faculty-badge-pill">
                          {faculty.badge}
                        </span>
                      )}
                      <span className="faculty-live-status">
                        <span className="live-dot" aria-hidden="true"></span> Admissions 2027 Open
                      </span>
                    </div>
                  </div>

                  {/* Title Bar at Bottom of Image */}
                  <div className="card-media-bottom">
                    <span className="card-prefix">FACULTY OF</span>
                    <h3 className="card-faculty-title">{faculty.title}</h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="card-body-v2">
                  {/* Pharmacy sub-affiliation callout */}
                  {faculty.subAffiliation && (
                    <div className="ssipr-callout">
                      <i className="fas fa-building-columns" aria-hidden="true"></i>
                      <span>Includes <strong>{faculty.subAffiliation}</strong></span>
                    </div>
                  )}

                  {/* Key Degree Pills */}
                  <div className="card-degrees-row">
                    <span className="card-degrees-label">Key Degrees:</span>
                    <span className="card-degrees-val">{faculty.tag}</span>
                  </div>

                  {/* Short Description */}
                  <p className="card-desc-text">{faculty.shortDesc}</p>

                  {/* Specialization Chips */}
                  <div className="card-chips-wrapper">
                    <div className="card-chips-label">Programs & Specializations:</div>
                    <div className="card-chips-list">
                      {faculty.pills.slice(0, 4).map((pill, idx) => (
                        <span key={idx} className="spec-chip">
                          {pill}
                        </span>
                      ))}
                      {faculty.pills.length > 4 && (
                        <span
                          className="spec-chip more-chip"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectFaculty(faculty);
                          }}
                          title="View all specializations"
                        >
                          +{faculty.pills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons Row */}
                  <div className="card-actions-row">
                    <button
                      type="button"
                      className="btn-card-details"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectFaculty(faculty);
                      }}
                      aria-label={`Explore all details for ${faculty.title}`}
                    >
                      <i className="fas fa-list-check" aria-hidden="true"></i> Explore Programs
                    </button>

                    <button
                      type="button"
                      className="btn-card-apply"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onApply) onApply(faculty);
                      }}
                      aria-label={`Apply directly to ${faculty.title}`}
                    >
                      Apply Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="faculty-empty-state">
            <div className="empty-icon-box">
              <i className="fas fa-magnifying-glass" aria-hidden="true"></i>
            </div>
            <h3>No Faculties Found</h3>
            <p>
              We couldn't find any faculty matching "<strong>{searchQuery}</strong>".
              Try searching for degrees like <em>MBBS, B.Tech, BAMS, Law, Nursing, MCA, or Design</em>.
            </p>
            <button
              type="button"
              className="btn-clear-search"
              onClick={handleResetFilters}
            >
              <i className="fas fa-rotate-left" aria-hidden="true"></i> View All 18 Faculties
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
