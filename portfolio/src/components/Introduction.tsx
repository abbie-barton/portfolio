import type { FC } from "react";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const Introduction: FC = () => {
  return (
    <motion.section
      id="about"
      className="mx-auto w-full mt-8"
      style={{
        maxWidth: "1100px",
        padding: "clamp(32px, 6vw, 80px) clamp(24px, 4vw, 48px)",
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <div
        style={{
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "clamp(16px, 1.67vw, 28px)",
          fontWeight: 200,
          lineHeight: 1.35,
          color: "#000",
        }}
      >
        <p style={{ margin: 0 }}>
          Hi, I'm Abigail, a Front-End Developer and Computer Science student
          at BYU. I build modern web applications using React and enjoy
          creating fast, intuitive user experiences.
        </p>
        <p style={{ margin: "clamp(16px, 2vw, 28px) 0 0" }}>
          I currently work as a Web Developer at BYU Studies, where I develop
          production features and improve performance. I'm passionate about
          clean code, thoughtful design, and building software that makes a
          real impact.
        </p>
      </div>

      <div
        className="flex justify-center"
        style={{ marginTop: "clamp(32px, 4.5vw, 64px)" }}
      >
        <a
          href="/resume.pdf"
          download="Abigail Barton - Resume.pdf"
          className="flex items-center justify-center no-underline"
          style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "clamp(16px, 1.7vw, 28px)",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#000",
            border: "1.5px solid #b3b3b3",
            borderRadius: "8px",
            padding: "clamp(16px, 2.2vw, 28px) clamp(40px, 8vw, 96px)",
            width: "100%",
            maxWidth: "670px",
          }}
        >
          DOWNLOAD RESUME
        </a>
      </div>
    </motion.section>
  );
};

export default Introduction;
