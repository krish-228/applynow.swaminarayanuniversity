import React, { useState, useEffect, useRef } from 'react';
import { courseOptions } from '../data/universityData';

function createCaptchaCode() {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${code.slice(0, 2)} ${code.slice(2)}`;
}

export default function ApplyDrawer({ isOpen, onToggle, initialCourse = '', applyRequest = null }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: initialCourse,
    captchaInput: ''
  });

  const [captchaCode, setCaptchaCode] = useState(() => createCaptchaCode());
  const [isRefreshingCaptcha, setIsRefreshingCaptcha] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [prevApplyRequest, setPrevApplyRequest] = useState(applyRequest);
  const [prevInitialCourse, setPrevInitialCourse] = useState(initialCourse);

  const panelRef = useRef(null);
  const handleRef = useRef(null);
  const nameInputRef = useRef(null);
  const captchaTimerRef = useRef(null);
  const wasOpenRef = useRef(isOpen);

  // Sync course selection whenever triggered from a faculty card/modal or prop change
  if (applyRequest && applyRequest !== prevApplyRequest) {
    setPrevApplyRequest(applyRequest);
    setPrevInitialCourse(initialCourse);
    if (applyRequest.course) {
      setFormData((prev) => ({ ...prev, course: applyRequest.course }));
    }
    setIsSubmitted(false);
    setErrorMessage('');
  } else if (initialCourse && initialCourse !== prevInitialCourse) {
    setPrevInitialCourse(initialCourse);
    setFormData((prev) => ({ ...prev, course: initialCourse }));
  }

  // Generate random captcha code
  const generateCaptcha = () => {
    setIsRefreshingCaptcha(true);
    setCaptchaCode(createCaptchaCode());
    if (captchaTimerRef.current) clearTimeout(captchaTimerRef.current);
    captchaTimerRef.current = setTimeout(() => setIsRefreshingCaptcha(false), 300);
  };

  useEffect(() => {
    return () => {
      if (captchaTimerRef.current) clearTimeout(captchaTimerRef.current);
    };
  }, []);

  // Support Escape dismissal and prevent off-screen focus leaks
  useEffect(() => {
    let rafId = null;
    if (isOpen && !wasOpenRef.current) {
      rafId = requestAnimationFrame(() => {
        if (nameInputRef.current) {
          nameInputRef.current.focus({ preventScroll: true });
        } else {
          panelRef.current?.focus({ preventScroll: true });
        }
      });
    } else if (!isOpen && wasOpenRef.current) {
      if (panelRef.current?.contains(document.activeElement)) {
        handleRef.current?.focus({ preventScroll: true });
      }
    }
    wasOpenRef.current = isOpen;

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onToggle();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      // Allow only numbers and max 10 digits
      const numeric = value.replace(/[^0-9]/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: numeric }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (formData.phone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.course) {
      setErrorMessage('Please select a course of interest.');
      return;
    }

    // Verify captcha (ignore spaces and case)
    const cleanGenerated = captchaCode.replace(/\s+/g, '').toUpperCase();
    const cleanInput = formData.captchaInput.replace(/\s+/g, '').toUpperCase();
    if (cleanGenerated !== cleanInput) {
      setErrorMessage('Incorrect captcha code. Please try again.');
      generateCaptcha();
      setFormData((prev) => ({ ...prev, captchaInput: '' }));
      return;
    }

    // Form success
    setIsSubmitted(true);
    setErrorMessage('');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      course: '',
      captchaInput: ''
    });
    setIsSubmitted(false);
    generateCaptcha();
  };

  return (
    <>
      {/* Mobile & tablet click-away backdrop */}
      <div
        className={`door-overlay-backdrop ${isOpen ? 'visible' : ''}`}
        onClick={onToggle}
        aria-hidden="true"
      />

      <div className="door-wrapper" id="doorWrapper">
        <div className={`door-unit ${isOpen ? 'open' : ''}`} id="doorUnit">
          <button
            type="button"
            className="door-handle"
            id="doorHandle"
            ref={handleRef}
            onClick={onToggle}
            aria-label={isOpen ? "Close application form" : "Open application form"}
            aria-expanded={isOpen}
            aria-controls="doorPanel"
          >
            <i className="fas fa-chevron-left dh-icon" aria-hidden="true"></i>
            <span className="dh-label">Apply Now</span>
          </button>

          <div
            className="door-panel"
            id="doorPanel"
            ref={panelRef}
            role="dialog"
            aria-modal={isOpen ? 'true' : undefined}
            aria-label="Admissions Application Form"
            tabIndex={-1}
            inert={!isOpen}
          >
            <span className="eyebrow s-eyebrow">Admissions 2026</span>
            <h4 className="s-panel-title">Start Your Application</h4>
            <p className="s-panel-note">Share your details — our team will reach out within 24 hours.</p>

            {isSubmitted ? (
              <div className="form-success-banner" role="status">
                <i className="fas fa-circle-check" aria-hidden="true"></i>
                <h5>Application Received!</h5>
                <p>
                  Thank you, <strong>{formData.name}</strong>. Our admissions counselor will contact you at{' '}
                  <strong>{formData.phone}</strong> regarding <strong>{formData.course}</strong> admissions.
                </p>
                <button
                  type="button"
                  className="btn-submit-panel"
                  onClick={handleReset}
                  style={{ marginTop: '18px' }}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form id="myForm" onSubmit={handleSubmit} noValidate>
                {errorMessage && (
                  <div
                    style={{
                      background: '#fde8e8',
                      color: '#9b1c1c',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      marginBottom: '14px',
                      fontWeight: '500'
                    }}
                    role="alert"
                  >
                    <i className="fas fa-circle-exclamation" style={{ marginRight: '6px' }}></i>
                    {errorMessage}
                  </div>
                )}

                <div className="field-group">
                  <label className="form-label" htmlFor="f-name">
                    Full Name *
                  </label>
                  <div className="input-icon-wrap">
                    <i className="fas fa-user" aria-hidden="true"></i>
                    <input
                      type="text"
                      id="f-name"
                      name="name"
                      ref={nameInputRef}
                      className="form-control"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="form-label" htmlFor="f-phone">
                    Phone *
                  </label>
                  <div className="input-icon-wrap">
                    <i className="fas fa-phone" aria-hidden="true"></i>
                    <input
                      type="tel"
                      id="f-phone"
                      name="phone"
                      className="form-control"
                      placeholder="10 digit number"
                      maxLength={10}
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="form-label" htmlFor="f-email">
                    Email *
                  </label>
                  <div className="input-icon-wrap">
                    <i className="fas fa-envelope" aria-hidden="true"></i>
                    <input
                      type="email"
                      id="f-email"
                      name="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="form-label" htmlFor="f-course">
                    Course *
                  </label>
                  <select
                    className="form-select"
                    id="f-course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a course</option>
                    {courseOptions.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group" style={{ marginBottom: 0 }}>
                  <div className="captcha-wrap">
                    <div className="cap_img" id="capDisplay" aria-label={`Captcha code: ${captchaCode}`}>
                      {captchaCode}
                    </div>
                    <button
                      type="button"
                      className="captcha-refresh-btn"
                      onClick={generateCaptcha}
                      aria-label="Refresh captcha code"
                      title="Refresh Captcha"
                    >
                      <i
                        className={`fas fa-sync-alt ${isRefreshingCaptcha ? 'fa-spin' : ''}`}
                        aria-hidden="true"
                      ></i>
                    </button>
                  </div>
                  <input
                    type="text"
                    name="captchaInput"
                    placeholder="Enter captcha"
                    className="form-control"
                    value={formData.captchaInput}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn-submit-panel">
                  Submit Application <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </button>

                <div className="s-panel-footnote">
                  <i className="fas fa-shield-alt" aria-hidden="true"></i>
                  <span>Your details are safe and never shared.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
