import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-header">
        <h2>Contact Me</h2>
        <p>Reach out for freelance work, student projects, and collaboration.</p>
      </div>

      <div className="contact-list">
        <div className="contact-item">
          <p>Email: samarth@gmail.com</p>
        </div>
        <div className="contact-item">
          <p>Phone: +91 9876543210</p>
        </div>
        <div className="contact-item">
          <p className="contact-label">Connect with me</p>
          <a
            className="contact-link"
            href="https://www.linkedin.com/in/your-profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <br />
          <a
            className="contact-link"
            href="https://github.com/Samarth58"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;