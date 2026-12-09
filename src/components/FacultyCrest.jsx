import React from 'react';

export default function FacultyCrest({ icon, title }) {
  return (
    <div className="faculty-crest" title={`${title} Insignia`}>
      <svg
        viewBox="0 0 100 115"
        className="faculty-crest-svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="crestShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10184a" />
            <stop offset="100%" stopColor="#060c24" />
          </linearGradient>
          <linearGradient id="crestGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7e5b4" />
            <stop offset="50%" stopColor="#dfb256" />
            <stop offset="100%" stopColor="#b8862f" />
          </linearGradient>
        </defs>

        {/* Graduation Cap (Mortarboard) on top */}
        <g className="crest-cap">
          {/* Cap diamond */}
          <polygon
            points="50,4 82,16 50,26 18,16"
            fill="url(#crestGoldGrad)"
          />
          {/* Cap skullcap band */}
          <path
            d="M 30 20 L 30 28 Q 50 36 70 28 L 70 20"
            fill="#0a1230"
            stroke="url(#crestGoldGrad)"
            strokeWidth="1.2"
          />
          {/* Cap button & tassel */}
          <circle cx="50" cy="15" r="2.2" fill="#ffffff" />
          <path
            d="M 50 15 Q 68 18 72 27 L 72 34"
            stroke="url(#crestGoldGrad)"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="72" cy="35" r="1.6" fill="url(#crestGoldGrad)" />
        </g>

        {/* Shield Outer Outline */}
        <path
          d="M 14 30 C 14 30 30 26 50 26 C 70 26 86 30 86 30 C 86 64 74 94 50 112 C 26 94 14 64 14 30 Z"
          fill="url(#crestShieldGrad)"
          stroke="url(#crestGoldGrad)"
          strokeWidth="2.5"
        />

        {/* Shield Inner Inset Border */}
        <path
          d="M 20 34 C 20 34 32 30.5 50 30.5 C 68 30.5 80 34 80 34 C 80 62 70 88 50 104 C 30 88 20 62 20 34 Z"
          fill="none"
          stroke="rgba(223, 178, 86, 0.45)"
          strokeWidth="1.2"
          strokeDasharray="2 1"
        />
      </svg>

      {/* FontAwesome Icon Centered in Shield */}
      <div className="crest-icon-wrap" aria-hidden="true">
        <i className={icon || 'fas fa-graduation-cap'}></i>
      </div>
    </div>
  );
}
