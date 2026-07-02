import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section-padding position-relative">
      <div className="container">
        <div className="text-center section-title-wrapper">
          <div className="section-badge mb-2">
            <i className="bi bi-person-badge"></i> About Me
          </div>
          <h2 className="display-5 fw-bold text-white">
           learning new  <span className="gradient-text">stack-</span>
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '650px' }}>
            A glimpse into my journey as a developer, problem-solving philosophy, and accomplishments.
          </p>
        </div>

        {/* <div className="row gy-4 align-items-stretch">
          <div className="col-lg-6"> */}
            <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
              <div>
                <h3 className="h4 text-white fw-bold mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-terminal text-primary"></i> Software Engineering Philosophy
                </h3>
                <p className="text-muted leading-relaxed mb-3">
                  I believe software engineering is equal parts science and artistry. Writing scalable backend APIs is just as crucial as delivering fluid 60fps frontend interfaces that delight users.
                </p>
                <p className="text-muted leading-relaxed mb-4">
                  My background spans full-stack web development, cloud integrations, and UI design systems. I thrive in agile environments where innovation, continuous integration, and user empathy drive technical decisions.
                </p>
              </div>

              <div className="p-3 rounded-3 bg-dark bg-opacity-50 border border-secondary border-opacity-25 d-flex align-items-center gap-3">
                <i className="bi bi-geo-alt fs-3 text-secondary"></i>
                <div>
                  <div className="small text-muted">Current Location & Mobility</div>
                  <div className="fw-semibold text-white">{portfolioData.personalInfo.location}</div>
                </div>
              </div>
            {/* </div>
          </div> */}

          {/* <div className="col-lg-6">
            <div className="row g-3 h-100">
              {portfolioData.stats.map((stat, idx) => (
                <div className="col-6" key={idx}>
                  <div className="glass-card p-4 text-center h-100 d-flex flex-column justify-content-center">
                    <div className="display-4 fw-extrabold gradient-text mb-1">{stat.value}</div>
                    <div className="small text-muted fw-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
