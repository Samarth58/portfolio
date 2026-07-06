import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Online Quiz Application",
      desc: "Interactive quiz app with score tracking and dynamic questions.",
      tags: ["React", "Quiz", "Logic"],
    },
    {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio showcasing projects and skills.",
      tags: ["UI", "Responsive", "React"],
    },
    {
      title: "Weather Application",
      desc: "Real-time weather app that fetches live weather data using API and displays temperature, humidity, and conditions.",
      tags: ["API", "React", "Weather"],
    },
  ];

  return (
    <section className="projects-page" id="projects">
      <div className="projects-header">
        <span>Projects</span>
        <h2>Selected Work</h2>
      </div>

      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <div className="tags">
              {p.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <button className="btn">View Project</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;