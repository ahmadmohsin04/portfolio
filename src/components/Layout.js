import React from 'react';
import { Link } from 'react-router-dom';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

/* The nav, footer and column shared by every page. */
export const Page = ({ children }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page">
      <nav className="nav">
        <Link to="/" className="nav__name">Ahmad Mohsin</Link>
        <div className="nav__links">
          <Link to="/#work">Work</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
          <button
            type="button"
            className="nav__theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>
        </div>
      </nav>

      <main>{children}</main>

      <footer className="footer">© {new Date().getFullYear()} Ahmad Mohsin</footer>
    </div>
  );
};

/* Label on the left, content on the right. `aside` sits under the label. */
export const Section = ({ id, label, aside, className = '', children }) => (
  <section id={id} className="section">
    <div>
      <h2 className="section__label">{label}</h2>
      {aside}
    </div>
    <div className={className}>{children}</div>
  </section>
);

export const ExternalLink = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link" {...rest}>
    {children}
  </a>
);
