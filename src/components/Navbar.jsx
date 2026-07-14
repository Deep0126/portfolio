import React from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = ['About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'];

  return (
    <nav style={navStyle}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
        <a href="#" style={logoStyle}>Deep<span className="text-gradient">.Dev</span></a>
        
        {/* Desktop Nav */}
        <div style={desktopNavStyle} className="desktop-nav">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={linkStyle}>{link}</a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" style={toggleStyle} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X color="white" /> : <Menu color="white" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div style={mobileNavStyle} className="glass-panel animate-fade-in">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={mobileLinkStyle} onClick={() => setIsOpen(false)}>
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

// Inline styles for quick setup (you can move these to CSS later)
const navStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '80px',
  background: 'rgba(10, 10, 15, 0.8)',
  backdropFilter: 'blur(10px)',
  zIndex: 1000,
  borderBottom: '1px solid var(--border-glass)'
};

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: '800',
  fontFamily: 'Outfit',
  color: 'white'
};

const desktopNavStyle = {
  display: 'flex',
  gap: '2rem'
};

const linkStyle = {
  color: 'var(--text-secondary)',
  fontWeight: '500',
  transition: 'color 0.3s ease'
};

const toggleStyle = {
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  display: 'none' /* handled via media query in a real app, but here we just rely on window width if possible. Wait, inline styles can't do media queries easily. Let's add a style tag. */
};

const mobileNavStyle = {
  position: 'absolute',
  top: '80px',
  left: '5%',
  width: '90%',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  padding: '2rem'
};

const mobileLinkStyle = {
  color: 'white',
  fontSize: '1.2rem',
  borderBottom: '1px solid var(--border-glass)',
  paddingBottom: '0.5rem'
};

export default Navbar;
