import React from 'react';

const About = () => {
  return (
    <section className="section" id="about">
      <h2 className="heading-2">About <span className="text-gradient">Me</span></h2>
      <div className="about-content">
        <div className="about-text glass" style={{ padding: '2.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent-cyan)' }}>My Background</h3>
          <p>
            I am Srileka, a dedicated student in the Artificial Intelligence and Machine Learning (AIML) department. My academic journey is fueled by a relentless curiosity about how data and algorithms can solve complex real-world problems.
          </p>
          <p>
            From training predictive models to deploying smart web applications, I enjoy building technologies that make a difference. Currently, I am expanding my skills in both frontend development and advanced AI neural networks to become a versatile full-stack software engineer with a specialization in AI technologies.
          </p>
        </div>
        
        <div className="about-stats">
          <div className="stat-card glass">
            <h3 className="text-gradient">AIML</h3>
            <p>Department focus</p>
          </div>
          <div className="stat-card glass">
            <h3 className="text-gradient">10+</h3>
            <p>Projects completed</p>
          </div>
          <div className="stat-card glass">
            <h3 className="text-gradient">AI/ML</h3>
            <p>Model Training</p>
          </div>
          <div className="stat-card glass">
            <h3 className="text-gradient">Web</h3>
            <p>React & JS dev</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
