import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ExternalLink, ArrowUpRight } from 'lucide-react';
import ProjectModal from './ProjectModal';

export const FeaturedProjects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'NovaPay',
      tagline: 'Modern payment processing for global startups.',
      industry: 'FinTech / SaaS',
      technologies: ['React', 'Framer Motion', 'Vite', 'Vanilla CSS', 'Node.js'],
      results: [
        { label: 'Conversion Increase', value: '+34%' },
        { label: 'Page Speed Load', value: '1.2s' },
        { label: 'Lighthouse Score', value: '100' }
      ],
      color1: '#8B5CF6',
      color2: '#6D28D9',
      longDesc: 'NovaPay required a highly visual and secure landing page system that highlights their high-performance payments SDK. We designed a dashboard-inspired layout with interactive code blocks, floating transaction alerts, and sub-1.5 second loading times to reduce user drop-offs.',
      previewText: 'Payment systems made elegant, secure, and fast.'
    },
    {
      id: 2,
      title: 'Helix AI',
      tagline: 'Empowering engineering teams with LLM integrations.',
      industry: 'Artificial Intelligence / DevTools',
      technologies: ['Next.js', 'TypeScript', 'CSS Modules', 'Three.js'],
      results: [
        { label: 'Sign-ups Increase', value: '+142%' },
        { label: 'Bounce Rate Drop', value: '-22%' },
        { label: 'First Contentful Paint', value: '0.8s' }
      ],
      color1: '#B388FF',
      color2: '#8B5CF6',
      longDesc: 'Helix AI is an developer-first AI tool. They needed a landing page that communicates complex workflow models quickly. We engineered a smooth drag-and-drop workflow animation sequence, a clean code editor component, and structured conversion paths.',
      previewText: 'Dynamic nodes, workflow flows, and terminal design.'
    },
    {
      id: 3,
      title: 'Aura Cosmetics',
      tagline: 'Luxury skincare e-commerce platform.',
      industry: 'E-Commerce / Fashion',
      technologies: ['React', 'Headless Commerce', 'Tailored CSS', 'Framer Motion'],
      results: [
        { label: 'Average Order Value', value: '+28%' },
        { label: 'Checkout Optimization', value: '-45% Time' },
        { label: 'Mobile Conversion', value: '3.8x' }
      ],
      color1: '#E5CCFF',
      color2: '#B388FF',
      longDesc: 'Aura Cosmetics wanted a high-end luxury e-commerce experience that feels cinematic. We designed minimal grid-based layouts, smooth parallax transitions of product ranges, and a custom cart overlay that renders instantly without page refreshes.',
      previewText: 'Cinematic layout, high-definition assets, luxury feel.'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="glow-bg projects-glow" />
      
      <div className="container">
        {/* Section Title */}
        <div className="section-header-split">
          <div className="header-left">
            <span className="badge-tag">PORTFOLIO</span>
            <h2 className="section-title">
              Featured <span className="text-gradient">Case Studies</span>
            </h2>
          </div>
          <div className="header-right">
            <p className="section-subtitle-split">
              Explore our collection of high-performance websites engineered to optimize conversion rates and aesthetic excellence.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.id}
              className="project-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              {/* Card visual banner */}
              <div 
                className="project-card-banner"
                style={{ backgroundImage: `linear-gradient(135deg, ${project.color1} 0%, ${project.color2} 100%)` }}
              >
                <span className="project-large-char">{project.title.charAt(0)}</span>
                
                {/* Visual Glass Ticker Overlay */}
                <div className="project-banner-ticker glass-panel">
                  <span className="ticker-label">{project.industry}</span>
                  <span className="ticker-metric">{project.results[0].value} {project.results[0].label.split(' ')[0]}</span>
                </div>
              </div>

              {/* Card Details */}
              <div className="project-card-details">
                <span className="project-card-industry">{project.industry}</span>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-tagline">{project.tagline}</p>
                
                <div className="project-card-footer">
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="btn-project-action"
                  >
                    View Details <Eye size={16} />
                  </button>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="project-visit-link">
                    Demo <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default FeaturedProjects;
