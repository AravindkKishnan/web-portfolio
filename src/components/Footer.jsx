import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-4 border-top border-secondary border-opacity-25 bg-black bg-opacity-50 position-relative">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 text-center text-md-start">
          <div>
            <div className="fw-bold text-white fs-5">
              {portfolioData.personalInfo.name.split(' ')[0]}<span className="gradient-text">.dev</span>
            </div>
            <div className="small text-custom">
              © {new Date().getFullYear()} {portfolioData.personalInfo.name}. All rights reserved. Built with React & Bootstrap.
            </div>
          </div>

          <div className="d-flex gap-3 fs-5">
            <a href={portfolioData.personalInfo.github} target="_blank" rel="noreferrer" className="text-custom text-hover-white">
              <i className="bi bi-github"></i>
            </a>
            <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-custom text-hover-white">
              <i className="bi bi-linkedin"></i>
            </a>
            <a href={portfolioData.personalInfo.twitter} target="_blank" rel="noreferrer" className="text-custom text-hover-white">
              <i className="bi bi-twitter-x"></i>
            </a>
          </div>
        </div>
      </div>

      {showScroll && (
        <button 
          onClick={scrollToTop} 
          className="scroll-to-top"
          aria-label="Scroll to top"
        >
          <i className="bi bi-arrow-up-short fs-2"></i>
        </button>
      )}
    </footer>
  );
}
