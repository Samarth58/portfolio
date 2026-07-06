import "./Home.css";

function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">Hello, I am</p>
        <h1>Samarth H G</h1>
        <p className="hero-subtitle">
          Frontend Developer • React Enthusiast • Creative Student building
          polished digital experiences.
        </p>

        <div className="hero-actions">
          <a className="btn primary-btn" href="/resume.pdf" download>
            Download Resume
          </a>
          <a className="btn secondary-btn" href="#projects">
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;