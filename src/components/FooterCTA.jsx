import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import Icon3D from './Icon3D';

export default function FooterCTA() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer className="site_footer">
      <div className="maxwidth">
        <div className="cta_wrap">
          <div className="cta_content">
            <p className="big_bushy_monobrow">ALRIGHT, TIME FOR A CALL-TO-ACTION</p>
            <h2 className="heading_xxl">
              LET’S CUT
              <br />
              <span className="accent">AWESOME</span>
              <br />
              TOGETHER!
            </h2>

            {submitted ? (
              <div className="cta_success">
                <strong>Message received!</strong> Thanks {form.name} — Biswajit will get back to you
                at <strong>{form.email}</strong> shortly. Or reach out directly at{' '}
                <a href={SITE_INFO.phoneHref} style={{ textDecoration: 'underline' }}>
                  {SITE_INFO.phone}
                </a>
                .
              </div>
            ) : (
              <form className="cta_form" onSubmit={handleSubmit}>
                <input
                  className="cta_field"
                  type="text"
                  placeholder="Name*"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className="cta_field"
                  type="text"
                  placeholder="Organization / Channel"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
                <input
                  className="cta_field"
                  type="email"
                  placeholder="Email*"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                  className="cta_field"
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <textarea
                  className="cta_field cta_textarea"
                  placeholder="How can we collaborate? (Campaign film, newsroom cut, motion graphics, AI visuals...)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" className="button cta_submit">
                  Send it <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>

          {/* Floating 3D Objects on Right */}
          <div className="cta_icons" aria-hidden="true">
            <div className="cta_icon_pos" style={{ top: '2%', left: '6%', width: 150, animation: 'float1 6s ease-in-out infinite' }}>
              <Icon3D type="hand" />
            </div>
            <div className="cta_icon_pos" style={{ top: '4%', right: '4%', width: 140, animation: 'float2 7s ease-in-out infinite' }}>
              <Icon3D type="glasses" />
            </div>
            <div className="cta_icon_pos" style={{ top: '34%', right: '10%', width: 150, animation: 'float3 6.5s ease-in-out infinite' }}>
              <Icon3D type="brain" />
            </div>
            <div className="cta_icon_pos" style={{ bottom: '14%', left: '12%', width: 130, animation: 'float2 5.8s ease-in-out infinite' }}>
              <Icon3D type="phone" />
            </div>
            <div className="cta_icon_pos" style={{ bottom: '2%', right: '6%', width: 155, animation: 'float1 6.2s ease-in-out infinite' }}>
              <Icon3D type="camera" />
            </div>
          </div>
        </div>

        {/* 5-Column Footer */}
        <div className="footer_cols">
          <div>
            <p className="big_bushy_monobrow">SAY HELLO</p>
            <a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a>
            <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
          </div>
          <div>
            <p className="big_bushy_monobrow">LOCATION</p>
            <p>{SITE_INFO.addressLine1}</p>
            <p>{SITE_INFO.addressLine2}</p>
          </div>
          <div>
            <p className="big_bushy_monobrow">EXPERIENCE</p>
            <p>I-PAC Associate (1 Year)</p>
            <p>Freelance (6 Months)</p>
            <p>TMC – Mamata Banerjee</p>
          </div>
          <div>
            <p className="big_bushy_monobrow">EDUCATION</p>
            <p>{SITE_INFO.education.degree}</p>
            <p>{SITE_INFO.education.university}</p>
            <p>
              {SITE_INFO.education.years} · GPA {SITE_INFO.education.gpa}
            </p>
          </div>
          <div>
            <p className="big_bushy_monobrow">TOOLS &amp; SKILLS</p>
            <p>Premiere Pro</p>
            <p>After Effects</p>
            <p>Photoshop · AI Artist</p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer_bottom">
          <Link to="/" className="site_logo" style={{ justifyContent: 'center' }}>
            <span className="brand_script">{SITE_INFO.brandScript}</span>
          </Link>
          <div className="footer_legal">
            © 2026 {SITE_INFO.fullName}. All rights reserved · Crafted in Kolkata with Premiere Pro,
            After Effects &amp; Caffeine
          </div>
          <div className="footer_links">
            <Link to="/services#video-editing">Video Editing</Link>
            <Link to="/services#motion-graphics">Motion Graphics</Link>
            <Link to="/services#political-campaigns">Political Campaigns</Link>
            <Link to="/services#ai-artist">AI Artist</Link>
            <Link to="/work">My Work</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
