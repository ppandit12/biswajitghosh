import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent } from '../lib/content';
import TileVisual from './TileVisual';

export default function WorkGridSection({ items, showExploreButton = true }) {
  const { caseStudies } = useContent();

  return (
    <section className="work_band" aria-label="Featured work">
      <div className="tiles_wrap">
        <div className="tiles">
          {(items || caseStudies).map((item) => (
            <Link
              key={item.slug}
              to={`/case-study/${item.slug}`}
              className={`tile ${item.gridClass}`}
            >
              <TileVisual slug={item.slug} image={item.image} />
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
