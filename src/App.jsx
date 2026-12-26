import React, { useState, useEffect } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExploreSection } from './components/ExploreSection';
import { ContactFooter } from './components/ContactFooter';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 850);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'experience', 'projects', 'explore', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 220;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id === 'experience' || id === 'projects' ? 'home' : id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Preloader isLoading={isLoading} />
      <div className="ambient-backdrop" aria-hidden="true" />
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />

        <div className="portfolio-container">
          <div className="section-divider" />
        </div>

        <ExperienceSection />

        <div className="portfolio-container">
          <div className="section-divider" />
        </div>

        <ProjectsSection />

        <div className="portfolio-container">
          <div className="section-divider" />
        </div>

        <ExploreSection />

        <div className="portfolio-container">
          <div className="section-divider" />
        </div>

        <ContactFooter />
      </main>
    </>
  );
}

export default App;
