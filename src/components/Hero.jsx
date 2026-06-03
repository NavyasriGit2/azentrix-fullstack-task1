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
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} className="hero-badge-icon" />
            <span>Creative Designer & Digital Storyteller</span>
          </div>
          <h1 className="hero-title">
            Maya Thompson
          </h1>
          <p className="hero-description">
            I craft immersive digital experiences, custom visual identities, and compelling brand stories. By combining clean aesthetics with strategic narratives, I translate complex ideas into clear, emotional digital journeys.
          </p>
          <div className="hero-actions">
            <a href="#projects" onClick={(e) => handleScrollTo(e, 'projects')} className="btn btn-primary">
              View My Work <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
