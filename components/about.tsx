import { motion } from "framer-motion";

type AboutConfig = {
  eyebrow: string;
  heading: { firstLine: string; secondLine: { prefix: string; accent: string } };
  paragraphs: string[];
  cta: { label: string; href: string };
  facts: { label: string; items: string[] }[];
};

export const aboutConfig: AboutConfig = {
  eyebrow: "ABOUT ME",
  heading: {
    firstLine: "Good work starts",
    secondLine: { prefix: "with", accent: "good questions." },
  },
  paragraphs: [
    "I’m a Mathematics & Computing student at BIT Mesra (Class of 2029), building full-stack products with a focus on the backend decisions that keep them dependable.",
    "Before I write code, I ask what the system has to guarantee: that a click is counted once, that a user only sees their own data, that a slow task never blocks a fast page. That habit shows up in how I use caching, queues, transactions and real-time updates.",
    "Right now I’m going deeper into system design and retrieval-augmented generation, and I practice data structures and algorithms every day (50+ problems solved).",
  ],
  cta: { label: "Let’s connect", href: "#contact" },
  facts: [
    { label: "Studying", items: ["B.Tech, Mathematics & Computing", "BIT Mesra", "Class of 2029"] },
    { label: "Focus", items: ["Full-stack & backend engineering"] },
    { label: "Exploring", items: ["System design", "Retrieval-augmented generation"] },
    { label: "Beyond code", items: ["Treasurer, Finance Club", "Pantheon tech team", "BITOTSAV tech team"] },
  ],
};

export function About({ reducedMotion }: { reducedMotion: boolean }) {
  const reveal = (index: number) => ({
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.08 },
  });

  const { eyebrow, heading, paragraphs, cta, facts } = aboutConfig;

  return (
    <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
      <div className="about-layout">
        <motion.p className="about-kicker about-reveal" {...reveal(0)}>{eyebrow}</motion.p>
        <motion.h2 className="about-title about-reveal" id="about-title" {...reveal(1)}>
          <span>{heading.firstLine}</span>{" "}
          <span>{heading.secondLine.prefix} <em>{heading.secondLine.accent}</em></span>
        </motion.h2>
        <motion.div className="about-copy about-reveal" {...reveal(2)}>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <a className="about-cta" href={cta.href}>{cta.label} <span aria-hidden="true">→</span></a>
        </motion.div>
        <motion.dl className="about-facts about-reveal" {...reveal(3)}>
          {facts.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <ul className="list-disc space-y-1 ps-5">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
