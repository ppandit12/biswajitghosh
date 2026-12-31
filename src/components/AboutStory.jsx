import React from 'react';
import { useContent } from '../lib/content';
import Icon3D from './Icon3D';

export default function AboutStory() {
  const { site, skills, tools, timeline } = useContent();

  return (
    <section className="about_story">
      <div className="maxwidth">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            alignItems: 'start',
          }}
        >
          {/* Left: Education, Skills & Software from CV */}
          <div>
            <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)', marginBottom: 14 }}>
              EDUCATION &amp; CREDENTIALS
            </p>
            <div
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 'var(--radius)',
                padding: '28px',
                marginBottom: 28,
              }}
            >
              <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 700 }}>
                {site.education.degree}
              </h2>
              <p style={{ margin: '0 0 14px', opacity: 0.85 }}>
                {site.education.university}
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <span className="nav_pill">{site.education.years}</span>
                <span className="nav_pill">GPA: {site.education.gpa}</span>
              </div>
            </div>

            <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)', marginBottom: 14 }}>
              CORE SKILLS (5 / 5)
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
              {skills.map((sk, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 18px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.16)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{sk.name}</div>
                    <div style={{ fontSize: 13, opacity: 0.75 }}>{sk.tool}</div>
                  </div>
                  <div style={{ color: 'var(--star)', letterSpacing: 3, fontSize: 16 }}>
                    ★★★★★
                  </div>
                </div>
              ))}
            </div>

            <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)', marginBottom: 14 }}>
              SOFTWARE &amp; TOOLS
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {tools.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div className="award_box" style={{ flexShrink: 0 }}>
                    {t.code}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{t.name}</div>
                    <div style={{ fontSize: 14, opacity: 0.8 }}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Experience Timeline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
              <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)' }}>
                EXPERIENCE TIMELINE
              </p>
              <Icon3D type="camera" style={{ width: 64, height: 64 }} />
            </div>

            <div className="timeline">
              {timeline.map((item, i) => (
                <div key={i} className="tl_item">
                  <span className={`tl_dot ${item.current ? 'is-now' : ''}`} />
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--cyan)',
                      marginBottom: 4,
                    }}
                  >
                    {item.period}
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 21, fontWeight: 700 }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 16, opacity: 0.88 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
