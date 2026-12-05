import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { email } from "../lib/projects";

export const contactConfig: {
  email: string;
  github: string;
  linkedin: string;
  resumeHref: string | null;
  eyebrow: string;
  heading: [string, string];
  paragraph: string;
} = {
  email,
  github: "https://github.com/Tirthpatel20",
  linkedin: "https://www.linkedin.com/in/tirthp1356",
  resumeHref: null,
  eyebrow: "OPEN TO FULL-STACK & BACKEND OPPORTUNITIES",
  heading: ["Got a good one?", "Let’s make it real."],
  paragraph: "If you’re building something that needs a solid backend, a fast interface, or both, I’d like to hear about it. Send a short note about the problem and I’ll get back to you.",
};

export function Contact({ reducedMotion }: { reducedMotion: boolean }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const fallbackEmail = useRef<HTMLSpanElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactConfig.email)}&su=Hello%20Tirth`;

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  useEffect(() => {
    if (copyStatus !== "manual" || !fallbackEmail.current) return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(fallbackEmail.current);
    selection.removeAllRanges();
    selection.addRange(range);
  }, [copyStatus]);

  async function copyEmail() {
    clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(contactConfig.email);
      clearTimeout(copyTimer.current);
      setCopyStatus("copied");
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("manual");
    }
  }

  const reveal = (index: number) => ({
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.08 },
  });

  return (
    <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
      <div className="contact-layout">
        <motion.div className="contact-heading contact-reveal" {...reveal(0)}>
          <p className="eyebrow"><span className="status-dot" aria-hidden="true" />{contactConfig.eyebrow}</p>
          <h2 id="contact-title"><span>{contactConfig.heading[0]}</span>{" "}<span>{contactConfig.heading[1]}</span></h2>
        </motion.div>
        <motion.p className="contact-intro contact-reveal" {...reveal(1)}>{contactConfig.paragraph}</motion.p>
        <motion.div className="contact-actions contact-reveal" {...reveal(2)}>
          <a className="contact-button" href={gmailHref} target="_blank" rel="noopener noreferrer">Say hello</a>
          <div className="contact-address">
            <button type="button" className="copy-button" onClick={copyEmail}>
              <span>{copyStatus === "copied" ? "Copied ✓" : "Copy email"}</span>
            </button>
          </div>
          <div className="contact-socials">
            <a href={contactConfig.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href={contactConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            {contactConfig.resumeHref && (
              <a href={contactConfig.resumeHref} target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span></a>
            )}
          </div>
          <p aria-live="polite" className={copyStatus === "manual" ? "contact-copy-status" : "sr-only"}>
            {copyStatus === "copied" && "Email copied."}
            {copyStatus === "manual" && (
              <>Copy this address manually: <span ref={fallbackEmail} className="contact-email">{contactConfig.email}</span></>
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export function ContactFooter() {
  return (
    <footer className="site-footer section-wrap">
      <div className="contact-footer-inner">
        <p>© 2026 Tirth Patel · Built with Next.js</p>
        <a className="back-to-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
