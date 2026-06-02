import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      quote: "Working with Veenly was an absolute game-changer. They rebuilt our entire checkout experience from scratch. Our sales conversion rate grew by 34% within two weeks of launch. Their attention to design details and code speed is unmatched.",
      author: "Sarah Jenkins",
      role: "Founder, NovaPay",
      initials: "SJ",
      gradient: "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)"
    },
    {
      quote: "Veenly does not just build websites; they collaborate as true product partners. They delivered a developer landing page with green PageSpeed scores and clean, maintainable modular CSS. Our team was impressed by their speed.",
      author: "Liam Chen",
      role: "Head of Engineering, Helix AI",
      initials: "LC",
      gradient: "linear-gradient(135deg, #4E65FF 0%, #92EFFD 100%)"
    },
    {
      quote: "Our old website was slow and failed to reflect our luxury status. Veenly revamped it into a stunning, cinematic design that our customers love. Our mobile bounce rate dropped by 22% and average sales increased.",
      author: "Elena Rostova",
      role: "Brand Director, Aura Cosmetics",
      initials: "ER",
      gradient: "linear-gradient(135deg, #B388FF 0%, #FF85FF 100%)"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' }
    })
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="testimonials-section">
      <div className="glow-bg testimonials-glow" />
      
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="badge-tag">TESTIMONIALS</span>
          <h2 className="section-title">
            Loved by <span className="text-gradient">Founders</span>
          </h2>
          <p className="section-subtitle">
            Read how Veenly helps businesses build credibility, speed up user interaction, and drive revenue.
          </p>
        </div>

        {/* Carousel Window */}
        <div className="testimonial-carousel-wrapper">
          <div className="testimonial-card-outer">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="testimonial-card glass-panel"
              >
                <div className="quote-icon-bg">
                  <Quote size={40} className="quote-svg" />
                </div>
                
                <p className="testimonial-text">"{current.quote}"</p>
                
                <div className="testimonial-author-row">
                  {/* Styled Avatar initials inside gradient */}
                  <div 
                    className="author-avatar" 
                    style={{ background: current.gradient }}
                  >
                    {current.initials}
                  </div>
                  <div className="author-meta">
                    <h4 className="author-name">{current.author}</h4>
                    <span className="author-role">{current.role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="carousel-nav-controls">
            <button 
              onClick={handlePrev} 
              className="carousel-control-btn"
              aria-label="Previous Testimonial"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="carousel-indicator-dots">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`indicator-dot ${idx === currentIndex ? 'active' : ''}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button 
              onClick={handleNext} 
              className="carousel-control-btn"
              aria-label="Next Testimonial"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
