import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import image from '../assets/LOG-AI ST.png'

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Full Stack', 'Web Apps'];

  return (
    <section id="projects" className="section-padding position-relative">
      <div className="container">
        <div className="text-center section-title-wrapper">
          <div className="section-badge mb-2">
            <i className="bi bi-folder-check"></i> Portfolio Showcase
          </div>
          <h2 className="display-5 fw-bold text-white">
            Featured <span className="gradient-text">Projects & Work</span>
          </h2>
          <p className="text-custom mx-auto" style={{ maxWidth: '600px' }}>
            Explore a curation of web applications, SaaS platforms, and developer tools I've engineered.
          </p>
        </div>

        {/* Filter Pill Controls */}
        {/* <div className="d-flex justify-content-center gap-2 mb-5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div> */}


        <div className="d-flex justify-content-center gap-2 mb-5 flex-wrap">
  <button
    onClick={() => setFilter('All')}
    className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
  >
    All
  </button>
</div>


        <div className="row">
  <div className="col-md-6 mx-auto">
    <div className="glass-card h-100 d-flex flex-column overflow-hidden group">
      <div className="position-relative overflow-hidden" style={{ height: '220px' }}>
        <img 
          src={image} 
          alt={portfolioData.projects[0].title} 
          className="w-100 h-100 object-fit-cover"
        />
      </div>

      <div className="p-4 flex-grow-1">
        <h3 className="h5 text-white fw-bold mb-2">{portfolioData.projects[0].title}</h3>
        <p className="text-custom small mb-3">{portfolioData.projects[0].shortDesc}</p>

        <button 
          onClick={() => setSelectedProject(portfolioData.projects[0])}
          className="btn btn-sm btn-glass w-100 d-flex align-items-center justify-content-center gap-2 text-white-50"
        >
          Learn More <i className="bi bi-chevron-right"></i>
        </button>
      </div>
    </div>
  </div>
</div>

      </div>

      {/* Modal View */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
