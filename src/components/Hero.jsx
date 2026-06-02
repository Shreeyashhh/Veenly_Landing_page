import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star } from 'lucide-react';
import { LogoIcon } from './Logo';

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="hero-section">
      <div className="glow-bg hero-glow-1" />
      <div className="glow-bg hero-glow-2" />
      
      <div className="container hero-grid">
        {/* Left Content */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Trust Badge */}
          <motion.div className="trust-badge" variants={itemVariants}>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="var(--color-lavender)" color="var(--color-lavender)" />
              ))}
            </div>
            <span className="trust-text">Trusted by startups & growing businesses</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1 className="hero-title" variants={itemVariants}>
            Websites That Turn <br />
            <span className="text-gradient">Visitors Into Customers.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p className="hero-subtitle" variants={itemVariants}>
            We design and build modern, high-performance websites that help businesses grow, build trust, and generate more leads.
          </motion.p>

          {/* Action Buttons */}
          <motion.div className="hero-actions" variants={itemVariants}>
            <a href="#cta" className="btn btn-primary">
              Book a Free Consultation
              <ArrowRight size={18} />
            </a>
            <a href="#projects" className="btn btn-secondary">
              View Our Work
            </a>
          </motion.div>

          {/* Core Metrics Summary */}
          <motion.div className="hero-summary-metrics" variants={itemVariants}>
            <div className="summary-metric">
              <span className="metric-num">98%</span>
              <span className="metric-label">Satisfaction Rate</span>
            </div>
            <div className="divider-line" />
            <div className="summary-metric">
              <span className="metric-num">50+</span>
              <span className="metric-label">Projects Shipped</span>
            </div>
            <div className="divider-line" />
            <div className="summary-metric">
              <span className="metric-num">&lt; 2.0s</span>
              <span className="metric-label">Avg. Load Time</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Visual Visualizations */}
        <div className="hero-visual">
          <div className="hero-visual-inner">
            {/* Massive Glowing V Logo in the background */}
            <motion.div 
              className="bg-logo-glow"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.12 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >
              <LogoIcon size={380} />
            </motion.div>

            {/* Layer 1: Floating Browser Window */}
            <motion.div 
              className="mockup-browser glass-panel animated-float"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="browser-header">
                <div className="browser-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <div className="browser-url">veenly.agency/our-work</div>
              </div>
              <div className="browser-body">
                <div className="skeleton-navbar">
                  <div className="skeleton-logo" />
                  <div className="skeleton-links">
                    <span className="skeleton-link" />
                    <span className="skeleton-link" />
                    <span className="skeleton-link" />
                  </div>
                </div>
                <div className="skeleton-hero">
                  <div className="skeleton-hero-left">
                    <div className="skeleton-text title-lg" />
                    <div className="skeleton-text title-sm" />
                    <div className="skeleton-text body-md" />
                    <div className="skeleton-btn" />
                  </div>
                  <div className="skeleton-hero-right">
                    <div className="skeleton-image" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Layer 2: Floating Conversion UI Card */}
            <motion.div 
              className="mockup-card card-conversion glass-panel animated-float-delay-1"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="card-badge">Sales Lift</span>
              <span className="card-val">+342%</span>
              <span className="card-desc">Conversion Rate Improvement</span>
              <div className="bar-graph">
                <div className="bar" style={{ height: '30%' }} />
                <div className="bar" style={{ height: '45%' }} />
                <div className="bar" style={{ height: '60%' }} />
                <div className="bar highlight" style={{ height: '95%' }} />
              </div>
            </motion.div>

            {/* Layer 3: Floating Project Details Card */}
            <motion.div 
              className="mockup-card card-performance glass-panel animated-float-delay-2"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="performance-score">
                <svg className="progress-ring" width="60" height="60">
                  <circle className="progress-ring-bg" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="transparent" r="24" cx="30" cy="30" />
                  <circle className="progress-ring-fg" stroke="var(--color-lavender)" strokeWidth="4" strokeDasharray="150" strokeDashoffset="15" strokeLinecap="round" fill="transparent" r="24" cx="30" cy="30" />
                </svg>
                <span className="performance-val">100</span>
              </div>
              <div className="performance-text">
                <span className="perf-title">Google PageSpeed</span>
                <span className="perf-subtitle">Core Web Vitals Checked</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
