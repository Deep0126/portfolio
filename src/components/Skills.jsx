import React from 'react';
import { Code, Database, Layout, PenTool, Server } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Layout className="text-gradient" size={24} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap', 'Tailwind CSS']
    },
    {
      title: 'Backend',
      icon: <Server className="text-gradient" size={24} />,
      skills: ['Node.js', 'Express.js']
    },
    {
      title: 'Database',
      icon: <Database className="text-gradient" size={24} />,
      skills: ['MongoDB', 'MySQL']
    },
    {
      title: 'Tools & Other',
      icon: <Code className="text-gradient" size={24} />,
      skills: ['Git', 'GitHub', 'Postman', 'REST API', 'JWT', 'Responsive Design']
    }
  ];

  return (
    <section id="skills" className="section container">
      <h2 className="section-title text-gradient">Skills</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {skillCategories.map((category, index) => (
          <div key={index} className={`glass-panel animate-slide-up delay-${index % 3 + 1}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              {category.icon}
              <h3 style={{ fontSize: '1.25rem' }}>{category.title}</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {category.skills.map(skill => (
                <span key={skill} style={{ 
                  background: 'rgba(255, 255, 255, 0.05)', 
                  border: '1px solid var(--border-glass)', 
                  padding: '0.4rem 0.8rem', 
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-glass)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                >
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
