"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Facebook, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 md:py-48 px-6 md:px-10 border-t border-bone/5 overflow-hidden bg-ash/20"
    >
      {/* Big background type */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <h2 className="font-serif italic text-[20vw] md:text-[15vw] text-bone/[0.03] leading-none whitespace-nowrap">
          let&apos;s build
        </h2>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-widest text-cyan mb-12 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-cyan" />
          04 / Contact
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1] tracking-tight text-balance"
        >
          Got a wild
          <br />
          <span className="italic text-cyan">AI idea?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-8 text-lg text-bone/70 max-w-xl text-pretty"
        >
          The best projects start as a half-formed thought in a Slack DM at
          11pm. Slide in. I read everything.
        </motion.p>

        {/* Social grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 grid sm:grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden max-w-3xl"
        >
          <SocialCard
            href="https://github.com/haroonakram"
            icon={<Github size={20} />}
            label="GitHub"
            handle="@haroonakram"
          />
          <SocialCard
            href="https://www.linkedin.com/in/haroonakramchaudhry/"
            icon={<Linkedin size={20} />}
            label="LinkedIn"
            handle="haroon akram chaudhry"
          />
          <SocialCard
            href="https://www.facebook.com/HaroonAkramChaudhry"
            icon={<Facebook size={20} />}
            label="Facebook"
            handle="HaroonAkramChaudhry"
          />
        </motion.div>

        {/* Location chip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-bone/60"
        >
          <MapPin size={14} className="text-cyan" />
          London, UK · GMT
          <span className="text-dust">·</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            Open to remote
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function SocialCard({
  href,
  icon,
  label,
  handle,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  handle: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-ink p-6 hover:bg-ash transition-colors"
    >
      <div className="flex items-start justify-between mb-6 text-bone/60 group-hover:text-cyan transition-colors">
        {icon}
        <ArrowUpRight
          size={16}
          className="opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all"
        />
      </div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-dust mb-1">
        {label}
      </div>
      <div className="font-mono text-sm text-bone group-hover:text-cyan transition-colors truncate">
        {handle}
      </div>
    </a>
  );
}
