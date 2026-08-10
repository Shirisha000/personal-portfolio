import "./Navbar.css";
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#home" className="logo">
          Shirisha<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>

      </div>
    </header>
  );
}

export default Navbar;