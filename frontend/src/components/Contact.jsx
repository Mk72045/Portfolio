import { useState } from "react";
import { motion } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace("/projects", "/contact")
  : "http://localhost:5000/api/contact";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="max-w-5xl px-6 mx-auto py-28">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-4 section-label"
      >
        05 — Contact
      </motion.p>

      <div className="grid gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-4 text-3xl font-semibold font-display">
            Let's build something
          </h2>
          <p className="max-w-sm mb-8 text-muted">
            Open to internships, full-stack roles, and freelance work. Reach out
            directly or use the form.
          </p>
          <ul className="space-y-3 font-mono text-sm">
            {/* TODO: Replace with your real contact links */}
            <li>
              <a
                href="mailto:manoj53739@gmail.com"
                className="hover:text-accent"
              >
                manoj53739@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Mk72045"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                github.com/Mk72045
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/manoj-kumar-063715389"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                linkedin.com/in/manoj-kumar-063715389
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="w-full px-4 py-3 text-sm border rounded-lg outline-none bg-surface border-white/10 focus:border-accent"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Your email"
            className="w-full px-4 py-3 text-sm border rounded-lg outline-none bg-surface border-white/10 focus:border-accent"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows={4}
            placeholder="Your message"
            className="w-full px-4 py-3 text-sm border rounded-lg outline-none resize-none bg-surface border-white/10 focus:border-accent"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="px-6 py-3 font-medium transition rounded-full bg-accent text-bg hover:brightness-110 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {status === "sent" && (
            <p className="font-mono text-sm text-accent">
              Message sent. I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="font-mono text-sm text-accent2">
              Something went wrong — make sure the backend is running.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
