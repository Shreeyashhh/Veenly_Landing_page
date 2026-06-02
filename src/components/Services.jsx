import React from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Code, 
  Sparkles, 
  Globe, 
  User, 
  RefreshCw, 
  TrendingUp, 
  Settings 
} from 'lucide-react';

export const Services = () => {
  const servicesList = [
    {
      title: 'Website Design',
      description: 'Stunning, custom layouts that reflect your brand identity, engage visitors, and provide intuitive user experiences.',
      icon: <Palette size={28} />
    },
    {
      title: 'Website Development',
      description: 'Clean, performant React/NextJS code built to load in milliseconds, scale effortlessly, and remain secure.',
      icon: <Code size={28} />
    },
    {
      title: 'Landing Pages',
      description: 'High-converting single pages crafted for marketing campaigns, SaaS products, and maximum conversion rates.',
      icon: <Sparkles size={28} />
    },
    {
      title: 'Business Websites',
      description: 'Professional web presences for corporations and SMEs to build credibility and generate inbound leads.',
      icon: <Globe size={28} />
    },
    {
      title: 'Portfolio Websites',
      description: 'Immersive, creative galleries and personal sites that showcase your case studies, achievements, and skills.',
      icon: <User size={28} />
    },
    {
      title: 'Website Redesign',
      description: 'Modernize your outdated site. We revamp slow layouts into ultra-fast, modern, responsive experiences.',
      icon: <RefreshCw size={28} />
    },
    {
      title: 'SEO Optimization',
      description: 'Complete technical SEO setup to rank high on search engines, draw organic traffic, and optimize load speed.',
      icon: <TrendingUp size={28} />
    },
    {
      title: 'Website Maintenance',
      description: 'Ongoing updates, hosting management, regular security audits, and content updates to keep your site updated.',
      icon: <Settings size={28} />
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 14 }
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="glow-bg services-glow" />
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="badge-tag">WHAT WE DO</span>
          <h2 className="section-title">
            Our Premium <span className="text-gradient">Services</span>
          </h2>
          <p className="section-subtitle">
            We deliver tailor-made, high-end digital experiences designed to convert, perform, and scale.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {servicesList.map((service, idx) => (
            <motion.div 
              key={idx}
              className="service-card glass-panel"
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.2 } 
              }}
            >
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.description}</p>
              
              <div className="service-card-hover-bg" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
