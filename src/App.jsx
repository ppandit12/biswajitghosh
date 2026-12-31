import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import HeaderNav from './components/HeaderNav';
import GoogleRatingWidget from './components/GoogleRatingWidget';
import FooterCTA from './components/FooterCTA';
import Sections from './components/Sections';
import { ContentProvider } from './lib/content';
import CaseStudyPage from './pages/CaseStudyPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      <ScrollToTop />
      <HeaderNav onNavToggle={setNavOpen} />
      <main>
        <Routes>
          <Route path="/" element={<Sections key="home" page="home" />} />
          <Route path="/about" element={<Sections key="about" page="about" />} />
          <Route path="/work" element={<Sections key="work" page="work" />} />
          <Route path="/services" element={<Sections key="services" page="services" />} />
          <Route path="/contact" element={<Sections key="contact" page="contact" />} />
          <Route path="/case-study/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<Sections key="home" page="home" />} />
        </Routes>
      </main>
      <FooterCTA />
      <GoogleRatingWidget hidden={navOpen} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ContentProvider>
        <AppShell />
      </ContentProvider>
    </BrowserRouter>
  );
}
