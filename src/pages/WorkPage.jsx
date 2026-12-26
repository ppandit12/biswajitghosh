import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/siteData';
import WorkGridSection from '../components/WorkGridSection';

const FILTERS = [
  'All Work',
  'Political Campaigns',
  'Video Editing',
  'Motion Graphics',
  'News & Digital',
  'AI Artist',
];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = CASE_STUDIES.filter(
    (item) => activeFilter === 'All Work' || item.filterKey === activeFilter
  );

  const sorted =
    sortBy === 'latest' ? [...filtered].reverse() : filtered;

  return (
    <>
      <section className="page_head">
        <div className="maxwidth">
          <div className="subnav_pills" role="tablist" aria-label="Filter work by category">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`subnav_pill ${activeFilter === f ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <p className="big_bushy_monobrow">PORTFOLIO &amp; CAMPAIGNS</p>
          <h1 className="heading_xl">
            THE CREAM OF THE <span className="accent">CUT</span>
          </h1>
          <p className="lead">
            Selected political campaign films, I-PAC digital war-room reels, newsroom edits,
            After Effects motion packages, and generative AI storytelling.
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span className="big_bushy_monobrow" style={{ opacity: 0.7 }}>
              SORT BY:
            </span>
            <button
              type="button"
              className={`subnav_pill ${sortBy === 'featured' ? 'is-active' : ''}`}
              onClick={() => setSortBy('featured')}
            >
              Featured
            </button>
            <button
              type="button"
              className={`subnav_pill ${sortBy === 'latest' ? 'is-active' : ''}`}
              onClick={() => setSortBy('latest')}
            >
              Latest
            </button>
          </div>
        </div>
      </section>

      <WorkGridSection items={sorted} showExploreButton={false} />
    </>
  );
}
