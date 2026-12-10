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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [honeypot, setHoneypot] = useState('');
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
    setSubmittedInfo(null);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validation
    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (formData.phone.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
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

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/apply.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: trimmedName,
          phone: formData.phone,
          email: trimmedEmail,
          course: formData.course,
          website: honeypot
        })
      });

      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json') ? await response.json() : null;

      if (!response.ok || !result?.ok) {
        throw new Error(
          result?.message ||
            'Unable to submit your application right now. Please try again or email admission@swaminarayanuniversity.ac.in.'
        );
      }

      setSubmittedInfo({
        name: trimmedName,
        phone: formData.phone,
        email: trimmedEmail,
        course: formData.course
      });
      setIsSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        course: formData.course,
        captchaInput: ''
      });
      setHoneypot('');
      generateCaptcha();
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : 'Network error while submitting. Please try again or call +91 63576 75561.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      course: '',
      captchaInput: ''
    });
    setHoneypot('');
    setSubmittedInfo(null);
    setIsSubmitted(false);
    setErrorMessage('');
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
            <span className="eyebrow s-eyebrow">Admissions 2027</span>
            <h4 className="s-panel-title">Start Your Application</h4>
            <p className="s-panel-note">Share your details — our team will reach out within 24 hours.</p>

            {isSubmitted ? (
              <div className="form-success-banner" role="status">
                <i className="fas fa-circle-check" aria-hidden="true"></i>
                <h5>Application Received!</h5>
                <p>
                  Thank you, <strong>{submittedInfo?.name}</strong>. Your inquiry for{' '}
                  <strong>{submittedInfo?.course}</strong> has been sent to{' '}
                  <strong>admission@swaminarayanuniversity.ac.in</strong>. Our admissions counselor will reach out at{' '}
                  <strong>+91 {submittedInfo?.phone}</strong>.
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
              <form id="myForm" onSubmit={handleSubmit} aria-busy={isSubmitting} noValidate>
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

                <div className="form-honeypot" aria-hidden="true">
                  <label htmlFor="f-website">Website</label>
                  <input
                    type="text"
                    id="f-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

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
                      autoComplete="name"
                      maxLength={120}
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
                      inputMode="numeric"
                      autoComplete="tel-national"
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
                      autoComplete="email"
                      maxLength={160}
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

                <button type="submit" className="btn-submit-panel" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-circle-notch fa-spin" aria-hidden="true"></i> Sending Application...
                    </>
                  ) : (
                    <>
                      Submit Application <i className="fas fa-arrow-right" aria-hidden="true"></i>
                    </>
                  )}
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
