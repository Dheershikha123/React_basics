import { motion } from "framer-motion";
import ThreeObject from "./ThreeObject";

export default function Hero() {
  return (
    <section style={styles.hero}>
      <motion.div 
        style={styles.heroContent}
        initial={{opacity:0,x:-50}} 
        animate={{opacity:1,x:0}} 
        transition={{duration:0.8}}
      >
        <div style={styles.tagline}>
          Welcome to my portfolio
        </div>
        <h2>Hi, I'm Dheershikha</h2>
        <p style={styles.description}>
          Passionate about DSA & Competitive Programming<br/>
          Full Stack React Developer • Cloud Enthusiast
        </p>
        <a href="#contact" style={styles.button}>Get In Touch</a>
      </motion.div>
      <motion.div 
        style={styles.threeObjectContainer}
        initial={{opacity:0,x:50}} 
        animate={{opacity:1,x:0}} 
        transition={{duration:0.8}}
      >
        <ThreeObject />
      </motion.div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "120px 10% 80px 10%",
    gap: "50px",
    marginTop: "60px"
  },
  heroContent: {
    flex: 1,
    zIndex: 10
  },
  tagline: {
    fontWeight: 700,
    letterSpacing: "0.8px",
    padding: "8px 15px",
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    border: "1px solid rgba(255, 255, 255, 0.5)",
    fontSize: "16px",
    display: "inline-block",
    borderRadius: "30px",
    marginBottom: "20px",
    color: "#fff"
  },
  description: {
    fontSize: "1.2rem",
    color: "#B8B8B8",
    marginBottom: "40px",
    lineHeight: "1.8",
    letterSpacing: "0.5px"
  },
  button: {
    display: "inline-block",
    padding: "15px 40px",
    background: "linear-gradient(90.21deg, #AA367C -5.91%, #4A2FBD 111.58%)",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "30px",
    fontWeight: 700,
    letterSpacing: "0.8px",
    transition: "0.3s ease-in-out",
    boxShadow: "0 5px 20px rgba(170, 54, 124, 0.2)"
  },
  threeObjectContainer: {
    flex: 1,
    minHeight: "400px"
  }
};
