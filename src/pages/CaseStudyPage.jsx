import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useContent } from '../lib/content';
import VideoEmbed from '../components/VideoEmbed';
import TileVisual from '../components/TileVisual';
import WorkGridSection from '../components/WorkGridSection';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const { caseStudies, site } = useContent();
  const project = caseStudies.find((c) => c.slug === slug) || caseStudies[0];
  if (!project) return <Navigate to="/work" replace />;
  const related = caseStudies.filter((c) => c.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="case_hero">
        <TileVisual slug={project.slug} image={project.image} />
        <div className="case_hero_scrim" />
        <div className="maxwidth" style={{ position: 'relative', zIndex: 3 }}>
          <Link
            to="/work"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--cyan)',
              marginBottom: 20,
            }}
          >
            <ArrowLeft size={16} /> All Work
          </Link>
          <p className="big_bushy_monobrow">{project.client}</p>
          <h1 className="heading_xl" style={{ marginTop: 10, marginBottom: 16 }}>
            {project.title}
          </h1>
          <div className="tags">{project.categories.join(' · ')}</div>
        </div>
      </section>

      {project.video && (
        <section className="case_module_dark">
          <div className="maxwidth">
            <VideoEmbed url={project.video} title={project.title} />
          </div>
        </section>
      )}

      <section className="case_module_white">
        <div className="maxwidth">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 44,
            }}
          >
            <div>
              <p className="big_bushy_monobrow" style={{ color: 'var(--blue-deep)', marginBottom: 12 }}>
                OVERVIEW &amp; CHALLENGE
              </p>
              <p className="lead" style={{ margin: '0 0 18px', fontWeight: 400 }}>
                {project.summary}
              </p>
              <p style={{ margin: 0, fontSize: 17, opacity: 0.85 }}>{project.challenge}</p>
            </div>

            <div>
              <p className="big_bushy_monobrow" style={{ color: 'var(--blue-deep)', marginBottom: 12 }}>
                ROLE &amp; TOOLS
              </p>
              <p style={{ fontWeight: 700, fontSize: 18, margin: '0 0 6px' }}>{project.role}</p>
              <p style={{ margin: '0 0 20px', opacity: 0.75 }}>{project.year}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      background: '#eef3fa',
                      color: '#0e1b3d',
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="case_module_dark">
        <div className="maxwidth">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 44,
              alignItems: 'center',
            }}
          >
            <div>
              <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)', marginBottom: 12 }}>
                EXECUTION &amp; WORKFLOW
              </p>
              <p className="lead" style={{ margin: 0 }}>
                {project.solution}
              </p>
            </div>

            <div>
              <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)', marginBottom: 14 }}>
                KEY DELIVERABLES
              </p>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {project.deliverables.map((d) => (
                  <li key={d} style={{ fontSize: 17 }}>
                    {d}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 28 }}>
                <Link to="/contact" className="button">
                  Book {site.fullName.split(' ')[0]} for a similar project <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkGridSection items={related} />
    </>
  );
}
