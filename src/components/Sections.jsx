import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { useContent, mediaUrl } from '../lib/content';
import Hero from './Hero';
import Icon3D from './Icon3D';
import RichText, { SmartLink } from './RichText';
import VideoEmbed from './VideoEmbed';
import WorkGridSection from './WorkGridSection';
import ReviewsMarqueeSection from './ReviewsMarqueeSection';
import AboutStory from './AboutStory';
import ContactInfo from './ContactInfo';
import WorkList from './WorkList';

const underline = { style: { textDecoration: 'underline' } };

function Button({ label, to }) {
  if (!label || !to) return null;
  return (
    <SmartLink to={to} className="button">
      {label} <ArrowRight size={18} />
    </SmartLink>
  );
}

function PageHead({ eyebrow, heading, text, buttonLabel, buttonTo }) {
  return (
    <section className="page_head">
      <div className="maxwidth">
        <p className="big_bushy_monobrow"><RichText text={eyebrow} linkProps={underline} /></p>
        <h1 className="heading_xl"><RichText text={heading} /></h1>
        <p className="lead"><RichText text={text} /></p>
        <Button label={buttonLabel} to={buttonTo} />
      </div>
    </section>
  );
}

// Shared frame for the text, video and image blocks added in the CMS.
function Block({ eyebrow, heading, text, children }) {
  return (
    <section className="cms_block">
      <div className="maxwidth">
        {eyebrow && <p className="big_bushy_monobrow"><RichText text={eyebrow} linkProps={underline} /></p>}
        {heading && <h2 className="heading_l"><RichText text={heading} /></h2>}
        {text && <p className="lead"><RichText text={text} /></p>}
        {children}
      </div>
    </section>
  );
}

const TextBlock = ({ buttonLabel, buttonTo, ...props }) => (
  <Block {...props}><Button label={buttonLabel} to={buttonTo} /></Block>
);
const VideoBlock = ({ video, ...props }) => (
  <Block {...props}><VideoEmbed url={video} title={props.heading.replace(/\*\*/g, '') || 'Video'} /></Block>
);
const ImageBlock = ({ image, alt, ...props }) => (
  <Block {...props}>{image && <img className="cms_image" src={mediaUrl(image)} alt={alt} loading="lazy" />}</Block>
);

function Intro({ eyebrow, heading, text, badges }) {
  const { tools } = useContent();
  return (
    <section className="intro" id="intro">
      <div className="maxwidth">
        <div className="intro_grid">
          <div className="intro_m">
            <Icon3D type="monogram" style={{ width: 'clamp(220px, 24vw, 340px)' }} />
          </div>
          <div className="intro_text">
            <p className="big_bushy_monobrow"><RichText text={eyebrow} linkProps={underline} /></p>
            <h1 className="heading_xl"><RichText text={heading} /></h1>
            <p className="lead"><RichText text={text} /></p>
            <div className="awards_strip" aria-label="Software tools and campaign credentials">
              {tools.map((tool, i) => (
                <div key={i} className="award_badge" title={tool.role}>
                  <div className="award_box">{tool.code}</div>
                  <div className="award_label">{tool.name.replace('Adobe ', '').toUpperCase()}</div>
                </div>
              ))}
              {badges.map((badge, i) => (
                <div key={i} className="award_badge" title={badge.title}>
                  <div className="award_box">{badge.code}</div>
                  <div className="award_label"><RichText text={badge.label} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ detailed }) {
  const { services } = useContent();
  return (
    <section className="services" aria-label="Capabilities and services">
      <div className="maxwidth">
        <hr className="rule" />
        <div className="services_grid">
          {services.map((svc) => {
            const inner = (
              <>
                <div className="service_head">
                  <h2 className="service_title">{svc.title}</h2>
                  <Icon3D type={svc.iconType} className="icon3d" />
                </div>
                <p className="service_desc">{detailed ? svc.details : svc.description}</p>
                <div className="tags">{svc.tags.join(' · ')}</div>
              </>
            );
            return detailed ? (
              <div key={svc.id} id={svc.id} className="service_card">{inner}</div>
            ) : (
              <Link key={svc.id} to={`/services#${svc.id}`} className="service_card">{inner}</Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Faqs({ eyebrow, heading }) {
  const { faqs } = useContent();
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <section className="faqs_band">
      <div className="maxwidth">
        <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)' }}><RichText text={eyebrow} linkProps={underline} /></p>
        <h2 className="heading_l" style={{ marginTop: 10 }}><RichText text={heading} /></h2>
        <div className="faq_grid">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="faq_item">
                <button
                  type="button"
                  className="faq_q"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                {isOpen && <div className="faq_a">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Keys match SECTION_TYPES in server/schema.js.
const COMPONENTS = {
  text: TextBlock,
  video: VideoBlock,
  image: ImageBlock,
  pageHead: PageHead,
  hero: Hero,
  intro: Intro,
  services: Services,
  work: () => <WorkGridSection />,
  workList: WorkList,
  reviews: ReviewsMarqueeSection,
  faqs: Faqs,
  aboutStory: AboutStory,
  contactInfo: ContactInfo,
};

export default function Sections({ page }) {
  const { pages } = useContent();
  return pages[page]
    .filter((s) => s.visible && COMPONENTS[s.type])
    .map((s) => {
      const Section = COMPONENTS[s.type];
      return <Section key={s.id} {...s} />;
    });
}
