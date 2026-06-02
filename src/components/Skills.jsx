import React from 'react';
import { Palette, PenTool, Code } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Creative Direction',
      icon: <Palette className="category-icon-svg" size={24} />,
      theme: 'creative',
      skills: [
        { name: 'Branding & Identity', level: 95 },
        { name: 'Digital Storytelling', level: 90 },
        { name: 'Visual Design Systems', level: 92 },
        { name: 'Motion Graphic Theory', level: 80 }
      ]
    },
    {
      title: 'Interactive Design',
      icon: <PenTool className="category-icon-svg" size={24} />,
      theme: 'interactive',
      skills: [
        { name: 'UI/UX Design', level: 95 },
        { name: 'Wireframing & Prototyping', level: 90 },
        { name: 'Figma Systems', level: 96 },
        { name: 'User Testing', level: 85 }
      ]
    },
    {
      title: 'Tech Stack',
      icon: <Code className="category-icon-svg" size={24} />,
      theme: 'tech',
      skills: [
        { name: 'HTML5 & Modern CSS', level: 94 },
        { name: 'JavaScript (ES6+)', level: 88 },
        { name: 'React.js & Vite', level: 85 },
        { name: 'Responsive Systems', level: 95 }
      ]
    }
  ];

  return (
    <section id="skills" className="section bg-dim">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Expertise</span>
          <h2 className="section-title">Core Capabilities</h2>
        </div>
        
        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="skills-category">
              <div className={`category-icon ${category.theme === 'creative' ? 'creative' : ''}`}>
                {category.icon}
              </div>
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-progress-bg">
                      <div 
                        className={`skill-progress-bar ${category.theme === 'creative' ? 'creative' : ''}`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
