import React from 'react';
import './TechStack.css';

const skills = [
  { 
    category: "Frontend", 
    items: ["React", "Next.js", "JavaScript (ES6+)", "TypeScript", "HTML5 / CSS3", "Tailwind CSS"] 
  },
  { 
    category: "Backend", 
    items: ["Node.js", "Express", "Python", "RESTful APIs", "GraphQL"] 
  },
  { 
    category: "Database & Tools", 
    items: ["PostgreSQL", "MongoDB", "Git / GitHub", "Docker", "AWS / Vercel"] 
  }
];

const TechStack = () => {
  return (
    <section className="tech-section" id="tech-stack">
      <div className="tech-container">
        <h2 className="tech-title">Tech Stack</h2>
        <div className="tech-grid">
          {skills.map((skillGroup, index) => (
            <div key={index} className="tech-category">
              <h3 className="category-title">{skillGroup.category}</h3>
              <ul className="skill-list">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
