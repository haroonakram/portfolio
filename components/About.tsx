"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 md:py-40 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-widest text-cyan mb-12 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-cyan" />
          01 / About
        </motion.div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          {/* Left: Big statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7"
          >
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-balance">
              I write code that{" "}
              <span className="italic text-cyan">thinks</span>
              <span className="text-bone/30">,</span> and code that{" "}
              <span className="italic text-lime">scales</span>.
            </h2>

            <div className="mt-10 space-y-5 text-bone/70 leading-relaxed text-pretty max-w-2xl">
              <p>
                For over a decade I&apos;ve been the engineer teams call when
                things have to be both fast and right — architecting backends,
                wiring up frontends, and lately, putting language models to
                actual work inside production systems.
              </p>
              <p>
                My current obsession: shipping AI features that don&apos;t feel
                like demos. Retrieval pipelines that retrieve the{" "}
                <span className="text-bone">right</span> thing. Agents that
                know when to stop. Interfaces where the intelligence is
                invisible until it matters.
              </p>
              <p className="text-bone/50 text-sm font-mono">
                {`// open to collaborations · consulting · remote-first builds`}
              </p>
            </div>
          </motion.div>

          {/* Right: Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-5 md:pt-12"
          >
            <div className="grid grid-cols-2 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
              <Stat number="10+" label="Years shipping code" />
              <Stat number="50+" label="Projects deployed" />
              <Stat number="∞" label="Bugs squashed" />
              <Stat number="24/7" label="Curiosity uptime" />
            </div>

            <div className="mt-8 p-6 border border-bone/10 rounded-2xl font-mono text-xs">
              <div className="text-dust uppercase tracking-widest mb-3">
                ─ what i&apos;m doing now
              </div>
              <ul className="space-y-2 text-bone/80">
                <li className="flex gap-2">
                  <span className="text-cyan">▹</span> Building AI-native web
                  apps
                </li>
                <li className="flex gap-2">
                  <span className="text-cyan">▹</span> RAG &amp; agent
                  experiments
                </li>
                <li className="flex gap-2">
                  <span className="text-cyan">▹</span> Open-source
                  contributions
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-ink p-6 md:p-8">
      <div className="font-serif text-4xl md:text-5xl text-cyan">{number}</div>
      <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-bone/50">
        {label}
      </div>
    </div>
  );
}
