import "./About.css";
function About() {
  return (
    <section id="about" className="about section">
      <div className="section-container">

        <p className="section-label">
          ABOUT ME
        </p>

        <h2 className="section-title">
          Who I Am
        </h2>

        <div className="about-content">

          <div className="about-text">
            <p>
              I am a Computer Science Engineering student
              interested in software development and
              full-stack web development.
            </p>

            <p>
              I enjoy solving programming problems, learning
              new technologies, and building projects that
              solve real-world problems.
            </p>

            <p>
              My goal is to continuously improve my technical
              and problem-solving skills while creating
              meaningful software applications.
            </p>
          </div>

          <div className="about-stats">

            <div className="stat-card">
              <h3>200+</h3>
              <p>DSA Problems</p>
            </div>

            <div className="stat-card">
              <h3>15+</h3>
              <p>Technologies</p>
            </div>

            <div className="stat-card">
              <h3>5+</h3>
              <p>Projects</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;