import React from 'react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal fade show d-block tab-index-1" style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }} onClick={onClose}>
      <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content dark-modal shadow-lg overflow-hidden">
          <div className="position-relative">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-100 object-fit-cover" 
              style={{ maxHeight: '350px' }} 
            />
            <button 
              type="button" 
              className="btn-close btn-close-white position-absolute top-0 end-0 m-3 p-2 bg-dark rounded-circle" 
              aria-label="Close" 
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body p-4 p-md-5">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="badge bg-primary bg-opacity-25 text-primary border border-primary border-opacity-50">{project.category}</span>
              {project.featured && <span className="badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-50"><i className="bi bi-star-fill me-1"></i> Featured</span>}
            </div>

            <h3 className="h3 text-white fw-bold mb-3">{project.title}</h3>
            
            <p className="text-custom leading-relaxed mb-4 fs-6">
              {project.fullDesc}
            </p>

            <div className="mb-4">
              <h4 className="h6 text-white text-uppercase tracking-wider fw-semibold mb-3">Technologies Used</h4>
              <div className="d-flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="badge bg-dark border border-secondary text-light px-3 py-2 rounded-3 fs-7">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3 pt-3 border-top border-secondary border-opacity-25">
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-gradient d-flex align-items-center gap-2">
                Live Preview <i className="bi bi-box-arrow-up-right"></i>
              </a>
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-glass d-flex align-items-center gap-2">
                Source Code <i className="bi bi-github"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
