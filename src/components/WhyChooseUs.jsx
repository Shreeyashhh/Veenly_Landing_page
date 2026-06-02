import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  X, 
  Smartphone, 
  Gauge, 
  Search, 
  HeartHandshake, 
  Target, 
  Sparkles 
} from 'lucide-react';

export const WhyChooseUs = () => {
  const [activeTab, setActiveTab] = useState('veenly'); // 'veenly' or 'others'

  const coreReasons = [
    {
      title: 'Modern Design',
      desc: 'Unique, stunning, and modern visuals inspired by world-class SaaS products.',
      icon: <Sparkles size={22} className="reason-icon" />
    },
    {
      title: 'Fast Performance',
      desc: 'Websites optimized to load under 2 seconds, scoring 90+ on Google Lighthouse.',
      icon: <Gauge size={22} className="reason-icon" />
    },
    {
      title: 'Mobile First',
      desc: 'Flawless responsive behavior across every mobile screen size and orientation.',
      icon: <Smartphone size={22} className="reason-icon" />
    },
    {
      title: 'SEO Ready',
      desc: 'Built with optimized meta tags, clean hierarchy, and schema markup from day one.',
      icon: <Search size={22} className="reason-icon" />
    },
    {
      title: 'Conversion Focused',
      desc: 'Designed with strategic CTAs and UX design to turn traffic into clients.',
      icon: <Target size={22} className="reason-icon" />
    },
    {
      title: 'Ongoing Support',
      desc: 'Continuous iterations, security patches, and support when you need it.',
      icon: <HeartHandshake size={22} className="reason-icon" />
    }
  ];

  const comparisonData = [
    {
      criteria: 'Design Approach',
      others: 'Generic, pre-made WordPress templates that look outdated.',
      veenly: '100% custom, award-winning layouts tailored to your exact brand.',
      icon: <Sparkles size={18} />
    },
    {
      criteria: 'Speed & Performance',
      others: 'Bloated page builders, slow load times, poor user experience (4s+).',
      veenly: 'Vite & React optimized framework. Sub-2s loads, green Lighthouse scores.',
      icon: <Gauge size={18} />
    },
    {
      criteria: 'Mobile Optimization',
      others: 'Auto-responsive adjustments that break buttons and text layouts.',
      veenly: 'Hand-crafted CSS responsive configurations for mobile layouts.',
      icon: <Smartphone size={18} />
    },
    {
      criteria: 'SEO Foundations',
      others: 'Standard plugins installed but no structural metadata setups.',
      veenly: 'Proper semantic nesting, high-speed load, meta titles, Google-ready SEO structure.',
      icon: <Search size={18} />
    },
    {
      criteria: 'Support & Partnership',
      others: 'Deliver the files, request payment, and stop responding to requests.',
      veenly: 'Dedicated Slack workspace, fast turnaround, monthly health checks.',
      icon: <HeartHandshake size={18} />
    }
  ];

  return (
    <section className="why-us-section">
      <div className="glow-bg why-us-glow" />
      
      <div className="container">
        
        {/* Title */}
        <div className="section-header text-center">
          <span className="badge-tag">THE VEENLY ADVANTAGE</span>
          <h2 className="section-title">
            Why Businesses <span className="text-gradient">Choose Veenly</span>
          </h2>
          <p className="section-subtitle">
            We don't just build sites; we craft modern visual systems that build trust and scale your business.
          </p>
        </div>

        {/* Reason Cards Grid */}
        <div className="reasons-grid">
          {coreReasons.map((reason, idx) => (
            <motion.div 
              key={idx}
              className="reason-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <div className="reason-header">
                <div className="reason-icon-wrapper">
                  {reason.icon}
                </div>
                <h3 className="reason-card-title">{reason.title}</h3>
              </div>
              <p className="reason-card-desc">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Section - Table Grid */}
        <div className="comparison-wrapper">
          <h3 className="comparison-title text-center">Let's Compare</h3>
          
          <div className="comparison-table glass-panel">
            {/* Header Row */}
            <div className="comparison-row comparison-header">
              <div className="col-criteria">Aspect</div>
              <div className="col-others">Traditional Agencies</div>
              <div className="col-veenly highlighted-col">Veenly Agency</div>
            </div>

            {/* Content Rows */}
            {comparisonData.map((row, idx) => (
              <motion.div 
                key={idx} 
                className="comparison-row"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div className="col-criteria">
                  <span className="criteria-icon">{row.icon}</span>
                  <span className="criteria-name">{row.criteria}</span>
                </div>
                <div className="col-others">
                  <div className="badge badge-error">
                    <X size={12} /> Poor
                  </div>
                  <p>{row.others}</p>
                </div>
                <div className="col-veenly highlighted-col">
                  <div className="badge badge-success">
                    <Check size={12} /> Premium
                  </div>
                  <p>{row.veenly}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
