import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Activity, Award, Smile } from 'lucide-react';

export const SocialProof = () => {
  const stats = [
    { 
      number: '50+', 
      label: 'Projects Delivered', 
      desc: 'High-performance web apps & sites',
      icon: <Award size={24} className="stat-icon" /> 
    },
    { 
      number: '98%', 
      label: 'Client Satisfaction', 
      desc: 'Partnering closely with founders',
      icon: <Smile size={24} className="stat-icon" /> 
    },
    { 
      number: '2s', 
      label: 'Avg. Load Time', 
      desc: 'Optimized speed and core web vitals',
      icon: <Activity size={24} className="stat-icon" /> 
    },
    { 
      number: '100%', 
      label: 'Responsive Design', 
      desc: 'Perfect renders on any device size',
      icon: <ShieldCheck size={24} className="stat-icon" /> 
    }
  ];

  const clientLogos = [
    { name: 'AETHER', id: 1 },
    { name: 'HELIX', id: 2 },
    { name: 'SOLIS', id: 3 },
    { name: 'NOVA', id: 4 },
    { name: 'ONYX', id: 5 },
    { name: 'VERTEX', id: 6 },
    { name: 'ACME', id: 7 },
    { name: 'KINETIC', id: 8 }
  ];

  return (
    <section id="why-us" className="social-proof-section">
      <div className="container">
        
        {/* Infinite Logo Ticker */}
        <div className="logo-ticker-wrapper">
          <p className="ticker-title">TRUSTED BY INNOVATIVE FOUNDERS & CREATIVES WORLDWIDE</p>
          <div className="logo-ticker">
            <motion.div 
              className="logo-ticker-inner"
              animate={{ x: [0, -1000] }}
              transition={{ 
                repeat: Infinity, 
                duration: 25, 
                ease: 'linear' 
              }}
            >
              {/* Render twice for continuous scrolling */}
              {[...clientLogos, ...clientLogos].map((logo, index) => (
                <div key={`${logo.id}-${index}`} className="ticker-logo-card">
                  <span className="logo-text">{logo.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Core Metrics Grid */}
        <div className="metrics-grid">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              className="metric-card glass-panel"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="metric-header">
                <div className="metric-icon-bg">
                  {stat.icon}
                </div>
                <h3 className="metric-number">{stat.number}</h3>
              </div>
              <h4 className="metric-label">{stat.label}</h4>
              <p className="metric-desc">{stat.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SocialProof;
