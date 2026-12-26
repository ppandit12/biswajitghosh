import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import TileVisual from './TileVisual';

export default function WorkGridSection({ items = CASE_STUDIES, showExploreButton = true }) {
  return (
    <section className="work_band" aria-label="Featured work">
      <div className="tiles_wrap">
        <div className="tiles">
          {items.map((item) => (
            <Link
              key={item.slug}
              to={`/case-study/${item.slug}`}
              className={`tile ${item.gridClass}`}
            >
              <TileVisual slug={item.slug} />
              <div className="tile_scrim" />
              <div className="tile_tint" style={{ background: item.tint }} />
              <div className="tile_inner">
                <div className="tile_client">{item.client}</div>
                <h3 className="tile_title">{item.title}</h3>
                <div className="tile_cats">{item.categories.join(' · ')}</div>
              </div>
            </Link>
          ))}
        </div>

        {showExploreButton && (
          <div className="work_more">
            <Link to="/work" className="button">
              Explore all my work <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
