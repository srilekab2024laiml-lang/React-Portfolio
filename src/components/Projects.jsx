import React from 'react';

const projectData = [
  {
    title: "AI Disease Prediction Model",
    description: "A machine learning model trained on medical datasets to predict the likelihood of diseases based on early symptoms. Built with Python and Scikit-Learn.",
    tags: ["Machine Learning", "Python", "Data Science"],
    link: "#"
  },
  {
    title: "Dynamic React Portfolio",
    description: "A responsive and interactive personal portfolio web application to showcase my skills in frontend development, featuring an AIML aesthetic.",
    tags: ["React", "Vite", "Vanilla CSS"],
    link: "#"
  },
  {
    title: "Computer Vision Object Tracker",
    description: "Real-time object tracking system utilizing OpenCV and deep learning. It detects and follows specific entities in diverse video streams.",
    tags: ["Artificial Intelligence", "OpenCV", "Deep Learning"],
    link: "#"
  }
];

const Projects = () => {
  return (
    <section className="section" id="projects">
      <h2 className="heading-2">Featured <span className="text-gradient">Projects</span></h2>
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <div className="project-card glass" key={index}>
            <h3 className="project-title">{project.title}</h3>
            <div className="project-tags">
              {project.tags.map((tag, i) => (
                <span className="tag" key={i}>{tag}</span>
              ))}
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="project-links">
              <a href={project.link} className="project-link">View Demo →</a>
              <a href={project.link} className="project-link">GitHub Repo →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
