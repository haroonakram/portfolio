"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    n: "01",
    title: "AI-Native Knowledge Engine",
    tag: "RAG · Vector DB · Next.js",
    desc: "Production retrieval pipeline turning unstructured docs into instant, cited answers. Sub-second latency at scale.",
    year: "2026",
    href: "https://github.com/haroonakram",
  },
  {
    n: "02",
    title: "Conversational Commerce Agent",
    tag: "LLM Agents · Tool-use · Stripe",
    desc: "Multi-step shopping assistant that browses, compares, and checks out. Built with structured tool-calling and guardrails.",
    year: "2025",
    href: "https://github.com/haroonakram",
  },
  {
    n: "03",
    title: "Real-Time Collaboration Platform",
    tag: "WebSockets · CRDTs · Postgres",
    desc: "Figma-style live cursors and conflict-free editing for distributed teams. Zero-downtime deployments.",
    year: "2025",
    href: "https://github.com/haroonakram",
  },
  {
    n: "04",
    title: "Education Management System",
    tag: "Laravel · MySQL · Vue",
    desc: "Full-stack platform connecting students and teachers — scheduling, payments, content delivery, analytics dashboard.",
    year: "2024",
    href: "https://github.com/haroonakram/StudentTeacher",
  },
];

export default function Projects() {
  return (
    <section
      id="work"
      className="relative py-32 md:py-40 px-6 md:px-10 border-t border-bone/5"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-widest text-cyan mb-12 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-cyan" />
          03 / Selected Work
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-balance max-w-4xl mb-16"
        >
          Things I&apos;ve <span className="italic text-cyan">shipped</span>.
        </motion.h2>

        {/* Projects list */}
        <div className="border-t border-bone/10">
          {projects.map((p, i) => (
            <motion.a
              key={p.n}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="project-card group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-8 md:py-10 border-b border-bone/10 hover:bg-ash/30 px-2 md:px-4 -mx-2 md:-mx-4"
            >
              {/* Number */}
              <div className="font-mono text-xs text-dust uppercase tracking-widest md:w-12">
                {p.n}
              </div>

              {/* Title + tag */}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl md:text-4xl text-bone group-hover:text-cyan transition-colors">
                  {p.title}
                </h3>
                <div className="mt-2 font-mono text-xs uppercase tracking-wider text-bone/50">
                  {p.tag}
                </div>
              </div>

              {/* Description */}
              <p className="md:w-80 text-sm text-bone/60 text-pretty">
                {p.desc}
              </p>

              {/* Year + arrow */}
              <div className="flex items-center gap-4 md:w-32 justify-end">
                <span className="font-mono text-xs text-dust">{p.year}</span>
                <ArrowUpRight
                  size={20}
                  className="text-bone/40 group-hover:text-cyan group-hover:rotate-45 transition-all"
                />
              </div>
            </motion.a>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.a
          href="https://github.com/haroonakram"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 inline-flex items-center gap-3 px-6 py-3 border border-bone/20 rounded-full font-mono text-xs uppercase tracking-wider text-bone/80 hover:border-cyan hover:text-cyan transition-colors"
        >
          <Github size={14} />
          See more on GitHub
          <ArrowUpRight size={14} />
        </motion.a>
      </div>
    </section>
  );
}
