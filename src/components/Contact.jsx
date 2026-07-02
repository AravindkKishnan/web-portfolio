import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copiedField, setCopiedField] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 5000);
    }
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  return (
    <section id="contact" className="section-padding position-relative">
      <div className="container">
        <div className="text-center section-title-wrapper">
          <div className="section-badge mb-2">
            <i className="bi bi-envelope"></i> Get In Touch
          </div>
          <h2 className="display-5 fw-bold text-white">
            Let's Build Something <span className="gradient-text">Great Together</span>
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Have a project idea, job opportunity, or just want to connect? Send me a message!
          </p>
        </div>

        <div className="row gy-5 justify-content-center">
          {/* Left Column: Contact Cards */}
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-4">
              <div className="glass-card p-4 d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <div className="p-3 rounded-3 bg-primary bg-opacity-25 text-primary fs-4 d-inline-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                    <i className="bi bi-envelope-at"></i>
                  </div>
                  <div>
                    <div className="small text-muted">Email Address</div>
                    <div className="fw-bold text-white text-break">{portfolioData.personalInfo.email}</div>
                  </div>
                </div>
                <button 
                  onClick={() => copyToClipboard(portfolioData.personalInfo.email, 'email')} 
                  className="btn btn-sm btn-glass text-white px-3"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <i className="bi bi-check2 text-success fs-5"></i> : <i className="bi bi-copy"></i>}
                </button>
              </div>

              <div className="glass-card p-4 d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <div className="p-3 rounded-3 bg-secondary bg-opacity-25 text-secondary fs-4 d-inline-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                    <i className="bi bi-telephone"></i>
                  </div>
                  <div>
                    <div className="small text-muted">Phone Number</div>
                    <div className="fw-bold text-white">{portfolioData.personalInfo.phone}</div>
                  </div>
                </div>
                <button 
                  onClick={() => copyToClipboard(portfolioData.personalInfo.phone, 'phone')} 
                  className="btn btn-sm btn-glass text-white px-3"
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? <i className="bi bi-check2 text-success fs-5"></i> : <i className="bi bi-copy"></i>}
                </button>
              </div>

              <div className="glass-card p-4 d-flex align-items-center gap-3">
                <div className="p-3 rounded-3 bg-info bg-opacity-25 text-info fs-4 d-inline-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                  <i className="bi bi-geo-alt"></i>
                </div>
                <div>
                  <div className="small text-muted">Location</div>
                  <div className="fw-bold text-white">{portfolioData.personalInfo.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="col-lg-7">
            <div className="glass-card p-4 p-md-5">
              {submitted ? (
                <div className="text-center py-5">
                  <div className="p-3 rounded-circle bg-success bg-opacity-25 text-success d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 70, height: 70 }}>
                    <i className="bi bi-check-lg fs-1"></i>
                  </div>
                  <h3 className="h4 text-white fw-bold mb-2">Message Sent Successfully!</h3>
                  <p className="text-muted">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-semibold">Your Name *</label>
                      <input 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                        className="form-bg-dark form-control bg-dark border-secondary border-opacity-50 text-white p-3 rounded-3 shadow-none"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-semibold">Your Email *</label>
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                        className="form-control bg-dark border-secondary border-opacity-50 text-white p-3 rounded-3 shadow-none"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label text-muted small fw-semibold">Subject</label>
                      <input 
                        type="text" 
                        name="subject" 
                        value={formData.subject} 
                        onChange={handleChange} 
                        className="form-control bg-dark border-secondary border-opacity-50 text-white p-3 rounded-3 shadow-none"
                        placeholder="Project Inquiry / Job Opportunity"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label text-muted small fw-semibold">Your Message *</label>
                      <textarea 
                        name="message" 
                        rows="4" 
                        value={formData.message} 
                        onChange={handleChange} 
                        required 
                        className="form-control bg-dark border-secondary border-opacity-50 text-white p-3 rounded-3 shadow-none"
                        placeholder="Tell me about your project or inquiry..."
                      ></textarea>
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn btn-gradient w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                        Send Message <i className="bi bi-send-fill"></i>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
