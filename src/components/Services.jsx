import React from 'react';
import { Layers, LayoutDashboard, ServerCog, Wrench } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Layers className="text-gradient" size={26} />,
      title: 'Full-Stack MERN Web Apps',
      description:
        'End-to-end web applications built with React.js, Node.js, Express.js, and MongoDB — including user portals, authentication, and admin controls.',
      deliverables: ['Custom Frontend + Backend', 'JWT Auth & Role Access', 'Vercel / Cloud Deployment'],
    },
    {
      icon: <LayoutDashboard className="text-gradient" size={26} />,
      title: 'Business Websites & Dashboards',
      description:
        'Fast, mobile-responsive landing pages, portfolios, and admin dashboards crafted with React.js and Tailwind CSS for clean UX.',
      deliverables: ['Mobile-First Responsive UI', 'SEO & Speed Optimized', 'Modern Dark / Light Themes'],
    },
    {
      icon: <ServerCog className="text-gradient" size={26} />,
      title: 'REST API & Database Engineering',
      description:
        'Secure backend API development, database schema design in MongoDB or MySQL, third-party API integrations, and Swagger/Postman testing.',
      deliverables: ['Paginated & Filtered APIs', 'Payment / Email Integrations', 'Clean Error Handling'],
    },
    {
      icon: <Wrench className="text-gradient" size={26} />,
      title: 'Bug Fixes & Feature Upgrades',
      description:
        'Quick debugging, UI responsiveness fixes, API integration issues, and refactoring existing React, Node.js, or PHP/MySQL projects.',
      deliverables: ['React & Node Debugging', 'Responsive CSS Fixes', 'Code Cleanup & Optimization'],
    },
  ];

  return (
    <section id="services" className="section container">
      <h2 className="section-title text-gradient">Freelance Services</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
        {services.map((service, index) => (
          <div
            key={service.title}
            className={`glass-panel animate-slide-up delay-${(index % 3) + 1}`}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'rgba(99, 102, 241, 0.12)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.2rem',
              }}
            >
              {service.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{service.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '1.25rem', flex: 1 }}>
              {service.description}
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  style={{
                    color: 'var(--text-primary)',
                    fontSize: '0.84rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <span style={{ color: 'var(--accent-primary)' }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
