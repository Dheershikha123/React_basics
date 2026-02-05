import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (Demo)");
    setFormData({ email: "", message: "" });
  };

  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.title}>Get In Touch</h2>
      <div style={styles.container}>
        <div style={styles.contactInfo}>
          <p style={styles.text}>
            Let's connect! Feel free to reach out for any collaboration or questions.
          </p>
          <p style={styles.text}>
            <strong>Email:</strong> dheerjanmejay6@gmail.com
          </p>
          <div style={styles.links}>
            <a href="https://github.com/Dheershikha123" target="_blank" rel="noopener noreferrer" style={styles.link}>GitHub</a>
            <a href="https://www.linkedin.com/in/dheershikha-janmejay-085367318/" target="_blank" rel="noopener noreferrer" style={styles.link}>LinkedIn</a>
            <a href="#" style={styles.link}>Twitter</a>
          </div>
        </div>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            style={styles.textarea}
          />
          <button type="submit" style={styles.submitBtn}>Send Message</button>
        </form>
      </div>
    </section>
  );
}

const styles = {
  section: {
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    position: "relative",
    zIndex: 1
  },
  title: {
    textAlign: "center",
    marginBottom: "50px",
    fontSize: "2.8rem",
    fontWeight: 700,
    color: "#fff"
  },
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "40px",
    maxWidth: "900px",
    margin: "0 auto"
  },
  contactInfo: { color: "#fff" },
  text: {
    fontSize: "1rem",
    lineHeight: "1.8",
    marginBottom: "20px",
    color: "rgba(255, 255, 255, 0.9)"
  },
  links: {
    display: "flex",
    gap: "20px",
    marginTop: "30px"
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: 600,
    padding: "8px 16px",
    border: "1px solid rgba(255, 255, 255, 0.5)",
    borderRadius: "20px",
    transition: "0.3s ease-in-out"
  },
  form: { display: "flex", flexDirection: "column" },
  input: {
    background: "rgba(255, 255, 255, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "15px",
    color: "#fff",
    padding: "15px 20px",
    marginBottom: "15px",
    fontFamily: "inherit",
    fontSize: "0.95rem"
  },
  textarea: {
    background: "rgba(255, 255, 255, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "15px",
    color: "#fff",
    padding: "15px 20px",
    marginBottom: "20px",
    fontFamily: "inherit",
    fontSize: "0.95rem",
    minHeight: "120px",
    resize: "vertical"
  },
  submitBtn: {
    background: "#fff",
    color: "#121212",
    padding: "15px 40px",
    border: "none",
    borderRadius: "15px",
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
    transition: "0.3s ease-in-out"
  }
};
