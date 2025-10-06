import React from 'react';

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Showcasing my journey through code - from concept to deployment
          </p>
        </div>

        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image">Full-Stack Web Application</div>
            <div className="project-content">
              <h3 className="project-title">PET Bottle Recycling Management System</h3>
              <p className="project-description">
                Developed a PET Bottle Recycling Management System (Plasticle) with web and mobile applications to support recycling operations. 
                Contributed to both platforms by creating efficient allocation and mapping features, enabling real-time tracking, and delivering clear reporting dashboards that improved operational visibility and decision-making.
              </p>
              <div className="project-tech">
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">Node.js</span>
                <span className="tech-tag">MongoDB</span>
                <span className="tech-tag">Express</span>
                <span className="tech-tag">React Native</span>
                <span className="tech-tag">Google Map APIs</span>
              </div>
              <div className="project-links">
                <a href="https://drive.google.com/file/d/15BrqUu2W-Idkv2UNa5y3IaH_MLWerqnL/view?usp=drive_link" className="project-link">View Demo for web→</a>
                <a href="https://drive.google.com/file/d/1zG6Zwk52KcPaSijhHoZrvcrk9vejQVo8/view?usp=drive_link" className="project-link">View Demo for mobile→</a>
                <a href="https://github.com/Mihisararl/Plasticle" className="project-link">Source Code →</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">Laravel Based Project</div>
            <div className="project-content">
              <h3 className="project-title">Entertainment Website using Laravel Blade Temples</h3>
              <p className="project-description">
                Created a Music blog posting website using Laravel connecting frontend backend APIs and MySQL Database.
                 User Authentication, CRUD Operations,  RESTful API Integration, Blade Templating with Tailwind CSS and HTML for a responsive and dynamic UI were in that project.
              </p>
              <div className="project-tech">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">Blade templates</span>
                <span className="tech-tag">MySQL</span>
              </div>
              <div className="project-links">
                <a href="https://drive.google.com/file/d/1LMhBPQ5ShfBMHyW7TGi7l2KQuZBSliC0/view?usp=drive_link" className="project-link">View Demo →</a>
                <a href="https://github.com/Mihisararl/musicblogweb/tree/master" className="project-link">Source Code →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
