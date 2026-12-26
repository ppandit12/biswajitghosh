import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Icon3D from '../components/Icon3D';
import WorkGridSection from '../components/WorkGridSection';
import ReviewsMarqueeSection from '../components/ReviewsMarqueeSection';
import { SERVICES, SOFTWARE_TOOLS } from '../data/siteData';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Intro & Software / Campaign Credentials */}
      <section className="intro" id="intro">
        <div className="maxwidth">
          <div className="intro_grid">
            <div className="intro_m">
              <Icon3D type="monogram" style={{ width: 'clamp(220px, 24vw, 340px)' }} />
            </div>

            <div className="intro_text">
              <p className="big_bushy_monobrow">
                VIDEO EDITOR IN{' '}
                <Link to="/contact" style={{ textDecoration: 'underline' }}>
                  KOLKATA, SONARPUR
                </Link>{' '}
                · WEST BENGAL
              </p>

              <h1 className="heading_xl">
                A CREATIVE <span className="accent">VIDEO EDITOR</span> &amp; MOTION GRAPHICS
                ARTIST
              </h1>

              <p className="lead">
                Creative and detail-oriented Video Editor with hands-on experience in{' '}
                <Link to="/services#political-campaigns" className="inline-link">
                  political campaigns
                </Link>
                ,{' '}
                <Link to="/services#news-digital" className="inline-link">
                  news media
                </Link>
                , and{' '}
                <Link to="/work" className="inline-link">
                  digital content creation
                </Link>
                . Skilled in{' '}
                <Link to="/services#video-editing" className="inline-link">
                  video editing
                </Link>
                ,{' '}
                <Link to="/services#motion-graphics" className="inline-link">
                  motion graphics
                </Link>
                , and{' '}
                <Link to="/services#ai-artist" className="inline-link">
                  AI visual storytelling
                </Link>{' '}
                with a strong understanding of political communication — seeking to contribute
                creative expertise to a growth-driven media or political organization.
              </p>

              <div className="awards_strip" aria-label="Software tools and campaign credentials">
                {SOFTWARE_TOOLS.map((tool) => (
                  <div key={tool.code} className="award_badge" title={tool.role}>
                    <div className="award_box">{tool.code}</div>
                    <div className="award_label">
                      {tool.name.replace('Adobe ', '').toUpperCase()}
                    </div>
                  </div>
                ))}
                <div className="award_badge" title="1 Year Associate Experience">
                  <div className="award_box">1Y</div>
                  <div className="award_label">
                    I-PAC
                    <br />
                    ASSOCIATE
                  </div>
                </div>
                <div className="award_badge" title="TMC – Mamata Banerjee (West Bengal)">
                  <div className="award_box">WB</div>
                  <div className="award_label">
                    TMC
                    <br />
                    CAMPAIGN
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services 2-Column Grid */}
      <section className="services" aria-label="Capabilities and services">
        <div className="maxwidth">
          <hr className="rule" />
          <div className="services_grid">
            {SERVICES.map((svc) => (
              <Link key={svc.id} to={`/services#${svc.id}`} className="service_card">
                <div className="service_head">
                  <h2 className="service_title">{svc.title}</h2>
                  <Icon3D type={svc.iconType} className="icon3d" />
                </div>
                <p className="service_desc">{svc.description}</p>
                <div className="tags">{svc.tags.join(' · ')}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Grid */}
      <WorkGridSection />

      {/* Reviews & Client/Tool Marquee */}
      <ReviewsMarqueeSection />
    </>
  );
}
