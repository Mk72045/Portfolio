import { motion } from "framer-motion";

// TODO: Edit these groups/items to match your actual skill set.
const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "JavaScript", "SQL"],
  },
  {
    label: "Full Stack",
    items: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Material UI"],
  },
  {
    label: "Core CS",
    items: ["Data Structures & Algorithms", "DBMS", "Computer Networks"],
  },
  {
    label: "Tools & Deployment",
    items: ["Git/GitHub", "Render", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl px-6 mx-auto py-28">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-4 section-label"
      >
        03 — Skills
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-3xl font-semibold font-display"
      >
        What I work with
      </motion.h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.08 }}
            className="p-6 border rounded-2xl bg-surface border-white/5"
          >
            <h3 className="mb-4 font-mono text-xs tracking-widest uppercase text-accent2">
              {group.label}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-text/90">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
