import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../lib/content';

export default function GoogleRatingWidget({ hidden }) {
  const { site, reviews } = useContent();
  const [open, setOpen] = useState(false);

  if (hidden || !site.showRatingWidget || !reviews.length) return null;

  return (
    <div className="mkr">
      {open && (
        <div className="mkr_panel" role="dialog" aria-label="Client Reviews">
          <div className="mkr_panel_head">
            <div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{site.fullName}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                <span style={{ fontWeight: 800 }}>5.0</span>
                <span className="mkr_stars">★★★★★</span>
                <span style={{ color: '#5b6784' }}>{reviews.length} reviews</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close reviews"
              style={{
                border: 0,
                background: '#eef3fa',
                width: 30,
                height: 30,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                color: '#0e1b3d',
              }}
            >
              <X size={16} />
            </button>
          </div>

          <div className="mkr_panel_actions">
            <Link to="/work" className="mkr_btn_sec" onClick={() => setOpen(false)}>
              See all work
            </Link>
            <Link to="/contact" className="mkr_btn_pri" onClick={() => setOpen(false)}>
              Work together
            </Link>
          </div>

          <div className="mkr_panel_list">
            {reviews.map((r, i) => (
              <div key={i} className="mkr_item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <div className="mkr_avatar">{r.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: '#5b6784' }}>{r.role}</div>
                  </div>
                </div>
                <div className="mkr_stars" style={{ marginBottom: 4 }}>
                  ★★★★★
                </div>
                <p style={{ margin: 0, fontSize: 13, color: '#33405e', lineHeight: 1.45 }}>
                  “{r.quote}”
                </p>
              </div>
            ))}
          </div>

          <div className="mkr_panel_foot">Verified Collaborations · {site.addressLine1}</div>
        </div>
      )}

      <button
        type="button"
        className="mkr_badge"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
        <div>
          <span className="mkr_badge_label">CLIENT RATING</span>
          <span className="mkr_badge_score">
            5.0 <span className="mkr_stars">★★★★★</span>
          </span>
        </div>
      </button>
    </div>
  );
}
