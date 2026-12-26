import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { NAV_LINKS, FUN_FACTS, SITE_INFO } from '../data/siteData';

export default function HeaderNav({ onNavToggle }) {
  const [open, setOpen] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (onNavToggle) onNavToggle(open);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, onNavToggle]);

  const nextFact = () => {
    setFactIndex((prev) => (prev + 1) % FUN_FACTS.length);
  };

  return (
    <>
      <header className="site_header">
        <Link to="/" className="site_logo" aria-label={`${SITE_INFO.fullName} — Home`}>
          <span className="brand_script">{SITE_INFO.brandScript}</span>
        </Link>
      </header>

      <button
        type="button"
        className={`menu_toggle ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
      >
        <span className="menu_orb">
          <span className="menu_line" />
          <span className="menu_line" />
          <span className="menu_line" />
        </span>
      </button>

      <nav className={`nav_overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" className="site_logo" onClick={() => setOpen(false)}>
            <span className="brand_script">{SITE_INFO.brandScript}</span>
          </Link>
        </div>

        <div className="nav_center">
          <ul className="nav_menu">
            {NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={active ? 'is-active' : ''}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.subLinks && (
                    <div className="nav_submenu">
                      {item.subLinks.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="nav_pill"
                          onClick={() => setOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="nav_fact">
          <div>{FUN_FACTS[factIndex]}</div>
          <div className="nav_fact_meta">
            <span>
              Random fun fact {factIndex + 1} of {FUN_FACTS.length}
            </span>
            <button type="button" className="fact_btn" onClick={nextFact}>
              <RefreshCw size={13} />
              Another one
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
