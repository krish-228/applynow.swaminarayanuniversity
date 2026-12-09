import React, { useState, useEffect, useRef } from 'react';
import { BROCHURE_URL } from '../data/universityData';

const contactTabs = [
  { id: 'phone', label: 'Phone', icon: 'fas fa-phone' },
  { id: 'email', label: 'Email', icon: 'fas fa-envelope' }
];

const contactGroups = {
  phones: [
    {
      id: 'admission-phone',
      badge: 'Admissions',
      numbers: [{ display: '+91 63576 75561', href: 'tel:+916357675561' }]
    },
    {
      id: 'general-phone',
      badge: 'General Inquiries',
      numbers: [
        { display: '+91 63576 75561', href: 'tel:+916357675561' },
        { display: '+91 63576 75562', href: 'tel:+916357675562' }
      ]
    }
  ],
  emails: [
    {
      id: 'admission-email',
      badge: 'Admission Inquiries',
      email: 'admission@swaminarayanuniversity.ac.in'
    },
    {
      id: 'general-email',
      badge: 'General Inquiry',
      email: 'info@swaminarayanuniversity.ac.in'
    }
  ]
};

export default function Header({ onOpenDrawer }) {
  const [scrolled, setScrolled] = useState(false);
  const [isExpertOpen, setIsExpertOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('phone');

  const dropdownWrapRef = useRef(null);
  const triggerRef = useRef(null);
  const mobileTriggerRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close contact panel on outside click or Escape
  useEffect(() => {
    if (!isExpertOpen) return undefined;

    const handlePointerDown = (e) => {
      if (dropdownWrapRef.current && !dropdownWrapRef.current.contains(e.target)) {
        setIsExpertOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsExpertOpen(false);
        const visibleTrigger =
          triggerRef.current && triggerRef.current.offsetParent !== null
            ? triggerRef.current
            : mobileTriggerRef.current;
        visibleTrigger?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExpertOpen]);

  const handleTabKeyDown = (e, idx) => {
    const lastIdx = contactTabs.length - 1;
    let nextIdx = null;

    if (e.key === 'ArrowRight') {
      nextIdx = idx === lastIdx ? 0 : idx + 1;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = idx === 0 ? lastIdx : idx - 1;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = lastIdx;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(contactTabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="siteHeader">
      <div className="container header-container">
        <a href="#" className="brand-link" aria-label="Swaminarayan University Home">
          <img
            src="https://www.swaminarayanuniversity.ac.in/applynow/assets/image/logo_new.png"
            alt="Swaminarayan University"
            className="brand-logo-img"
            width="200"
            height="70"
          />
        </a>

        <nav className="nav-links" aria-label="Main Navigation">
          <a
            href={BROCHURE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-item"
            aria-label="View Campus Brochure (opens in new tab)"
          >
            <i className="fas fa-file-pdf" aria-hidden="true"></i> Brochure
          </a>

          {/* Talk to Expert Dropdown Wrapper */}
          <div className="expert-dropdown-wrap" ref={dropdownWrapRef}>
            <button
              type="button"
              ref={triggerRef}
              className={`nav-link-item expert-trigger-btn ${isExpertOpen ? 'active' : ''}`}
              onClick={() => setIsExpertOpen((prev) => !prev)}
              aria-expanded={isExpertOpen}
              aria-controls="expertContactPanel"
            >
              <i className="fas fa-phone-alt" aria-hidden="true"></i>
              <span>Talk to Expert</span>
              <i
                className={`fas fa-chevron-down expert-chevron ${isExpertOpen ? 'open' : ''}`}
                aria-hidden="true"
              ></i>
            </button>

            <button
              type="button"
              ref={mobileTriggerRef}
              className={`nav-expert-mobile-btn ${isExpertOpen ? 'active' : ''}`}
              onClick={() => setIsExpertOpen((prev) => !prev)}
              aria-label="Talk to Expert — View phone helplines and emails"
              aria-expanded={isExpertOpen}
              aria-controls="expertContactPanel"
            >
              <i className="fas fa-phone-alt" aria-hidden="true"></i>
            </button>

            {isExpertOpen && (
              <div
                id="expertContactPanel"
                className="expert-dropdown-panel"
                role="region"
                aria-label="University Contact Helplines and Email Addresses"
              >
                <div className="expert-panel-head">
                  <div>
                    <span className="expert-panel-eyebrow">Direct Support · Mon–Sat</span>
                    <h3 className="expert-panel-title">Talk to an Expert</h3>
                  </div>
                  <button
                    type="button"
                    className="expert-panel-close"
                    onClick={() => setIsExpertOpen(false)}
                    aria-label="Close contact options"
                  >
                    <i className="fas fa-xmark" aria-hidden="true"></i>
                  </button>
                </div>

                {/* Compact Phone / Email Filter Tabs */}
                <div className="expert-tabs-bar" role="tablist" aria-label="Contact method">
                  {contactTabs.map((tab, idx) => {
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`expert-tab-${tab.id}`}
                        aria-selected={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        className="expert-tab-btn"
                        onClick={() => setActiveTab(tab.id)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      >
                        <i className={tab.icon} aria-hidden="true"></i>
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="expert-panel-body"
                  role="tabpanel"
                  aria-labelledby={`expert-tab-${activeTab}`}
                >
                  {activeTab === 'phone' ? (
                    <div className="expert-list">
                      {contactGroups.phones.map((group) => (
                        <div key={group.id} className="expert-contact-block">
                          <span className="expert-role-tag">{group.badge}</span>
                          <div className="expert-links-stack">
                            {group.numbers.map((num, idx) => (
                              <a key={`${group.id}-${idx}`} href={num.href} className="expert-value-link">
                                {num.display}
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="expert-list">
                      {contactGroups.emails.map((item) => (
                        <div key={item.id} className="expert-contact-block">
                          <span className="expert-role-tag">{item.badge}</span>
                          <a href={`mailto:${item.email}`} className="expert-value-link is-email">
                            {item.email}
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="btn-enroll-action"
            id="headerApplyBtn"
            onClick={onOpenDrawer}
            aria-label="Enroll Now - Open application form"
          >
            Enroll Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className="nav-mobile-btn"
            onClick={onOpenDrawer}
            aria-label="Open admission menu"
          >
            <i className="fas fa-bars" aria-hidden="true"></i>
          </button>
        </nav>
      </div>
    </header>
  );
}
