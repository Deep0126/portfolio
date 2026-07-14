import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Student Management System',
      tech: 'MERN Stack',
      description: 'A comprehensive system with a Student and Admin Portal. Features secure JWT authentication and robust REST APIs.',
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT']
    },
    {
      title: 'Cafe Management Website',
      tech: 'Frontend & PHP Backend',
      description: 'An interactive website for managing cafe orders and inventory. Built with a responsive frontend and a MySQL database backend.',
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
    }
  ];

  return (
    <section id="projects" className="section container">
      <h2 className="section-title text-gradient">Featured Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {projects.map((project, index) => (
          <div key={index} className={`glass-panel animate-slide-up delay-${index + 1}`} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '600' }}>{project.title}</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <a href="#" style={{ color: 'var(--text-secondary)' }}><FaGithub size={20} /></a>
                <a href="#" style={{ color: 'var(--text-secondary)' }}><ExternalLink size={20} /></a>
              </div>
            </div>
            <p style={{ color: 'var(--accent-primary)', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: '500' }}>{project.tech}</p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flex: 1 }}>{project.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.tags.map(tag => (
                <span key={tag} style={{ fontSize: '0.8rem', color: 'var(--text-primary)', background: 'rgba(99, 102, 241, 0.2)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
