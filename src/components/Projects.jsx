import React from 'react';
import { ArrowUpRight, Folder } from 'lucide-react';

const Projects = () => {
  const projectsData = [
    {
      title: 'Echoes of Silence',
      description: 'An interactive digital exhibition exploring spatial soundscapes and acoustic architecture using web audio synthesis.',
      tags: ['Interaction', 'Creative Coding', 'Audio'],
      image: '/projects/echoes.png',
      link: '#',
    },
    {
      title: 'Aura Wellness',
      description: 'A complete typographic visual system and digital identity built for a luxury organic skincare and wellness brand.',
      tags: ['Branding', 'Visual Identity', 'Web Design'],
      image: '/projects/aura.png',
      link: '#',
    },
    {
      title: 'Nova Editorial',
      description: 'An experimental digital magazine featuring rich media layouts, custom grids, and bold typography for modern architecture.',
      tags: ['Editorial', 'Layout Design', 'Web Design'],
      image: '/projects/nova.png',
      link: '#',
    },
    {
      title: 'Prism Studio',
      description: 'Design system and creative web layout engineered for a futuristic 3D digital asset and textures marketplace.',
      tags: ['SaaS UX', 'Design System', '3D Web'],
      image: '/projects/prism.png',
      link: '#',
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Selected Work</span>
          <h2 className="section-title">Case Studies & Digital Design</h2>
        </div>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <article key={index} className="project-card">
              <div className="project-image-container">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="project-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className="project-image-fallback" style={{ display: project.image ? 'none' : 'flex' }}>
                  <Folder className="project-image-icon" />
                  <span>Case Study Asset</span>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">{tag}</span>
                  ))}
                </div>
                <h3 className="project-title">
                  {project.title}
                  <ArrowUpRight size={20} className="project-arrow-icon" style={{ opacity: 0.7 }} />
                </h3>
                <p className="project-desc">{project.description}</p>
                <a href={project.link} className="project-link">
                  Explore Case Study
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
