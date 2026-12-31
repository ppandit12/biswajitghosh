import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useContent } from '../lib/content';

export default function ReviewsMarqueeSection({ centered = false }) {
  const { reviews, marquee } = useContent();
  const [index, setIndex] = useState(0);
  const current = reviews[index] || reviews[0];

  const nextReview = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="reviews" aria-label="Collaborator reviews and tools">
      {current && <div className="maxwidth">
        <div
          className="reviews_carousel"
          style={centered ? { marginInline: 'auto', textAlign: 'center' } : undefined}
        >
          <div className="reviews_stars" aria-label="5 out of 5 stars">
            ★★★★★
          </div>
          <blockquote key={index} className="review_quote">
            “{current.quote}”
          </blockquote>
          <div
            className="review_meta"
            style={centered ? { justifyContent: 'center' } : undefined}
          >
            <span className="review_name">
              {current.name} — {current.role}
            </span>
            <button type="button" className="another_btn" onClick={nextReview}>
              <RefreshCw size={14} />
              Another one
            </button>
          </div>
        </div>
      </div>}

      <div className="logos_marquee" aria-label="Experience and tools marquee">
        <div className="logos_track">
          {[...marquee, ...marquee].map((item, idx) => (
            <div key={`${item.label}-${idx}`} className="marquee_item">
              <span className="marquee_title">{item.label}</span>
              <span className="marquee_sub">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
