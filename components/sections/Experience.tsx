'use client';

import { motion } from 'framer-motion';
import type { TimelineItem } from '@/data/portfolio';
import TimelineItemCard from '@/components/ui/TimelineItem';

interface ExperienceProps {
  experience: TimelineItem[];
}

export default function Experience({ experience }: ExperienceProps) {
  return (
    <section id="experience" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="section-title">Experience</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Professional Journey</h2>
        </div>
        <div className="grid gap-6">
          {experience.map((item) => (
            <TimelineItemCard key={`${item.company}-${item.dates}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
