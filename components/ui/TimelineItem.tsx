import { motion } from 'framer-motion';
import type { TimelineItem as TimelineItemType } from '@/data/portfolio';

interface TimelineCardProps {
  item: TimelineItemType;
}

export default function TimelineItem({ item }: TimelineCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="relative rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-soft"
    >
      <div className="absolute left-6 top-3 h-10 w-1 rounded-full bg-brand-500" />
      <div className="ml-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-lg font-semibold text-white">{item.role}</h4>
            <p className="text-sm text-brand-300">{item.company}</p>
          </div>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{item.dates}</span>
        </div>
        <p className="mt-3 text-sm text-slate-300">{item.location}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
