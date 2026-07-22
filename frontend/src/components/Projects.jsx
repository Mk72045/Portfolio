import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

// TODO: Point this at your deployed backend URL once you host it
// (e.g. https://your-backend.onrender.com/api/projects)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/projects";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-28">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-label mb-4"
      >
        04 — Projects
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl font-semibold mb-12"
      >
        Things I've built
      </motion.h2>

      {status === "loading" && (
        <p className="text-muted font-mono text-sm">Loading projects…</p>
      )}

      {status === "error" && (
        <p className="text-muted font-mono text-sm">
          Couldn't load projects right now. Make sure the backend server is
          running (see README) — or check back shortly.
        </p>
      )}

      {status === "ready" && projects.length === 0 && (
        <p className="text-muted font-mono text-sm">
          No projects yet — run{" "}
          <code className="text-accent">npm run seed</code> in the backend
          folder, or add one via the API.
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project._id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl bg-surface border border-white/5 p-6 flex flex-col hover:border-accent/40 transition-colors"
          >
            <h3 className="font-display text-xl font-semibold mb-2">
              {project.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4 flex-1">
              {project.description}
            </p>

            {project.techStack?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-surface2 text-accent2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-4 font-mono text-sm">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-muted hover:text-accent transition-colors"
                >
                  <FiGithub /> Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-muted hover:text-accent transition-colors"
                >
                  <FiExternalLink /> Live
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
