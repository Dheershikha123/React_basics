import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    { 
      id: 1,
      name: "Personal Portfolio", 
      description: "Interactive portfolio with 3D animations, React, Framer Motion, Three.js",
      tags: ["React", "Three.js", "Animation"],
      icon: "🚀",
      color: "#AA367C"
    },
    { 
      id: 2,
      name: "DSA Tracker", 
      description: "Track and manage DSA problems with progress analytics and solutions",
      tags: ["React", "JavaScript", "Data"],
      icon: "📊",
      color: "#4A2FBD",
      link: "https://leetcode.com/u/dheershikha/"
    },
    { 
      id: 3,
      name: "E-Commerce Platform", 
      description: "Full-stack e-commerce application with payment integration and admin panel",
      tags: ["React", "Node.js", "MongoDB"],
      icon: "🛒",
      color: "#06B6D4"
    },
    { 
      id: 4,
      name: "Weather App", 
      description: "Real-time weather app with geolocation and forecast features",
      tags: ["API", "React", "Design"],
      icon: "🌤️",
      color: "#F59E0B"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="projects" style={styles.section}>
      <motion.h2 
        style={styles.title}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>
      <motion.div 
        style={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            whileHover={{ 
              y: -12,
              transition: { duration: 0.3 }
            }}
            style={{
              ...styles.projectCard,
              borderColor: project.color
            }}
            onHoverStart={() => {}}
          >
            <div style={{...styles.projectHeader, borderBottomColor: project.color}}>
              <span style={{...styles.projectIcon, color: project.color}}>
                {project.icon}
              </span>
              <h3 style={styles.projectName}>{project.name}</h3>
            </div>
            
            <p style={styles.projectDesc}>{project.description}</p>
            
            <div style={styles.tagsContainer}>
              {project.tags.map((tag, index) => (
                <motion.span
                  key={index}
                  style={{...styles.tag, borderColor: project.color}}
                  whileHover={{ scale: 1.05 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <motion.button
              style={{...styles.projectButton, background: project.color}}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => project.link && window.open(project.link, '_blank')}
            >
              {project.link ? "View on LeetCode →" : "View Project →"}
            </motion.button>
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
    padding: "100px 10%",
    backgroundColor: "#0a0a0a"
  },
  title: {
    textAlign: "center",
    marginBottom: "70px",
    fontSize: "2.8rem",
    fontWeight: 700,
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  projectCard: {
    position: "relative",
    background: "linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)",
    padding: "30px",
    borderRadius: "20px",
    border: "2px solid rgba(170, 54, 124, 0.2)",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column"
  },
  projectHeader: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    paddingBottom: "20px",
    borderBottom: "2px solid rgba(170, 54, 124, 0.2)",
    marginBottom: "20px"
  },
  projectIcon: {
    fontSize: "2.5rem",
    display: "inline-block"
  },
  projectName: {
    color: "#fff",
    fontSize: "1.3rem",
    fontWeight: 700,
    margin: 0,
    letterSpacing: "0.5px"
  },
  projectDesc: {
    color: "#B8B8B8",
    fontSize: "0.95rem",
    lineHeight: "1.6",
    marginBottom: "20px",
    flex: 1
  },
  tagsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "20px"
  },
  tag: {
    color: "#fff",
    fontSize: "0.8rem",
    padding: "6px 12px",
    border: "1px solid rgba(170, 54, 124, 0.5)",
    borderRadius: "15px",
    fontWeight: 500,
    letterSpacing: "0.3px",
    transition: "all 0.3s ease"
  },
  projectButton: {
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    fontWeight: 700,
    fontSize: "0.9rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
    letterSpacing: "0.5px",
    alignSelf: "flex-start"
  }
};
