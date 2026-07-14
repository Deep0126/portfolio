import React from 'react';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Full Stack Engineer',
      company: 'Synoris Information Systems Pvt. Ltd.',
      duration: 'Dec 2025 - Present',
      location: 'Surat',
      description: 'Developing scalable MERN applications, building secure REST APIs, implementing JWT Authentication, and managing MongoDB databases. Utilizing Git/GitHub for version control.'
    },
    {
      role: 'Junior Software Engineer',
      company: 'Kingasterisk Technologies',
      duration: 'Jun 2025 - Dec 2025',
      location: 'Ahmedabad',
      description: 'Developed responsive and user-friendly web applications using React.js frontend development. Handled API integration and backend logic with Express.js & MongoDB.'
    }
  ];

  return (
    <section id="experience" className="section container">
      <h2 className="section-title text-gradient">Experience</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        {experiences.map((exp, index) => (
          <div key={index} className={`glass-panel animate-slide-up delay-${index + 1}`} style={{ position: 'relative', paddingLeft: '3rem' }}>
            <div style={{ position: 'absolute', left: '-1rem', top: '2rem', background: 'var(--gradient-text)', width: '3rem', height: '3rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}>
              <Briefcase color="white" size={20} />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{exp.role}</h3>
            <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', fontWeight: '500' }}>{exp.company}</h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span>{exp.duration}</span>
              <span>{exp.location}</span>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
