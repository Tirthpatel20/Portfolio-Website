import { Fragment } from "react";
import { motion } from "framer-motion";

type ToolkitRow = {
  index: string;
  label: string;
  headline: string;
  story: string;
  proofs: { label: string; href: string; detail?: string }[];
  chips: string[];
};

const zipLink = { label: "ZipLink", href: "https://zipplink.vercel.app" };
const semesterSync = {
  label: "SemesterSync",
  href: "https://github.com/Tirthpatel20/Semester-Sync-v2",
};

export const toolkitRows: ToolkitRow[] = [
  {
    index: "01",
    label: "Interfaces",
    headline: "Interfaces that make dense data easy to act on.",
    story: "I build with React, Next.js and TypeScript, using typed components and App Router API routes so screens stay predictable as features grow. I focus on dashboards where someone can see attendance, grades or live traffic at a glance.",
    proofs: [semesterSync, zipLink],
    chips: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "02",
    label: "Data & access",
    headline: "Data that stays correct and is scoped to the right person.",
    story: "I model data in PostgreSQL with Drizzle, add indexes for the lookups that matter, and use transactions and atomic updates so concurrent writes can’t corrupt counts. Authentication is session-based, and every query is scoped to the signed-in user.",
    proofs: [
      { ...zipLink, detail: "bcrypt hashing, server-side sessions, atomic click counts" },
      { ...semesterSync, detail: "per-user data access with better-auth" },
    ],
    chips: ["PostgreSQL (Neon)", "Drizzle ORM", "SQL", "better-auth"],
  },
  {
    index: "03",
    label: "Real-time & performance",
    headline: "Fast paths for users, slow work in the background.",
    story: "I cache hot reads in Redis, rate-limit endpoints that can be abused, and move slow work into BullMQ jobs on a separate worker with retries and exponential backoff. Results reach the browser live through Redis Pub/Sub and Server-Sent Events.",
    proofs: [zipLink],
    chips: ["Redis", "BullMQ", "Pub/Sub", "Server-Sent Events"],
  },
  {
    index: "04",
    label: "AI integration",
    headline: "AI that answers from the user’s own data.",
    story: "I integrate language models through the Google AI SDK with tool calling and streamed responses, and keep conversation context across turns so the assistant can answer questions over in-app data.",
    proofs: [semesterSync],
    chips: ["Google AI SDK", "Tool calling", "Streaming"],
  },
];

export function Toolkit({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section className="toolkit" id="toolkit" aria-labelledby="toolkit-title">
      <header className="toolkit-header">
        <p className="toolkit-label">Toolkit</p>
        <h2 id="toolkit-title">How I build, end to end.</h2>
        <p>Four layers I work across, from the interface people use to the data and systems behind it.</p>
      </header>
      {toolkitRows.map((row, index) => (
        <article className="toolkit-row" key={row.index}>
          <motion.div
            className="toolkit-row-layout"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.08, ease: "easeOut" }}
          >
            <p className="toolkit-label toolkit-category"><span>{row.index} /</span> {row.label}</p>
            <div className="toolkit-content">
              <h3>{row.headline}</h3>
              <p className="toolkit-story">{row.story}</p>
              <p className="toolkit-proofs">
                Applied in {row.proofs.map((proof, proofIndex) => (
                  <Fragment key={proof.label}>
                    {proofIndex > 0 && " and "}
                    <a href={proof.href} target="_blank" rel="noopener noreferrer">
                      {proof.label} <span aria-hidden="true">↗</span>
                    </a>
                    {proof.detail && <span> ({proof.detail})</span>}
                  </Fragment>
                ))}
              </p>
              <ul className="toolkit-chips" aria-label="Technologies">
                {row.chips.map(chip => <li key={chip}>{chip}</li>)}
              </ul>
            </div>
          </motion.div>
        </article>
      ))}
      <p className="toolkit-footer">Also: JavaScript, TypeScript, SQL · Git/GitHub · Data Structures &amp; Algorithms, 50+ problems solved and practicing daily</p>
    </section>
  );
}
