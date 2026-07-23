import { useState } from "react";
import { motion } from "framer-motion";

const BASE_API = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/projects"
).replace("/projects", "/contact");

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("form"); // form | otp | sent
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(`${BASE_API}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send OTP");
      setStep("otp");
      setStatus("idle");
    } catch (err) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(`${BASE_API}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Verification failed");
      setStep("sent");
      setStatus("idle");
    } catch (err) {
      setErrorMsg(err.message);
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
            <li>
              <a
                href={`mailto:manoj53739@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Manoj,%0A%0AI%20would%20like%20to%20discuss...`}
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

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {step === "form" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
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
                disabled={status === "loading"}
                className="px-6 py-3 font-medium transition rounded-full bg-accent text-bg hover:brightness-110 disabled:opacity-60"
              >
                {status === "loading"
                  ? "Sending code…"
                  : "Send verification code"}
              </button>
              <p className="font-mono text-xs text-muted">
                We'll email a 6-digit code to confirm it's really you before the
                message reaches me.
              </p>
              {status === "error" && (
                <p className="font-mono text-sm text-accent2">{errorMsg}</p>
              )}
            </form>
          )}

          {step === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <p className="text-sm text-muted">
                Enter the 6-digit code sent to{" "}
                <span className="text-accent">{form.email}</span>
              </p>
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                maxLength={6}
                placeholder="Enter OTP"
                className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm tracking-[0.3em] text-center focus:border-accent outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-3 font-medium transition rounded-full bg-accent text-bg hover:brightness-110 disabled:opacity-60"
              >
                {status === "loading" ? "Verifying…" : "Verify & send"}
              </button>
              <button
                type="button"
                onClick={() => setStep("form")}
                className="block font-mono text-xs text-muted hover:text-accent"
              >
                ← Use a different email
              </button>
              {status === "error" && (
                <p className="font-mono text-sm text-accent2">{errorMsg}</p>
              )}
            </form>
          )}

          {step === "sent" && (
            <p className="font-mono text-sm text-accent">
              Verified and sent — I'll get back to you soon.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
