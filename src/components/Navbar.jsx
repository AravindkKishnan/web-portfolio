import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg fixed-top custom-navbar ${scrolled ? 'py-2 shadow' : 'py-3'}`}>
      <div className="container">
        <a 
          className="navbar-brand d-flex align-items-center gap-2 fw-bold text-white fs-4" 
          href="#home" 
          onClick={(e) => { e.preventDefault(); scrollTo('home'); }}
        >
          <span className="p-2 rounded-3 bg-gradient d-inline-flex align-items-center justify-content-center" style={{ width: 38, height: 38, background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <i className="bi bi-code-slash text-white fs-5"></i>
          </span>
          <span>{portfolioData.personalInfo.name.split(' ')[0]}<span className="gradient-text">.dev</span></span>
        </a>
          <a 
            href="/web-portfolio/Resume.pdf" 
            download 
            className="btn btn-sm btn-gradient text-white px-3 py-2 fs-6"
            aria-label="Download Resume"
          >
            <i className="bi bi-file-earmark-pdf me-2"></i> Resume
          </a>

        <button 
          className="navbar-toggler border-0 text-white shadow-none" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list fs-2 text-white"></i>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-1">
            {['home', 'about', 'skills', 'projects', 'contact'].map((sec) => (
              <li className="nav-item" key={sec}>
                <a 
                  className={`nav-link text-capitalize ${activeSection === sec ? 'active' : ''}`} 
                  href={`#${sec}`}
                  onClick={(e) => { e.preventDefault(); scrollTo(sec); }}
                >
                  {sec}
                </a>
              </li>
            ))}
          </ul>
          
          <div className="d-flex align-items-center ms-lg-3 gap-2 mt-3 mt-lg-0">
            <a 
              href={portfolioData.personalInfo.github} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-sm btn-glass text-white px-2 py-1 fs-5"
              aria-label="GitHub Profile"
            >
              <i className="bi bi-github"></i>
            </a>
            <a 
              href={portfolioData.personalInfo.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-sm btn-glass text-white px-2 py-1 fs-5"
              aria-label="LinkedIn Profile"
            >
              <i className="bi bi-linkedin"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
