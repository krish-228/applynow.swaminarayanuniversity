import React, { useMemo } from 'react';
import QRCode from 'qrcode';
import { BROCHURE_URL } from '../data/universityData';

function BrochureQrSvg({ value }) {
  const { size, pathData } = useMemo(() => {
    const { modules } = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const moduleCount = modules.size;
    const data = modules.data;
    const paths = [];

    for (let y = 0; y < moduleCount; y += 1) {
      let runStart = -1;
      for (let x = 0; x < moduleCount; x += 1) {
        const isDark = Boolean(data[y * moduleCount + x]);
        if (isDark && runStart === -1) {
          runStart = x;
        } else if (!isDark && runStart !== -1) {
          paths.push(`M${runStart} ${y}h${x - runStart}v1h-${x - runStart}z`);
          runStart = -1;
        }
      }
      if (runStart !== -1) {
        paths.push(`M${runStart} ${y}h${moduleCount - runStart}v1h-${moduleCount - runStart}z`);
      }
    }

    return { size: moduleCount, pathData: paths.join('') };
  }, [value]);

  return (
    <svg
      viewBox={`-2 -2 ${size + 4} ${size + 4}`}
      className="footer-qr-svg"
      role="img"
      aria-label="QR code to scan Campus E-Brochure"
      shapeRendering="crispEdges"
    >
      <rect x={-2} y={-2} width={size + 4} height={size + 4} fill="#ffffff" />
      <path d={pathData} fill="#0a1230" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img
                src="https://www.swaminarayanuniversity.ac.in/applynow/assets/image/logo_new.png"
                alt="Swaminarayan University"
                className="footer-logo-img"
                loading="lazy"
              />
            </div>
            <p className="desc">
              Shree Swaminarayan Vishvamangal Gurukul, Kalol, Gujarat. Holistic education blending academic excellence with spiritual enrichment.
            </p>
            <div className="social-links" aria-label="Social Media Links">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f" aria-hidden="true"></i>
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram" aria-hidden="true"></i>
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <i className="fab fa-youtube" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="#">Home</a>
            <a href="#faculties">Programs</a>
            <a href="#about">About</a>
            <a href="#events">Campus Events</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <p>
              <i className="fas fa-map-pin" aria-hidden="true"></i>
              <span>Ahmedabad-Mehsana Hwy, Kalol</span>
            </p>
            <div className="footer-contact-group">
              <i className="fas fa-phone" aria-hidden="true"></i>
              <div className="footer-contact-lines">
                <div>
                  <span className="footer-contact-tag">Admissions:</span>{' '}
                  <a href="tel:+916357675561">+91 63576 75561</a>
                </div>
                <div>
                  <span className="footer-contact-tag">General:</span>{' '}
                  <a href="tel:+916357675561">+91 63576 75561</a>,{' '}
                  <a href="tel:+916357675562">+91 63576 75562</a>
                </div>
              </div>
            </div>
            <div className="footer-contact-group">
              <i className="fas fa-envelope" aria-hidden="true"></i>
              <div className="footer-contact-lines">
                <div>
                  <span className="footer-contact-tag">Admissions:</span>{' '}
                  <a href="mailto:admission@swaminarayanuniversity.ac.in">
                    admission@swaminarayanuniversity.ac.in
                  </a>
                </div>
                <div>
                  <span className="footer-contact-tag">General:</span>{' '}
                  <a href="mailto:info@swaminarayanuniversity.ac.in">
                    info@swaminarayanuniversity.ac.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-qr-col">
            <h4>E-Brochure</h4>
            <div className="footer-qr-card">
              <div className="footer-qr-frame">
                <BrochureQrSvg value={BROCHURE_URL} />
              </div>
              <span className="footer-qr-hint">Scan QR code</span>
            </div>
          </div>
        </div>

        <div className="footer-copy">
          <p>&copy; 2026 Swaminarayan University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
