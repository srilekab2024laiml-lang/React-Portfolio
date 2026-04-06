import React from 'react';

const Hero = () => {
  return (
    <section className="section hero">
      <div className="glass" style={{ padding: '4rem 2rem', borderRadius: '24px', position: 'relative', marginTop: '5vh' }}>
        <h2 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>
          Hello, I am
        </h2>
        <h1 className="heading-1">Srileka</h1>
        <h3 style={{ fontSize: '1.8rem', marginTop: '1rem', color: 'var(--text-secondary)' }}>
          Student in <span className="text-gradient">AIML</span>
        </h3>
        <p>
          Passionate about building intelligent models, dynamic applications, and exploring the fascinating intersections of Artificial Intelligence and Machine Learning.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => window.scrollTo(0, document.documentElement.scrollHeight)}>
            Contact Me
          </button>
          <button className="btn btn-secondary" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth'})}>
            View Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
