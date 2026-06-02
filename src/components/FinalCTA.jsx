import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export const FinalCTA = () => {
  return (
    <section id="cta" className="cta-section">
      <div className="container">
        <motion.div 
          className="cta-banner glass-panel"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: 'spring', damping: 20 }}
        >
          {/* Animated Glow Backdrops */}
          <div className="cta-glow-1" />
          <div className="cta-glow-2" />

          {/* Banner Contents */}
          <div className="cta-content text-center">
            <motion.div 
              className="cta-icon-badge"
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              <Sparkles size={24} className="cta-badge-svg" />
            </motion.div>

            <h2 className="cta-title">
              Ready to Build <br className="mobile-break" />
              <span className="text-gradient">Something Amazing?</span>
            </h2>
            
            <p className="cta-subtitle">
              Let's create a website your customers will remember. Book your discovery call today and elevate your digital presence.
            </p>

            <div className="cta-actions">
              <a href="mailto:hello@veenly.agency" className="btn btn-primary btn-lg">
                Start Your Project
                <ArrowRight size={18} />
              </a>
            </div>

            <span className="cta-footer-note">Zero obligation. Free 30-minute website audit included.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
