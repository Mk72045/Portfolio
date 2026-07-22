import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="max-w-5xl px-6 mx-auto py-28">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-4 section-label"
      >
        02 — About
      </motion.p>

      <div className="grid gap-10 md:grid-cols-3">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-semibold font-display md:col-span-1"
        >
          Who I am
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-4 text-lg leading-relaxed md:col-span-2 text-muted"
        >
          {/*
            TODO: Replace this paragraph with your own story.
            Suggested structure: current status -> what you build -> what you're aiming for.
          */}
          <p>
            I'm currently pursuing my MCA with a specialization in Cloud
            Computing at Galgotias University, after completing my BCA at MDU
            Rohtak. I enjoy turning ideas into working products — from database
            schema to a deployed, working UI.
          </p>
          <p>
            My focus right now is Java, Data Structures & Algorithms, and the
            MERN stack — with the goal of landing a full-stack developer role at
            a strong tech company.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
