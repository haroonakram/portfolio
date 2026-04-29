"use client";
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-bone/10 py-8 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-bone/40">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          <span className="uppercase tracking-widest">
            haroon akram · est. {year}
          </span>
        </div>
        <div className="uppercase tracking-widest">
          built with next.js · deployed on vercel
        </div>
      </div>
    </footer>
  );
}
