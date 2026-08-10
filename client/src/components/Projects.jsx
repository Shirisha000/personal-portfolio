import "./Project.css";
const projects = [
  {
    title: "Online Examination System",
    description:
      "A full-stack platform for conducting online examinations with authentication and quiz management.",
    technologies: ["Spring Boot", "MySQL", "JWT"]
  },
  {
    title: "Rural Healthcare Connectivity",
    description:
      "A platform designed to improve communication and access to healthcare services in rural areas.",
    technologies: ["React", "Node.js", "MongoDB"]
  },
  {
    title: "Railway Management System",
    description:
      "A system for managing railway information, bookings, and related operations.",
    technologies: ["Python", "SQL"]
  },
  {
    title: "Taxi Management System",
    description:
      "A management application for handling taxi booking and operational information.",
    technologies: ["C"]
  }
];

function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="section-container">

        <p className="section-label">
          MY WORK
        </p>

        <h2 className="section-title">
          Featured Projects
        </h2>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-number">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <p>
                {project.description}
              </p>

              <div className="technology-list">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <a href="#contact" className="project-link">
                View Project →
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;