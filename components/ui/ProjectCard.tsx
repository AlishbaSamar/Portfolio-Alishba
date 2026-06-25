import { motion } from 'framer-motion';

interface ProjectCardProps {
  name: string;
  description: string;
  stack: string[];
  github: string;
  liveDemo: string;
}

export default function ProjectCard({ name, description, stack, github, liveDemo }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="group rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-soft transition overflow-hidden"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-sm uppercase tracking-[0.24em] text-brand-300">Featured</span>
      </div>
      <h3 className="text-xl font-semibold text-white">{name}</h3>
      <p className="mt-3 text-slate-300">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {stack.map((item) => (
          <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
            {item}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-500"
        >
          GitHub
        </a>
        <a
          href={liveDemo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
        >
          Live Demo
        </a>
      </div>
    </motion.article>
  );
}
