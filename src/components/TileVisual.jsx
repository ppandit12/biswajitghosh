import React from 'react';
import { mediaUrl } from '../lib/content';

/**
 * Rich, layered editorial backdrops for each portfolio tile with authentic
 * video-editing & broadcast motifs (SMPTE timecodes, safe frames, waveforms,
 * timelines, LUT color wheels, and kinetic depth lighting).
 */
export default function TileVisual({ slug, image }) {
  if (image) return <img className="tile_bg tile_photo" src={mediaUrl(image)} alt="" loading="lazy" />;

  const configs = {
    'tmc-west-bengal': {
      bg: 'radial-gradient(circle at 74% 26%, #ff9f1c 0%, #c85514 22%, #0a4d8c 54%, #03152e 100%)',
      accent1: '#ff9f1c',
      accent2: '#71eaff',
      tc: 'TC 00:42:18:14 · 4K 24FPS',
      badge: 'CAMPAIGN FILM',
      motif: 'waveform',
    },
    'ipac-digital-war-room': {
      bg: 'radial-gradient(circle at 22% 28%, #00c4ff 0%, #02499a 48%, #020b2e 100%)',
      accent1: '#71eaff',
      accent2: '#fe7e2d',
      tc: 'SEQ 09 · RAPID CUT',
      badge: 'WAR ROOM',
      motif: 'timeline',
    },
    'newsroom-cut': {
      bg: 'radial-gradient(circle at 80% 22%, #3a86ff 0%, #102a43 56%, #050f1f 100%)',
      accent1: '#ff4d6d',
      accent2: '#71eaff',
      tc: 'LIVE · REC ● 01:14:09',
      badge: 'BROADCAST',
      motif: 'broadcast',
    },
    'kinetic-motion': {
      bg: 'radial-gradient(circle at 50% 35%, #8a2be2 0%, #3a0ca3 46%, #0b1433 100%)',
      accent1: '#a8ff00',
      accent2: '#71eaff',
      tc: 'AE COMP · 60FPS',
      badge: 'MOTION LAB',
      motif: 'ribbons',
    },
    'ai-artist-series': {
      bg: 'radial-gradient(circle at 65% 28%, #ff47a3 0%, #431c7b 46%, #0b112d 100%)',
      accent1: '#71eaff',
      accent2: '#ffb703',
      tc: 'GEN-FRAME · 8K RAW',
      badge: 'AI STUDIO',
      motif: 'neural',
    },
    'freelance-reels': {
      bg: 'radial-gradient(circle at 30% 36%, #00b4d8 0%, #005b96 46%, #0b1633 100%)',
      accent1: '#fda000',
      accent2: '#71eaff',
      tc: '9:16 REEL · GRADE v3',
      badge: 'COMMERCIAL',
      motif: 'reels',
    },
  };

  const c = configs[slug] || configs['tmc-west-bengal'];

  return (
    <div className="tile_bg" style={{ background: c.bg }} aria-hidden="true">
      {/* Subtle cinematic HUD top bar */}
      <div
        style={{
          position: 'absolute',
          top: 18,
          left: 20,
          right: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.16em',
          color: 'rgba(255,255,255,0.68)',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          zIndex: 1,
        }}
      >
        <span
          style={{
            padding: '4px 9px',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.28)',
            background: 'rgba(0,0,0,0.24)',
          }}
        >
          {c.badge}
        </span>
        <span style={{ opacity: 0.78 }}>{c.tc}</span>
      </div>

      {/* Depth spotlight sheen */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 38%, rgba(0,0,0,0.28) 100%)',
        }}
      />

      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', opacity: 0.72 }}
      >
        <defs>
          <radialGradient id={`glow-${slug}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={c.accent1} stopOpacity="0.48" />
            <stop offset="100%" stopColor={c.accent1} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="560" cy="180" r="210" fill={`url(#glow-${slug})`} />

        {c.motif === 'waveform' && (
          <g>
            {/* Stage spotlight rays */}
            <polygon points="480,0 640,0 780,500 320,500" fill={c.accent1} opacity="0.12" />
            <polygon points="120,0 240,0 380,500 -40,500" fill={c.accent2} opacity="0.08" />
            {/* Audio waveform */}
            {Array.from({ length: 34 }).map((_, i) => {
              const h = 34 + Math.abs(Math.sin(i * 0.55)) * 168;
              return (
                <rect
                  key={i}
                  x={70 + i * 20}
                  y={240 - h / 2}
                  width="8"
                  height={h}
                  rx="4"
                  fill={i % 3 === 0 ? c.accent1 : '#ffffff'}
                  opacity={i > 12 && i < 24 ? 0.65 : 0.34}
                />
              );
            })}
            <line x1="428" y1="70" x2="428" y2="390" stroke={c.accent2} strokeWidth="2.5" opacity="0.8" />
            <circle cx="428" cy="70" r="6" fill={c.accent2} />
          </g>
        )}

        {c.motif === 'timeline' && (
          <g>
            <rect x="60" y="96" width="680" height="34" rx="7" fill={c.accent1} opacity="0.34" />
            <rect x="130" y="142" width="420" height="34" rx="7" fill={c.accent2} opacity="0.48" />
            <rect x="90" y="188" width="590" height="34" rx="7" fill="#ffffff" opacity="0.24" />
            <rect x="210" y="234" width="380" height="34" rx="7" fill={c.accent1} opacity="0.34" />
            <rect x="60" y="280" width="290" height="34" rx="7" fill="#3a86ff" opacity="0.4" />
            <rect x="368" y="280" width="320" height="34" rx="7" fill={c.accent2} opacity="0.4" />
            <line x1="410" y1="68" x2="410" y2="345" stroke="#ffffff" strokeWidth="3" opacity="0.9" />
            <polygon points="400,64 420,64 410,80" fill={c.accent2} />
          </g>
        )}

        {c.motif === 'broadcast' && (
          <g>
            {/* Camera viewfinder reticle */}
            <path d="M120 120h60M120 120v60M680 120h-60M680 120v60M120 380h60M120 380v-60M680 380h-60M680 380v-60" stroke="#ffffff" strokeWidth="3" opacity="0.45" fill="none" />
            <circle cx="400" cy="240" r="110" fill="none" stroke={c.accent2} strokeWidth="2.5" opacity="0.42" strokeDasharray="8 8" />
            <circle cx="400" cy="240" r="56" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
            <circle cx="170" cy="154" r="9" fill={c.accent1} />
            <rect x="190" y="146" width="52" height="16" rx="4" fill={c.accent1} opacity="0.85" />
          </g>
        )}

        {c.motif === 'ribbons' && (
          <g>
            <path d="M-40 310 C 160 90, 420 430, 840 110" fill="none" stroke={c.accent1} strokeWidth="46" strokeLinecap="round" opacity="0.58" />
            <path d="M-40 180 C 200 390, 520 50, 840 270" fill="none" stroke={c.accent2} strokeWidth="32" strokeLinecap="round" opacity="0.56" />
            <path d="M60 390 C 260 180, 500 320, 760 140" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
          </g>
        )}

        {c.motif === 'neural' && (
          <g>
            <circle cx="280" cy="260" r="130" fill={c.accent2} opacity="0.22" />
            <path d="M140 280 L300 130 L480 240 L650 110 L720 260" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.5" />
            <path d="M220 360 L300 130 L440 340 L650 110" fill="none" stroke={c.accent1} strokeWidth="2" opacity="0.45" />
            {[
              [140, 280, 12],
              [300, 130, 18],
              [480, 240, 15],
              [650, 110, 16],
              [440, 340, 10],
              [720, 260, 11],
            ].map(([cx, cy, r], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={r} fill={idx % 2 === 0 ? c.accent1 : '#ffffff'} opacity="0.88" />
            ))}
          </g>
        )}

        {c.motif === 'reels' && (
          <g>
            <rect x="110" y="76" width="175" height="310" rx="22" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
            <rect x="312" y="54" width="175" height="310" rx="22" fill="rgba(255,255,255,0.16)" stroke={c.accent2} strokeWidth="2.5" />
            <rect x="514" y="76" width="175" height="310" rx="22" fill="rgba(255,255,255,0.1)" stroke={c.accent1} strokeWidth="2" />
            <circle cx="400" cy="209" r="34" fill="rgba(0,0,0,0.36)" stroke="#ffffff" strokeWidth="2" />
            <polygon points="391,193 418,209 391,225" fill="#ffffff" />
          </g>
        )}
      </svg>
    </div>
  );
}
