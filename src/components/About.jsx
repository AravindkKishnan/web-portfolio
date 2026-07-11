import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section-padding position-relative min-vh-100 d-flex align-items-center">
      <div className="container">
            <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
              <div>
                <h3 className="h4 text-white fw-bold mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-terminal text-primary"></i> Software Engineering Philosophy
                </h3>
                <p className="text-custom leading-relaxed mb-3">
                 I’m passionate about learning new technologies and exploring how software engineering blends science with creativity. I enjoy building reliable backend APIs as much as designing smooth, responsive interfaces that make technology enjoyable. My goal is to create solutions that are both technically strong and user‑friendly.  

                </p>
                <p className="text-custom leading-relaxed mb-4">
As a  graduate, my focus has been on building projects that strengthen my skills in full‑stack development, cloud integration basics, and user‑centric design. 
I am eager to learn in agile environments where innovation, collaboration, and empathy for users guide technical decisions.                </p>
              </div>

              <div className="p-3 rounded-3 bg-dark bg-opacity-50 border border-secondary border-opacity-25 d-flex align-items-center gap-3">
                <i className="bi bi-geo-alt fs-3 text-secondary"></i>
                <div>
                  <div className="small text-custom">Current Location & Mobility</div>
                  <div className="fw-semibold text-white">{portfolioData.personalInfo.location}</div>
                </div>
              </div>
        </div>
      </div>
    </section>
  );
}
