import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export const FAQ = () => {
  const faqs = [
    {
      question: "How much does a website cost?",
      answer: "Every project is custom, so pricing varies based on complexity, number of pages, and technical integrations. Typically, our custom React/Next.js landing pages start around $2,500, while complete corporate multi-page websites or headless web applications range from $5,000 to $12,000+. Contact us to get an exact custom quote."
    },
    {
      question: "How long does development take?",
      answer: "A standard landing page or portfolio site takes 2 to 3 weeks from discovery to launch. Larger corporate websites or complex custom web applications usually require 4 to 8 weeks. We divide the workflow into structured sprints to keep you informed of our progress."
    },
    {
      question: "Do you provide hosting?",
      answer: "We deploy our websites on global, highly secure cloud hosting platforms such as Vercel, Netlify, or AWS. We will help you set up domains, configure DNS settings, and set up hosting under your own account so you retain complete ownership."
    },
    {
      question: "Will my website be mobile friendly?",
      answer: "Yes, 100%. Mobile-first engineering is a core element of our development. Your site will render flawlessly on smartphones, tablets, laptops, and ultra-wide desktop monitors, ensuring a premium user experience across all form factors."
    },
    {
      question: "Do you provide maintenance?",
      answer: "Yes! We offer monthly maintenance packages that cover regular security updates, core package upgrades, monthly speed optimization reviews, content updates, and direct Slack support. We keep your website running smoothly so you can focus on your business."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (idx) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="glow-bg faq-glow" />
      
      <div className="container faq-container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="badge-tag">QUESTIONS & ANSWERS</span>
          <h2 className="section-title">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="section-subtitle">
            Got questions? We have answers. If you don't find what you're looking for, feel free to drop us a line.
          </p>
        </div>

        {/* Accordion Group */}
        <div className="faq-accordion-group">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx} 
                className={`faq-item glass-panel ${isOpen ? 'active' : ''}`}
              >
                {/* Header Toggle */}
                <button 
                  className="faq-question-btn" 
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <div className="faq-toggle-icon">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>

                {/* Collapsible Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="faq-answer-container"
                    >
                      <p className="faq-answer-text">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
