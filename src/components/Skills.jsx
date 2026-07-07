import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');

  const categories = [
    { id: 'frontend', name: 'SKILLS', icon: 'bi-window-stack' },
    // { id: 'backend', name: 'Backend & APIs', icon: 'bi-server' },
    // { id: 'devops', name: 'DevOps & Tools', icon: 'bi-tools' }
  ];

  return (
    <section id="skills" className="section-padding bg-black bg-opacity-25">
      <div className="container">
        <div className="text-center section-title-wrapper">
          <div className="section-badge mb-2">
            <i className="bi bi-cpu"></i> Tech Stack & Skills
          </div>
          <h2 className="display-5 fw-bold text-white">
            Tools & Technologies I <span className="gradient-text">Master</span>
          </h2>
          <p className="text-custom mx-auto" style={{ maxWidth: '600px' }}>
            A comprehensive breakdown of my technical proficiency across modern web frameworks, cloud infrastructures, and developer tools.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="d-flex justify-content-center gap-2 mb-5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`btn btn-lg d-flex align-items-center gap-2 px-4 py-2 rounded-4 transition ${
                activeTab === cat.id ? 'btn-gradient shadow' : 'btn-glass text-custom'
              }`}
            >
              <i className={`bi ${cat.icon}`}></i>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="row g-4 justify-content-center">
          {portfolioData.skills[activeTab].map((skill, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="glass-card p-4 h-100">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-3">
                    <span className="p-2 rounded-3 bg-primary bg-opacity-25 text-primary fs-4 d-inline-flex align-items-center justify-content-center" style={{ width: 44, height: 44 }}>
                      <i className={`bi ${skill.icon}`}></i>
                    </span>
                    <h3 className="h6 text-white mb-0 fw-bold">{skill.name}</h3>
                  </div>
                  <span className="badge bg-dark border border-secondary text-primary fw-semibold">{skill.level}%</span>
                </div>
                
                <div className="skill-progress-bg">
                  <div 
                    className="skill-progress-fill" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
