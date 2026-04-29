"use client";

const items = [
  "AI Engineering",
  "★",
  "Scalable Systems",
  "★",
  "Full-Stack Development",
  "★",
  "LLM Integration",
  "★",
  "Cloud Architecture",
  "★",
  "RAG Pipelines",
  "★",
  "Vector Databases",
  "★",
  "Real-time Apps",
  "★",
];

export default function Marquee() {
  const all = [...items, ...items, ...items, ...items];
  return (
    <section className="relative border-y border-bone/5 py-6 overflow-hidden bg-ash/30">
      <div className="marquee-track gap-10">
        {all.map((item, i) => (
          <span
            key={i}
            className={`font-serif text-3xl md:text-5xl whitespace-nowrap ${
              item === "★" ? "text-cyan" : "text-bone/40 italic"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
