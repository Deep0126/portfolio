import React from 'react';
import { Code, Database, Layout, Server } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Layout className="text-gradient" size={24} />,
      skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Redux Toolkit'],
    },
    {
      title: 'Backend & APIs',
      icon: <Server className="text-gradient" size={24} />,
      skills: ['Node.js', 'Express.js', 'PHP', 'REST APIs', 'JWT Authentication', 'FastAPI'],
    },
    {
      title: 'Databases',
      icon: <Database className="text-gradient" size={24} />,
      skills: ['MongoDB', 'Mongoose', 'MySQL', 'SQLite'],
    },
    {
      title: 'Tools & Workflow',
      icon: <Code className="text-gradient" size={24} />,
      skills: ['Git', 'GitHub', 'Postman', 'Vite', 'Vercel', 'Responsive Design'],
    },
  ];

  return (
    <section id="skills" className="section container">
      <h2 className="section-title text-gradient">Skills</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {skillCategories.map((category, index) => (
          <div key={category.title} className={`glass-panel animate-slide-up delay-${(index % 3) + 1}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.5rem' }}>
              {category.icon}
              <h3 style={{ fontSize: '1.25rem' }}>{category.title}</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {category.skills.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
