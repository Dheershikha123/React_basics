import { motion } from "framer-motion";

export default function Skills() {
  const skillsList = [
    { name: "DSA & CP", icon: "🧩" },
    { name: "JavaScript", icon: "⚡" },
    { name: "React", icon: "⚛️" },
    { name: "Web Design", icon: "🎨" },
    { name: "AWS", icon: "☁️" },
    { name: "Git & GitHub", icon: "🔗" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="skills" style={styles.section}>
      <motion.h2 
        style={styles.title}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Skills
      </motion.h2>
      <motion.div 
        style={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        {skillsList.map((skill, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ 
              y: -15, 
              boxShadow: "0 20px 50px rgba(170, 54, 124, 0.4)",
              borderColor: "rgba(170, 54, 124, 1)"
            }}
            style={styles.card}
          >
            <div style={styles.iconContainer}>
              <span style={styles.icon}>{skill.icon}</span>
            </div>
            <h3 style={styles.skillName}>{skill.name}</h3>
            <div style={styles.underline}></div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

const styles = {
  section: { 
    position: "relative", 
    zIndex: 1,
    padding: "100px 10%"
  },
  title: {
    textAlign: "center",
    marginBottom: "60px",
    fontSize: "2.8rem",
    fontWeight: 700,
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "25px",
    maxWidth: "1000px",
    margin: "0 auto"
  },
  card: {
    background: "linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)",
    padding: "35px 25px",
    borderRadius: "20px",
    border: "2px solid rgba(170, 54, 124, 0.2)",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    textAlign: "center",
    position: "relative",
    overflow: "hidden"
  },
  iconContainer: {
    fontSize: "3.5rem",
    marginBottom: "15px",
    display: "inline-block",
    animation: "float 3s ease-in-out infinite"
  },
  icon: {
    display: "inline-block"
  },
  skillName: {
    color: "#B8B8B8",
    fontSize: "1.1rem",
    fontWeight: 600,
    letterSpacing: "0.8px",
    margin: "0 0 15px 0",
    transition: "color 0.3s ease"
  },
  underline: {
    width: "30px",
    height: "3px",
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    margin: "0 auto",
    borderRadius: "2px",
    transition: "width 0.3s ease"
  }
};
