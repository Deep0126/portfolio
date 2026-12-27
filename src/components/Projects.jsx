import React from 'react';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const featuredProjects = [
    {
      title: 'Lead Management Platform',
      tech: 'Full Stack • React + Express + JWT',
      description:
        'Full-stack lead capture and pipeline CRM featuring role-based access control (Admin/Member), lifecycle status tracking, internal team notes, activity audit trail, paginated REST APIs, and automated Vitest integration tests.',
      tags: ['React', 'Node.js', 'Express', 'JWT', 'RBAC', 'Vitest'],
      github: 'https://github.com/Deep0126/digital-heroes-lead-platform',
    },
    {
      title: 'PizzaHub — Ordering & Inventory App',
      tech: 'MERN Stack • Full-Stack App',
      description:
        'Production-style pizza ordering and inventory platform with an interactive 4-step custom pizza builder, JWT auth, Razorpay sandbox checkout, live kitchen order status tracking, and automated node-cron low-stock alerts.',
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS', 'Razorpay'],
      github: 'https://github.com/Deep0126/OIBSIP/tree/main/WebDev-L3-PizzaDelivery',
    },
    {
      title: 'AI-First CRM (HCP Module)',
      tech: 'React + Redux + FastAPI + LangGraph',
      description:
        'AI-assisted CRM designed for Healthcare Professionals (HCPs) allowing field representatives to log interactions via structured forms or a conversational LangGraph + Groq LLM assistant with SQLite persistence.',
      tags: ['React', 'Redux Toolkit', 'FastAPI', 'LangGraph', 'SQLAlchemy'],
      github: 'https://github.com/Deep0126/ai-crm-hcp',
    },
  ];

  const additionalProjects = [
    {
      title: 'Student Management System',
      tech: 'MERN Stack • Academic Project',
      description:
        'Dual-portal application for Students and Administrators featuring secure JWT login, student record management, and RESTful backend APIs.',
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    },
    {
      title: 'Cafe Management Website',
      tech: 'Frontend & PHP Backend • Academic Project',
      description:
        'Interactive web application for handling cafe orders, menu listings, and inventory records backed by PHP and a MySQL relational database.',
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    },
  ];

  return (
    <section id="projects" className="section container">
      <h2 className="section-title text-gradient">Featured Projects</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2rem' }}>
        {featuredProjects.map((project, index) => (
          <div
            key={project.title}
            className={`glass-panel animate-slide-up delay-${(index % 3) + 1}`}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                marginBottom: '0.75rem',
              }}
            >
              <h3 style={{ fontSize: '1.35rem', fontWeight: '600' }}>{project.title}</h3>
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label={`${project.title} GitHub Repository`}
                    title="View Code on GitHub"
                  >
                    <FaGithub size={17} />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label={`${project.title} Live Demo`}
                    title="View Live Demo"
                  >
                    <ExternalLink size={17} />
                  </a>
                )}
              </div>
            </div>

            <p style={{ color: 'var(--accent-primary)', fontSize: '0.88rem', marginBottom: '0.85rem', fontWeight: '500' }}>
              {project.tech}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '1.5rem', flex: 1 }}>
              {project.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-primary)',
                    background: 'rgba(99, 102, 241, 0.2)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginTop: '1.75rem',
        }}
      >
        {additionalProjects.map((project) => (
          <div key={project.title} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '600' }}>{project.title}</h3>
              <FolderGit2 size={18} style={{ color: 'var(--text-secondary)' }} />
            </div>
            <p style={{ color: 'var(--accent-primary)', fontSize: '0.84rem', marginBottom: '0.75rem', fontWeight: '500' }}>
              {project.tech}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem', flex: 1 }}>
              {project.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--text-primary)',
                    background: 'rgba(99, 102, 241, 0.16)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '6px',
                  }}
                >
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
