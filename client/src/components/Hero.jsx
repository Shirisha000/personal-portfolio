import "./Hero.css";
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">

        <div className="hero-content">

          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1>
            Shirisha Thodangi
          </h1>

          <h2>
            Computer Science Engineering Student
          </h2>

          <p className="hero-description">
            I am passionate about software development,
            full-stack web development, and problem solving.
            I enjoy building practical applications and
            continuously improving my technical skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Projects
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

        </div>

        <div className="hero-image">
          <div className="profile-circle">
            S
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;