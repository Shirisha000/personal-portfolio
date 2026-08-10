import "./Skills.css";
const skills = [
  "Python",
  "C",
  "Java",
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "Django",
  "SQL",
  "MongoDB",
  "Git",
  "GitHub",
  "Postman"
];

function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="section-container">

        <p className="section-label">
          MY SKILLS
        </p>

        <h2 className="section-title">
          Technologies I Work With
        </h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;