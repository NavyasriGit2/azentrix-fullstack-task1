import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const headerHeight = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero-section section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} style={{ marginRight: '6px', verticalAlign: 'middle', display: 'inline' }} />
            Creative Designer & Digital Storyteller
          </div>
          <h1 className="hero-title">
            Crafting Digital <br />
            <span className="gradient-text">Experiences</span> & Narrative Stories
          </h1>
          <p className="hero-description">
            Hi, I'm Maya Thompson. I build immersive interfaces, custom brand identities, and editorial web experiences that translate complex ideas into clear, emotional digital journeys.
          </p>
          <div className="hero-actions">
            <a href="#projects" onClick={(e) => handleScrollTo(e, 'projects')} className="btn btn-primary">
              Explore Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="hero-circle-art">
            <div className="hero-circle-inner">
              M_T
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
