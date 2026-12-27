import React from 'react';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology, Information Technology',
      institution: 'Vidhyadeep University (Vidhyadeep Institute of Management & Technology)',
      year: '2025 - Present',
    },
    {
      degree: 'Diploma in Information Technology',
      institution: 'Bhagwan Mahavir University',
      year: '2021 - 2024',
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Gujarat Board',
      year: '2020',
    },
  ];

  return (
    <section id="education" className="section container">
      <h2 className="section-title text-gradient">Education</h2>
      <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        {education.map((edu, index) => (
          <div
            key={edu.degree}
            className={`glass-panel animate-slide-up delay-${index + 1}`}
            style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
          >
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', flexShrink: 0 }}>
              <GraduationCap className="text-gradient" size={28} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{edu.degree}</h3>
              <p style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '0.25rem' }}>
                {edu.institution}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{edu.year}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
