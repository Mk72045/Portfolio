export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-xs text-muted">
        {/* TODO: Replace with your name */}
        <p>© {new Date().getFullYear()} Manoj Kumar. Built with React & Node.</p>
        <a href="#top" className="hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
