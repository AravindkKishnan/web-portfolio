import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import image from '../assets/1.png'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = portfolioData.personalInfo.typedRoles;

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (!isDeleting && displayedText !== currentRole) {
      timer = setTimeout(() => {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
      }, 100);
    } else if (!isDeleting && displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText !== '') {
      timer = setTimeout(() => {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
      }, 50);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-vh-100 d-flex align-items-center position-relative pt-5">
      <div className="container pt-5">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7 text-center text-lg-start">
            <div className="section-badge mb-3">
              <i className="bi bi-stars"></i> Welcome to my portfolio
            </div>
            <h1 className="display-3 fw-bold text-white mb-3">
              Hi, I'm <span className="gradient-text">{portfolioData.personalInfo.name}</span>
            </h1>
            <h2 className="h3 text-white-50 mb-4 fw-normal" style={{ minHeight: '2.5rem' }}>
              I am a <span className="text-white fw-bold border-bottom border-primary border-2 pb-1">{displayedText}</span>
              <span className="text-primary animate-pulse">|</span>
            </h2>
            <p className="lead text-muted mb-4 pe-lg-5">
              {portfolioData.personalInfo.bio}
            </p>
            
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start mb-4">
              <button onClick={() => scrollTo('projects')} className="btn btn-gradient d-flex align-items-center gap-2">
                View My Work <i className="bi bi-arrow-right"></i>
              </button>
              <button onClick={() => scrollTo('contact')} className="btn btn-glass d-flex align-items-center gap-2">
                Get In Touch <i className="bi bi-envelope"></i>
              </button>
            </div>

            <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-4 text-muted pt-2">
              <span className="small text-uppercase tracking-wider">Connect with me:</span>
              <div className="d-flex gap-3 fs-5">
                <a href={portfolioData.personalInfo.github} target="_blank" rel="noreferrer" className="text-muted text-hover-white transition">
                  <i className="bi bi-github"></i>
                </a>
                <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-muted text-hover-white transition">
                  <i className="bi bi-linkedin"></i>
                </a>
                <a href={portfolioData.personalInfo.twitter} target="_blank" rel="noreferrer" className="text-muted text-hover-white transition">
                  <i className="bi bi-twitter-x"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-5 text-center">
            <div className="position-relative d-inline-block">
              <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 rounded-circle opacity-75" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(168,85,247,0.1) 70%, transparent 100%)', filter: 'blur(40px)', zIndex: 0 }}></div>
              
              <div 
  className="glass-card p-3 p-md-4 position-relative z-1 animate-float" 
  style={{ borderRadius: '2rem', overflow: 'hidden' }}
>
  {/* Image with gradient overlay */}
  <div style={{ position: 'relative' }}>
    <img 
      src={image} 
      alt="Profile photo" 
      className="w-100 h-50px d-block"
      style={{ filter: 'brightness(0.9) contrast(1.1)' }}
    />
    <div 
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(99,102,241,0.4), rgba(168,85,247,0.3))',
        mixBlendMode: 'overlay'
      }}
    />
  </div>
</div>
              </div>
              </div>
          </div>
        </div>

    </section>
  );
}

