import React from 'react';
import { SITE_INFO } from '../data/siteData';
import Icon3D from '../components/Icon3D';

export default function ContactPage() {
  return (
    <section
      className="page_head"
      style={{ textAlign: 'left', paddingBottom: 'clamp(30px, 4vw, 60px)' }}
    >
      <div className="maxwidth">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 48,
            alignItems: 'center',
          }}
        >
          <div>
            <p className="big_bushy_monobrow">CONTACT {SITE_INFO.fullName.toUpperCase()}</p>
            <h1 className="heading_xxl" style={{ marginTop: 14, marginBottom: 32 }}>
              LET’S <span className="accent">DO THIS</span>
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <a
                href={SITE_INFO.phoneHref}
                style={{
                  fontSize: 'clamp(24px, 3vw, 40px)',
                  fontWeight: 500,
                  textDecoration: 'underline',
                  textUnderlineOffset: 6,
                }}
              >
                {SITE_INFO.phone}
              </a>

              <a
                href={SITE_INFO.emailHref}
                style={{
                  fontSize: 'clamp(20px, 2.4vw, 32px)',
                  fontWeight: 500,
                  color: 'var(--cyan)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 6,
                  wordBreak: 'break-word',
                }}
              >
                {SITE_INFO.email}
              </a>

              <p style={{ margin: '6px 0 0', fontSize: 18, opacity: 0.85 }}>
                {SITE_INFO.addressLine1} · {SITE_INFO.addressLine2}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 24,
            }}
            aria-hidden="true"
          >
            <Icon3D type="hand" style={{ width: 130, animation: 'float1 6s ease-in-out infinite' }} />
            <Icon3D type="glasses" style={{ width: 130, animation: 'float2 7s ease-in-out infinite' }} />
            <Icon3D type="brain" style={{ width: 130, animation: 'float3 6.4s ease-in-out infinite' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
