import React from 'react';
import { useContent } from '../lib/content';
import Icon3D from './Icon3D';
import RichText from './RichText';

export default function ContactInfo({ eyebrow, heading }) {
  const { site } = useContent();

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
            <p className="big_bushy_monobrow"><RichText text={eyebrow} /></p>
            <h1 className="heading_xxl" style={{ marginTop: 14, marginBottom: 32 }}>
              <RichText text={heading} />
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <a
                href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}
                style={{
                  fontSize: 'clamp(24px, 3vw, 40px)',
                  fontWeight: 500,
                  textDecoration: 'underline',
                  textUnderlineOffset: 6,
                }}
              >
                {site.phone}
              </a>

              <a
                href={`mailto:${site.email}`}
                style={{
                  fontSize: 'clamp(20px, 2.4vw, 32px)',
                  fontWeight: 500,
                  color: 'var(--cyan)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 6,
                  wordBreak: 'break-word',
                }}
              >
                {site.email}
              </a>

              <p style={{ margin: '6px 0 0', fontSize: 18, opacity: 0.85 }}>
                {site.addressLine1} · {site.addressLine2}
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
