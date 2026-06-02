import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowRight, ShieldCheck, Zap, Laptop } from 'lucide-react';

export const ProjectModal = ({ project, onClose }) => {
  // Disable body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div 
          className="modal-container glass-panel"
          initial={{ scale: 0.9, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 30, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button className="modal-close-btn" onClick={onClose} aria-label="Close Modal">
            <X size={20} />
          </button>

          <div className="modal-grid">
            {/* Project Image & Visual Mockup */}
            <div className="modal-visual">
              <div className="modal-visual-gradient" style={{ backgroundImage: `linear-gradient(135deg, ${project.color1} 0%, ${project.color2} 100%)` }}>
                <span className="modal-large-char">{project.title.charAt(0)}</span>
                
                {/* Floating Mockup Browser inside Modal */}
                <div className="modal-browser-mockup glass-panel">
                  <div className="browser-header">
                    <div className="browser-dots">
                      <span className="dot dot-red" />
                      <span className="dot dot-yellow" />
                      <span className="dot dot-green" />
                    </div>
                  </div>
                  <div className="browser-image-content">
                    <h3 className="browser-inner-title">{project.title}</h3>
                    <p className="browser-inner-subtitle">{project.tagline}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="modal-info">
              <span className="modal-category">{project.industry}</span>
              <h2 className="modal-title">{project.title}</h2>
              <p className="modal-desc">{project.longDesc}</p>

              {/* Stats & Results */}
              <div className="modal-results-box">
                <h4 className="results-box-title">
                  <Zap size={18} className="text-gradient" /> Key Results
                </h4>
                <div className="modal-results-grid">
                  {project.results.map((result, idx) => (
                    <div key={idx} className="modal-result-item">
                      <span className="result-val">{result.value}</span>
                      <span className="result-lbl">{result.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="modal-specs">
                <h4 className="specs-title">
                  <Laptop size={18} /> Technologies Used
                </h4>
                <div className="tech-tags">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="modal-actions">
                <a href="#cta" onClick={onClose} className="btn btn-primary">
                  Inquire About Similar Project <ArrowRight size={16} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Launch Live Demo <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
