import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedProjects from './components/FeaturedProjects';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main style={{ flex: 1 }}>
        <Hero />
        <SocialProof />
        <Services />
        <WhyChooseUs />
        <FeaturedProjects />
        <Process />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
