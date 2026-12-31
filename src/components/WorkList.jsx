import React, { useState } from 'react';
import { useContent } from '../lib/content';
import RichText from './RichText';
import WorkGridSection from './WorkGridSection';

export default function WorkList({ eyebrow, heading, text, filters }) {
  const { caseStudies } = useContent();
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = caseStudies.filter(
    (item) => activeFilter === 'All Work' || item.filterKey === activeFilter
  );

  const sorted =
    sortBy === 'latest' ? [...filtered].reverse() : filtered;

  return (
    <>
      <section className="page_head">
        <div className="maxwidth">
          <div className="subnav_pills" role="tablist" aria-label="Filter work by category">
            {['All Work', ...filters].map((f) => (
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

          <p className="big_bushy_monobrow"><RichText text={eyebrow} /></p>
          <h1 className="heading_xl">
            <RichText text={heading} />
          </h1>
          <p className="lead">
            <RichText text={text} />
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
