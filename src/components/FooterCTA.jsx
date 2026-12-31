import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent, sendEnquiry } from '../lib/content';
import Icon3D from './Icon3D';
import RichText from './RichText';

export default function FooterCTA() {
  const { site, footer } = useContent();
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    website: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
  const emailHref = `mailto:${site.email}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || sending) return;
    setSending(true);
    setError('');
    try {
      await sendEnquiry(form);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <footer className="site_footer">
      <div className="maxwidth">
        <div className="cta_wrap">
          <div className="cta_content">
            <p className="big_bushy_monobrow"><RichText text={footer.eyebrow} /></p>
            <h2 className="heading_xxl">
              <RichText text={footer.heading} />
            </h2>

            {submitted ? (
              <div className="cta_success">
                <strong>Message received!</strong> Thanks {form.name} — {site.fullName.split(' ')[0]} will get back to you
                at <strong>{form.email}</strong> shortly. Or reach out directly at{' '}
                <a href={phoneHref} style={{ textDecoration: 'underline' }}>
                  {site.phone}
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
                  placeholder={footer.messagePlaceholder}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <input
                  className="cta_trap"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
                {error && (
                  <p className="cta_error" role="alert">
                    {error} You can also email <a href={emailHref}>{site.email}</a>.
                  </p>
                )}
                <button type="submit" className="button cta_submit" disabled={sending}>
                  {sending ? 'Sending…' : footer.buttonLabel} <ArrowRight size={18} />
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
            <a href={phoneHref}>{site.phone}</a>
            <a href={emailHref}>{site.email}</a>
          </div>
          <div>
            <p className="big_bushy_monobrow">LOCATION</p>
            <p>{site.addressLine1}</p>
            <p>{site.addressLine2}</p>
          </div>
          <div>
            <p className="big_bushy_monobrow">EXPERIENCE</p>
            {footer.experience.map((line, i) => <p key={i}>{line}</p>)}
          </div>
          <div>
            <p className="big_bushy_monobrow">EDUCATION</p>
            <p>{site.education.degree}</p>
            <p>{site.education.university}</p>
            <p>
              {site.education.years} · GPA {site.education.gpa}
            </p>
          </div>
          <div>
            <p className="big_bushy_monobrow">TOOLS &amp; SKILLS</p>
            {footer.skills.map((line, i) => <p key={i}>{line}</p>)}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer_bottom">
          <Link to="/" className="site_logo" style={{ justifyContent: 'center' }}>
            <span className="brand_script">{site.brandScript}</span>
          </Link>
          <div className="footer_legal">
            {footer.legal}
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
