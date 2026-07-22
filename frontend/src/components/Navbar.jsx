import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  // Close the menu when clicking anywhere outside the nav, or pressing Escape.
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md bg-bg/70 border-white/5"
    >
      <nav className="flex items-center justify-between max-w-5xl px-6 py-4 mx-auto">
        {/* TODO: Replace with your name / initials logo */}
        <a
          href="#top"
          className="text-lg font-semibold tracking-tight font-display"
        >
          Manoj<span className="text-accent">.</span>dev
        </a>

        <ul className="hidden gap-8 font-mono text-sm md:flex text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden px-4 py-2 font-mono text-xs transition-colors border rounded-full md:inline-block border-accent text-accent hover:bg-accent hover:text-bg"
        >
          Let's talk
        </a>

        <button
          className="md:hidden text-text"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-0.5 bg-text mb-1.5" />
          <div className="w-6 h-0.5 bg-text" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 overflow-hidden md:hidden bg-surface"
          >
            {links.map((l) => (
              <li key={l.href} className="py-3 border-t border-white/5">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm text-muted hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
