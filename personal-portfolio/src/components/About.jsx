import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { number: "50+", label: "DSA Problems Solved" },
    { number: "4", label: "Projects Completed" },
    { number: "1+", label: "Years Experience" }
  ];

  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <motion.div
          style={styles.content}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 style={styles.title}>About Me</h2>
          <p style={styles.text}>
            I'm a passionate developer with a strong foundation in Data Structures & Algorithms, and competitive programming. My journey in tech has been defined by continuous learning and building projects that solve real-world problems.
          </p>
          <p style={styles.text}>
            I specialize in building responsive web applications with React, creating engaging user experiences with animations and interactivity. I'm deeply interested in cloud technologies and exploring full-stack development to create scalable solutions.
          </p>
          <p style={styles.text}>
            When I'm not coding, I'm solving DSA problems, contributing to open-source projects, or exploring new technologies. I believe in writing clean, maintainable code and constantly improving my craft.
          </p>
        </motion.div>

        <motion.div
          style={styles.statsContainer}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              style={styles.statCard}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div style={styles.statNumber}>{stat.number}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    position: "relative",
    zIndex: 1,
    padding: "100px 10%"
  },
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "60px",
    alignItems: "center",
    maxWidth: "1100px",
    margin: "0 auto"
  },
  content: {
    flex: 1
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: 700,
    marginBottom: "30px",
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  text: {
    color: "#B8B8B8",
    fontSize: "1rem",
    lineHeight: "1.8",
    letterSpacing: "0.5px",
    marginBottom: "20px"
  },
  statsContainer: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "20px"
  },
  statCard: {
    background: "linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)",
    padding: "30px",
    borderRadius: "15px",
    border: "2px solid rgba(170, 54, 124, 0.2)",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  statNumber: {
    fontSize: "2.5rem",
    fontWeight: 700,
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    marginBottom: "10px"
  },
  statLabel: {
    color: "#B8B8B8",
    fontSize: "0.95rem",
    fontWeight: 500,
    letterSpacing: "0.5px"
  }
};
