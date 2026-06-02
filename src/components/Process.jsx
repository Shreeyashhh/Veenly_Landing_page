import React from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, 
  Target, 
  PenTool, 
  Terminal, 
  CheckSquare, 
  Rocket 
} from 'lucide-react';

export const Process = () => {
  const steps = [
    {
      stepNum: '01',
      title: 'Discovery',
      subtitle: 'Understanding your business vision',
      desc: 'We research your market, analyze competitors, and align on clear business objectives to ensure your web architecture supports long-term growth goals.',
      icon: <Compass size={24} />
    },
    {
      stepNum: '02',
      title: 'Strategy',
      subtitle: 'Mapping user journeys & UX flows',
      desc: 'We construct full wireframes, map key conversion funnels, and define the website content plan before touching visual layouts.',
      icon: <Target size={24} />
    },
    {
      stepNum: '03',
      title: 'Design',
      subtitle: 'Crafting the high-fidelity UI layout',
      desc: 'Our design experts craft custom, high-fidelity responsive mockups, creating a unique aesthetic with custom icons, animations, and micro-interactions.',
      icon: <PenTool size={24} />
    },
    {
      stepNum: '04',
      title: 'Development',
      subtitle: 'Coding with React & performance optimization',
      desc: 'Our engineers transform the final designs into pixel-perfect, clean, SEO-friendly React markup. We optimize images, configure build layers, and test load speed.',
      icon: <Terminal size={24} />
    },
    {
      stepNum: '05',
      title: 'Testing',
      subtitle: 'Rigorous speed & device quality audits',
      desc: 'We run responsive screen testing across 15+ devices, test cross-browser compatibility, run link validation, and conduct final speed tests.',
      icon: <CheckSquare size={24} />
    },
    {
      stepNum: '06',
      title: 'Launch',
      subtitle: 'Going live and monitoring conversions',
      desc: 'We deploy to global hosting servers, configure domain routing, set up Google Analytics tracking, and monitor live metrics.',
      icon: <Rocket size={24} />
    }
  ];

  return (
    <section id="process" className="process-section">
      <div className="glow-bg process-glow" />
      
      <div className="container">
        
        {/* Title */}
        <div className="section-header text-center">
          <span className="badge-tag">OUR WORKFLOW</span>
          <h2 className="section-title">
            Our Proven <span className="text-gradient">Process</span>
          </h2>
          <p className="section-subtitle">
            How we translate your business goals into a world-class digital product, step by step.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="timeline-container">
          {/* Animated vertical line */}
          <div className="timeline-line-wrapper">
            <motion.div 
              className="timeline-line-active"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </div>

          {/* Timeline Nodes */}
          <div className="timeline-nodes">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`timeline-node-row ${isEven ? 'row-even' : 'row-odd'}`}>
                  
                  {/* Content Card */}
                  <motion.div 
                    className="timeline-node-card glass-panel"
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ type: 'spring', stiffness: 90, damping: 15 }}
                  >
                    <span className="node-step-num">{step.stepNum}</span>
                    <div className="node-card-header">
                      <div className="node-icon-bg">
                        {step.icon}
                      </div>
                      <div>
                        <h3 className="node-title">{step.title}</h3>
                        <span className="node-subtitle">{step.subtitle}</span>
                      </div>
                    </div>
                    <p className="node-desc">{step.desc}</p>
                  </motion.div>

                  {/* Node Dot Indicator */}
                  <div className="timeline-dot-wrapper">
                    <motion.div 
                      className="timeline-node-dot"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    >
                      <div className="dot-pulse" />
                    </motion.div>
                  </div>

                  {/* Spacer Column (for desktop alternation) */}
                  <div className="timeline-row-spacer" />

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Process;
