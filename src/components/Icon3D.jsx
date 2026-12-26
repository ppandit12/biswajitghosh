import React from 'react';

export default function Icon3D({ type, className = '', style = {} }) {
  switch (type) {
    case 'camera':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="camBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff9f2e" />
              <stop offset="55%" stopColor="#ff6b1a" />
              <stop offset="100%" stopColor="#d94400" />
            </linearGradient>
            <linearGradient id="camTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#bfd9ee" />
            </linearGradient>
            <radialGradient id="camLens" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#94e8ff" />
              <stop offset="35%" stopColor="#434190" />
              <stop offset="75%" stopColor="#161b33" />
              <stop offset="100%" stopColor="#090c1a" />
            </radialGradient>
          </defs>
          <rect x="34" y="28" width="32" height="14" rx="5" fill="url(#camTop)" />
          <rect x="108" y="24" width="22" height="16" rx="6" fill="#9b5de5" />
          <rect x="18" y="38" width="124" height="92" rx="22" fill="url(#camBody)" />
          <rect x="24" y="44" width="112" height="36" rx="14" fill="rgba(255,255,255,0.18)" />
          <circle cx="80" cy="84" r="36" fill="#1e2a4a" stroke="#dbeafe" strokeWidth="5" />
          <circle cx="80" cy="84" r="27" fill="url(#camLens)" />
          <ellipse cx="70" cy="72" rx="9" ry="5" transform="rotate(-25 70 72)" fill="rgba(255,255,255,0.72)" />
          <circle cx="122" cy="56" r="6" fill="#71eaff" />
        </svg>
      );

    case 'brain':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
          <defs>
            <radialGradient id="brainGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ff9ce3" />
              <stop offset="55%" stopColor="#ff47a3" />
              <stop offset="100%" stopColor="#b8146b" />
            </radialGradient>
          </defs>
          <path
            d="M46 110c-16 0-28-13-28-29 0-10 5-19 13-24-2-14 8-27 23-28 7-9 20-13 31-9 12-5 27-1 34 10 14 2 24 14 23 28 8 5 12 14 12 24 0 17-14 30-31 30h-14c-4 10-14 17-26 17s-22-7-26-17H46z"
            fill="url(#brainGrad)"
          />
          <path
            d="M48 64c8-6 18-3 22 4m18-16c10-3 20 3 22 13m-52 24c10 4 20 0 25-8m14 12c11 4 22-1 26-10"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="56" cy="48" rx="14" ry="7" transform="rotate(-20 56 48)" fill="rgba(255,255,255,0.45)" />
        </svg>
      );

    case 'hand':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="handGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffb347" />
              <stop offset="50%" stopColor="#ff731d" />
              <stop offset="100%" stopColor="#d14200" />
            </linearGradient>
          </defs>
          <path
            d="M54 136V88c0-9 7-16 15-16h4V34c0-7 5-12 12-12s12 5 12 12v30h4c7-5 17-2 20 6 4 9 0 19-8 23l-4 2c4 15-3 31-18 35H68c-8 0-14-4-14-4z"
            fill="url(#handGrad)"
          />
          <circle cx="54" cy="76" r="22" fill="none" stroke="url(#handGrad)" strokeWidth="14" />
          <ellipse cx="83" cy="36" rx="4" ry="10" fill="rgba(255,255,255,0.4)" />
        </svg>
      );

    case 'glasses':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="glassFrame" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c77dff" />
              <stop offset="100%" stopColor="#6c1dff" />
            </linearGradient>
            <linearGradient id="lensSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#71eaff" />
              <stop offset="50%" stopColor="#1b4fd8" />
              <stop offset="100%" stopColor="#0d1b4c" />
            </linearGradient>
          </defs>
          <path d="M18 68l22-18h18M142 68l-22-18h-18" stroke="url(#glassFrame)" strokeWidth="8" strokeLinecap="round" fill="none" />
          <rect x="16" y="64" width="58" height="44" rx="16" fill="url(#glassFrame)" />
          <rect x="86" y="64" width="58" height="44" rx="16" fill="url(#glassFrame)" />
          <rect x="70" y="72" width="20" height="10" rx="4" fill="url(#glassFrame)" />
          <rect x="23" y="71" width="44" height="30" rx="11" fill="url(#lensSky)" />
          <rect x="93" y="71" width="44" height="30" rx="11" fill="url(#lensSky)" />
          <path d="M29 76l18 18M99 76l18 18" stroke="rgba(255,255,255,0.55)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'phone':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="phoneBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#71eaff" />
              <stop offset="50%" stopColor="#1e6bff" />
              <stop offset="100%" stopColor="#12277a" />
            </linearGradient>
            <linearGradient id="phoneScreen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffd166" />
              <stop offset="45%" stopColor="#ff47a3" />
              <stop offset="100%" stopColor="#3a86ff" />
            </linearGradient>
          </defs>
          <g transform="rotate(-14 80 80)">
            <rect x="44" y="16" width="72" height="128" rx="18" fill="url(#phoneBody)" />
            <rect x="51" y="23" width="58" height="114" rx="13" fill="url(#phoneScreen)" />
            <rect x="68" y="27" width="24" height="6" rx="3" fill="#0e1b3d" />
            <polygon points="73,68 95,80 73,92" fill="rgba(255,255,255,0.9)" />
          </g>
        </svg>
      );

    case 'spark':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d9ff00" />
              <stop offset="55%" stopColor="#52e500" />
              <stop offset="100%" stopColor="#009e49" />
            </linearGradient>
          </defs>
          <path
            d="M84 14l16 42 44 10-34 29 6 45-38-24-40 20 10-44-32-32 45-6z"
            fill="url(#sparkGrad)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <polygon points="72,62 102,79 72,96" fill="#ffffff" />
        </svg>
      );

    case 'tv':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="tvCase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c77dff" />
              <stop offset="100%" stopColor="#5a189a" />
            </linearGradient>
          </defs>
          <rect x="20" y="34" width="120" height="96" rx="18" fill="url(#tvCase)" />
          <rect x="32" y="46" width="76" height="68" rx="12" fill="#ffffff" />
          <circle cx="70" cy="80" r="24" fill="#6c2bd9" />
          <circle cx="62" cy="74" r="3.5" fill="#fff" />
          <circle cx="78" cy="74" r="3.5" fill="#fff" />
          <path d="M58 84c4 8 20 8 24 0" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="122" cy="64" r="7" fill="#e0aaff" />
          <circle cx="122" cy="86" r="7" fill="#e0aaff" />
          <rect x="114" y="102" width="16" height="6" rx="3" fill="#ff70a6" />
        </svg>
      );

    case 'keyboard':
      return (
        <svg viewBox="0 0 180 120" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="kbCase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffb347" />
              <stop offset="100%" stopColor="#f76b1c" />
            </linearGradient>
          </defs>
          <g transform="rotate(-12 90 60)">
            <rect x="16" y="24" width="148" height="72" rx="12" fill="url(#kbCase)" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
              <rect key={`r1-${c}`} x={24 + c * 16.5} y="33" width="13" height="12" rx="3" fill="#ffffff" />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
              <rect key={`r2-${c}`} x={24 + c * 16.5} y="49" width="13" height="12" rx="3" fill={c === 0 || c === 7 ? '#ff9f1c' : '#ffffff'} />
            ))}
            <rect x="24" y="65" width="22" height="12" rx="3" fill="#ff9f1c" />
            <rect x="50" y="65" width="66" height="12" rx="3" fill="#ffffff" />
            <rect x="120" y="65" width="32" height="12" rx="3" fill="#ff9f1c" />
          </g>
        </svg>
      );

    case 'cursor':
      return (
        <svg viewBox="0 0 140 140" className={className} style={style} aria-hidden="true">
          <defs>
            <linearGradient id="curGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#b8d8f0" />
            </linearGradient>
          </defs>
          <polygon points="34,20 106,66 72,76 92,112 76,120 56,84 34,104" fill="url(#curGrad)" stroke="#1e293b" strokeWidth="6" strokeLinejoin="round" />
        </svg>
      );

    case 'monogram':
      return (
        <svg viewBox="0 0 320 320" className={className} style={style} aria-hidden="true">
          <defs>
            <radialGradient id="milkDrop" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#e8f6ff" />
              <stop offset="100%" stopColor="#9cd8fb" />
            </radialGradient>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#004e89" floodOpacity="0.32" />
            </filter>
          </defs>
          <g filter="url(#softGlow)">
            <path
              d="M84 52c0-14 11-24 26-24h56c42 0 70 20 70 54 0 22-14 38-34 45 26 7 42 26 42 52 0 38-30 62-76 62h-58c-15 0-26-11-26-26V52zm48 16v46h28c18 0 28-8 28-23s-10-23-28-23h-28zm0 82v52h34c20 0 32-9 32-26s-12-26-32-26h-34z"
              fill="url(#milkDrop)"
            />
            <path d="M254 238c0 16-12 28-24 28s-24-12-24-28c0-14 16-36 24-44 8 8 24 30 24 44z" fill="url(#milkDrop)" />
          </g>
        </svg>
      );

    default:
      return null;
  }
}
