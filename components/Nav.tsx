"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Nav() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Europe/London",
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-ink/40 border-b border-bone/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          <span className="text-bone/60">haroon.akram</span>
          <span className="text-dust hidden md:inline">/ build mode</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-wider text-bone/60">
          <a href="#about" className="hover:text-cyan transition-colors">
            01 / about
          </a>
          <a href="#stack" className="hover:text-cyan transition-colors">
            02 / stack
          </a>
          <a href="#work" className="hover:text-cyan transition-colors">
            03 / work
          </a>
          <a href="#contact" className="hover:text-cyan transition-colors">
            04 / contact
          </a>
        </div>
        <div className="font-mono text-xs text-bone/60 tabular-nums">
          <span className="hidden sm:inline text-dust">LDN </span>
          {time || "--:--:--"}
        </div>
      </div>
    </motion.nav>
  );
}
