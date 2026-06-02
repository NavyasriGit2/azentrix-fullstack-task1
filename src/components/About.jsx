import React from 'react';

const About = () => {
  const stats = [
    { number: '4+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '15+', label: 'Happy Brand Partners' },
    { number: '99%', label: 'Client Success Rate' }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Who I Am</span>
          <h2 className="section-title">About Maya Thompson</h2>
        </div>
        
        <div className="about-grid">
          <div className="about-text">
            <p className="about-bio">
              I am a multidisciplinary designer specializing in digital storytelling, brand identity, and interactive web layout designs. My design process begins with research and strategy, transforming functional needs into compelling aesthetic architectures.
            </p>
            <p className="about-bio">
              Currently working independently and with creative agencies worldwide, I collaborate closely with founders, tech teams, and content writers to design products that resonate with people on a human level.
            </p>
            <blockquote className="about-quote">
              "Great design isn't just about how a product looks; it's about the feeling it evokes and the ease with which a user navigates its narrative."
            </blockquote>
          </div>
          
          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
