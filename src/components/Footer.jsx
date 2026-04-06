import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's Connect</h2>
      <p>Always open to discussing AI, Machine Learning, and web development opportunities.</p>
      
      <div className="footer-socials">
        <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="mailto:srileka@example.com">Email Me</a>
      </div>
      
      <p style={{ marginTop: '3rem', fontSize: '0.8rem', opacity: 0.6 }}>
        &copy; {new Date().getFullYear()} Srileka. Built with React.
      </p>
    </footer>
  );
};

export default Footer;
