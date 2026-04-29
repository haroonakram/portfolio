"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Facebook } from "lucide-react";
import NeuralNet from "./NeuralNet";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg pt-20">
      {/* Neural network canvas */}
      <NeuralNet />

      {/* Scanline */}
      <div className="scanline" />

      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] rounded-full bg-cyan/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-lime/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-20 w-full">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="inline-flex items-center gap-3 px-4 py-2 border border-bone/10 rounded-full font-mono text-xs uppercase tracking-wider text-bone/70 mb-8 backdrop-blur-sm bg-ink/40"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full rounded-full bg-cyan opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full w-2 h-2 bg-cyan" />
          </span>
          Available for select engagements
          <span className="text-dust">·</span>
          <span className="text-cyan">Q2 2026</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-[clamp(3.5rem,11vw,10rem)] leading-[0.95] tracking-tight text-balance"
        >
          Building
          <br />
          <span className="italic text-cyan">intelligent</span>
          <span className="inline-block w-3 h-3 md:w-5 md:h-5 bg-cyan ml-2 md:ml-4 align-middle animate-blink" />
          <br />
          <span className="text-bone/90">systems.</span>
        </motion.h1>

        {/* Sub copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-10 grid md:grid-cols-12 gap-8 items-end"
        >
          <div className="md:col-span-7">
            <p className="font-sans text-base md:text-lg text-bone/70 leading-relaxed text-pretty max-w-xl">
              I&apos;m{" "}
              <span className="text-bone font-medium">Haroon Akram</span> — a
              software engineer in London designing scalable systems and
              AI-powered products. Ten years of shipping things that have to
              work at 3am.
            </p>

            {/* CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 px-5 py-3 bg-cyan text-ink font-mono text-xs uppercase tracking-wider rounded-full hover:bg-bone transition-colors"
              >
                Explore work
                <ArrowUpRight
                  size={14}
                  className="group-hover:rotate-45 transition-transform"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 border border-bone/20 text-bone/80 font-mono text-xs uppercase tracking-wider rounded-full hover:border-cyan hover:text-cyan transition-colors"
              >
                Start a project
              </a>
            </div>

            {/* Social row */}
            <div className="mt-8 flex items-center gap-5 text-bone/50">
              <a
                href="https://github.com/haroonakram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-cyan transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/haroonakramchaudhry/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-cyan transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.facebook.com/HaroonAkramChaudhry"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-cyan transition-colors"
              >
                <Facebook size={18} />
              </a>
              <span className="font-mono text-[10px] uppercase tracking-widest text-dust ml-2">
                Connect / Collaborate
              </span>
            </div>
          </div>

          {/* Right side stats card */}
          <div className="md:col-span-5 md:col-start-9">
            <div className="border border-bone/10 rounded-2xl p-6 backdrop-blur-md bg-ink/30 font-mono text-xs">
              <div className="text-dust uppercase tracking-widest mb-4">
                ─ snapshot.json
              </div>
              <div className="space-y-3">
                <Row k="role" v="Software Engineer" />
                <Row k="focus" v="AI / Scalable systems" />
                <Row k="based_in" v="London, UK" highlight />
                <Row k="repos_shipped" v="50+" />
                <Row k="cup_count" v="∞" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest text-bone/40 flex flex-col items-center gap-2"
      >
        <span>scroll</span>
        <div className="w-px h-8 bg-bone/20 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-2 bg-cyan animate-[scan_2s_linear_infinite]" />
        </div>
      </motion.div>
    </section>
  );
}

function Row({
  k,
  v,
  highlight,
}: {
  k: string;
  v: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-dust">{k}:</span>
      <span className={highlight ? "text-cyan" : "text-bone"}>{v}</span>
    </div>
  );
}
