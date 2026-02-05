export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>Dheershikha</h1>
      <div style={styles.links}>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="https://github.com/Dheershikha123" target="_blank" rel="noopener noreferrer" style={styles.githubLink}>GitHub</a>
        <a href="https://www.linkedin.com/in/dheershikha-janmejay-085367318/" target="_blank" rel="noopener noreferrer" style={styles.githubLink}>LinkedIn</a>
      </div>
    </nav>
  );
}

const styles = {
  nav: { 
    position: "fixed", 
    top: 0, 
    width: "100%", 
    padding: "20px 10%", 
    background: "rgba(18, 18, 18, 0.95)",
    backdropFilter: "blur(10px)",
    display: "flex", 
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 1000,
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
  },
  logo: {
    fontSize: "1.8rem",
    fontWeight: 700,
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  links: { 
    display: "flex", 
    gap: "30px",
    alignItems: "center"
  },
  githubLink: {
    padding: "8px 16px",
    border: "1px solid rgba(170, 54, 124, 0.5)",
    borderRadius: "20px",
    transition: "all 0.3s ease",
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#B8B8B8"
  }
};
