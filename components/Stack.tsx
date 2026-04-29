"use client";
import { motion } from "framer-motion";

const stackGroups = [
  {
    label: "AI / ML",
    color: "cyan",
    items: [
      "OpenAI",
      "Anthropic Claude",
      "LangChain",
      "LlamaIndex",
      "Pinecone",
      "Weaviate",
      "Hugging Face",
      "PyTorch",
    ],
  },
  {
    label: "Frontend",
    color: "lime",
    items: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "Vue",
    ],
  },
  {
    label: "Backend",
    color: "cyan",
    items: [
      "Node.js",
      "Python",
      "Laravel / PHP",
      "C#",
      "FastAPI",
      "GraphQL",
      "REST",
      "WebSockets",
    ],
  },
  {
    label: "Infra / Cloud",
    color: "lime",
    items: [
      "Vercel",
      "AWS",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Supabase",
      "GitHub Actions",
    ],
  },
];

export default function Stack() {
  return (
    <section
      id="stack"
      className="relative py-32 md:py-40 px-6 md:px-10 border-t border-bone/5 bg-ash/20"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-widest text-cyan mb-12 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-cyan" />
          02 / Tech Stack
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-balance max-w-4xl"
        >
          The toolkit
          <span className="text-bone/30"> — </span>
          <span className="italic">curated, not collected.</span>
        </motion.h2>

        <p className="mt-6 max-w-xl text-bone/60 text-pretty">
          A living stack. Picked over years of shipping. The ones that earn
          their keep stay.
        </p>

        {/* Stack grid */}
        <div className="mt-16 grid md:grid-cols-2 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
          {stackGroups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-ink p-8 md:p-10"
            >
              <div className="flex items-center gap-3 mb-6">
                <span
                  className={`w-2 h-2 rounded-full ${
                    group.color === "cyan" ? "bg-cyan" : "bg-lime"
                  }`}
                />
                <span className="font-mono text-xs uppercase tracking-widest text-bone/60">
                  {group.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 border border-bone/10 rounded-full font-mono text-xs text-bone/80 hover:border-cyan hover:text-cyan transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
