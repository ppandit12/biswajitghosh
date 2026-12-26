import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { SERVICES, FAQS } from '../data/siteData';
import Icon3D from '../components/Icon3D';
import WorkGridSection from '../components/WorkGridSection';

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="page_head">
        <div className="maxwidth">
          <p className="big_bushy_monobrow">WHAT I DO · CAPABILITIES</p>
          <h1 className="heading_xl">
            CRAFTING STORIES WITH <span className="accent">PURPOSE</span>
          </h1>
          <p className="lead">
            From Premiere Pro timelines and After Effects motion graphics to political campaign
            communication and generative AI art — built for attention and impact.
          </p>
          <Link to="/contact" className="button">
            Enquire now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="services">
        <div className="maxwidth">
          <hr className="rule" />
          <div className="services_grid">
            {SERVICES.map((svc) => (
              <div key={svc.id} id={svc.id} className="service_card">
                <div className="service_head">
                  <h2 className="service_title">{svc.title}</h2>
                  <Icon3D type={svc.iconType} className="icon3d" />
                </div>
                <p className="service_desc">{svc.details}</p>
                <div className="tags">{svc.tags.join(' · ')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faqs_band">
        <div className="maxwidth">
          <p className="big_bushy_monobrow" style={{ color: 'var(--cyan)' }}>
            GOOD QUESTIONS
          </p>
          <h2 className="heading_l" style={{ marginTop: 10 }}>
            FREQUENTLY ASKED <span className="accent">QUESTIONS</span>
          </h2>

          <div className="faq_grid">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq_item">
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

      <WorkGridSection />
    </>
  );
}
