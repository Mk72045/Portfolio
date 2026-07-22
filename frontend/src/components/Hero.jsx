import { motion } from "framer-motion";
import NetworkBackground from "./NetworkBackground";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex items-center min-h-screen overflow-hidden bg-grid-glow"
    >
      <NetworkBackground />

      <div className="relative z-10 max-w-6xl px-6 pt-24 mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 section-label"
        >
          {/* TODO: Replace with your role/tagline */}
          01 — Full Stack Developer (MERN)
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-semibold text-5xl md:text-7xl leading-[1.05] max-w-3xl"
        >
          {/* TODO: Replace with your name / headline */}
          Building reliable systems,
          <br />
          <span className="text-accent">from database to deployment.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl mt-6 text-lg text-muted"
        >
          {/* TODO: Replace with your 1-2 line intro */}
          MCA student building full-stack web applications with the MERN stack —
          React, Node.js, Express, and MongoDB — deployed on Render and Vercel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-4 mt-10"
        >
          <a
            href="#projects"
            className="px-6 py-3 font-medium transition rounded-full bg-accent text-bg hover:brightness-110"
          >
            View projects
          </a>
          <a
            href="/resume.pdf"
            download="Manoj_Kumar_Resume.pdf"
            className="px-6 py-3 transition border rounded-full border-white/15 text-text hover:border-accent hover:text-accent"
          >
            Download resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
