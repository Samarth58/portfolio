import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-header">
        <span>About Me</span>
        <h2>Creative student building modern web experiences</h2>
      </div>

      <p className="about-text">
        I am a passionate student learning React and building modern web applications.
        I enjoy creating clean and responsive user interfaces with strong attention to
        detail and smooth functionality.
      </p>

      <div className="about-grid">
        <div className="info-card">
          <h3>Web Development</h3>
          <p>
            I build responsive websites using React, HTML, CSS, and JavaScript with
            intuitive UI and polished interactions.
          </p>
        </div>
        <div className="info-card">
          <h3>Design Mindset</h3>
          <p>
            I focus on clarity, spacing, and visual hierarchy so interfaces feel
            modern, inviting, and easy to navigate.
          </p>
        </div>
        <div className="info-card">
          <h3>Team Collaboration</h3>
          <p>
            I enjoy working with peers, sharing ideas, and delivering projects with
            a collaborative, growth-oriented mindset.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;